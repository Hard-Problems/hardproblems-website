import { GIVEAWAY_BOOKS } from '../../../../lib/address';
import { handleBookClaim } from '../../../../lib/book-claim';

// POST /api/address/claim
//
// Stores a survey book-draw winner's choice and mailing address from
// /address/<code>. All the checking, storing and Slack posting lives in
// lib/book-claim.ts, shared with /api/research/address.

export async function POST(request: Request) {
  return handleBookClaim(request, {
    accessCodeEnv: 'ADDRESS_ACCESS_CODE',
    books: GIVEAWAY_BOOKS,
    source: 'survey-book-draw',
    slackHeading: 'New book-draw claim',
    logTag: 'address/claim'
  });
}
