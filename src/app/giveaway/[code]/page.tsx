import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COUNTRY_NAMES } from '../../../lib/countries';
import { GIVEAWAY_BOOKS, isValidAccessCode } from '../../../lib/giveaway';
import ClaimForm from './ClaimForm';

// Where the winners of the survey book draw send us a mailing address.
//
// Hidden: not linked anywhere, left out of the sitemap, and noindex so
// search engines drop it even if the link leaks. The address itself is
// the lock — /giveaway/<code> renders only for the code in
// GIVEAWAY_ACCESS_CODE, and every other /giveaway/* URL 404s, which is
// what a path that was never there looks like too.
//
// /giveaway with no code has no page of its own, so it 404s as well.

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
      <ClaimForm
        accessCode={code}
        books={GIVEAWAY_BOOKS}
        countries={[...COUNTRY_NAMES]}
      />
    </section>
  );
}
