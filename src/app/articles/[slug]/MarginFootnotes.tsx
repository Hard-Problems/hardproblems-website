'use client';

import { useEffect, useRef } from 'react';
import styles from './MarginFootnotes.module.scss';

// Footnotes that sit in the right-hand margin when there is room for
// them, and collapse to an ordinary numbered list at the foot of the
// article when there isn't.
//
// The markdown carries ONE copy of each note, in the list at the bottom:
//
//   ...a meaningful gap.<sup id="fnref-1"><a href="#fn-1">1</a></sup>
//   ...
//   <ol class="footnotes-list">
//     <li id="fn-1">The baseline data…<a class="footnote-back" href="#fnref-1">↩</a></li>
//   </ol>
//
// That is the whole feature on narrow screens and with JavaScript off:
// a real list, reached by a real same-page anchor link. This component
// is pure progressive enhancement on top — above WIDE_AT it copies each
// note into the margin beside the sentence that cites it and hides the
// list. Nothing is authored twice, so the two presentations can't drift.
// 1200px rather than 1380: between the two the gutter is tight, so the
// stylesheet narrows the notes and drops them a point smaller there
// instead of withholding them. Below 1200 the margin would be under
// ~175px, where these notes — several of them a full paragraph — wrap
// into columns tall enough to shove each other far from the sentence
// they belong to, which is worse than the list at the foot.
const WIDE_AT = '(min-width: 1200px)';

// Vertical breathing room between two margin notes that would otherwise
// collide, in pixels.
const GAP = 12;

export default function MarginFootnotes({
  children
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const list = root.querySelector<HTMLElement>('.footnotes-list');
    if (!list) return;
    // Hide the whole block — its "Footnotes" heading as well as the
    // list — when the notes move into the margin.
    const section = list.closest<HTMLElement>('.footnotes') ?? list;

    const mq = window.matchMedia(WIDE_AT);
    let layer: HTMLDivElement | null = null;
    let notes: { el: HTMLElement; ref: HTMLElement }[] = [];
    let frame = 0;

    function teardown() {
      layer?.remove();
      layer = null;
      notes = [];
      section?.classList.remove(styles.listHidden);
    }

    // Measure in one pass, then write in another: reading every note's
    // height after they are all in the DOM avoids layout thrash.
    function position() {
      if (!layer || !root) return;
      const rootTop = root.getBoundingClientRect().top + window.scrollY;
      let lastBottom = -Infinity;
      for (const { el, ref } of notes) {
        const wanted =
          ref.getBoundingClientRect().top + window.scrollY - rootTop;
        // Notes are laid out in document order, so a simple downward
        // push is enough to stop two close-together citations from
        // overlapping each other in the margin.
        const top = Math.max(wanted, lastBottom + GAP);
        el.style.top = `${top}px`;
        lastBottom = top + el.offsetHeight;
      }
    }

    function build() {
      teardown();
      if (!root || !list) return;

      const items = Array.from(
        list.querySelectorAll<HTMLElement>('li[id^="fn-"]')
      );
      if (!items.length) return;

      layer = document.createElement('div');
      layer.className = styles.layer;

      for (const li of items) {
        const n = li.id.replace(/^fn-/, '');
        const ref = root.querySelector<HTMLElement>(
          `sup[id="fnref-${CSS.escape(n)}"]`
        );
        if (!ref) continue;

        const aside = document.createElement('aside');
        aside.className = styles.note;
        // A copy, not a move: the list stays in the DOM so that
        // switching back to a narrow window (or printing) still has it.
        // aria-hidden keeps assistive tech on the real list and stops it
        // announcing every note twice.
        aside.setAttribute('aria-hidden', 'true');
        aside.innerHTML = li.innerHTML;
        // The "back to the text" link is meaningless beside the text it
        // would jump to.
        aside.querySelector('.footnote-back')?.remove();

        const num = document.createElement('span');
        num.className = styles.noteNum;
        num.textContent = n;
        aside.prepend(num);

        layer.appendChild(aside);
        notes.push({ el: aside, ref });
      }

      if (!notes.length) {
        teardown();
        return;
      }

      root.appendChild(layer);
      section.classList.add(styles.listHidden);
      position();
    }

    // One scheduler for everything: it decides whether the margin
    // should exist at this width, builds or tears down accordingly, and
    // otherwise just re-measures. Resizing past the breakpoint is a
    // plain resize event in some browsers and a media-query change in
    // others, so both paths run through here rather than assuming the
    // layer's existence already matches the viewport.
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!mq.matches) {
          if (layer) teardown();
          return;
        }
        if (layer) position();
        else build();
      });
    }

    schedule();

    // Anything that changes the height of the copy above a citation
    // moves where its note belongs: a chart finishing loading, a web
    // font swapping in, a tab being switched, the window resizing.
    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    mq.addEventListener('change', schedule);
    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mq.removeEventListener('change', schedule);
      window.removeEventListener('resize', schedule);
      teardown();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.root}>
      {children}
    </div>
  );
}
