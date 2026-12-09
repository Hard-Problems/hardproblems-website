import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COUNTRY_NAMES } from '../../../lib/countries';
import { GIVEAWAY_BOOKS, isValidAccessCode } from '../../../lib/address';
import BookClaimForm from '../../../components/BookClaimForm';

// Where the winners of the survey book draw send us a mailing address.
//
// Hidden: not linked anywhere, left out of the sitemap, and noindex so
// search engines drop it even if the link leaks. The address itself is
// the lock — /address/<code> renders only for the code in
// ADDRESS_ACCESS_CODE, and every other /address/* URL 404s, which is
// what a path that was never there looks like too.
//
// /address with no code has no page of its own, so it 404s as well.
//
// The path says "address" rather than "giveaway" on purpose: the URL
// goes out by email to every winner, and giveaway/prize/free wording
// in a link is what spam filters are built to catch. Keep it dull.

type Params = { params: Promise<{ code: string }> };

export const metadata: Metadata = {
  title: 'Claim your book — Hard Problems',
  description:
    'Where the winners of the Hard Problems survey book draw tell us which book they would like and where to send it.',
  robots: { index: false, follow: false }
};

// Never prerendered: the code is only known at request time, and a
// static shell would mean the env var is read at build time instead.
export const dynamic = 'force-dynamic';

export default async function Page({ params }: Params) {
  const { code } = await params;
  if (!isValidAccessCode(code)) notFound();

  return (
    // `ph-no-capture` keeps PostHog autocapture from recording what is
    // typed into the form — this page collects postal addresses.
    <section className="page-narrow ph-no-capture">
      <BookClaimForm
        accessCode={code}
        books={GIVEAWAY_BOOKS}
        countries={[...COUNTRY_NAMES]}
        endpoint="/api/address/claim"
        formName="book-claim-survey"
        heading="You won a book!"
        intro={
          <p>
            You&rsquo;re one of the winners of the Hard Problems survey book
            draw. Congratulations &mdash; and thank you for taking the survey.
            Pick the book you&rsquo;d like and tell us where to send it.
          </p>
        }
      />
    </section>
  );
}
