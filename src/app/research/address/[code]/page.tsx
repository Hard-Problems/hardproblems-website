import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COUNTRY_NAMES } from '../../../../lib/countries';
import { isValidAccessCode } from '../../../../lib/address';
import { BOOKS } from '../../../../lib/research/screening';
import BookClaimForm from '../../../../components/BookClaimForm';

// Where the job-board research participants pick their thank-you book
// (the ones offered on /research/job-board) and tell us where to send
// it. The same form as the survey winners' /address/<code>, with its
// own books, copy and access code.
//
// Hidden the same way: not linked anywhere, left out of the sitemap,
// noindex, and rendered only for the code in RESEARCH_ADDRESS_ACCESS_CODE
// — every other /research/address/* URL 404s. Kept separate from
// ADDRESS_ACCESS_CODE so neither group's link opens the other's form.
//
// Generate a code with:
//   node -e "console.log(require('crypto').randomBytes(16).toString('base64url'))"

type Params = { params: Promise<{ code: string }> };

const ACCESS_CODE_ENV = 'RESEARCH_ADDRESS_ACCESS_CODE';

export const metadata: Metadata = {
  title: 'Choose your book — Hard Problems',
  description:
    'Where participants in the Hard Problems job-board research tell us which thank-you book they would like and where to send it.',
  robots: { index: false, follow: false }
};

// Never prerendered: the code is only known at request time.
export const dynamic = 'force-dynamic';

export default async function Page({ params }: Params) {
  const { code } = await params;
  if (!isValidAccessCode(code, ACCESS_CODE_ENV)) notFound();

  return (
    // `ph-no-capture` keeps PostHog autocapture from recording what is
    // typed into the form — this page collects postal addresses.
    <section className="page-narrow ph-no-capture">
      <BookClaimForm
        accessCode={code}
        books={BOOKS}
        countries={[...COUNTRY_NAMES]}
        endpoint="/api/research/address"
        heading="Thank you for taking part!"
        officePickup
        intro={
          <p>
            Thanks for joining our job-board research session! Your time and
            input are helping us shape the Hard Problems job board. As promised,
            pick the book you&rsquo;d like, and tell us whether to post it or
            keep it for you at the office. Happy reading!
          </p>
        }
      />
    </section>
  );
}
