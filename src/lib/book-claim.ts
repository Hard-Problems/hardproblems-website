import { NextResponse } from 'next/server';
import {
  EMAIL_RE,
  MAX_EMAIL_LENGTH,
  clientIp,
  isAllowedOrigin,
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
  /** Env var holding this page's access code. */
  accessCodeEnv: string;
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
    accessCodeEnv,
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
  if (looksLikeBot(request)) {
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

  // Honeypot — real users leave `hp` blank.
  if (typeof rec.hp === 'string' && rec.hp.trim()) {
    return NextResponse.json({ ok: true });
  }

  // The page's own lock, re-checked here. 404 rather than 403: the
  // route gives nothing away that the URL did not already.
  if (!isValidAccessCode(rec.accessCode, accessCodeEnv)) {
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

  if (allowOfficePickup && delivery === 'office') {
    return saveOfficePickup();
  }
  if (allowOfficePickup && delivery !== 'post')
    return bad('Please choose how you would like to get your book.');

  if (!fullName)
    return bad('Please enter the name the parcel should be addressed to.');
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email))
    return bad('Please enter a valid email address.');
  if (!phone) return bad('Please enter a phone number — couriers ask for one.');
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
  if (!city) return bad(`Please enter your ${format.cityLabel.toLowerCase()}.`);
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
    const { error } = await alertsDb().from('book_giveaway_claims').insert(row);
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

  // Slack ping, to the private forms channel. Carries the full address
  // so a book can be posted straight from the message; drop the
  // address lines here if that channel ever widens.
  try {
    const address = [line1, line2, city, region, postcode, country]
      .filter(Boolean)
      .join('\n');
    const lines = [
      `:books: *${slackHeading}*`,
      `*Book:* ${titleOf(book)}`,
      ...(allowOfficePickup ? ['*Delivery:* Post'] : []),
      `*Name:* ${fullName} <${email}>`,
      `*Phone:* ${phone}`,
      `*Address:*\n${address}`
    ];
    if (note) lines.push(`*Notes:* ${note}`);
    await postToSlackForms({ text: lines.join('\n'), unfurl_links: false });
  } catch (err) {
    logError(`[${logTag}] slack post failed`, err, { book, country });
  }

  return NextResponse.json({ ok: true });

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
