import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SHOPS,
  SKILL_COUNTS,
  SHAABI_PHRASES,
  DEV_PHRASES,
  SHOP_PHRASES,
  HONK_LINES,
} from './skills.data';
import { ExplodedStack } from './ExplodedStack';
import { Bunting } from './Bunting';
import { SkillsHeader } from './SkillsHeader';
import { Stations } from './Stations';
import { Street } from './Street';
import styles from './Skills.module.css';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Classic iconic Egyptian musical tuk-tuk brass air-horn melodies
const HORN_MELODIES = [
  // Classic Egyptian street musical horn ("La Cucaracha" tuk-tuk air horn)
  [
    { f: 392.0, t: 0.0, d: 0.1 },
    { f: 392.0, t: 0.12, d: 0.1 },
    { f: 392.0, t: 0.24, d: 0.1 },
    { f: 523.25, t: 0.36, d: 0.2 },
    { f: 659.25, t: 0.58, d: 0.26 },
  ],
  // Classic Cairo brass double-tone horn ("Teet-Teet-Teeeet!")
  [
    { f: 440.0, t: 0.0, d: 0.11 },
    { f: 554.37, t: 0.13, d: 0.11 },
    { f: 440.0, t: 0.26, d: 0.11 },
    { f: 659.25, t: 0.39, d: 0.28 },
  ],
];

export const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeShopId, setActiveShopId] = useState(null);
  const [displayCount, setDisplayCount] = useState(0);
  const [openShops, setOpenShops] = useState({});
  const [dimShops, setDimShops] = useState({});
  const [tukState, setTukState] = useState({
    x: -180,
    dur: 1.4,
    isMoving: false,
    isLeft: false,
    isTalking: false,
    isHonking: false,
    bubbleText: 'بيب بيب يا باشا! 🛺',
  });

  const streetRef = useRef(null);
  const tukRef = useRef(null);
  const shopRefs = useRef({});
  const posRef = useRef(-180);
  const tokenRef = useRef(0);
  const countRef = useRef(0);
  const countRafRef = useRef(null);
  const bubbleTimerRef = useRef(null);
  const honkTimerRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const streetScrollTimerRef = useRef(null);
  const programmaticTimerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const hoveredShopRef = useRef(null);
  const recentPhrasesRef = useRef([]);
  const lastHonkIdxRef = useRef(-1);
  const audioCtxRef = useRef(null);
  const lastOpenIdRef = useRef(null);
  const isMovingRef = useRef(false);
  const mountedRef = useRef(true);
  const inViewRef = useRef(false);
  const startedRef = useRef(false);
  const honkIdxRef = useRef(0);

  const pickRandomPhrase = useCallback((shopId) => {
    const shopSpecific = (shopId && SHOP_PHRASES[shopId]) || [];
    const devPool = [...shopSpecific, ...DEV_PHRASES];
    // Balanced mix: ~50% Egyptian shaabi street humor + ~50% Egyptian programming/shop humor (56 unique lines)
    const primaryPool = Math.random() < 0.5 ? SHAABI_PHRASES : devPool;
    const fallbackPool = [...SHAABI_PHRASES, ...devPool];

    const recent = recentPhrasesRef.current;
    let candidates = primaryPool.filter((p) => !recent.includes(p));
    if (candidates.length === 0) {
      candidates = fallbackPool.filter((p) => !recent.includes(p));
    }
    if (candidates.length === 0) {
      candidates = fallbackPool;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentPhrasesRef.current = [...recent.slice(-15), chosen];
    return chosen;
  }, []);

  const setShopRef = useCallback((id, el) => {
    shopRefs.current[id] = el;
  }, []);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countTo = useCallback((target) => {
    if (countRafRef.current) cancelAnimationFrame(countRafRef.current);
    const from = countRef.current;
    if (prefersReducedMotion()) {
      countRef.current = target;
      setDisplayCount(target);
      return;
    }
    const t0 = performance.now();
    const step = (now) => {
      if (!mountedRef.current) return;
      const k = Math.min(1, (now - t0) / 700);
      const val = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      countRef.current = val;
      setDisplayCount(val);
      if (k < 1) {
        countRafRef.current = requestAnimationFrame(step);
      }
    };
    countRafRef.current = requestAnimationFrame(step);
  }, []);

  const say = useCallback((text, ms = 1600) => {
    setTukState((prev) => ({ ...prev, bubbleText: text, isTalking: true }));
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      setTukState((prev) => ({ ...prev, isTalking: false }));
    }, ms);
  }, []);

  const centerOf = useCallback((shopId) => {
    const shopEl = shopRefs.current[shopId];
    const tukEl = tukRef.current;
    if (!shopEl || !tukEl) return posRef.current;
    return shopEl.offsetLeft + shopEl.offsetWidth / 2 - tukEl.offsetWidth / 2;
  }, []);

  const isScrollableStreet = useCallback(() => {
    const streetEl = streetRef.current;
    return Boolean(streetEl && streetEl.scrollWidth > streetEl.clientWidth + 8);
  }, []);

  const follow = useCallback((shopId) => {
    const streetEl = streetRef.current;
    const shopEl = shopRefs.current[shopId];
    if (!streetEl || !shopEl) return;
    if (streetEl.scrollWidth > streetEl.clientWidth + 8) {
      isProgrammaticScrollRef.current = true;
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
      streetEl.scrollTo({
        left: shopEl.offsetLeft + shopEl.offsetWidth / 2 - streetEl.clientWidth / 2,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      programmaticTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 650);
    }
  }, []);

  const getCurrentX = useCallback(() => {
    const tukEl = tukRef.current;
    if (tukEl && typeof window !== 'undefined' && typeof DOMMatrix !== 'undefined') {
      try {
        const tf = window.getComputedStyle(tukEl).transform;
        if (tf && tf !== 'none') {
          const m = new DOMMatrix(tf);
          if (Number.isFinite(m.m41)) return m.m41;
        }
      } catch {
        // fallback to ref
      }
    }
    return posRef.current;
  }, []);

  const driveTo = useCallback(
    async (targetX, myToken, { speed = 620 } = {}) => {
      const currentX = getCurrentX();
      const dist = Math.abs(targetX - currentX);
      if (dist < 4) return;
      const goingLeft = targetX < currentX;
      const reduce = prefersReducedMotion();
      const dur = reduce ? 0 : Math.min(2.6, 0.45 + dist / speed);

      isMovingRef.current = true;
      posRef.current = targetX;
      setTukState((prev) => ({
        ...prev,
        x: targetX,
        dur,
        isLeft: goingLeft,
        isMoving: !reduce,
      }));

      await wait(dur * 1000 + 40);
      if (!mountedRef.current || myToken !== tokenRef.current) return;
      isMovingRef.current = false;
      setTukState((prev) => ({ ...prev, isMoving: false }));
    },
    [getCurrentX]
  );

  // Gentle ping-pong street patrol (desktop only — on mobile the tuk-tuk follows the swiped house)
  const startPatrol = useCallback(
    async (targets, myToken, initialWait = 2800) => {
      if (targets.length < 2 || prefersReducedMotion() || isScrollableStreet()) return;

      await wait(initialWait);
      if (!mountedRef.current || myToken !== tokenRef.current) return;

      let idx = targets.findIndex((s) => s.id === lastOpenIdRef.current);
      if (idx < 0) idx = 0;
      let dir = idx === targets.length - 1 ? -1 : 1;

      while (mountedRef.current && myToken === tokenRef.current) {
        if (!inViewRef.current || hoveredShopRef.current || isScrollableStreet()) {
          await wait(700);
          continue;
        }

        idx += dir;
        if (idx >= targets.length) {
          idx = targets.length - 2;
          dir = -1;
        } else if (idx < 0) {
          idx = 1;
          dir = 1;
        }

        const nextShop = targets[idx];
        if (!nextShop) break;

        await driveTo(centerOf(nextShop.id), myToken, { speed: 430 });
        if (!mountedRef.current || myToken !== tokenRef.current) return;

        lastOpenIdRef.current = nextShop.id;
        setActiveShopId(nextShop.id);
        setOpenShops((prev) => (prev[nextShop.id] ? prev : { ...prev, [nextShop.id]: true }));
        say(pickRandomPhrase(nextShop.id), 2100);

        await wait(3000);
      }
    },
    [centerOf, driveTo, isScrollableStreet, pickRandomPhrase, say]
  );

  const tour = useCallback(
    async (filter) => {
      const myToken = ++tokenRef.current;
      const targets = SHOPS.filter((s) => filter === 'all' || s.group === filter);
      if (targets.length === 0) return;

      const targetIds = new Set(targets.map((s) => s.id));
      const nextDim = {};
      SHOPS.forEach((s) => {
        nextDim[s.id] = !targetIds.has(s.id);
      });
      setDimShops(nextDim);
      setOpenShops((prev) => {
        const next = { ...prev };
        SHOPS.forEach((s) => {
          if (!targetIds.has(s.id)) next[s.id] = false;
        });
        return next;
      });

      const curX = getCurrentX();
      const firstX = centerOf(targets[0].id);
      const lastX = centerOf(targets[targets.length - 1].id);
      const route =
        Math.abs(firstX - curX) <= Math.abs(lastX - curX)
          ? targets
          : [...targets].reverse();

      const reduce = prefersReducedMotion();

      // On mobile horizontally-scrollable street, drive directly to the first matching shop
      // (and let the user's swipe naturally guide the tuk-tuk to any other house)
      if (isScrollableStreet()) {
        const firstShop = targets[0];
        follow(firstShop.id);
        const destX = centerOf(firstShop.id);
        if (Math.abs(destX - getCurrentX()) >= 4) {
          await driveTo(destX, myToken);
        }
        if (!mountedRef.current || myToken !== tokenRef.current) return;
        lastOpenIdRef.current = firstShop.id;
        setActiveShopId(firstShop.id);
        setOpenShops((prev) => ({ ...prev, [firstShop.id]: true }));
        say(pickRandomPhrase(firstShop.id), 2200);
        return;
      }

      for (const shop of route) {
        if (!mountedRef.current || myToken !== tokenRef.current) return;
        follow(shop.id);
        const destX = centerOf(shop.id);
        if (Math.abs(destX - getCurrentX()) >= 4) {
          await driveTo(destX, myToken);
        }
        if (!mountedRef.current || myToken !== tokenRef.current) return;

        lastOpenIdRef.current = shop.id;
        setActiveShopId(shop.id);
        setOpenShops((prev) => ({ ...prev, [shop.id]: true }));
        say(pickRandomPhrase(shop.id), 1400);
        await wait(reduce ? 0 : 620);
      }

      // Keep cruising smoothly between matching shops when multiple shops are active
      if (targets.length > 1 && !reduce && mountedRef.current && myToken === tokenRef.current) {
        startPatrol(targets, myToken, 2400);
      }
    },
    [centerOf, driveTo, follow, getCurrentX, isScrollableStreet, pickRandomPhrase, say, startPatrol]
  );

  const handleSelectFilter = useCallback(
    (filterId) => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      startedRef.current = true;
      setActiveFilter(filterId);
      countTo(SKILL_COUNTS[filterId] ?? SKILL_COUNTS.all);
      tour(filterId);
    },
    [countTo, tour]
  );

  // Visit any shop immediately (triggered on HOVER or CLICK) and show a fresh random phrase
  const visitShop = useCallback(
    async (shopId, { fromHover = false } = {}) => {
      const shop = SHOPS.find((s) => s.id === shopId);
      if (!shop) return;

      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      startedRef.current = true;
      const myToken = ++tokenRef.current;

      // If this shop was dimmed by another filter, un-dim the street so it's fully open
      const wasDimmed = Boolean(dimShops[shopId]);
      if (wasDimmed) {
        setActiveFilter('all');
        setDimShops({});
        countTo(SKILL_COUNTS.all);
      }

      setActiveShopId(shopId);
      if (!fromHover) {
        follow(shopId);
      }

      const targetX = centerOf(shopId);
      const alreadyHere = Math.abs(targetX - getCurrentX()) < 8;

      if (alreadyHere) {
        lastOpenIdRef.current = shopId;
        setOpenShops((prev) => ({ ...prev, [shopId]: true }));
        say(pickRandomPhrase(shopId), 2600);
        setTukState((prev) => ({ ...prev, isMoving: true }));
        await wait(380);
        if (!mountedRef.current || myToken !== tokenRef.current) return;
        setTukState((prev) => ({ ...prev, isMoving: false }));
      } else {
        await driveTo(targetX, myToken, { speed: fromHover ? 760 : 680 });
        if (!mountedRef.current || myToken !== tokenRef.current) return;
        lastOpenIdRef.current = shopId;
        setOpenShops((prev) => ({ ...prev, [shopId]: true }));
        say(pickRandomPhrase(shopId), 2600);
      }

      // If clicked (not hovered), resume gentle patrol after a calm pause
      if (!fromHover && !hoveredShopRef.current) {
        const activeTargets =
          activeFilter === 'all' || wasDimmed
            ? SHOPS
            : SHOPS.filter((s) => s.group === activeFilter);

        if (activeTargets.length > 1 && !prefersReducedMotion()) {
          startPatrol(activeTargets, myToken, 6500);
        }
      }
    },
    [
      activeFilter,
      centerOf,
      countTo,
      dimShops,
      driveTo,
      follow,
      getCurrentX,
      pickRandomPhrase,
      say,
      startPatrol,
    ]
  );

  const handleSelectShop = useCallback(
    (shopId) => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      visitShop(shopId, { fromHover: false });
    },
    [visitShop]
  );

  // Hovering ANY house sends the tuk-tuk right to it automatically without clicking
  const handleHoverShop = useCallback(
    (shopId) => {
      hoveredShopRef.current = shopId;
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

      const delay = dimShops[shopId] ? 180 : 65;
      hoverTimerRef.current = setTimeout(() => {
        if (!mountedRef.current || hoveredShopRef.current !== shopId) return;
        visitShop(shopId, { fromHover: true });
      }, delay);
    },
    [dimShops, visitShop]
  );

  const handleLeaveShop = useCallback(
    (shopId) => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (hoveredShopRef.current === shopId) {
        hoveredShopRef.current = null;
      }

      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      const activeTargets =
        activeFilter === 'all' ? SHOPS : SHOPS.filter((s) => s.group === activeFilter);

      if (activeTargets.length > 1 && !prefersReducedMotion()) {
        const currentToken = tokenRef.current;
        resumeTimerRef.current = setTimeout(() => {
          if (!mountedRef.current || hoveredShopRef.current) return;
          if (currentToken === tokenRef.current) {
            startPatrol(activeTargets, currentToken, 400);
          }
        }, 4500);
      }
    },
    [activeFilter, startPatrol]
  );

  // Play iconic Egyptian musical tuk-tuk horn + Arabic voice catchphrase (when available)
  const handleHonk = useCallback(() => {
    // Pick a random non-repeating honk line every click
    let nextIdx = Math.floor(Math.random() * HONK_LINES.length);
    if (HONK_LINES.length > 1 && nextIdx === lastHonkIdxRef.current) {
      nextIdx = (nextIdx + 1) % HONK_LINES.length;
    }
    lastHonkIdxRef.current = nextIdx;

    const line = HONK_LINES[nextIdx];
    const melody = HORN_MELODIES[honkIdxRef.current % HORN_MELODIES.length];
    honkIdxRef.current += 1;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = audioCtxRef.current || new AudioCtx();
        const actx = audioCtxRef.current;
        if (actx.state === 'suspended') actx.resume();

        const filter = actx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 960;
        filter.Q.value = 1.4;
        filter.connect(actx.destination);

        melody.forEach(({ f, t, d }) => {
          const start = actx.currentTime + t;
          const end = start + d;

          const gain = actx.createGain();
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.11, start + 0.018);
          gain.gain.setValueAtTime(0.095, Math.max(start + 0.02, end - 0.04));
          gain.gain.exponentialRampToValueAtTime(0.0001, end + 0.03);
          gain.connect(filter);

          // Dual slightly detuned brass oscillators for authentic street air-horn timbre
          [
            { type: 'sawtooth', mult: 1.0 },
            { type: 'triangle', mult: 1.007 },
          ].forEach(({ type, mult }) => {
            const osc = actx.createOscillator();
            osc.type = type;
            osc.frequency.setValueAtTime(f * mult, start);
            osc.connect(gain);
            osc.start(start);
            osc.stop(end + 0.04);
          });
        });
      }
    } catch {
      // Ignore Web Audio errors if blocked by browser autoplay policy
    }

    setTukState((prev) => ({ ...prev, isHonking: true }));
    if (honkTimerRef.current) clearTimeout(honkTimerRef.current);
    honkTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      setTukState((prev) => ({ ...prev, isHonking: false }));
    }, 2200);

    say(line.text, 2400);
  }, [say]);

  // Track street visibility and start initial tour
  useEffect(() => {
    mountedRef.current = true;

    const streetEl = streetRef.current;
    if (!streetEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        if (visible && !startedRef.current) {
          startedRef.current = true;
          countTo(SKILL_COUNTS.all);
          tour('all');
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(streetEl);
    return () => {
      mountedRef.current = false;
      tokenRef.current += 1;
      observer.disconnect();
      if (countRafRef.current) cancelAnimationFrame(countRafRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (honkTimerRef.current) clearTimeout(honkTimerRef.current);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      if (streetScrollTimerRef.current) clearTimeout(streetScrollTimerRef.current);
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    };
  }, [countTo, tour]);

  // Mobile: automatically drive the tuk-tuk to whichever house the user swipes onto
  useEffect(() => {
    const streetEl = streetRef.current;
    if (!streetEl) return;

    const findCenteredShop = () => {
      const viewCenter = streetEl.scrollLeft + streetEl.clientWidth / 2;
      let closest = null;
      let minDist = Infinity;
      for (const s of SHOPS) {
        const el = shopRefs.current[s.id];
        if (!el) continue;
        const shopCenter = el.offsetLeft + el.offsetWidth / 2;
        const d = Math.abs(shopCenter - viewCenter);
        if (d < minDist) {
          minDist = d;
          closest = s;
        }
      }
      return closest;
    };

    const onStreetScroll = () => {
      if (isProgrammaticScrollRef.current) return;
      if (streetEl.scrollWidth <= streetEl.clientWidth + 8) return;

      if (streetScrollTimerRef.current) clearTimeout(streetScrollTimerRef.current);
      streetScrollTimerRef.current = setTimeout(() => {
        if (!mountedRef.current || isProgrammaticScrollRef.current) return;
        const centered = findCenteredShop();
        if (!centered) return;
        const targetX = centerOf(centered.id);
        const needsDrive =
          centered.id !== lastOpenIdRef.current || Math.abs(targetX - getCurrentX()) > 12;
        if (needsDrive) {
          visitShop(centered.id, { fromHover: true });
        }
      }, 130);
    };

    streetEl.addEventListener('scroll', onStreetScroll, { passive: true });
    return () => {
      streetEl.removeEventListener('scroll', onStreetScroll);
      if (streetScrollTimerRef.current) clearTimeout(streetScrollTimerRef.current);
    };
  }, [centerOf, getCurrentX, visitShop]);

  // Keep tuk-tuk aligned with its active shop after window resize
  useEffect(() => {
    const onResize = () => {
      const openId = lastOpenIdRef.current;
      if (openId && !isMovingRef.current) {
        const nextX = centerOf(openId);
        posRef.current = nextX;
        setTukState((prev) => ({ ...prev, x: nextX, dur: 0 }));
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [centerOf]);

  return (
    <section id="skills" aria-labelledby="skills-title">
      {/* 1. Original 3D Exploded Stack (04 Toolbox — The stack I think in.) */}
      <ExplodedStack />

      {/* 2. Interactive Cairo Tuk-tuk Street */}
      <div className={styles.skills} aria-labelledby="skills-street-title">
        <Bunting />
        <SkillsHeader displayCount={displayCount} />
        <Stations activeFilter={activeFilter} onSelect={handleSelectFilter} />
        <Street
          streetRef={streetRef}
          tukRef={tukRef}
          shopRefs={shopRefs}
          setShopRef={setShopRef}
          openShops={openShops}
          dimShops={dimShops}
          activeShopId={activeShopId}
          tukState={tukState}
          onSelectShop={handleSelectShop}
          onHoverShop={handleHoverShop}
          onLeaveShop={handleLeaveShop}
          onHonk={handleHonk}
        />
      </div>
    </section>
  );
};
