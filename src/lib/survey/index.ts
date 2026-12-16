// Registry and the helpers shared by the page, the form and the API.
//
// Everything here is pure and server/client safe — no database, no
// `next/headers` — so the client form and the submit route can both
// import it and therefore cannot disagree about what a valid answer is.

import type { Article } from '../articles';
import type { SurveyDefinition, SurveyQuestion } from './types';
import { SURVEY_2026 } from './2026';
import { seededRandom } from './random';

const SURVEYS: SurveyDefinition[] = [SURVEY_2026];

export function getSurvey(year: number | string): SurveyDefinition | null {
  const n = typeof year === 'number' ? year : Number(year);
  if (!Number.isInteger(n)) return null;
  return SURVEYS.find((s) => s.year === n) ?? null;
}

/** Every year we have run, newest first — for listings and cross-links. */
export function allSurveys(): SurveyDefinition[] {
  return [...SURVEYS].sort((a, b) => b.year - a.year);
}

/**
 * Whether the form accepts answers right now.
 *
 * Deliberately separate from "does this page exist": after closing, the
 * permalink still renders the questionnaire and the intro, it just
 * cannot be filled in. Checked again on the server at submit time, since
 * a client that was loaded before the deadline could otherwise post
 * after it.
 */
export function isOpen(
  survey: SurveyDefinition,
  now: Date = new Date()
): boolean {
  const t = now.getTime();
  return t >= Date.parse(survey.opensAt) && t < Date.parse(survey.closesAt);
}

export function findQuestion(
  survey: SurveyDefinition,
  id: string
): SurveyQuestion | null {
  return survey.questions.find((q) => q.id === id) ?? null;
}

/**
 * The wording to substitute for `{term}`, from the respondent's answer
 * to the role question.
 */
export function termFor(
  survey: SurveyDefinition,
  answers: Record<string, unknown>
): string {
  const chosen = answers[survey.termSourceId];
  const id =
    typeof chosen === 'string'
      ? chosen
      : Array.isArray(chosen) && typeof chosen[0] === 'string'
        ? (chosen[0] as string)
        : '';
  return survey.roleTerms[id] ?? survey.defaultTerm;
}

/**
 * The sentence-subject form of the role, for `{Subject}`.
 *
 * Falls back to `termFor` — only the roles listed in `roleSubjects`
 * need a different word in subject position.
 */
export function subjectFor(
  survey: SurveyDefinition,
  answers: Record<string, unknown>
): string {
  const chosen = answers[survey.termSourceId];
  const id =
    typeof chosen === 'string'
      ? chosen
      : Array.isArray(chosen) && typeof chosen[0] === 'string'
        ? (chosen[0] as string)
        : '';
  return survey.roleSubjects?.[id] ?? termFor(survey, answers);
}

/**
 * A question's wording as this respondent sees it: the role's own
 * wording if `roleQuestionText` has one, otherwise the text with
 * `{term}` / `{Subject}` filled in.
 */
export function questionTextFor(
  survey: SurveyDefinition,
  question: { id: string; text: string },
  answers: Record<string, unknown>
): string {
  const chosen = answers[survey.termSourceId];
  const role = typeof chosen === 'string' ? chosen : '';
  const own = survey.roleQuestionText?.[role]?.[question.id];
  if (own) return own;
  return applyTerm(
    question.text,
    termFor(survey, answers),
    subjectFor(survey, answers)
  );
}

/** Whether this respondent unticked "I'm working at the moment". */
export function isNotWorking(
  survey: SurveyDefinition,
  answers: Record<string, unknown>
): boolean {
  const when = survey.notWorking?.when;
  return Boolean(when && answers[when.question] === when.answer);
}

/**
 * The survey as this respondent sees it: for someone not working at the
 * moment, the job questions worded about their most recent job (see
 * `notWorking` on SurveyDefinition). Otherwise the survey unchanged.
 *
 * Words only — ids, options and order are untouched, so steps,
 * validation and the stored answers are the same either way.
 */
export function situate(
  survey: SurveyDefinition,
  answers: Record<string, unknown>
): SurveyDefinition {
  return isNotWorking(survey, answers) ? notWorkingSurvey(survey) : survey;
}

/** The survey with every `notWorking` wording in place. */
export function notWorkingSurvey(survey: SurveyDefinition): SurveyDefinition {
  const nw = survey.notWorking;
  if (!nw) return survey;
  return {
    ...survey,
    groups: survey.groups
      ? Object.fromEntries(
          Object.entries(survey.groups).map(([id, g]) => [
            id,
            nw.groups?.[id] ? { ...g, title: nw.groups[id].title } : g
          ])
        )
      : undefined,
    questions: survey.questions.map((q) => {
      const w = nw.questions[q.id];
      if (!w) return q;
      const words = {
        ...q,
        text: w.text ?? q.text,
        hint: w.hint ?? q.hint
      } as SurveyQuestion;
      if (words.kind !== 'conjoint' || !w.levels) return words;
      return {
        ...words,
        attributes: words.attributes.map((a) => {
          const levels = w.levels?.[a.id];
          if (!levels) return a;
          return {
            ...a,
            levels: a.levels.map((l) =>
              levels[l.id]
                ? { ...l, short: levels[l.id], shortBy: undefined }
                : l
            )
          };
        })
      };
    })
  };
}

/**
 * Group the flat question list into steps.
 *
 * Consecutive questions carrying the same `group` become one step;
 * everything else is a step of its own. Consecutive, deliberately — a
 * group is a run of questions in the order they are written, not a
 * selector that can reorder the questionnaire from a distance. If two
 * runs share an id they stay two steps, which is almost certainly a
 * mistake in the definition but not one worth silently repairing by
 * moving questions around.
 */
export function buildSteps(
  questions: readonly SurveyQuestion[]
): SurveyQuestion[][] {
  const steps: SurveyQuestion[][] = [];
  for (const q of questions) {
    const last = steps[steps.length - 1];
    const previous = last?.[0];
    if (q.group && previous?.group === q.group) last.push(q);
    else steps.push([q]);
  }
  return steps;
}

/**
 * Substitute `{term}` and `{Term}` in a question's text.
 *
 * `{Term}` is the sentence-initial form — "Design in 2026 feels like…" —
 * and only the first letter is touched, so "product management" becomes
 * "Product management" rather than being title-cased into something
 * nobody writes.
 */
export function applyTerm(
  text: string,
  term: string,
  subject: string = term
): string {
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return text
    .replace(/\{term\}/g, term)
    .replace(/\{Term\}/g, cap(term))
    .replace(/\{subject\}/g, subject)
    .replace(/\{Subject\}/g, cap(subject));
}

// ---------------------------------------------------------------------
// Option ordering
//
// `shuffle` has to be stable for one respondent across a whole sitting:
// the brief asks for back/forward navigation, and a list that reorders
// itself when you return to it is disorienting and invites a mis-click.
// So the order is derived from a seed generated once per response and
// kept with the answers, rather than from Math.random() at render time.
// It also means the server can reproduce exactly what the respondent
// saw, if we ever need to.
// ---------------------------------------------------------------------

function collatorFor(locale?: string): (a: string, b: string) => number {
  try {
    return new Intl.Collator(locale).compare;
  } catch {
    return (a, b) => a.localeCompare(b);
  }
}

function shuffled<T>(items: T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The options for a question, in the order they should be shown.
 *
 * `seed` should be the per-response seed; the question id is mixed in so
 * two shuffled questions don't come out correlated.
 */
export function orderedOptions<T extends { id: string; label: string }>(
  question: { id: string; options?: T[]; order?: string },
  seed: string,
  /** The language the labels are in, for alphabetical order. */
  locale?: string
): T[] {
  const options = question.options ?? [];
  const compare = collatorFor(locale);
  switch (question.order) {
    case 'alpha':
      return [...options].sort((a, b) => compare(a.label, b.label));
    case 'alphaExceptLast': {
      // Alphabetical, but "Other…" stays at the bottom. Sorted into
      // place it would sit under O, in the middle of the real choices,
      // where it reads as one of them rather than as the escape hatch.
      const head = options.slice(0, -1);
      const tail = options.slice(-1);
      return [...[...head].sort((a, b) => compare(a.label, b.label)), ...tail];
    }
    case 'shuffle':
      return shuffled(options, seededRandom(`${seed}:${question.id}`));
    case 'shuffleExceptLast': {
      // "Other…" belongs at the bottom; a respondent scanning for it
      // should always find it in the same place.
      const head = options.slice(0, -1);
      const tail = options.slice(-1);
      return [
        ...shuffled(head, seededRandom(`${seed}:${question.id}`)),
        ...tail
      ];
    }
    default:
      return options;
  }
}

/**
 * Where the link was shared, from `?source=`.
 *
 * Captured blindly, as the brief asks, but not stored blindly: it is
 * lowercased and reduced to a short slug. That keeps it useful for
 * grouping and means a crafted link cannot smuggle anything into the
 * database, the Slack notification or any later report.
 */
export const MAX_SOURCE_LENGTH = 64;

export function normalizeSource(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_SOURCE_LENGTH);
}

/**
 * The survey shaped as an Article, so it can be rendered by the
 * homepage's existing <ArticleCard> rather than by a second card
 * component that would have to be kept visually in step by eye.
 *
 * It is not an article and does not pretend to be one in the markup:
 * the caller passes `href` so the card links to /survey/<year>, and a
 * plain "Survey" kicker instead of an article type — "Survey" is not a
 * type, and linking it would point at a /articles/type/ page that 404s.
 *
 * `publishedAt` is the opening date, which is what lights the card's
 * "NEW" badge for the first 30 days the survey is open.
 */
export function surveyAsArticle(survey: SurveyDefinition): Article {
  const opens = survey.opensAt.slice(0, 10);
  return {
    slug: `survey-${survey.year}`,
    title: survey.title,
    excerpt: survey.intro,
    authors: [{ name: 'Hard Problems' }],
    author: 'Hard Problems',
    publishedAt: opens,
    updatedAt: opens,
    status: 'published',
    // Empty so the card renders no type link — the survey is not an
    // article type, and /articles/type/ would 404.
    articleType: '',
    topics: [],
    organizations: [],
    people: [],
    // Shown on the card as "7 min survey" — see durationLabel.
    readingTime: survey.minutes,
    featured: false,
    // No tabbed graphics — the survey card never renders a body.
    tabSets: [],
    image: survey.image,
    imageAlt: `${survey.title} — take part`,
    // The Article type carries the body copy; a card never reads it,
    // and the survey's "body" is the questionnaire itself.
    content: '',
    contentHtml: ''
  };
}
