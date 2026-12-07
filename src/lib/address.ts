// The book giveaway for the winners of the annual survey draw.
//
// A hidden page: not linked anywhere, left out of the sitemap, marked
// noindex, and reachable only at /address/<code>. Winners are sent the
// full URL directly; anyone without it gets a 404, indistinguishable
// from a path that was never there.
//
// SERVER ONLY. The code lives in the ADDRESS_ACCESS_CODE environment
// variable — deliberately not NEXT_PUBLIC_, so it is never in the
// JavaScript sent to browsers, and never in this repository, which is
// public. Unset, or shorter than MIN_CODE_LENGTH, the page is simply
// off and every /address/* URL 404s.
//
// Generate a code with:
//   node -e "console.log(require('crypto').randomBytes(16).toString('base64url'))"
//
// Both the page and /api/address/claim check the same code, so the
// form cannot be submitted by anyone who never had the URL.
//
// ONE code for every claim form, on purpose — the survey winners' page
// and the research participants' page share it, and so should any form
// added later. These are low-security: the worst a leaked link buys is
// a free book, and the real cost of a second code is a second variable
// to set in Vercel and forget. If a form ever guards something that
// matters, give that one its own code rather than splitting them all.

import { timingSafeEqual } from 'crypto';

// Long enough that it cannot be guessed against the rate limit.
const MIN_CODE_LENGTH = 12;

export function isValidAccessCode(code: unknown): boolean {
  const expected = process.env.ADDRESS_ACCESS_CODE ?? '';
  if (expected.length < MIN_CODE_LENGTH) return false;
  if (typeof code !== 'string') return false;
  const a = Buffer.from(code);
  const b = Buffer.from(expected);
  // Constant-time, so response timing does not leak how much of a
  // guess was right.
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * The two books a winner picks between. `url` is each book's official
 * site; covers are the publishers' front covers, saved in
 * public/images/content at 440×680 (the 11:17 both covers share).
 *
 * `id` is what the form posts and what is stored, so a row stays
 * readable if a title is ever reworded.
 */
export const GIVEAWAY_BOOKS = [
  {
    id: 'how-design-makes-the-world',
    title: 'How Design Makes the World',
    author: 'Scott Berkun',
    cover: '/images/content/book-cover-how-design-makes-the-world.jpg',
    url: 'https://designmtw.com/',
    description:
      'Why the phones, forms, cities and highways around us are the way they are — what the people who made them got right, where they let us down, and how to see it everywhere once you know how to look.'
  },
  {
    id: 'why-design-is-hard',
    title: 'Why Design Is Hard',
    author: 'Scott Berkun & Bryan Zug',
    cover: '/images/content/book-cover-why-design-is-hard.jpg',
    url: 'https://scottberkun.com/why-design-is-hard/',
    description:
      'Most design work is really advising people with more power than you. A practical book about the organisational obstacles that block good work, and how to turn the frustration into problems you can actually solve.'
  }
] as const;

/** A book offered on a claim form (/address or /research/address). */
export type ClaimBook = {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly cover: string;
  readonly url: string;
  readonly description: string;
};

// Field limits. The page and the API route share them so the client
// stops an over-long value before it is sent, and the server still
// re-checks on its own.
export const MAX_NAME = 200;
export const MAX_PHONE = 40;
export const MAX_LINE = 300;
export const MAX_NOTE = 1000;

// --- Address shapes ------------------------------------------------
//
// "Address" is not one thing. Germany has no state to ask for, Hong
// Kong has no postal code at all, and a form that demands either will
// either be lied to or abandoned — by a winner we already owe a book.
// So the country comes first on the form and the three fields under it
// take their labels, and their existence, from this table.
//
// `null` means the country has no such field: it is not rendered, and
// anything already typed into it is cleared when the country changes.
// Anything not listed falls back to DEFAULT_ADDRESS_FORMAT, which asks
// for all three and requires none of them — the safe shape for a
// country whose conventions we have not checked.
//
// The form and /api/address/claim both read this, so what the page
// asks for and what the server insists on cannot drift apart.

export type AddressFieldSpec = { label: string; required: boolean };

export type AddressFormat = {
  cityLabel: string;
  region: AddressFieldSpec | null;
  postcode: AddressFieldSpec | null;
};

export const DEFAULT_ADDRESS_FORMAT: AddressFormat = {
  cityLabel: 'City or town',
  region: { label: 'State, province or region', required: false },
  postcode: { label: 'Postal code', required: false }
};

const ADDRESS_FORMATS: Record<string, AddressFormat> = {
  // Anglophone, state-based.
  'United States': {
    cityLabel: 'City',
    region: { label: 'State', required: true },
    postcode: { label: 'ZIP code', required: true }
  },
  Canada: {
    cityLabel: 'City',
    region: { label: 'Province or territory', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  Australia: {
    cityLabel: 'Suburb or city',
    region: { label: 'State or territory', required: true },
    postcode: { label: 'Postcode', required: true }
  },
  'New Zealand': {
    cityLabel: 'Town or city',
    region: { label: 'Region', required: false },
    postcode: { label: 'Postcode', required: true }
  },
  'United Kingdom': {
    cityLabel: 'Town or city',
    region: { label: 'County', required: false },
    postcode: { label: 'Postcode', required: true }
  },
  Ireland: {
    cityLabel: 'Town or city',
    region: { label: 'County', required: false },
    // Eircodes exist but are still not universally quoted.
    postcode: { label: 'Eircode', required: false }
  },

  // Europe: addressed by postal code and city, with no administrative
  // area a sender would ever write on an envelope.
  Germany: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Austria: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Switzerland: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  France: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Belgium: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Netherlands: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Denmark: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Norway: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Sweden: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Finland: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Poland: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Czechia: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Portugal: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Spain: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  Italy: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: true }
  },

  // Asia.
  India: {
    cityLabel: 'City',
    region: { label: 'State', required: true },
    postcode: { label: 'PIN code', required: true }
  },
  Japan: {
    cityLabel: 'City, ward or town',
    region: { label: 'Prefecture', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  China: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  'South Korea': {
    cityLabel: 'City',
    region: { label: 'Province or metropolitan city', required: false },
    postcode: { label: 'Postal code', required: true }
  },
  Singapore: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },
  Indonesia: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  Philippines: {
    cityLabel: 'City or municipality',
    region: { label: 'Province', required: true },
    postcode: { label: 'ZIP code', required: true }
  },
  Pakistan: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: false }
  },
  Bangladesh: {
    cityLabel: 'City',
    region: { label: 'District', required: true },
    postcode: { label: 'Postal code', required: true }
  },

  // Latin America.
  Brazil: {
    cityLabel: 'City',
    region: { label: 'State', required: true },
    postcode: { label: 'CEP', required: true }
  },
  Mexico: {
    cityLabel: 'City',
    region: { label: 'State', required: true },
    postcode: { label: 'Postal code', required: true }
  },
  Argentina: {
    cityLabel: 'City',
    region: { label: 'Province', required: true },
    postcode: { label: 'Postal code', required: true }
  },

  // Africa and the Middle East.
  'South Africa': {
    cityLabel: 'City',
    region: { label: 'Province', required: false },
    postcode: { label: 'Postal code', required: true }
  },
  Nigeria: {
    cityLabel: 'City',
    region: { label: 'State', required: true },
    postcode: { label: 'Postal code', required: false }
  },
  Kenya: {
    cityLabel: 'City',
    region: { label: 'County', required: false },
    postcode: { label: 'Postal code', required: false }
  },
  Israel: {
    cityLabel: 'City',
    region: null,
    postcode: { label: 'Postal code', required: true }
  },

  // No postal code system in general use.
  'Hong Kong': {
    cityLabel: 'District',
    region: { label: 'Area', required: false },
    postcode: null
  },
  'United Arab Emirates': {
    cityLabel: 'City',
    region: { label: 'Emirate', required: false },
    postcode: null
  },
  Qatar: { cityLabel: 'City', region: null, postcode: null },
  Panama: {
    cityLabel: 'City',
    region: { label: 'Province', required: false },
    postcode: null
  }
};

/** The address shape for a country, or the permissive default. */
export function addressFormat(country: string): AddressFormat {
  return ADDRESS_FORMATS[country] ?? DEFAULT_ADDRESS_FORMAT;
}
