'use client';

import { useState } from 'react';
import { ADMIRED_PEOPLE } from './admiredPeopleData';
import { usePageSize } from './usePageSize';
import styles from './AdmiredPeople.module.scss';

const PAGE = 15;
const PAGE_MOBILE = 5;

// Everyone the survey's respondents named as someone whose work they
// admire — 200-odd people, so the list opens at 15 and grows a page at a
// time rather than dropping a wall of names into the middle of the
// article. Rendering only the visible slice keeps the initial DOM and
// the image requests small; the images below the fold are lazy anyway.
export default function AdmiredPeople() {
  const page = usePageSize(PAGE, PAGE_MOBILE);
  const [pages, setPages] = useState(1);
  const shown = Math.min(page * pages, ADMIRED_PEOPLE.length);
  const visible = ADMIRED_PEOPLE.slice(0, shown);
  const left = ADMIRED_PEOPLE.length - shown;
  const next = Math.min(page, left);

  return (
    <div className={styles.wrap}>
      <ul className={styles.list}>
        {visible.map((person) => {
          // A photo where we have one, otherwise the person's initials —
          // a missing photo shouldn't leave a hole in the grid.
          const initials = person.name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
          const tile = person.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={person.image} alt="" loading="lazy" />
          ) : (
            <span className={styles.initials}>{initials}</span>
          );
          return (
            <li key={person.name} className={styles.person}>
              {/* The tile links where the name links. It stays
                  aria-hidden and out of the tab order, matching the
                  byline's author avatars: the name right beside it is
                  the real link, so exposing this one would just make
                  every person two identical stops for keyboard and
                  screen-reader users. */}
              <div className={styles.avatar} aria-hidden="true">
                {person.url ? (
                  <a
                    href={person.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    className={styles.avatarLink}
                  >
                    {tile}
                  </a>
                ) : (
                  tile
                )}
              </div>
              <div className={styles.text}>
                {/* Name, what they do and the mention count read as one
                    sentence: "Lou Downe, service designer (4 mentions)". */}
                <p className={styles.name}>
                  {person.url ? (
                    <a
                      href={person.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {person.name}
                    </a>
                  ) : (
                    person.name
                  )}
                  {person.role && (
                    <span className={styles.role}>, {person.role}</span>
                  )}
                  {person.mentions > 1 && (
                    <span className={styles.mentions}>
                      {' '}
                      ({person.mentions} mentions)
                    </span>
                  )}
                </p>
                {/* 33 of the people named came with no reason attached.
                    Saying so keeps every row the same shape instead of
                    leaving a gap that reads as a rendering fault. */}
                {person.reason ? (
                  <p className={styles.reason}>{person.reason}</p>
                ) : (
                  <p className={`${styles.reason} ${styles.noReason}`}>
                    No reason given
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {left > 0 ? (
        <div className={styles.more}>
          <button
            type="button"
            className={styles.moreButton}
            onClick={() => setPages((n) => n + 1)}
          >
            Load {next} more {next === 1 ? 'person' : 'people'}
          </button>
          <p className={styles.count}>
            Showing {shown} of {ADMIRED_PEOPLE.length}
          </p>
        </div>
      ) : (
        <p className={styles.count}>
          All {ADMIRED_PEOPLE.length} people named in the survey.
        </p>
      )}
    </div>
  );
}
