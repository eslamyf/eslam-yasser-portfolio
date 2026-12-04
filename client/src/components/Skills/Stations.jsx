import React from 'react';
import { STATIONS } from './skills.data';
import styles from './Skills.module.css';

export const Stations = ({ activeFilter, onSelect }) => {
  return (
    <>
      <div className={styles.stations} role="group" aria-label="Filter skills">
        {STATIONS.map((station) => (
          <button
            key={station.id}
            type="button"
            data-f={station.id}
            aria-pressed={activeFilter === station.id}
            onClick={() => onSelect(station.id)}
          >
            <span className={styles.pin} aria-hidden="true">
              📍
            </span>
            {station.label} <em>{station.count}</em>
          </button>
        ))}
        <span className={styles.arTag} lang="ar" dir="rtl">
          🛺 قف على أي محل أو دوس على التوكتوك
        </span>
      </div>
      <p className={styles.hint}>← swipe the street →</p>
    </>
  );
};
