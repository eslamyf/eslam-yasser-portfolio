import React, { useMemo } from 'react';
import styles from './Skills.module.css';

const FLAG_COLORS = ['#ff5d7a', '#ffd45e', '#2ba6b4', '#a874a8', '#2f9e5f', '#ff8a5b'];

const yAt = (x) => {
  if (x <= 720) {
    const t = x / 720;
    return (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 90 + t * t * 30;
  }
  const t = (x - 720) / 720;
  return (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * -10 + t * t * 50;
};

// Deterministic pseudo-random stars so SSR/hydration & re-renders stay consistent
const STARS = Array.from({ length: 80 }, (_, idx) => {
  const s1 = ((idx * 9301 + 49297) % 233280) / 233280;
  const s2 = (((idx + 37) * 9301 + 49297) % 233280) / 233280;
  const s3 = (((idx + 73) * 9301 + 49297) % 233280) / 233280;
  const s4 = (((idx + 113) * 9301 + 49297) % 233280) / 233280;
  return {
    left: `${(s1 * 100).toFixed(2)}%`,
    top: `${(s2 * 100).toFixed(2)}%`,
    t: `${(2 + s3 * 3).toFixed(2)}s`,
    dl: `${(-s4 * 4).toFixed(2)}s`,
  };
});

export const Bunting = () => {
  const items = useMemo(() => {
    const list = [];
    for (let x = 20, i = 0; x < 1440; x += 44, i++) {
      const y = yAt(x);
      list.push({ x, y, i, isFanous: i % 8 === 4 });
    }
    return list;
  }, []);

  return (
    <>
      <div className={styles.stars} aria-hidden="true">
        {STARS.map((st, idx) => (
          <i
            key={idx}
            style={{
              left: st.left,
              top: st.top,
              '--t': st.t,
              '--dl': st.dl,
            }}
          />
        ))}
      </div>

      <svg
        className={styles.zeena}
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 10 Q360 90 720 30 Q1080 -10 1440 50"
          stroke="#2a1638"
          strokeWidth="2.5"
          fill="none"
        />
        {items.map(({ x, y, i, isFanous }) =>
          isFanous ? (
            <g
              key={i}
              className={styles.fanous}
              style={{ animationDelay: `${(-i * 0.3).toFixed(2)}s` }}
            >
              <path d={`M${x} ${y} v14`} stroke="#2a1638" strokeWidth="2" />
              <path
                d={`M${x - 12} ${y + 14} h24 l-4 -6 h-16z`}
                fill="#ffd45e"
                stroke="#2a1638"
                strokeWidth="2.5"
              />
              <path
                d={`M${x - 14} ${y + 16} h28 l-6 34 h-16z`}
                fill="#ff5d7a"
                stroke="#2a1638"
                strokeWidth="2.5"
              />
              <ellipse
                className={styles.flame}
                cx={x}
                cy={y + 33}
                rx="5"
                ry="9"
                fill="#ffd45e"
              />
              <path
                d={`M${x - 8} ${y + 50} h16 l-8 10z`}
                fill="#2ba6b4"
                stroke="#2a1638"
                strokeWidth="2.5"
              />
            </g>
          ) : (
            <path
              key={i}
              className={styles.flag}
              style={{ animationDelay: `${(-i * 0.2).toFixed(2)}s` }}
              d={`M${x - 14} ${y} L${x + 14} ${y} L${x} ${y + 30}Z`}
              fill={FLAG_COLORS[i % FLAG_COLORS.length]}
              stroke="#2a1638"
              strokeWidth="2"
            />
          )
        )}
      </svg>
    </>
  );
};
