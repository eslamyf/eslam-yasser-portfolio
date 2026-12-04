import React from 'react';
import styles from './Skills.module.css';

export const SkillsHeader = ({ displayCount }) => {
  return (
    <header className={styles.head}>
      <div className={styles.headCopy}>
        <h2 className={styles.title} id="skills-street-title">
          Take a ride <span>through my stack</span>
        </h2>
      </div>
      <div className={styles.meter} aria-live="polite">
        <b>{displayCount}</b>
        <small>
          Skills
          <br />
          in stock
        </small>
      </div>
    </header>
  );
};
