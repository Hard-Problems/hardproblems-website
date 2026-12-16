import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import type { Article } from '../../../lib/articles';
import { getAuthorByName, authorInternalUrl } from '../../../lib/authors';
import { titleAsText } from '../../../lib/articleTitle';
import styles from './ReportHero.module.scss';

// The annual report's cover: a full-bleed dark panel that runs up
// behind the masthead, with the artwork bleeding off the bottom-right.
//
// The dark area above this element is painted by the <body>, not here —
// see `body:has(.report-dark-hero)` in globals.css. That rule also
// flips the tagline, nav and newsletter form to their light-on-dark
// treatment. The marker class below is what switches all of it on, so
// it has to stay a plain global class rather than a CSS-module hash.
export default function ReportHero({ article }: { article: Article }) {
  const hero = article.hero;
  if (!hero) return null;

  const published = article.publishedAt
    ? new Date(`${article.publishedAt}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
      })
    : '';

  const names = article.authors.map((author, i) => {
    const profile = getAuthorByName(author.name);
    const last = i === article.authors.length - 1;
    const sep = i === 0 ? '' : last ? ' and ' : ', ';
    return (
      <span key={author.name}>
        {sep}
        {profile ? (
          <Link
            href={authorInternalUrl(profile.slug)}
            className={styles.authorLink}
          >
            {author.name}
          </Link>
        ) : (
          author.name
        )}
      </span>
    );
  });

  // Art direction, not just resizing: the phone gets a different picture.
  // <picture> + media sources is the only way the browser fetches just one
  // of them — two <Image>s with a CSS display toggle would download both.
  // getImageProps still runs each through the image optimiser.
  const mobileArt =
    hero.image && hero.imageMobile
      ? getImageProps({
          src: hero.imageMobile,
          alt: hero.imageAlt ?? '',
          width: 1664,
          height: 918,
          sizes: '100vw'
        }).props
      : null;

  return (
    <section className={`${styles.hero} report-dark-hero`}>
      <div
        className={`${styles.inner} ${hero.image ? '' : styles.innerTextOnly}`}
      >
        <div className={styles.text}>
          {article.publishedAt && (
            <p className={styles.date}>
              <time dateTime={article.publishedAt}>{published}</time>
              {hero.pdf && (
                <>
                  <span className={styles.dateSep} aria-hidden="true">
                    {' '}
                    &mdash;{' '}
                  </span>
                  <Link href={hero.pdf} className={styles.pdf}>
                    {hero.pdfLabel ?? 'Download as PDF'}
                  </Link>
                </>
              )}
            </p>
          )}

          {/* Decorative: the masthead directly above already names the
              site, so repeating it to a screen reader is noise. */}
          <p className={styles.wordmark} aria-hidden="true">
            Hard Problems<span className={styles.period}>.</span>
          </p>

          {/* The cover line is what people see; the real title is what
              the page is about. Both live in the h1 so the document
              outline, the search result and the reading order all get
              the full thing. */}
          <h1 className={styles.title} id="what-we-want-from-work-in-2026">
            <span aria-hidden="true">{hero.title}</span>
            <span className="sr-only">{titleAsText(article.title)}</span>
          </h1>

          {/* The same sentence that feeds the page's meta description,
              so the cover and the search result never drift apart. */}
          {article.excerpt && (
            <p className={styles.subtitle}>{article.excerpt}</p>
          )}

          {article.authors.length > 0 && (
            <p className={styles.byline}>By {names}</p>
          )}
        </div>

        {hero.image && (
          <div className={styles.art}>
            <picture>
              {mobileArt && (
                <source
                  media="(max-width: 860px)"
                  srcSet={mobileArt.srcSet}
                  sizes={mobileArt.sizes}
                  width={1664}
                  height={918}
                />
              )}
              <Image
                src={hero.image}
                alt={hero.imageAlt ?? ''}
                width={2000}
                height={1825}
                // Above the fold on the page's most-shared URL, so it
                // should never wait behind the lazy-loading queue.
                priority
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </picture>
          </div>
        )}
      </div>
    </section>
  );
}
