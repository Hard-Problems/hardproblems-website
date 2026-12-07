import { BOOKS } from '../../../../lib/research/screening';
import { handleBookClaim } from '../../../../lib/book-claim';

// POST /api/research/address
//
// Stores a job-board research participant's thank-you book choice and
// mailing address from /research/address/<code>, in the same table as
// the survey book draw (source 'job-board-research'). All the checking,
// storing and Slack posting lives in lib/book-claim.ts.

export async function POST(request: Request) {
  return handleBookClaim(request, {
    accessCodeEnv: 'RESEARCH_ADDRESS_ACCESS_CODE',
    books: BOOKS,
    source: 'job-board-research',
    slackHeading: 'New research thank-you book claim',
    logTag: 'research/address',
    allowOfficePickup: true
  });
}
