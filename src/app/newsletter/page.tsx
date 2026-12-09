'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarDays } from 'lucide-react';
import { usePostHog } from 'posthog-js/react';
import Parser from 'rss-parser';
import NewsletterSkeleton from './newsletterSkeleton';
import NewsletterModule from '../../components/NewsletterModule';
import styles from './page.module.scss';

type Newsletter = {
  id: string;
  title: string;
  content: string;
  image: string;
  url: string;
  pubDate: Date;
};

// Stateless, so it does not belong in the component — it was being
// rebuilt on every render.
const parser = new Parser();

type FeedStatus = 'loading' | 'ready' | 'error';

export default function Page() {
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [feedStatus, setFeedStatus] = useState<FeedStatus>('loading');
  const posthog = usePostHog();

  // Runs once. It used to have no dependency array at all, so it fired
  // after every render and leaned on a `loaded` guard to stop itself.
  useEffect(() => {
    let cancelled = false;
    parser
      .parseURL('/api/newsletters')
      .then((feed) => {
        if (cancelled) return;
        setNewsletters(
          feed.items.map((item) => {
            return {
              id: item.guid || '',
              title: item.title || '',
              content: item.content || '',
              image: item.enclosure?.url || '',
              url: item.link || '',
              pubDate: new Date(item.pubDate || '')
            };
          })
        );
        setFeedStatus('ready');
      })
      .catch((err) => {
        if (cancelled) return;
        // Without this the rejection went unhandled and the page sat on
        // its loading skeletons indefinitely. Reported as well as shown:
        // a caught error nobody hears about is how the last silent
        // failure on this site went unnoticed for months.
        posthog?.capture('newsletter_feed_failed', {
          reason: err instanceof Error ? err.message : 'unknown'
        });
        setFeedStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [posthog]);

  const dateFormat: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };

  return (
    <>
      <section className="page-narrow">
        <div className="illustration-home">
          <Image
            src="/images/illustration-newsletter.svg"
            width="80"
            height="80"
            alt="Illustration of a person holding a sign that says NEWS, JOBS, STORIES."
          />
        </div>
        <h1 className="page-lede">
          The email newsletter for designers and technologists who want to work
          on hard problems.
        </h1>

        <ul className={styles.checklist}>
          <li>4-5 emails each month</li>
          <li>No spam</li>
          <li>We will never share emails</li>
          <li>Easy unsubscribe</li>
        </ul>

        <NewsletterModule />

        <h2 className="heading-section space-top-large">Recent newsletters</h2>
        <div className={styles.newsletters}>
          {feedStatus === 'loading' && (
            <>
              <NewsletterSkeleton />
              <NewsletterSkeleton />
              <NewsletterSkeleton />
            </>
          )}

          {feedStatus === 'ready' &&
            newsletters.map((newsletter) => {
              return (
                <div key={newsletter.id} className={styles.newsletter}>
                  <Link
                    href={newsletter.url}
                    target="_blank"
                    className={`${styles.newsletterLink} hover-saturate`}
                  >
                    <div className={styles.newsletterImageWrap}>
                      <Image
                        src={newsletter.image}
                        width="512"
                        height="236"
                        alt={newsletter.title}
                        className={styles.newsletterImage}
                      />
                    </div>
                    <div className={styles.newsletterBody}>
                      <h3 className={styles.newsletterTitle}>
                        {newsletter.title}
                      </h3>
                      <p className={styles.newsletterExcerpt}>
                        {newsletter.content}
                      </p>
                      <span className={styles.newsletterDate}>
                        <CalendarDays
                          className={styles.newsletterDateIcon}
                          aria-hidden="true"
                        />
                        {newsletter.pubDate.toLocaleDateString(
                          'en-GB',
                          dateFormat
                        )}
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
        </div>

        {feedStatus === 'error' && (
          <p className={styles.feedError}>
            We couldn&rsquo;t load the recent issues just now. Every issue is in
            the archive.
          </p>
        )}

        <p className={styles.archive}>
          <a
            href="https://newsletter.hardproblems.com/archive"
            target="_blank"
            rel="noopener noreferrer"
            className="black-button"
          >
            Browse the full archive <span aria-hidden="true">&rarr;</span>
          </a>
        </p>
      </section>
    </>
  );
}
