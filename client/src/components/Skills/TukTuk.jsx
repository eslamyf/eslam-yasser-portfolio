import React, { useId } from 'react';
import styles from './Skills.module.css';

const DriverBadgeSvg = () => (
  <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#ffd45e" stroke="#2a1638" strokeWidth="2.5" />
    {/* collar */}
    <path d="M9 39 C11 31 33 31 35 39 Z" fill="#2ba6b4" stroke="#2a1638" strokeWidth="2" />
    {/* face */}
    <ellipse cx="22" cy="22" rx="10" ry="11.5" fill="#d99266" stroke="#2a1638" strokeWidth="2" />
    {/* hair & cap */}
    <path d="M12 18 C12 9 32 9 32 18 C28 14 16 14 12 18 Z" fill="#1c1424" />
    <path d="M11 15 Q22 10 34 15" stroke="#ff5d7a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    {/* aviator sunglasses */}
    <rect x="13.5" y="18" width="7.5" height="5" rx="2" fill="#14101c" />
    <rect x="23" y="18" width="7.5" height="5" rx="2" fill="#14101c" />
    <path d="M21 20h2" stroke="#ffd45e" strokeWidth="1.5" />
    <path d="M15 19.5 L18 19.5 M24.5 19.5 L27.5 19.5" stroke="#ffd45e" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
    {/* iconic Egyptian mustache & grin */}
    <path d="M16.5 26.5 Q22 23.5 27.5 26.5" stroke="#1c1424" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M19 28.8 Q22 31 25 28.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

export const TukTuk = React.forwardRef(
  ({ x, dur, isMoving, isLeft, isTalking, isHonking, bubbleSide = 'right', bubbleText, onHonk }, ref) => {
    const uid = useId().replace(/:/g, '');
    const id = (name) => `tk-${uid}-${name}`;

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onHonk();
      }
    };

    return (
      <div
        ref={ref}
        className={`${styles.tuk} ${isMoving ? styles.moving : ''} ${isLeft ? styles.left : ''} ${isTalking ? styles.talk : ''} ${isHonking ? styles.honking : ''}`}
        style={{ '--x': `${x}px`, '--dur': `${dur}s` }}
        role="button"
        tabIndex={0}
        aria-label="Tuk-tuk — press to play horn and Egyptian greeting"
        onClick={onHonk}
        onKeyDown={handleKeyDown}
      >
        <div
          className={`${styles.bubble} ${bubbleSide === 'left' ? styles.bubbleLeft : ''}`}
          lang="ar"
          dir="rtl"
          aria-live="polite"
        >
          <span className={styles.bubbleAvatar} aria-hidden="true">
            <DriverBadgeSvg />
          </span>
          <span className={styles.bubbleMsg}>{bubbleText}</span>
        </div>

        {/* Musical horn burst notes when clicked */}
        <span className={styles.hornNote} aria-hidden="true">
          ♪
        </span>
        <span className={`${styles.hornNote} ${styles.hornNote2}`} aria-hidden="true">
          ♫
        </span>

        <span className={styles.puff} aria-hidden="true" />
        <span className={styles.puff} aria-hidden="true" />
        <span className={styles.puff} aria-hidden="true" />
        <div className={styles.flip}>
          <svg viewBox="0 0 420 300" aria-hidden="true">
            <defs>
              <linearGradient id={id('Paint')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f05a62" />
                <stop offset=".28" stopColor="#c8202d" />
                <stop offset=".7" stopColor="#8e1019" />
                <stop offset="1" stopColor="#4f060c" />
              </linearGradient>
              <linearGradient id={id('PaintNose')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e83a45" />
                <stop offset=".55" stopColor="#a5141f" />
                <stop offset="1" stopColor="#5a070e" />
              </linearGradient>
              <linearGradient id={id('Chrome')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".45" stopColor="#9aa3ad" />
                <stop offset=".55" stopColor="#e8ecf0" />
                <stop offset="1" stopColor="#5d656e" />
              </linearGradient>
              <linearGradient id={id('Roof')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4a4a4f" />
                <stop offset=".35" stopColor="#26262a" />
                <stop offset="1" stopColor="#0f0f12" />
              </linearGradient>
              <linearGradient id={id('Inside')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0d0b10" />
                <stop offset="1" stopColor="#2a2329" />
              </linearGradient>
              <linearGradient id={id('Seat')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7a2a3a" />
                <stop offset=".5" stopColor="#561a28" />
                <stop offset="1" stopColor="#2e0c15" />
              </linearGradient>
              <linearGradient id={id('Glass')} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#cfeef7" stopOpacity=".9" />
                <stop offset=".5" stopColor="#6aa6bf" stopOpacity=".7" />
                <stop offset="1" stopColor="#1f3f55" stopOpacity=".85" />
              </linearGradient>
              <radialGradient id={id('Tire')} cx=".5" cy=".5" r=".5">
                <stop offset=".55" stopColor="#2b2b2e" />
                <stop offset=".85" stopColor="#151517" />
                <stop offset="1" stopColor="#050506" />
              </radialGradient>
              <radialGradient id={id('Rim')} cx=".42" cy=".38" r=".6">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".45" stopColor="#b9c0c8" />
                <stop offset="1" stopColor="#555c64" />
              </radialGradient>
              <radialGradient id={id('Lamp')} cx=".4" cy=".4" r=".6">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".5" stopColor="#fff3c4" />
                <stop offset="1" stopColor="#c9b98a" />
              </radialGradient>
              <linearGradient id={id('Beam')} x1="0" x2="1">
                <stop offset="0" stopColor="#fff5cf" stopOpacity=".95" />
                <stop offset="1" stopColor="#fff5cf" stopOpacity="0" />
              </linearGradient>
              <filter id={id('Blur')} x="-20%" y="-200%" width="140%" height="500%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
              <filter id={id('Glow')} x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>

            {/* headlight beam (night) */}
            <path className={styles.beam} d="M368 176 L640 120 L640 262Z" fill={`url(#${id('Beam')})`} />
            {/* contact shadow */}
            <ellipse cx="228" cy="290" rx="190" ry="9" fill="#000" opacity=".5" filter={`url(#${id('Blur')})`} />

            <g className={styles.body}>
              {/* wheel wells */}
              <circle cx="110" cy="252" r="39" fill="#120a0e" />
              <circle cx="348" cy="258" r="31" fill="#120a0e" />

              {/* roof canopy */}
              <path d="M34 58 Q36 30 66 27 L298 25 Q332 25 344 46 L348 60 L34 60Z" fill={`url(#${id('Roof')})`} />
              <path d="M40 35 L336 33" stroke="#5b5b60" strokeWidth="1.2" strokeDasharray="4 4" opacity=".8" />
              <path d="M66 27 L298 25" stroke="#6b6b70" strokeWidth="1.5" opacity=".7" />
              <rect x="32" y="58" width="318" height="5" rx="2" fill={`url(#${id('Chrome')})`} />

              {/* LED strip under the roof */}
              <g className={styles.leds}>
                <circle cx="60" cy="67" r="2" />
                <circle cx="80" cy="67" r="2" />
                <circle cx="100" cy="67" r="2" />
                <circle cx="120" cy="67" r="2" />
                <circle cx="140" cy="67" r="2" />
                <circle cx="160" cy="67" r="2" />
                <circle cx="180" cy="67" r="2" />
                <circle cx="200" cy="67" r="2" />
                <circle cx="220" cy="67" r="2" />
              </g>

              {/* open side: passenger & driver interior */}
              <path d="M52 63 L230 63 L230 152 L52 152Z" fill={`url(#${id('Inside')})`} />
              <path d="M238 63 L326 63 L344 152 L238 152Z" fill={`url(#${id('Inside')})`} />

              {/* passenger bench */}
              <rect x="66" y="92" width="150" height="44" rx="9" fill={`url(#${id('Seat')})`} />
              <path d="M90 96v36M116 96v36M142 96v36M168 96v36M194 96v36" stroke="#2a0a12" strokeWidth="1.5" opacity=".7" />
              <rect x="66" y="92" width="150" height="6" rx="3" fill="#a24356" opacity=".6" />

              {/* grab rail */}
              <path d="M58 84 L226 84" stroke={`url(#${id('Chrome')})`} strokeWidth="3.5" strokeLinecap="round" />

              {/* driver seat, dashboard */}
              <path d="M246 118 Q246 108 258 108 L290 108 Q298 108 298 118 L298 140 L246 140Z" fill={`url(#${id('Seat')})`} />
              <path d="M300 152 L312 98 Q316 92 326 94 L340 150Z" fill="#141216" />

              {/* Egyptian Driver Character ("الأسطى") */}
              <g className={styles.driver}>
                {/* shirt / torso */}
                <path d="M254 146 L258 112 Q272 104 288 112 L294 146 Z" fill="#ffd45e" stroke="#1b1224" strokeWidth="2.2" />
                <path d="M266 111 L274 126 L282 111" fill="#2ba6b4" stroke="#1b1224" strokeWidth="1.8" />
                {/* neck */}
                <rect x="270" y="98" width="10" height="12" rx="4" fill="#c78158" />
                {/* head */}
                <ellipse cx="278" cy="86" rx="14" ry="15" fill="#d99266" stroke="#1b1224" strokeWidth="2.2" />
                {/* ear */}
                <circle cx="264" cy="88" r="3.5" fill="#d99266" stroke="#1b1224" strokeWidth="1.6" />
                {/* hair & visor cap */}
                <path d="M263 83 C263 68 292 67 293 80 C286 75 271 75 263 83 Z" fill="#1b1224" />
                <path d="M277 73 L301 77 Q294 82 280 79 Z" fill="#ff5d7a" stroke="#1b1224" strokeWidth="1.8" />
                {/* aviator sunglasses (facing right) */}
                <rect x="279" y="81" width="13" height="7" rx="3" fill="#110d18" stroke="#ffd45e" strokeWidth="1.2" />
                <path d="M282 83.5 L288 83.5" stroke="#ffd45e" strokeWidth="1.4" strokeLinecap="round" opacity=".85" />
                {/* mustache & happy smile */}
                <path d="M280 93 Q287 90 293 93.5" stroke="#1b1224" strokeWidth="2.8" strokeLinecap="round" fill="none" />
                <path d="M282 96.5 Q286 99 290 96.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                {/* steering arm */}
                <path d="M276 120 Q288 120 296 112" stroke="#ffd45e" strokeWidth="8" strokeLinecap="round" fill="none" />
                <circle cx="297" cy="112" r="4.5" fill="#d99266" stroke="#1b1224" strokeWidth="1.5" />
                {/* waving arm when honking */}
                <g className={styles.driverWave}>
                  <path d="M266 118 Q254 102 256 84" stroke="#ffd45e" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <circle cx="256" cy="81" r="4.8" fill="#d99266" stroke="#1b1224" strokeWidth="1.5" />
                </g>
              </g>

              {/* handlebar */}
              <path d="M322 104 L296 112" stroke={`url(#${id('Chrome')})`} strokeWidth="4" strokeLinecap="round" />
              <rect x="286" y="108" width="14" height="7" rx="3.5" fill="#0b0b0c" transform="rotate(-16 293 111)" />

              {/* pillars */}
              <path d="M38 60 L54 60 L54 152 L44 152 Q36 150 36 140Z" fill={`url(#${id('Roof')})`} />
              <rect x="229" y="60" width="9" height="92" fill={`url(#${id('Roof')})`} />

              {/* windshield + frame */}
              <path d="M326 60 L338 60 L360 152 L344 152Z" fill="#101013" />
              <path d="M338 62 L346 62 L366 150 L360 150Z" fill={`url(#${id('Glass')})`} />
              <path d="M341 70 L356 136" stroke="#fff" strokeWidth="1.6" opacity=".7" />
              <path d="M352 90 L344 128" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />

              {/* mirror */}
              <path d="M344 86 Q356 72 364 60" stroke="#1a1a1d" strokeWidth="2.5" fill="none" />
              <ellipse cx="367" cy="53" rx="6" ry="10" fill={`url(#${id('Chrome')})`} transform="rotate(14 367 53)" />
              <ellipse cx="368" cy="53" rx="3.5" ry="7" fill="#7fb8cf" transform="rotate(14 368 53)" />

              {/* rear tub */}
              <path d="M40 152 L266 152 L266 246 L150 246 A40 40 0 0 0 70 246 L56 246 Q40 246 40 230Z" fill={`url(#${id('Paint')})`} />
              {/* front cowl / nose */}
              <path d="M262 152 L306 152 C336 152 358 164 368 188 C374 205 372 222 366 232 L382 232 A34 34 0 0 0 314 236 L262 246Z" fill={`url(#${id('PaintNose')})`} />
              {/* panel seams */}
              <path d="M228 156 L228 244" stroke="#3d040a" strokeWidth="1.5" opacity=".7" />
              <path d="M262 156 L262 244" stroke="#3d040a" strokeWidth="1.2" opacity=".5" />
              {/* door-step & chassis */}
              <rect x="150" y="242" width="162" height="8" rx="3" fill="#1b1b1e" />
              <rect x="44" y="242" width="28" height="8" rx="3" fill="#1b1b1e" />
              {/* waist chrome trim */}
              <path d="M40 155 L306 155 C334 155 354 166 364 186" stroke={`url(#${id('Chrome')})`} strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* paint highlights */}
              <path d="M46 168 L262 168" stroke="#fff" strokeWidth="6" opacity=".18" strokeLinecap="round" />
              <path d="M276 166 C318 166 344 176 356 196" stroke="#fff" strokeWidth="5" opacity=".22" fill="none" strokeLinecap="round" />
              <path d="M46 214 L262 214" stroke="#e9c46a" strokeWidth="2" opacity=".85" />
              <path d="M46 219 L262 219" stroke="#e9c46a" strokeWidth="1" opacity=".6" />

              {/* Arabic sticker (counter-flipped when driving left) */}
              <g className={styles.decal}>
                <text
                  x="150"
                  y="204"
                  textAnchor="middle"
                  fontFamily="Lalezar, Cairo, 'Segoe UI', sans-serif"
                  fontSize="19"
                  fill="#fff6ea"
                  opacity=".93"
                  direction="rtl"
                >
                  توكلت على الله
                </text>
              </g>

              {/* tail light + reflector */}
              <rect x="40" y="174" width="7" height="24" rx="2" fill="#ff2a2a" />
              <rect className={styles.tailGlow} x="34" y="170" width="16" height="32" rx="6" fill="#ff2a2a" filter={`url(#${id('Glow')})`} />
              <rect x="40" y="202" width="6" height="10" rx="2" fill="#ffae2a" />

              {/* headlight + indicator */}
              <circle cx="360" cy="178" r="12" fill={`url(#${id('Chrome')})`} />
              <circle cx="361" cy="178" r="8" fill={`url(#${id('Lamp')})`} />
              <circle className={styles.headGlow} cx="363" cy="178" r="13" fill="#fff4c4" filter={`url(#${id('Glow')})`} />
              <rect x="358" y="198" width="8" height="5" rx="2" fill="#ffae2a" />

              {/* exhaust */}
              <rect x="22" y="236" width="26" height="7" rx="3.5" fill={`url(#${id('Chrome')})`} />
              {/* front fork + mudguard */}
              <path d="M352 226 L348 258" stroke={`url(#${id('Chrome')})`} strokeWidth="6" strokeLinecap="round" />
              <path d="M316 248 A32 32 0 0 1 380 248 L374 250 A26 26 0 0 0 322 250Z" fill="#141417" />
            </g>

            {/* wheels */}
            <g className={styles.wheel}>
              <circle cx="110" cy="256" r="32" fill={`url(#${id('Tire')})`} />
              <circle cx="110" cy="256" r="29" fill="none" stroke="#3a3a3e" strokeWidth="2" strokeDasharray="3 4" />
              <circle cx="110" cy="256" r="17" fill={`url(#${id('Rim')})`} />
              <circle cx="110" cy="256" r="6" fill="#3d4248" />
              <g fill="#3d4248">
                <circle cx="110" cy="245" r="1.8" />
                <circle cx="120.5" cy="252.6" r="1.8" />
                <circle cx="116.5" cy="265" r="1.8" />
                <circle cx="103.5" cy="265" r="1.8" />
                <circle cx="99.5" cy="252.6" r="1.8" />
              </g>
            </g>
            <g className={styles.wheel}>
              <circle cx="348" cy="260" r="28" fill={`url(#${id('Tire')})`} />
              <circle cx="348" cy="260" r="25" fill="none" stroke="#3a3a3e" strokeWidth="2" strokeDasharray="3 4" />
              <circle cx="348" cy="260" r="15" fill={`url(#${id('Rim')})`} />
              <circle cx="348" cy="260" r="5" fill="#3d4248" />
              <g fill="#3d4248">
                <circle cx="348" cy="250.5" r="1.6" />
                <circle cx="357" cy="257" r="1.6" />
                <circle cx="353.5" cy="268" r="1.6" />
                <circle cx="342.5" cy="268" r="1.6" />
                <circle cx="339" cy="257" r="1.6" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    );
  }
);

TukTuk.displayName = 'TukTuk';
