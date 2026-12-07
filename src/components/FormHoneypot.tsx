'use client';

// The spam honeypot every public form on the site shares: a field
// positioned offscreen, so a person never sees it and anything that
// turns up in it was typed by a script filling the form blind.
//
// Two details keep real people out of it, both learned the hard way.
//
// The label is deliberately not the name of a real field. It used to
// read "Company", which Chrome maps to the organization in a saved
// address profile: on 2026-12-07 a book-draw winner filled in the
// claim form, Chrome autofilled his address and this field along with
// it, and the route discarded the whole submission as spam while
// showing him a thank-you screen. Nothing in this label should look
// like something a browser might hold a saved value for.
//
// The data- attributes opt out of the password managers, which all
// ignore autocomplete="off" and decide for themselves — the same
// reasoning as NO_AUTOFILL in the survey form, where the risk was
// spotted first but only fixed for that one form.
//
// A form behind a secret URL does not need this at all: the access
// code already keeps scripts out, and a honeypot there can only lose
// real submissions. See lib/book-claim.ts.
export const NO_AUTOFILL = {
  autoComplete: 'off',
  'data-1p-ignore': true,
  'data-lpignore': 'true',
  'data-bwignore': true
} as const;

export default function FormHoneypot({
  className,
  value,
  onChange
}: {
  /** The form's own `.honeypot` class — it does the offscreen hiding. */
  className: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className={className} aria-hidden="true">
      Leave this field empty
      <input
        // Named like the field the routes read, so a script that
        // scrapes the markup and posts it back fills the trap rather
        // than guessing. Harmless for people: nothing submits this
        // form the HTML way, every form here posts JSON from state.
        name="hp"
        type="text"
        tabIndex={-1}
        {...NO_AUTOFILL}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
