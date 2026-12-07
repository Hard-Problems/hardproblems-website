import { NextResponse } from 'next/server';
import {
  EMAIL_RE,
  MAX_EMAIL_LENGTH,
  clientIp,
  isAllowedOrigin,
  logSilentDrop,
  looksLikeBot,
  rateLimit
} from './alerts/http';
import { isAllowedByRateLimit } from './alerts/rate-limit';
import { alertsDb } from './alerts/supabase';
import { postToSlackForms } from './slack';
import { logError } from './posthog-server';
import { COUNTRY_NAMES } from './countries';
import {
  addressFormat,
  MAX_LINE,
  MAX_NAME,
  MAX_NOTE,
  MAX_PHONE,
  isValidAccessCode,
  type ClaimBook
} from './address';

// SERVER ONLY. The POST handler behind every "pick a book, tell us
// where to send it" form: /api/address/claim (survey book-draw
// winners) and /api/research/address (job-board research participants).
//
// Stores the choice and mailing address in `book_giveaway_claims`
// (Supabase), tagged with `source` so the two groups can be told apart,
// and pings the private forms channel in Slack. Same origin / bot /
// rate-limit stack as the other public form routes, plus the page's own
// access code: without it the route is a 404, so the form cannot be
// submitted by anyone who was never sent the URL.
//
// Someone who submits twice leaves two rows — the later one is the
// correction. Post to the most recent row per email.

export type BookClaimConfig = {
  /** The books this page offers; a posted id must be one of them. */
  books: readonly ClaimBook[];
  /** Stored in `book_giveaway_claims.source`. */
  source: string;
  /** First line of the Slack message. */
  slackHeading: string;
  /** Prefix for error logs, e.g. 'address/claim'. */
  logTag: string;
  /**
   * Accept `delivery: 'office'`: the book is collected in person, so
   * only a name and email are taken and no address is stored. Off, the
   * field is ignored and every claim is posted.
   */
  allowOfficePickup?: boolean;
};

function pick(rec: Record<string, unknown>, key: string): string {
  const v = rec[key];
  return typeof v === 'string' ? v.trim() : '';
}

function bad(error: string) {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

export async function handleBookClaim(
  request: Request,
  config: BookClaimConfig
): Promise<Response> {
  const {
    books,
    source,
    slackHeading,
    logTag,
    allowOfficePickup = false
  } = config;
  const bookIds = books.map((b) => b.id);
  const titleOf = (id: string) => books.find((b) => b.id === id)?.title ?? null;

  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request.' },
      { status: 403 }
    );
  }
  // Answering ok to a bot keeps it from learning anything, but the
  // same answer to a person throws their submission away in silence.
  // That trade is only acceptable if we can see it happening, so it is
  // logged: an access-code-gated form should score zero of these, and
  // anything else means a real person is being turned away.
  if (looksLikeBot(request)) {
    logSilentDrop(logTag, 'bot user-agent', request);
    return NextResponse.json({ ok: true });
  }

  const ip = clientIp(request);
  const upstashOk = await isAllowedByRateLimit(ip);
  if (!upstashOk || !rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please try again shortly.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return bad('Invalid request.');
  }
  const rec = (body ?? {}) as Record<string, unknown>;

  // No honeypot here, deliberately. These forms sit behind a secret
  // URL, so the access code below already keeps scripts out, and a
  // honeypot can only ever subtract: on 2026-12-07 a winner in Egypt
  // had his address silently discarded because Chrome autofilled the
  // hidden "Company" field along with the rest of his address profile.
  // He saw a thank-you screen; nothing was stored. See
  // components/FormHoneypot.tsx.

  // The page's own lock, re-checked here. 404 rather than 403: the
  // route gives nothing away that the URL did not already.
  if (!isValidAccessCode(rec.accessCode)) {
    return NextResponse.json(
      { ok: false, error: 'Not found.' },
      { status: 404 }
    );
  }

  const book = pick(rec, 'book');
  const delivery = pick(rec, 'delivery');
  const fullName = pick(rec, 'fullName').slice(0, MAX_NAME);
  const email = pick(rec, 'email');
  const phone = pick(rec, 'phone').slice(0, MAX_PHONE);
  const line1 = pick(rec, 'line1').slice(0, MAX_LINE);
  const line2 = pick(rec, 'line2').slice(0, MAX_LINE);
  const city = pick(rec, 'city').slice(0, MAX_LINE);
  const region = pick(rec, 'region').slice(0, MAX_LINE);
  const postcode = pick(rec, 'postcode').slice(0, MAX_LINE);
  const country = pick(rec, 'country');
  const note = pick(rec, 'note').slice(0, MAX_NOTE);

  if (!bookIds.includes(book))
    return bad('Please choose which book you would like.');

  // Dispatch. Both branches are declared below, so the two delivery
  // methods read side by side: each asks only for what it needs and
  // stores only that.
  if (allowOfficePickup) {
    if (delivery === 'office') return saveOfficePickup();
    if (delivery !== 'post')
      return bad('Please choose how you would like to get your book.');
  }
  return savePostedClaim();

  // Posted: a full international address, checked against the same
  // per-country table the form reads.
  async function savePostedClaim(): Promise<Response> {
    if (!fullName)
      return bad('Please enter the name the parcel should be addressed to.');
    if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email))
      return bad('Please enter a valid email address.');
    if (!phone)
      return bad('Please enter a phone number — couriers ask for one.');
    if (!COUNTRY_NAMES.includes(country))
      return bad('Please choose your country.');
    if (!line1) return bad('Please enter the first line of your address.');

    // What a region or a postal code is called, whether it is required,
    // and whether the country has one at all, all come from the same
    // table the form reads — so the page cannot ask for something this
    // route rejects, or skip something it insists on. For a country we
    // have not listed, neither is required: better a book posted with a
    // thin address than a winner unable to claim.
    const format = addressFormat(country);
    if (!city)
      return bad(`Please enter your ${format.cityLabel.toLowerCase()}.`);
    if (format.region?.required && !region)
      return bad(`Please enter your ${format.region.label.toLowerCase()}.`);
    if (format.postcode?.required && !postcode)
      return bad(`Please enter your ${format.postcode.label.toLowerCase()}.`);

    const row = {
      book,
      book_title: titleOf(book),
      full_name: fullName,
      email,
      phone,
      address_line1: line1,
      address_line2: line2 || null,
      city,
      // Nulled rather than stored when the country has no such field, so
      // a stale value cannot ride in on a hand-made request.
      region: (format.region && region) || null,
      postcode: (format.postcode && postcode) || null,
      country,
      note: note || null,
      source
    };

    try {
      const { error } = await alertsDb()
        .from('book_giveaway_claims')
        .insert(row);
      if (error) throw new Error(error.message);
    } catch (err) {
      // No address, name or email in the log line — this route's whole
      // payload is personal data, and logs are the one place it has no
      // reason to be. `book` and `country` are enough to find the run.
      logError(`[${logTag}] db insert failed`, err, { book, country });
      return NextResponse.json(
        {
          ok: false,
          error: "We couldn't save your address right now. Please try again."
        },
        { status: 502 }
      );
    }

    // Slack ping, to the private forms channel. No address, phone or
    // note content: the note is prompted with "delivery notes, a
    // different name on the buzzer", so it is address data too. All of
    // it lives in Supabase, which has the three-month retention the
    // privacy notice promises, where a Slack channel keeps whatever it
    // is told for as long as the workspace does. The country stays —
    // it decides postage and customs, and identifies nobody alone.
    try {
      const lines = [
        `:books: *${slackHeading}*`,
        `*Book:* ${titleOf(book)}`,
        ...(allowOfficePickup ? ['*Delivery:* Post'] : []),
        `*Name:* ${fullName} <${email}>`,
        `*Country:* ${country}`,
        '_Address and phone are in Supabase, in `book_giveaway_claims`._'
      ];
      if (note) lines.push('_This one came with a delivery note._');
      await postToSlackForms({ text: lines.join('\n'), unfurl_links: false });
    } catch (err) {
      logError(`[${logTag}] slack post failed`, err, { book, country });
    }

    return NextResponse.json({ ok: true });
  }

  // Picked up in person: a name to hand it to and an email to say it is
  // ready. Every address column stays null — and anything address-like
  // in a hand-made request is dropped, not stored.
  async function saveOfficePickup(): Promise<Response> {
    if (!fullName) return bad('Please enter your name.');
    if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email))
      return bad('Please enter a valid email address.');

    const row = {
      book,
      book_title: titleOf(book),
      delivery: 'office',
      full_name: fullName,
      email,
      note: note || null,
      source
    };
    try {
      const { error } = await alertsDb()
        .from('book_giveaway_claims')
        .insert(row);
      if (error) throw new Error(error.message);
    } catch (err) {
      logError(`[${logTag}] db insert failed`, err, { book, delivery });
      return NextResponse.json(
        {
          ok: false,
          error: "We couldn't save your details right now. Please try again."
        },
        { status: 502 }
      );
    }

    // No address is involved here, so the note stays inline: there is
    // nothing to look up in Supabase for an office pickup, and making
    // someone open it just to read one line would be busywork.
    try {
      const lines = [
        `:books: *${slackHeading}*`,
        `*Book:* ${titleOf(book)}`,
        '*Delivery:* Pick up at the office',
        `*Name:* ${fullName} <${email}>`
      ];
      if (note) lines.push(`*Notes:* ${note}`);
      await postToSlackForms({ text: lines.join('\n'), unfurl_links: false });
    } catch (err) {
      logError(`[${logTag}] slack post failed`, err, { book, delivery });
    }

    return NextResponse.json({ ok: true });
  }
}
