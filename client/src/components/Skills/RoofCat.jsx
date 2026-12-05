import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SHOPS, CAT_STARTLE_PHRASES, CAT_SETTLE_PHRASES } from './skills.data';
import styles from './Skills.module.css';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const RoofCat = ({ shopRefs }) => {
  const [shopId, setShopId] = useState('backend');
  const [phase, setPhase] = useState('sleeping'); // 'sleeping' | 'startled' | 'walking'
  const [pos, setPos] = useState({ x: 0, y: 0, ready: false });
  const [isLeft, setIsLeft] = useState(false);
  const [walkDur, setWalkDur] = useState(0);
  const [bubble, setBubble] = useState({ visible: false, text: '' });

  const shopIdRef = useRef('backend');
  const busyRef = useRef(false);
  const actionTokenRef = useRef(0);
  const mountedRef = useRef(true);
  const lastPhraseRef = useRef(-1);
  const bubbleTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  const getRoofCoords = useCallback(
    (id) => {
      const el = shopRefs?.current?.[id];
      if (!el) return null;
      return {
        // Place neatly near center of the roof between dish (left) and tank (right)
        x: Math.round(el.offsetLeft + el.offsetWidth * 0.42),
        // Top of the roof ledge sits 8px above shopEl.offsetTop
        y: Math.round(el.offsetTop - 8),
      };
    },
    [shopRefs]
  );

  // Sync cat position on mount and window resize
  useEffect(() => {
    mountedRef.current = true;

    const place = () => {
      const coords = getRoofCoords(shopIdRef.current);
      if (coords) {
        setWalkDur(0);
        setPos({ x: coords.x, y: coords.y, ready: true });
      }
    };

    place();
    const raf = requestAnimationFrame(place);
    const t = setTimeout(place, 180);
    window.addEventListener('resize', place);

    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(raf);
      clearTimeout(t);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      window.removeEventListener('resize', place);
    };
  }, [getRoofCoords]);

  const showBubble = useCallback((text, ms = 1800) => {
    setBubble({ visible: true, text });
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      setBubble((prev) => ({ ...prev, visible: false }));
    }, ms);
  }, []);

  // Cute synthesized startled cat "Meeeow!" using Web Audio API
  const playMeow = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtxRef.current = audioCtxRef.current || new AudioCtx();
      const actx = audioCtxRef.current;
      if (actx.state === 'suspended') actx.resume();

      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const osc2 = actx.createOscillator();
      const filter = actx.createBiquadFilter();
      const gain = actx.createGain();

      osc.type = 'triangle';
      osc2.type = 'sine';
      // Expressive cat meow pitch contour: quick rise then nasal fall
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.11);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.24);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.44);

      osc2.frequency.setValueAtTime(1040, now);
      osc2.frequency.exponentialRampToValueAtTime(1960, now + 0.11);
      osc2.frequency.exponentialRampToValueAtTime(1100, now + 0.44);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(950, now + 0.42);
      filter.Q.value = 2.6;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.05);
      gain.gain.setValueAtTime(0.12, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.48);
      osc2.stop(now + 0.48);
    } catch {
      // Ignore Web Audio autoplay restrictions
    }
  }, []);

  const handleClick = useCallback(
    async (e) => {
      e.stopPropagation();
      if (busyRef.current) return;
      busyRef.current = true;
      const myToken = ++actionTokenRef.current;

      // 1. Pick a random non-repeating startled phrase & meow!
      let idx = Math.floor(Math.random() * CAT_STARTLE_PHRASES.length);
      if (idx === lastPhraseRef.current) {
        idx = (idx + 1) % CAT_STARTLE_PHRASES.length;
      }
      lastPhraseRef.current = idx;
      const startleText = CAT_STARTLE_PHRASES[idx];

      playMeow();
      setPhase('startled');
      // Keep the startled message clearly visible throughout jump, walk, and settling pause
      showBubble(startleText, 4600);

      // Pick a different house's rooftop to move to
      const others = SHOPS.filter((s) => s.id !== shopIdRef.current);
      const nextShop = others[Math.floor(Math.random() * others.length)];
      const targetCoords = nextShop ? getRoofCoords(nextShop.id) : null;
      const reduce = prefersReducedMotion();

      await wait(reduce ? 180 : 760);
      if (!mountedRef.current || myToken !== actionTokenRef.current) return;

      // 2. Walk / trot across the rooftops to the new house
      if (nextShop && targetCoords) {
        const currentCoords = getRoofCoords(shopIdRef.current) || pos;
        const dist = Math.abs(targetCoords.x - currentCoords.x);
        const dur = reduce ? 0 : Math.min(1.5, Math.max(0.75, dist / 440));

        setIsLeft(targetCoords.x < currentCoords.x);
        setWalkDur(dur);
        setPhase('walking');
        setPos({ x: targetCoords.x, y: targetCoords.y, ready: true });

        await wait(dur * 1000 + 80);
        if (!mountedRef.current || myToken !== actionTokenRef.current) return;

        shopIdRef.current = nextShop.id;
        setShopId(nextShop.id);
      }

      // 3. Curl back up on the new roof & let the user finish reading the first message
      setPhase('sleeping');
      busyRef.current = false;

      await wait(reduce ? 900 : 1450);
      if (!mountedRef.current || myToken !== actionTokenRef.current) return;

      // Brief clean beat before popping up the calm/sleepy second message
      setBubble((prev) => ({ ...prev, visible: false }));
      await wait(240);
      if (!mountedRef.current || myToken !== actionTokenRef.current) return;

      const settleText =
        CAT_SETTLE_PHRASES[Math.floor(Math.random() * CAT_SETTLE_PHRASES.length)];
      showBubble(settleText, 2500);
    },
    [getRoofCoords, playMeow, pos, showBubble]
  );

  if (!pos.ready) return null;

  const isRightEdge = shopId === 'workflow';
  const isLeftEdge = shopId === 'frontend';

  return (
    <button
      type="button"
      className={`${styles.roofCat} ${phase === 'startled' ? styles.catStartled : ''} ${phase === 'walking' ? styles.catWalking : ''} ${isLeft ? styles.catLeft : ''}`}
      style={{
        '--cx': `${pos.x}px`,
        '--cy': `${pos.y}px`,
        '--cdur': `${walkDur}s`,
      }}
      onClick={handleClick}
      aria-label="Sleeping rooftop cat — click to wake it up"
      title="دوس على القطة!"
    >
      {/* Speech bubble */}
      <span
        className={`${styles.catBubble} ${bubble.visible ? styles.catBubbleOn : ''} ${isRightEdge ? styles.catBubbleRightEdge : ''} ${isLeftEdge ? styles.catBubbleLeftEdge : ''}`}
        lang="ar"
        dir="rtl"
        aria-live="polite"
      >
        {bubble.text}
      </span>

      {/* Sleeping zzz */}
      {phase === 'sleeping' && (
        <span className={styles.zzz} aria-hidden="true">
          z z
        </span>
      )}

      {/* Startled exclamation spark */}
      {phase === 'startled' && (
        <span className={styles.catBang} aria-hidden="true">
          !
        </span>
      )}

      {/* Cat SVG body (3 poses: sleeping / startled / walking) */}
      <span className={styles.catSprite} aria-hidden="true">
        {phase === 'sleeping' && (
          <svg viewBox="0 0 70 36">
            <path
              className={styles.tail}
              d="M8 30 C-2 26 0 12 8 14"
              stroke="#2a1638"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M8 34 C6 18 24 14 40 16 C46 10 58 10 62 18 L66 10 L66 22 C68 30 62 34 54 34Z"
              fill="#ff9e4d"
              stroke="#2a1638"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M52 12 l3 -7 4 6M60 12l4 -7 2 7"
              fill="#ff9e4d"
              stroke="#2a1638"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M54 24 q3 2 6 0" stroke="#2a1638" strokeWidth="2" fill="none" />
            <path
              d="M22 22 q6 -3 10 0M28 28 q6 -3 10 0"
              stroke="#d9762f"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
        )}

        {phase === 'startled' && (
          <svg viewBox="0 0 70 46">
            {/* puffed upright startled tail */}
            <path
              d="M12 28 C2 20 4 5 11 4"
              stroke="#2a1638"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M12 28 C3 20 5 6 11 5"
              stroke="#ff9e4d"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* arched back + startled legs */}
            <path
              d="M14 42 L17 28 C18 10 38 10 43 22 L47 22 L51 42 L44 42 L42 32 L24 32 L21 42 Z"
              fill="#ff9e4d"
              stroke="#2a1638"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* head + ears */}
            <circle cx="52" cy="18" r="10.5" fill="#ff9e4d" stroke="#2a1638" strokeWidth="3" />
            <path
              d="M44 10 l2 -8 6 5 M54 9 l5 -7 3 8"
              fill="#ff9e4d"
              stroke="#2a1638"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* wide startled eyes + open meow mouth */}
            <circle cx="49" cy="17" r="2.6" fill="#fff" stroke="#2a1638" strokeWidth="1.4" />
            <circle cx="49.5" cy="17" r="1.2" fill="#2a1638" />
            <circle cx="56.5" cy="17" r="2.6" fill="#fff" stroke="#2a1638" strokeWidth="1.4" />
            <circle cx="57" cy="17" r="1.2" fill="#2a1638" />
            <ellipse cx="53" cy="22.5" rx="2.6" ry="2" fill="#ff5d7a" stroke="#2a1638" strokeWidth="1.4" />
          </svg>
        )}

        {phase === 'walking' && (
          <svg viewBox="0 0 70 46">
            {/* happy swishing raised tail */}
            <path
              className={styles.tail}
              d="M12 26 C3 22 4 10 12 9"
              stroke="#2a1638"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            {/* back legs */}
            <g className={styles.catLegA}>
              <rect x="16" y="30" width="6" height="13" rx="3" fill="#e58638" stroke="#2a1638" strokeWidth="2.2" />
              <rect x="42" y="30" width="6" height="13" rx="3" fill="#e58638" stroke="#2a1638" strokeWidth="2.2" />
            </g>
            {/* torso */}
            <rect x="12" y="18" width="38" height="17" rx="8.5" fill="#ff9e4d" stroke="#2a1638" strokeWidth="3" />
            <path d="M22 22 q5 -2 9 0 M28 27 q5 -2 9 0" stroke="#d9762f" strokeWidth="2.2" fill="none" />
            {/* front legs */}
            <g className={styles.catLegB}>
              <rect x="22" y="30" width="6" height="13" rx="3" fill="#ff9e4d" stroke="#2a1638" strokeWidth="2.2" />
              <rect x="37" y="30" width="6" height="13" rx="3" fill="#ff9e4d" stroke="#2a1638" strokeWidth="2.2" />
            </g>
            {/* head */}
            <circle cx="53" cy="18" r="10" fill="#ff9e4d" stroke="#2a1638" strokeWidth="3" />
            <path
              d="M46 10 l2 -7 5 5 M55 10 l4 -7 3 8"
              fill="#ff9e4d"
              stroke="#2a1638"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* determined annoyed eyes */}
            <circle cx="51" cy="17" r="1.8" fill="#2a1638" />
            <circle cx="57" cy="17" r="1.8" fill="#2a1638" />
            <path d="M49 14 l4 1.5 M59 14 l-4 1.5" stroke="#2a1638" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M52 22 q2 1.5 4 0" stroke="#2a1638" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </svg>
        )}
      </span>
    </button>
  );
};
