import { NextResponse } from 'next/server';
import {
  EMAIL_RE,
  MAX_EMAIL_LENGTH,
  clientIp,
  isAllowedOrigin,
  looksLikeBot,
  rateLimit
} from '../../../../lib/alerts/http';
import { isAllowedByRateLimit } from '../../../../lib/alerts/rate-limit';
import { alertsDb } from '../../../../lib/alerts/supabase';
import { postToSlackForms } from '../../../../lib/slack';
import { logError } from '../../../../lib/posthog-server';
import { COUNTRY_NAMES } from '../../../../lib/countries';
import {
  addressFormat,
  GIVEAWAY_BOOK_IDS,
  MAX_LINE,
  MAX_NAME,
  MAX_NOTE,
  MAX_PHONE,
  bookTitle,
  isValidAccessCode
} from '../../../../lib/giveaway';

// POST /api/giveaway/claim
//
// Stores a survey book-draw winner's choice and mailing address from
// /giveaway/<code> in `book_giveaway_claims` (Supabase) and pings the
// private forms channel in Slack. Same origin / bot / rate-limit stack
// as the other public form routes, plus the page's own access code:
// without it this route is a 404, so the form cannot be submitted by
// anyone who was never sent the URL.
//
// A winner who submits twice leaves two rows — the later one is the
// correction. Post to the most recent row per email.

function pick(rec: Record<string, unknown>, key: string): string {
  const v = rec[key];
  return typeof v === 'string' ? v.trim() : '';
}

function bad(error: string) {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

export async function POST(request: Request) {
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
  if (!isValidAccessCode(rec.accessCode)) {
    return NextResponse.json(
      { ok: false, error: 'Not found.' },
      { status: 404 }
    );
  }

  const book = pick(rec, 'book');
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

  if (!GIVEAWAY_BOOK_IDS.includes(book))
    return bad('Please choose which book you would like.');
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
    book_title: bookTitle(book),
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
    source: 'survey-book-draw'
  };

  try {
    const { error } = await alertsDb().from('book_giveaway_claims').insert(row);
    if (error) throw new Error(error.message);
  } catch (err) {
    // No address, name or email in the log line — this route's whole
    // payload is personal data, and logs are the one place it has no
    // reason to be. `book` and `country` are enough to find the run.
    logError('[giveaway/claim] db insert failed', err, { book, country });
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
      ':books: *New book-draw claim*',
      `*Book:* ${bookTitle(book)}`,
      `*Name:* ${fullName} <${email}>`,
      `*Phone:* ${phone}`,
      `*Address:*\n${address}`
    ];
    if (note) lines.push(`*Notes:* ${note}`);
    await postToSlackForms({ text: lines.join('\n'), unfurl_links: false });
  } catch (err) {
    logError('[giveaway/claim] slack post failed', err, { book, country });
  }

  return NextResponse.json({ ok: true });
}
