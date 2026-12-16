'use client';

import { useState } from 'react';
import { CAREER_QUOTES } from './careerQuotesData';
import { usePageSize } from './usePageSize';
import styles from './CareerQuotes.module.scss';

const PAGE = 20;
const PAGE_MOBILE = 5;
// Every "load more" after the first opens a big block rather than
// another small page: with 204 answers, stepping a page at a time meant
// a dozen-plus presses to reach the end. The first view stays bounded so
// the wall doesn't bury the article.
const LOAD_MORE = 100;

// The prompt each respondent actually saw above the box they typed into.
// The survey asked "{Subject} in 2026 feels like…", where {Subject} came
// from the role they picked — see `roleTerms` and `roleSubjects` in
// src/lib/survey/2026.ts. Several design roles share the single term
// "design", so most people were asked the same question; anyone who
// picked "Other…" and typed their own title fell through to "my career".
// Keyed on the role strings in careerQuotesData.ts, which are the survey
// labels tidied up ("Digital Product Designer" became "Product
// Designer", "Content Designer/Writer" became "Writer").
const SUBJECT: Record<string, string> = {
  'Product Designer': 'Design',
  'UX Designer': 'Design',
  'UI Designer': 'Design',
  'Graphic Designer': 'Design',
  'Brand Designer': 'Design',
  'Design Manager': 'Design',
  'Industrial Designer': 'Design',
  Illustrator: 'Illustration',
  'Motion Designer': 'Motion design',
  'Service Designer': 'Service design',
  'User Researcher': 'User research',
  Writer: 'Writing',
  'Product Manager': 'Product management',
  Founder: 'Being a founder'
};

function promptFor(role: string): string {
  return `${SUBJECT[role] ?? 'My career'} in 2026 feels like…`;
}

// The survey's "My career in 2026 feels like…" answers, laid out as a
// brick wall of cards. The answers are wildly different lengths — some
// are six words, some are four lines — so the layout is CSS multi-column
// rather than a grid: each card keeps its natural height and the columns
// fill from the top, with no gaps between cards of different sizes.
//
// Reading order follows the DOM (card 1, 2, 3…), which runs down the
// first column and then down the second. That is the usual trade with a
// column layout, and it is the right one here: these are independent
// quotes, so a reader can enter the wall anywhere.
export default function CareerQuotes() {
  const page = usePageSize(PAGE, PAGE_MOBILE);
  // Counts the extra cards the reader has opened, on top of whatever
  // the current breakpoint shows first. Keeping the opening page
  // separate means switching breakpoint mid-read rescales that first
  // block instead of stranding them on a count from the other layout,
  // while everything they have opened since stays open.
  const [opened, setOpened] = useState(0);
  const shown = Math.min(page + opened, CAREER_QUOTES.length);
  const visible = CAREER_QUOTES.slice(0, shown);
  const left = CAREER_QUOTES.length - shown;
  const next = Math.min(LOAD_MORE, left);

  return (
    <div className={styles.wrap}>
      <div className={styles.wall}>
        {visible.map((q) => (
          <figure key={q.quote} className={styles.card}>
            <p className={styles.prompt}>{promptFor(q.role)}</p>
            <blockquote className={styles.quote}>{q.quote}</blockquote>
            {q.translation && (
              <p className={styles.translation}>{q.translation}</p>
            )}
            <figcaption className={styles.meta}>
              {/* The flag now stands in for the country name, so it
                  carries the name itself: `title` for the hover tooltip,
                  and role/aria-label so it is announced rather than
                  skipped — an unlabelled emoji reads as nothing useful. */}
              <span
                className={styles.country}
                role="img"
                aria-label={q.country}
                title={q.country}
              >
                {q.flag}
              </span>
              {/* A few people used the role question's "Other" box for
                  something that isn't a role. Those are blanked in the
                  data, so drop the separator too rather than leaving the
                  brick opening on a stray comma. */}
              {q.role && (
                <>
                  <span>{q.role}</span>
                  <span className={styles.comma} aria-hidden="true">
                    ,
                  </span>
                </>
              )}
              <span>{q.experience}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {left > 0 ? (
        <div className={styles.more}>
          <button
            type="button"
            className={styles.moreButton}
            onClick={() => setOpened((n) => n + next)}
          >
            Load {next} more quotes
          </button>
          <p className={styles.count}>
            Showing {shown} of {CAREER_QUOTES.length}
          </p>
        </div>
      ) : (
        <p className={styles.count}>
          All {CAREER_QUOTES.length} answers we picked out.
        </p>
      )}
    </div>
  );
}
