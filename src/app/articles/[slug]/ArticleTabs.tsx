'use client';

import { useId, useRef, useState } from 'react';
import type { ArticleTab } from '../../../lib/articles';
import styles from './ArticleTabs.module.scss';

type Props = {
  tabs: ArticleTab[];
};

// A tabbed graphic inside an article body: one row of tab buttons with a
// single chart visible underneath. Used by the annual report, where the
// same finding is broken down several ways (overview / role / sector /
// region) and stacking every chart would bury the page.
//
// All panels stay in the DOM, stacked in one CSS grid cell, so:
//   * the container is always as tall as the TALLEST chart and nothing
//     reflows when you switch tabs, and
//   * the images are already decoded when you click, so switching is
//     instant rather than showing a blank frame.
// Inactive panels are hidden from assistive tech and taken out of the
// tab order with `inert`, so they are invisible in every sense except
// that they still occupy space.
export default function ArticleTabs({ tabs }: Props) {
  const [active, setActive] = useState(0);
  const base = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (!tabs.length) return null;

  // Left/Right move between tabs, Home/End jump to the ends — the
  // keyboard contract people expect from a WAI-ARIA tab list. Moving
  // focus also activates, which is the standard for tab lists whose
  // panels are already loaded.
  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={i === active ? styles.tabActive : styles.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.panels}>
        {tabs.map((tab, i) => (
          <div
            key={tab.label}
            role="tabpanel"
            id={`${base}-panel-${i}`}
            aria-labelledby={`${base}-tab-${i}`}
            className={i === active ? styles.panelActive : styles.panel}
            aria-hidden={i === active ? undefined : true}
            // Keeps links and the image inside a hidden panel out of the
            // tab order and out of in-page find.
            inert={i !== active}
          >
            {/* Plain <img>, like every other graphic in an article body:
                these are pre-sized export files, not responsive art. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tab.image}
              alt={tab.alt || ''}
              width={tab.width}
              height={tab.height}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
