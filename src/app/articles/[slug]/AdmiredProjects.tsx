'use client';

import { useState } from 'react';
import { ADMIRED_PROJECTS } from './admiredProjectsData';
import { usePageSize } from './usePageSize';
import styles from './AdmiredProjects.module.scss';

const PAGE = 15;
const PAGE_MOBILE = 5;
// Matches the quote wall: the first press opens a big block rather than
// another small page, so nobody has to click thirteen times to reach the
// end of 197 entries.
const LOAD_MORE = 100;

// Every organisation and project the survey's respondents named as doing
// work they admire. Same shape as the people list above it — icon, name,
// what it is, why they named it — so the two read as one pair of
// sections rather than two different treatments of the same question.
export default function AdmiredProjects() {
  const page = usePageSize(PAGE, PAGE_MOBILE);
  const [opened, setOpened] = useState(0);
  const shown = Math.min(page + opened, ADMIRED_PROJECTS.length);
  const visible = ADMIRED_PROJECTS.slice(0, shown);
  const left = ADMIRED_PROJECTS.length - shown;
  const next = Math.min(LOAD_MORE, left);

  return (
    <div className={styles.wrap}>
      <ul className={styles.list}>
        {visible.map((project) => {
          // An icon where the site had one, otherwise the first letter —
          // 27 of the sites served nothing usable, and a missing icon
          // shouldn't leave a hole in the column.
          const initial = project.name
            .replace(/[^\p{L}\p{N}]/gu, '')
            .slice(0, 1);
          const tile = project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.image} alt="" loading="lazy" />
          ) : (
            <span className={styles.initials}>{initial}</span>
          );
          return (
            <li key={project.name} className={styles.project}>
              {/* The tile links where the name links, and stays out of
                  the tab order: the name beside it is the real link, so
                  exposing both would make every row two identical stops
                  for keyboard and screen-reader users. */}
              <div className={styles.icon} aria-hidden="true">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    className={styles.iconLink}
                  >
                    {tile}
                  </a>
                ) : (
                  tile
                )}
              </div>
              <div className={styles.text}>
                {/* Name, what it is and the mention count read as one
                    sentence: "Linear, product development tool
                    (5 mentions)". */}
                <p className={styles.name}>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                  {project.note && (
                    <span className={styles.note}>, {project.note}</span>
                  )}
                  {project.mentions > 1 && (
                    <span className={styles.mentions}>
                      {' '}
                      ({project.mentions} mentions)
                    </span>
                  )}
                </p>
                {project.reason ? (
                  <p className={styles.reason}>{project.reason}</p>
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
            onClick={() => setOpened((n) => n + next)}
          >
            Load {next} more
          </button>
          <p className={styles.count}>
            Showing {shown} of {ADMIRED_PROJECTS.length}
          </p>
        </div>
      ) : (
        <p className={styles.count}>
          All {ADMIRED_PROJECTS.length} named in the survey.
        </p>
      )}
    </div>
  );
}
