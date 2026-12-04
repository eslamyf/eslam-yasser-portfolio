import React, { useId } from 'react';
import styles from './Skills.module.css';

export const Landmarks = () => {
  const uid = useId().replace(/:/g, '');
  const id = (name) => `lm-${uid}-${name}`;

  return (
    <div className={styles.landmarks} aria-hidden="true">
      <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id={id('PyrLit')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--pyr-lit-1)' }} />
            <stop offset="1" style={{ stopColor: 'var(--pyr-lit-2)' }} />
          </linearGradient>
          <linearGradient id={id('PyrSh')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--pyr-sh-1)' }} />
            <stop offset="1" style={{ stopColor: 'var(--pyr-sh-2)' }} />
          </linearGradient>
          <linearGradient id={id('Casing')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--casing)' }} />
            <stop offset="1" style={{ stopColor: 'var(--pyr-lit-1)' }} />
          </linearGradient>
          <linearGradient id={id('Dome')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--dome-1)' }} />
            <stop offset=".45" style={{ stopColor: 'var(--dome-2)' }} />
            <stop offset="1" style={{ stopColor: 'var(--dome-3)' }} />
          </linearGradient>
          <linearGradient id={id('Stone')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--stone-1)' }} />
            <stop offset="1" style={{ stopColor: 'var(--stone-2)' }} />
          </linearGradient>
          <linearGradient id={id('Tower')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--tower-1)' }} />
            <stop offset=".5" style={{ stopColor: 'var(--tower-2)' }} />
            <stop offset="1" style={{ stopColor: 'var(--tower-3)' }} />
          </linearGradient>
          <pattern id={id('Lattice')} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 0L8 8M8 0L0 8" style={{ stroke: 'var(--tower-line)' }} strokeWidth="1.2" />
          </pattern>
          <pattern id={id('Courses')} width="1440" height="7" patternUnits="userSpaceOnUse">
            <path d="M0 6.5H1440" stroke="#000" strokeOpacity=".09" strokeWidth="1" />
          </pattern>
          <linearGradient id={id('Haze')} x1="0" y1="0" x2="0" y2="1">
            <stop offset=".45" style={{ stopColor: 'var(--haze)' }} stopOpacity="0" />
            <stop offset="1" style={{ stopColor: 'var(--haze)' }} stopOpacity=".65" />
          </linearGradient>
          <radialGradient id={id('Sun')} cx=".5" cy=".5" r=".5">
            <stop offset="0" style={{ stopColor: 'var(--sun-1)' }} />
            <stop offset=".6" style={{ stopColor: 'var(--sun-2)' }} stopOpacity=".55" />
            <stop offset="1" style={{ stopColor: 'var(--sun-2)' }} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('Flood')} cx=".5" cy="1" r=".9">
            <stop offset="0" stopColor="#ffd27a" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sun / Moon glow */}
        <circle cx="465" cy="145" r="130" fill={`url(#${id('Sun')})`} />

        {/* Far Cairo skyline with minarets */}
        <g style={{ fill: 'var(--far)' }}>
          <path d="M0 500V240h60v-22h40v34h70v-40h50v52h40v-28h80v42h30V500Z" />
          <path d="M880 500V265h50v-30h60v44h40v-22h70v50h30V500Z" />
          <path d="M1260 500V235h70v-28h60v40h50V500Z" />
          <rect x="140" y="162" width="8" height="96" />
          <path d="M137 162l7-30 7 30z" />
          <rect x="1010" y="176" width="8" height="96" />
          <path d="M1007 176l7-28 7 28z" />
          <path d="M962 246a34 26 0 0 1 68 0z" />
          <rect x="1370" y="156" width="8" height="92" />
          <path d="M1367 156l7-28 7 28z" />
        </g>

        {/* Giza Pyramids (Menkaure, Khafre with casing cap, Khufu) */}
        <g>
          <path d="M110 500 L215 142 L430 500Z" fill={`url(#${id('PyrLit')})`} />
          <path d="M215 142 L430 500 L470 500Z" fill={`url(#${id('PyrSh')})`} />
          <path d="M315 500 L545 58 L680 500Z" fill={`url(#${id('PyrLit')})`} />
          <path d="M545 58 L680 500 L840 500Z" fill={`url(#${id('PyrSh')})`} />
          <path d="M545 58 L516 128 Q545 134 574 128Z" fill={`url(#${id('Casing')})`} />
          <path d="M315 500 L545 58 L840 500Z" fill={`url(#${id('Courses')})`} />
          <path d="M-25 500 L285 98 L440 500Z" fill={`url(#${id('PyrLit')})`} />
          <path d="M285 98 L440 500 L575 500Z" fill={`url(#${id('PyrSh')})`} />
          <path d="M-25 500 L285 98 L575 500Z" fill={`url(#${id('Courses')})`} />
        </g>

        {/* Mosque of Muhammad Ali (Citadel) */}
        <g>
          <rect x="668" y="230" width="364" height="270" fill={`url(#${id('Stone')})`} />
          <path d="M658 230 h384 v-10 h-384z" style={{ fill: 'var(--stone-2)' }} />
          <g style={{ fill: 'var(--stone-2)' }} opacity=".55">
            <rect x="698" y="252" width="18" height="30" rx="9" />
            <rect x="744" y="252" width="18" height="30" rx="9" />
            <rect x="938" y="252" width="18" height="30" rx="9" />
            <rect x="984" y="252" width="18" height="30" rx="9" />
          </g>
          <rect x="746" y="174" width="208" height="56" fill={`url(#${id('Stone')})`} />
          <path d="M708 222 a44 36 0 0 1 88 0z M904 222 a44 36 0 0 1 88 0z" fill={`url(#${id('Dome')})`} />
          <path d="M756 176 a36 32 0 0 1 72 0z M872 176 a36 32 0 0 1 72 0z" fill={`url(#${id('Dome')})`} />
          <rect x="794" y="142" width="112" height="34" fill={`url(#${id('Stone')})`} />
          <path d="M794 144 C794 78 906 78 906 144z" fill={`url(#${id('Dome')})`} />
          <rect x="847" y="80" width="6" height="16" style={{ fill: 'var(--stone-2)' }} />
          <circle cx="850" cy="77" r="4" style={{ fill: 'var(--dome-3)' }} />
          {/* Twin pencil minarets */}
          <g>
            <rect x="672" y="102" width="14" height="156" fill={`url(#${id('Stone')})`} />
            <path d="M670 102 L679 34 L688 102z" fill={`url(#${id('Dome')})`} />
            <rect x="666" y="164" width="26" height="5.5" style={{ fill: 'var(--stone-2)' }} />
            <rect x="666" y="124" width="26" height="5.5" style={{ fill: 'var(--stone-2)' }} />
            <rect x="1014" y="102" width="14" height="156" fill={`url(#${id('Stone')})`} />
            <path d="M1012 102 L1021 34 L1030 102z" fill={`url(#${id('Dome')})`} />
            <rect x="1008" y="164" width="26" height="5.5" style={{ fill: 'var(--stone-2)' }} />
            <rect x="1008" y="124" width="26" height="5.5" style={{ fill: 'var(--stone-2)' }} />
          </g>
          <ellipse className={styles.flood} cx="850" cy="224" rx="220" ry="135" fill={`url(#${id('Flood')})`} />
        </g>

        {/* Cairo Tower (spire + blinking red beacon fully visible above rooftops) */}
        <g>
          <path d="M1152 500 C1160 365 1164 210 1156 142 L1200 142 C1192 210 1196 365 1204 500Z" fill={`url(#${id('Tower')})`} />
          <path d="M1152 500 C1160 365 1164 210 1156 142 L1200 142 C1192 210 1196 365 1204 500Z" fill={`url(#${id('Lattice')})`} />
          <path d="M1156 142 L1132 104 L1224 104 L1200 142Z" fill={`url(#${id('Tower')})`} />
          <path d="M1156 142 L1132 104 L1224 104 L1200 142Z" fill={`url(#${id('Lattice')})`} />
          <rect x="1126" y="86" width="104" height="18" rx="4" style={{ fill: 'var(--tower-3)' }} />
          <g style={{ fill: 'var(--tower-win)' }}>
            <rect x="1134" y="90" width="8" height="9" />
            <rect x="1148" y="90" width="8" height="9" />
            <rect x="1162" y="90" width="8" height="9" />
            <rect x="1176" y="90" width="8" height="9" />
            <rect x="1190" y="90" width="8" height="9" />
            <rect x="1204" y="90" width="8" height="9" />
            <rect x="1218" y="90" width="6" height="9" />
          </g>
          <path d="M1140 86 L1152 68 L1204 68 L1216 86Z" fill={`url(#${id('Tower')})`} />
          <rect x="1175.5" y="34" width="5" height="34" style={{ fill: 'var(--stone-1)' }} />
          <circle className={styles.beacon} cx="1178" cy="31" r="4.5" fill="#ff3b3b" />
          <ellipse className={styles.flood} cx="1178" cy="320" rx="80" ry="230" fill={`url(#${id('Flood')})`} />
        </g>

        {/* Birds */}
        <g className={styles.birds} fill="none" style={{ stroke: 'var(--bird)' }} strokeWidth="2" strokeLinecap="round">
          <path d="M750 82 q6 -5 12 0 q6 -5 12 0" />
          <path d="M782 70 q5 -4 10 0 q5 -4 10 0" />
          <path d="M806 90 q4 -3 8 0 q4 -3 8 0" />
        </g>

        {/* Atmospheric haze */}
        <rect x="0" y="0" width="1440" height="500" fill={`url(#${id('Haze')})`} />
      </svg>
    </div>
  );
};
