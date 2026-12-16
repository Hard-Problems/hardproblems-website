import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import markdownItAttrs from 'markdown-it-attrs';
import { getAuthorByName } from './authors';

// All articles live as Markdown files under content/articles/. Adding a new
// file there is the entire workflow for publishing an article — the file
// system is the CMS.
const ARTICLES_DIR = path.join(process.cwd(), 'content/articles');
const TEAM_IMAGE_DIR = path.join(process.cwd(), 'public/images/team');

// Returns the public path to an author's headshot (jpg or png) when one
// exists in /public/images/team, otherwise null. Used by the article-page
// byline to show a small avatar next to the author's name.
export function getAuthorImage(authorSlug: string | undefined): string | null {
  if (!authorSlug) return null;
  for (const ext of ['jpg', 'png']) {
    const file = `${authorSlug}.${ext}`;
    if (fs.existsSync(path.join(TEAM_IMAGE_DIR, file))) {
      return `/images/team/${file}`;
    }
  }
  return null;
}

// Reads the optional `hero:` block. Anything missing its style, title
// or image is ignored rather than half-rendered — a cover with no
// artwork is worse than no cover.
function parseHero(data: Record<string, unknown>): ArticleHero | undefined {
  const h = data.hero;
  if (!h || typeof h !== 'object') return undefined;
  const o = h as Record<string, unknown>;
  const str = (k: string) => (typeof o[k] === 'string' ? (o[k] as string) : '');
  if (o.style !== 'dark' || !str('title')) return undefined;
  return {
    style: 'dark',
    title: str('title'),
    image: str('image') || undefined,
    imageMobile: str('imageMobile') || undefined,
    imageAlt: str('imageAlt') || undefined,
    pdf: str('pdf') || undefined,
    pdfLabel: str('pdfLabel') || undefined
  };
}

// Reads the byline out of an article's frontmatter. Two shapes are
// supported:
//
//   authors:                  # preferred — one name or several
//     - 'Daniel Burka'
//     - 'Kane Lincoln'
//
//   author: 'Daniel Burka'    # legacy single-author form
//   authorSlug: 'daniel-burka'
//
// Slugs are resolved from the AUTHORS registry by name, so a byline
// cannot drift from the profile page it links to. A name with no
// registry entry still appears on the byline — it simply gets no avatar
// and no link, which is what the single-author form already did.
function parseAuthors(data: Record<string, unknown>): ArticleAuthor[] {
  const listed = Array.isArray(data.authors);
  const names: string[] = listed
    ? (data.authors as unknown[]).filter(
        (n): n is string => typeof n === 'string'
      )
    : typeof data.author === 'string'
      ? [data.author]
      : [];

  // Only the legacy form carries a hand-written slug, and only for its
  // one author. Everything else resolves by name.
  const legacySlug =
    !listed && typeof data.authorSlug === 'string'
      ? data.authorSlug
      : undefined;

  return names
    .map((n) => n.trim())
    .filter(Boolean)
    .map((name) => ({
      name,
      slug: getAuthorByName(name)?.slug ?? legacySlug
    }));
}

// markdown-it-attrs gives us the Pandoc-style `{#id .class key=val}` syntax
// that the source articles use for heading anchors, paragraph classes, and
// image classes (e.g. `{.float-right}` on inline cover images).
const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
}).use(markdownItAttrs);

// Defense-in-depth for markdown rendering. Source articles live in the
// repo and are fully trusted today, but running the rendered HTML
// through a strict allowlist means an accidentally-added <script> or
// on* handler in a markdown file (or a future CMS ingestion path) can't
// execute in a reader's browser.
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    ...sanitizeHtml.defaults.allowedTags,
    'img',
    'figure',
    'figcaption',
    'video',
    // <picture> + <source media> lets one figure ship a different
    // crop to narrow and wide screens without downloading both.
    'picture',
    'source',
    'iframe',
    'span',
    'del',
    'sub',
    'sup',
    // Inline SVG, for Lucide icons used in article content (e.g. the
    // fact table at the top of the Resolve to Save Lives interview).
    // Deliberately a narrow geometry-only subset: no <script>,
    // <foreignObject>, <use>, <image> or animation elements, which are
    // the tags that make inline SVG an XSS vector.
    'svg',
    'path',
    'circle',
    'rect',
    'line',
    'polyline',
    'polygon',
    'ellipse',
    'g'
  ],
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    // NB: sanitize-html treats a tag-specific list as REPLACING the '*'
    // wildcard for that tag. Anything we want on <a>, <img>, etc. must
    // be listed here explicitly — including `class`, which our styles
    // (e.g. `.article-image-link { display: inline-block }`) depend on.
    '*': ['class', 'id', 'aria-hidden'],
    // SVG presentation + geometry only. `style` is NOT allowed — icon
    // sizing lives in article.module.scss under `.lucide-inline` so that
    // article content can't inject arbitrary inline CSS.
    svg: [
      'xmlns',
      'viewbox',
      'viewBox',
      'fill',
      'stroke',
      'stroke-width',
      'stroke-linecap',
      'stroke-linejoin',
      'width',
      'height',
      'class',
      'aria-hidden',
      'role',
      'focusable'
    ],
    path: [
      'd',
      'fill',
      'stroke',
      'stroke-width',
      'stroke-linecap',
      'stroke-linejoin'
    ],
    circle: ['cx', 'cy', 'r', 'fill', 'stroke', 'stroke-width'],
    rect: [
      'x',
      'y',
      'width',
      'height',
      'rx',
      'ry',
      'fill',
      'stroke',
      'stroke-width'
    ],
    line: ['x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width', 'stroke-linecap'],
    polyline: ['points', 'fill', 'stroke', 'stroke-width'],
    polygon: ['points', 'fill', 'stroke', 'stroke-width'],
    ellipse: ['cx', 'cy', 'rx', 'ry', 'fill', 'stroke', 'stroke-width'],
    g: ['fill', 'stroke', 'stroke-width', 'transform'],
    a: ['href', 'name', 'target', 'rel', 'class', 'id'],
    img: [
      'src',
      'alt',
      'width',
      'height',
      'loading',
      'srcset',
      'sizes',
      'class',
      'id'
    ],
    video: [
      'src',
      'poster',
      'autoplay',
      'loop',
      'muted',
      'playsinline',
      'preload',
      'controls',
      'width',
      'height',
      'class',
      'id'
    ],
    source: ['src', 'srcset', 'media', 'sizes', 'type'],
    iframe: [
      'src',
      'width',
      'height',
      'title',
      'allow',
      'allowfullscreen',
      'loading',
      'referrerpolicy',
      'style',
      'class',
      'id'
    ],
    div: ['class', 'id'],
    span: ['class', 'id']
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesAppliedToAttributes: ['href', 'src', 'poster'],
  // Only permit iframes from known-embed sources we actually use in
  // articles (YouTube nocookie for videos, Google Maps for the
  // coworking location). Anything else gets stripped.
  allowedIframeHostnames: [
    'www.youtube.com',
    'www.youtube-nocookie.com',
    'www.google.com',
    'maps.google.com'
  ],
  // Enforce link hygiene — external links get target=_blank +
  // rel="noopener noreferrer" so opened tabs can't reach back into
  // our page context.
  transformTags: {
    a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }, true)
  }
};

// `unlisted` behaves like `published` for direct visits but is never
// enumerated: it stays out of the homepage, every listing, the sitemap
// and the feeds. Use it for pages that should be shareable by link
// only. Contrast with a `published` article carrying a FUTURE
// `publishedAt`, which is also unlisted but flips to listed on its own
// once the date arrives — `unlisted` never does.
export type ArticleStatus = 'draft' | 'review' | 'published' | 'unlisted';

// An article that opens with a full-bleed cover instead of the usual
// kicker-and-headline. Set in frontmatter under `hero:`; absent on
// every ordinary article, which is what keeps this opt-in.
//
// `title` is the display line on the cover ("2026 report") and is NOT
// the article's title — the real one still lives in `title` and is
// what the <h1> announces to a screen reader and to Google.
export type ArticleHero = {
  style: 'dark';
  title: string;
  // Optional: a cover can be type-only.
  image?: string;
  // Art-directed alternative for phones: the desktop cover is a tall
  // composition that loses its detail at 375px wide.
  imageMobile?: string;
  imageAlt?: string;
  // Optional download offered in the cover's top corner.
  pdf?: string;
  pdfLabel?: string;
};

// One name on an article's byline. `slug` is set when the name matches
// an entry in the AUTHORS registry, and is what gives that author an
// avatar and a link to /authors/<slug>.
export type ArticleAuthor = {
  name: string;
  slug?: string;
};

// One tab in a tabbed graphic. `width`/`height` are the image's real
// pixel dimensions — they let the browser reserve the right box before
// the file loads, so switching tabs never shifts the page.
export type ArticleTab = {
  label: string;
  image: string;
  alt?: string;
  width?: number;
  height?: number;
};

// A set of tabbed graphics, rendered by <ArticleTabs> wherever the
// markdown body contains the matching empty marker div:
//
//   tabSets:
//     - slot: 'tabs-burnout'
//       tabs:
//         - label: 'By region'
//           image: '/images/content/report-2026-burnout-region.jpg'
//           alt: 'Burnout rates by region'
//
//   ...and in the body:  <div id="tabs-burnout"></div>
//
// Keeping the tab data in frontmatter rather than in the body means the
// markup never has to survive the HTML sanitiser, and the labels and
// image paths stay structured instead of being scraped back out of HTML.
export type ArticleTabSet = {
  slot: string;
  tabs: ArticleTab[];
};

function parseTabSets(data: Record<string, unknown>): ArticleTabSet[] {
  if (!Array.isArray(data.tabSets)) return [];
  return (data.tabSets as unknown[])
    .map((set): ArticleTabSet | null => {
      if (!set || typeof set !== 'object') return null;
      const s = set as Record<string, unknown>;
      if (typeof s.slot !== 'string' || !s.slot.trim()) return null;
      if (!Array.isArray(s.tabs)) return null;
      const tabs = (s.tabs as unknown[])
        .map((tab): ArticleTab | null => {
          if (!tab || typeof tab !== 'object') return null;
          const x = tab as Record<string, unknown>;
          if (typeof x.label !== 'string' || typeof x.image !== 'string') {
            return null;
          }
          return {
            label: x.label,
            image: x.image,
            alt: typeof x.alt === 'string' ? x.alt : '',
            width: typeof x.width === 'number' ? x.width : undefined,
            height: typeof x.height === 'number' ? x.height : undefined
          };
        })
        .filter((x): x is ArticleTab => x !== null);
      return tabs.length ? { slot: s.slot.trim(), tabs } : null;
    })
    .filter((x): x is ArticleTabSet => x !== null);
}

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  // Every name on the byline, in the order they should be credited.
  authors: ArticleAuthor[];
  // The first author. Kept because plenty of callers only ever want a
  // single name, and because it is what the legacy `author` frontmatter
  // field has always meant.
  author: string;
  authorSlug?: string;
  publishedAt: string; // ISO date string (YYYY-MM-DD)
  updatedAt: string;
  // Optional auto-removal date (YYYY-MM-DD). When set, the article is
  // hidden from all listings AND its canonical URL 404s starting the
  // day AFTER `expiresAt` — visible ALL day on the expiry date UTC,
  // gone at midnight UTC the next day. Same one-day grace pattern as
  // the jobs sheet's Column T. Used for time-limited posts like job
  // openings with a hard application deadline.
  expiresAt?: string;
  status: ArticleStatus;
  articleType: string; // e.g. "Article", "Book Review", "Podcast"
  topics: string[];
  organizations: string[];
  people: string[];
  readingTime: number; // minutes
  featured: boolean;
  image?: string; // path under /public, used as thumbnail + OG image
  imageAlt?: string;
  // Optional looping video shown in the listing thumbnail box. `image`
  // is still used as the poster/fallback and as the OG/social image.
  thumbnailVideo?: string; // path under /public (mp4); webm sibling auto-used
  thumbnailVideoWebm?: string;
  hero?: ArticleHero;
  seoTitle?: string;
  seoDescription?: string;
  // Overrides `seoDescription` for the OpenGraph/Twitter card only.
  // Search results and a shared link want different lengths: Google
  // cuts a description off around 155 characters, while a social card
  // has room but is read at a glance. Left unset, both use
  // `seoDescription`, which is how every other article behaves.
  ogDescription?: string;
  canonicalUrl?: string;
  // Tabbed graphics keyed by the marker div they replace in the body.
  tabSets: ArticleTabSet[];
  // Render the body as a Q&A: every <h2> becomes a question with a "Q"
  // marker, and the content up to the next <h2> becomes its answer with
  // a single "A" marker. Opt-in per article — see wrapQaSections().
  qa?: boolean;
  // Raw markdown body — useful for excerpt extraction or RSS feeds later.
  content: string;
  // Rendered HTML body, ready to be dangerouslySetInnerHTML'd.
  contentHtml: string;
};

// Wrap standalone <img> tags in an anchor that opens the source file
// in a new tab, so readers can view the full-resolution image. Skip
// images that are:
//   1. Already inside an <a>...</a> (the markdown author gave them a
//      specific link), or
//   2. Tagged with `.float-right` — inline aside images (portraits,
//      small illustrations) where click-to-enlarge would be off-tone.
// We walk tag-by-tag with a running anchor-depth counter so nested
// anchors and text between tags are handled correctly.
// Restructure an interview into Q&A blocks: each <h2> becomes the
// question and everything up to the next <h2> becomes its answer,
// wrapped so CSS can hang a "Q" and an "A" marker in a left gutter
// (see `.qa` in article.module.scss).
//
// Opt in per article with `qa: true` in the frontmatter — the format
// suits interviews but not every article, so it is never automatic.
//
// Content BEFORE the first <h2> (the H1, the intro, any fact table) is
// passed through untouched, so the byline split and the standfirst keep
// working. Answers keep whatever they contain — paragraphs, lists,
// images, note banners — because the slice is verbatim.
function wrapQaSections(html: string): string {
  const headings = [...html.matchAll(/<h2\b[^>]*>[\s\S]*?<\/h2>/gi)];
  if (headings.length === 0) return html;

  let out = html.slice(0, headings[0].index);
  headings.forEach((h, i) => {
    const answerStart = (h.index ?? 0) + h[0].length;
    const answerEnd =
      i + 1 < headings.length
        ? (headings[i + 1].index ?? html.length)
        : html.length;
    const answer = html.slice(answerStart, answerEnd);
    out += `<div class="qa">${h[0]}<div class="qa-answer">${answer}</div></div>`;
  });
  return out;
}

function wrapImagesInLinks(html: string): string {
  const tagRe = /<(\/?)(a|picture|img)\b([^>]*)>/gi;
  let result = '';
  let lastIndex = 0;
  let anchorDepth = 0;
  let pictureDepth = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(html)) !== null) {
    result += html.slice(lastIndex, m.index);
    const [full, slash, tagName, attrs] = m;
    const name = tagName.toLowerCase();
    if (name === 'a' || name === 'picture') {
      const depth = name === 'a' ? anchorDepth : pictureDepth;
      const next = slash === '/' ? Math.max(0, depth - 1) : depth + 1;
      if (name === 'a') anchorDepth = next;
      else pictureDepth = next;
      result += full;
    } else {
      const isFloatRight =
        /class\s*=\s*["'][^"']*\bfloat-right\b[^"']*["']/i.test(attrs);
      // Decorative squiggle between sections — nothing to enlarge, and
      // a link round it would be a tab-stop to nowhere.
      const isDivider =
        /class\s*=\s*["'][^"']*\barticle-divider\b[^"']*["']/i.test(attrs);
      const srcMatch = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
      if (
        anchorDepth > 0 ||
        pictureDepth > 0 ||
        isFloatRight ||
        isDivider ||
        !srcMatch
      ) {
        result += full;
      } else {
        result += `<a href="${srcMatch[1]}" target="_blank" rel="noopener noreferrer" class="article-image-link">${full}</a>`;
      }
    }
    lastIndex = m.index + full.length;
  }
  result += html.slice(lastIndex);
  return result;
}

function listArticleFiles(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.markdown'));
}

function readArticleFile(filename: string): Article | null {
  const filePath = path.join(ARTICLES_DIR, filename);
  if (!fs.existsSync(filePath)) return null;
  const slug = filename.replace(/\.(md|markdown)$/, '');
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  const data = parsed.data as Partial<Article>;
  const content = parsed.content;
  // `qa: true` renders the article as a Q&A — see wrapQaSections().
  // Applied AFTER sanitising so the wrapper divs and their classes are
  // ours and cannot be injected from article markdown.
  const authors = parseAuthors(data);
  const isQa = data.qa === true;
  const rendered = sanitizeHtml(
    wrapImagesInLinks(md.render(content)),
    SANITIZE_OPTIONS
  );
  const contentHtml = isQa ? wrapQaSections(rendered) : rendered;

  return {
    slug: typeof data.slug === 'string' && data.slug ? data.slug : slug,
    title: data.title ?? slug,
    excerpt: data.excerpt ?? '',
    authors,
    author: authors[0]?.name ?? '',
    authorSlug: authors[0]?.slug,
    publishedAt: data.publishedAt ?? '',
    updatedAt: data.updatedAt ?? data.publishedAt ?? '',
    expiresAt: data.expiresAt,
    status: (data.status as ArticleStatus) ?? 'draft',
    articleType: data.articleType ?? 'Article',
    topics: Array.isArray(data.topics) ? data.topics : [],
    organizations: Array.isArray(data.organizations) ? data.organizations : [],
    people: Array.isArray(data.people) ? data.people : [],
    readingTime:
      typeof data.readingTime === 'number'
        ? data.readingTime
        : estimateReadingTime(content),
    featured: data.featured === true,
    image: data.image,
    imageAlt: data.imageAlt,
    thumbnailVideo: data.thumbnailVideo,
    thumbnailVideoWebm: data.thumbnailVideoWebm,
    hero: parseHero(data),
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    ogDescription: data.ogDescription,
    canonicalUrl: data.canonicalUrl,
    tabSets: parseTabSets(data as Record<string, unknown>),
    qa: isQa,
    content,
    contentHtml
  };
}

// ~250 words/minute average reading speed, rounded up to whole minutes.
function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 250));
}

// True if the article should appear in PUBLIC LISTINGS right now:
// status is `published` AND its `publishedAt` date (if set) is on or
// before today in UTC.
//
// An article with a future `publishedAt` is "scheduled": it stays out
// of every listing (homepage, category pages, feeds, sitemap) AND out
// of any future search index / results, but its canonical
// `/articles/<slug>` URL still serves the article — so a direct link
// (from an author preview, an early recipient, a scheduled tweet)
// continues to work. Once the date arrives, ISR revalidation on the
// listing pages surfaces it automatically.
//
// Use this in every code path that enumerates articles for display or
// discovery (getAllArticles, sitemap, RSS, any future search).
// Do NOT use it for direct-slug rendering — that path only checks
// `status === 'published'`.
//
// Missing / unparseable `publishedAt` is treated as "always visible"
// so authors don't have to backfill a date on legacy content.
// True if the canonical /articles/<slug> URL should serve this article.
// Deliberately broader than isArticleLiveNow(): `unlisted` articles are
// served here but excluded from every listing. Use this for direct-slug
// rendering; use isArticleLiveNow() for anything that ENUMERATES
// articles.
export function isViewableAtPermalink(status: ArticleStatus): boolean {
  return status === 'published' || status === 'unlisted';
}

export function isArticleLiveNow(article: Article): boolean {
  // `unlisted` is excluded here by design — that is the whole point of
  // the status. Only `published` is ever enumerated.
  if (article.status !== 'published') return false;
  const now = new Date();
  const todayUTC = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  // Optional auto-removal: article disappears the day AFTER
  // `expiresAt`. Mirrors the jobs-sheet Column T expiry pattern in
  // fetchJobs.ts — strictly less than, so a 2026-09-15 expiry stays
  // visible ALL of Sept 15 UTC and drops at midnight UTC on Sept 16.
  const expiryRaw = (article.expiresAt || '').trim();
  if (expiryRaw) {
    const expiryMs = Date.parse(expiryRaw);
    if (!Number.isNaN(expiryMs)) {
      const e = new Date(expiryMs);
      const expiryUTC = Date.UTC(
        e.getUTCFullYear(),
        e.getUTCMonth(),
        e.getUTCDate()
      );
      if (expiryUTC < todayUTC) return false;
    }
  }
  const raw = (article.publishedAt || '').trim();
  if (!raw) return true;
  const publishMs = Date.parse(raw);
  if (Number.isNaN(publishMs)) return true;
  return publishMs <= todayUTC;
}

// Returns all published articles, newest-first. Drafts, in-review items,
// and articles with a future publication date are all excluded here so
// they never leak into the public site. `getArticleBySlug` still returns
// them so authors can preview during local dev via the page component's
// dev-only escape hatch.
export function getAllArticles(): Article[] {
  const articles = listArticleFiles()
    .map(readArticleFile)
    .filter((a): a is Article => a !== null)
    .filter(isArticleLiveNow);

  return articles.sort((a, b) =>
    (b.publishedAt || '').localeCompare(a.publishedAt || '')
  );
}

export function getArticleBySlug(slug: string): Article | null {
  // Look up by frontmatter `slug` first (canonical), falling back to the
  // filename. Allows the file on disk to be renamed without breaking URLs.
  for (const file of listArticleFiles()) {
    const article = readArticleFile(file);
    if (!article) continue;
    if (article.slug === slug) return article;
  }
  return null;
}

// Turn a topic slug (kebab-case, lower) into the display form: dashes →
// spaces, first letter capitalized, rest lower-case. So "social-impact"
// becomes "Social impact" and "ai" becomes "Ai".
export function topicDisplay(topic: string): string {
  const spaced = topic.replace(/-/g, ' ').trim();
  if (!spaced) return '';
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
}

// Convert an article-type label (e.g. "Book Review") to a URL slug
// ("book-review"). Used by the breadcrumb link and the /articles/type/
// route handler.
export function articleTypeSlug(type: string): string {
  return type.trim().toLowerCase().replace(/\s+/g, '-');
}

// Naive pluralisation good enough for the article-type labels we use
// (Article, Book Review, Podcast, Interview, etc.). Doesn't handle
// irregulars — extend if we add a type like "Analysis" later.
// Labels that are uncountable, so an appended "s" reads as a typo
// ("Advices", "What's news"). Matched case-insensitively.
const UNCOUNTABLE_LABELS = new Set(['advice', "what's new"]);

export function pluralize(label: string): string {
  if (!label) return '';
  if (UNCOUNTABLE_LABELS.has(label.trim().toLowerCase())) return label;
  if (label.endsWith('s')) return label;
  if (/[^aeiou]y$/i.test(label)) return label.slice(0, -1) + 'ies';
  return label + 's';
}

// Friendly subtitles for the topic / type OG cards. Kept in this single
// place so we can re-use them anywhere we want a one-line description of
// a topic or article type. Unmapped slugs fall back to no subtitle.
const TOPIC_SUBTITLES: Record<string, string> = {
  careers: 'Building a career around the problems that matter.',
  'social-impact': 'Writing on impact-driven work and the people doing it.',
  'job-search':
    'Practical advice for finding meaningful roles at orgs doing meaningful work.',
  design: 'How designers can apply themselves to hard problems.',
  'decision-making':
    'Approaches for making big career decisions with more clarity.',
  frameworks: 'Tools and rubrics for approaching hard problems.',
  'tech-for-good': 'Using technology to make a positive difference.',
  leadership: 'Running and governing organisations that keep their mission.'
};

export function topicSubtitle(topic: string): string | undefined {
  return TOPIC_SUBTITLES[topic];
}

const ARTICLE_TYPE_SUBTITLES: Record<string, string> = {
  article:
    'Reflections and writing about hard problems and impact-driven careers.',
  advice:
    'Practical guidance for navigating impact-driven careers and the work that matters.',
  'book-reviews':
    'Books and reading recommendations for impact-driven careers and the work that matters.',
  tools: 'Practical tools and rubrics for thinking through impact-driven work.',
  opinion: 'Personal takes on careers, design, and the work that matters.',
  podcast: 'Conversations with designers working on hard problems.',
  video:
    'Talks, conference sessions, and videos on design and the hard problems that matter.',
  announcements:
    'Updates and stories about Hard Problems — what we’re building and why.'
};

export function articleTypeSubtitle(typeSlug: string): string | undefined {
  return ARTICLE_TYPE_SUBTITLES[typeSlug];
}

// Helper used by the article page header. Formats a `YYYY-MM-DD`
// frontmatter date. Pinned to UTC because `new Date('YYYY-MM-DD')`
// parses as UTC midnight; without the `timeZone: 'UTC'` option the
// formatter would render in the caller's local zone, so a machine or
// serverless region west of UTC displays the *previous* day
// (e.g. "2026-08-01" → "31 Jul 2026" in US timezones).
export function formatPublishedDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  });
}
