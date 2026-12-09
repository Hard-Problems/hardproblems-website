'use client';

import { usePostHog } from 'posthog-js/react';

// One event, fired by every public form the moment the server accepts
// a submission.
//
// It exists to be counted against what actually got stored. A form
// route answers `ok` in two cases: it saved the submission, or it
// decided the sender was a bot and threw it away. The two look
// identical from the browser, which is how a book-draw winner's
// address was lost on 2026-12-07 without leaving a trace anywhere —
// see logSilentDrop in lib/alerts/http.ts, which is the reliable
// detector because the server cannot be ad-blocked.
//
// This is the weaker half of that pair, and worth having anyway: it
// gives a per-form denominator for conversion, and a second opinion on
// the drop count. Read it knowing roughly an eighth of these events
// never arrive — on the 2026 survey, 780 stored responses produced 679
// events — so events below rows is normal and only a large gap the
// other way means anything.
//
// NEVER add a property carrying what someone typed. These forms take
// postal addresses, job applications and research answers; the pages
// that collect them are marked `ph-no-capture` for exactly that
// reason. `form` is the whole payload, on purpose.
export function useFormSubmitted(form: string): () => void {
  const posthog = usePostHog();
  return () => {
    posthog?.capture('form_submitted', { form });
  };
}
