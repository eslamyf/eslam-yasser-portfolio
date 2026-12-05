import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, label, [data-magnetic], .clickable, .mag, .slab, .xs__item, [data-id]';

/**
 * Draw an Egyptian Golden Pyramid-Lotus Pharaonic Scepter (عصا هرمية بلوتس فرعوني)
 * pointing cleanly at (x, y) — zero cross / plus shapes anywhere.
 */
const drawPharaohLotusStaff = (ctx, x, y, tapKick, isDark) => {
  ctx.save();
  ctx.translate(x, y);
  // Diagonal wand tilt pointing top-left right at cursor hot-spot, gentle tap kick on click
  ctx.rotate(-0.62 - tapKick * 0.26);

  const ink = '#2a1638';
  const goldLight = '#fff3b0';
  const goldMid = '#ffd45e';
  const goldDeep = '#d98f22';
  const turquoise = '#2ba6b4';
  const crimson = '#d6305a';

  ctx.shadowColor = isDark ? 'rgba(255, 212, 94, 0.85)' : 'rgba(214, 48, 90, 0.42)';
  ctx.shadowBlur = isDark ? 12 : 7;

  // 1. Tapered golden staff shaft (y = 12..36)
  const shaftGrad = ctx.createLinearGradient(-3, 12, 3, 12);
  shaftGrad.addColorStop(0, goldDeep);
  shaftGrad.addColorStop(0.45, goldLight);
  shaftGrad.addColorStop(1, goldDeep);

  ctx.beginPath();
  ctx.moveTo(-2.6, 11.5);
  ctx.lineTo(2.6, 11.5);
  ctx.lineTo(1.7, 35.5);
  ctx.arc(0, 35.5, 1.7, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = shaftGrad;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.shadowBlur = 0;

  // 2. Royal Pharaonic turquoise & crimson collar stripes along the shaft
  const bands = [
    { y: 14.0, h: 2.5, color: turquoise },
    { y: 17.6, h: 2.1, color: crimson },
    { y: 20.8, h: 2.1, color: turquoise },
    { y: 30.8, h: 2.1, color: turquoise },
  ];
  bands.forEach((b) => {
    ctx.fillStyle = b.color;
    ctx.fillRect(-2.1, b.y, 4.2, b.h);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.8;
    ctx.strokeRect(-2.1, b.y, 4.2, b.h);
  });

  // 3. Blooming Egyptian Lotus petals cradling the golden pyramid capstone (no horizontal crossbar)
  ctx.beginPath();
  ctx.moveTo(-3.2, 12);
  ctx.quadraticCurveTo(-7.2, 8.5, -5.4, 5.2);
  ctx.quadraticCurveTo(-2.8, 7.6, 0, 8.2);
  ctx.quadraticCurveTo(2.8, 7.6, 5.4, 5.2);
  ctx.quadraticCurveTo(7.2, 8.5, 3.2, 12);
  ctx.closePath();
  ctx.fillStyle = turquoise;
  ctx.fill();
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // 4. Golden Pyramid / Obelisk tip right at (0, 0) — left lit facet & right shaded facet
  ctx.beginPath();
  ctx.moveTo(0, -1.5);
  ctx.lineTo(-5.0, 9.2);
  ctx.lineTo(0, 10.6);
  ctx.closePath();
  ctx.fillStyle = goldLight;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -1.5);
  ctx.lineTo(5.0, 9.2);
  ctx.lineTo(0, 10.6);
  ctx.closePath();
  ctx.fillStyle = goldMid;
  ctx.fill();

  // Crisp pyramid outline + center ridge
  ctx.beginPath();
  ctx.moveTo(0, -1.5);
  ctx.lineTo(-5.0, 9.2);
  ctx.lineTo(0, 10.6);
  ctx.lineTo(5.0, 9.2);
  ctx.closePath();
  ctx.lineWidth = 1.45;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -1.2);
  ctx.lineTo(0, 10.4);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = 'rgba(42, 22, 56, 0.35)';
  ctx.stroke();

  // Glowing golden solar jewel dot at the base of the pyramid
  ctx.beginPath();
  ctx.arc(0, 9.6, 1.9, 0, Math.PI * 2);
  ctx.fillStyle = crimson;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.restore();
};

export const CustomCursor = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = window.devicePixelRatio || 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const isMobile = () => {
      return (
        window.innerWidth <= 860 ||
        window.matchMedia('(max-width: 860px)').matches ||
        window.matchMedia('(pointer: coarse)').matches
      );
    };

    if (isMobile()) {
      document.documentElement.classList.remove('has-cursor');
      return;
    }

    const resize = () => {
      if (isMobile()) {
        document.documentElement.classList.remove('has-cursor');
        if (ctx) ctx.clearRect(0, 0, width, height);
        return;
      }
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let points = [];
    let bursts = [];
    const TRAIL_DURATION = 350; // ms trail lifetime
    const CLICK_STAFF_HOLD = 440; // ms pharaoh staff stays visible after clicking
    let mouseX = -100;
    let mouseY = -100;
    let prevX = -100;
    let prevY = -100;
    let lastTime = performance.now();
    let lastClickTime = -9999;
    let isHover = false;
    let isDown = false;
    let isInside = false;
    let hasMoved = false;

    const handleMouseMove = (e) => {
      if (isMobile()) {
        isInside = false;
        points = [];
        return;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      isInside = true;

      if (!hasMoved) {
        hasMoved = true;
        document.documentElement.classList.add('has-cursor');
      }

      const now = performance.now();
      const dist = Math.hypot(mouseX - prevX, mouseY - prevY);

      if (dist > 1.5 || now - lastTime > 20) {
        points.push({
          x: mouseX,
          y: mouseY,
          time: now,
        });
        prevX = mouseX;
        prevY = mouseY;
        lastTime = now;
      }

      startRender();
    };

    const handleMouseDown = (e) => {
      if (isMobile()) return;
      isDown = true;
      const now = performance.now();
      lastClickTime = now;
      bursts.push({
        x: e.clientX ?? mouseX,
        y: e.clientY ?? mouseY,
        time: now,
      });
      startRender();
    };

    const handleMouseUp = () => {
      isDown = false;
      startRender();
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target && typeof target.closest === 'function' && target.closest(INTERACTIVE_SELECTOR)) {
        isHover = true;
      } else {
        isHover = false;
      }
    };

    const handleMouseLeave = () => {
      isInside = false;
    };

    const handleMouseEnter = () => {
      isInside = true;
      startRender();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let rafId = null;
    let isRendering = false;

    const startRender = () => {
      if (isMobile() || isRendering) return;
      isRendering = true;
      rafId = requestAnimationFrame(render);
    };

    const render = () => {
      if (isMobile()) {
        isRendering = false;
        if (ctx) ctx.clearRect(0, 0, width, height);
        return;
      }
      const now = performance.now();

      // Clean up old trail points & click bursts
      points = points.filter((p) => now - p.time < TRAIL_DURATION);
      bursts = bursts.filter((b) => now - b.time < 420);

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const styles = getComputedStyle(document.documentElement);
      const primaryColor = styles.getPropertyValue('--primary').trim() || '#ff5d7a';
      const accentColor = styles.getPropertyValue('--accent').trim() || '#ffd45e';
      const primaryStrong = styles.getPropertyValue('--primary-strong').trim() || '#d6305a';
      const glowColor = isDark ? accentColor : primaryStrong;
      const auraColor = glowColor;
      const coreColor = isDark ? '#fff6ea' : primaryColor;

      // 1. Moving sunset ink trail (kept exactly as before)
      if (points.length >= 2) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isDark ? 12 : 8;

        for (let i = 1; i < points.length; i++) {
          const pPrev = points[i - 1];
          const pCurr = points[i];
          const pNext = points[i + 1] || pCurr;

          const age = (now - pCurr.time) / TRAIL_DURATION;
          const t = Math.max(0, 1 - age);
          if (t <= 0) continue;

          const xc1 = (pPrev.x + pCurr.x) / 2;
          const yc1 = (pPrev.y + pCurr.y) / 2;
          const xc2 = (pCurr.x + pNext.x) / 2;
          const yc2 = (pCurr.y + pNext.y) / 2;

          const baseWidth = (isHover ? 5.8 : 4.2) * Math.pow(t, 1.2) + 0.8;
          const alpha = Math.min(1, Math.pow(t, 1.1) * (isHover ? 0.98 : 0.88));

          ctx.beginPath();
          ctx.moveTo(xc1, yc1);
          ctx.quadraticCurveTo(pCurr.x, pCurr.y, xc2, yc2);
          ctx.lineWidth = baseWidth * 1.9;
          ctx.globalAlpha = alpha * 0.45;
          ctx.strokeStyle = auraColor;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(xc1, yc1);
          ctx.quadraticCurveTo(pCurr.x, pCurr.y, xc2, yc2);
          ctx.lineWidth = baseWidth;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = coreColor;
          ctx.stroke();
        }

        ctx.restore();
      }

      // 2. Golden solar click burst ring + round glowing orbs (no plus/cross shapes)
      bursts.forEach((b) => {
        const p = Math.min(1, (now - b.time) / 420);
        const ease = 1 - Math.pow(1 - p, 3);
        const alpha = 1 - p;

        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2.2 * (1 - p * 0.5);
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4 + ease * 22, 0, Math.PI * 2);
        ctx.stroke();

        // 6 round golden solar sparks radiating outward
        ctx.fillStyle = isDark ? '#fff6ea' : accentColor;
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3 + p * 0.35;
          const dist = 7 + ease * 20;
          const orbR = Math.max(1.1, 2.8 * (1 - p * 0.7));
          ctx.beginPath();
          ctx.arc(b.x + Math.cos(ang) * dist, b.y + Math.sin(ang) * dist, orbR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 3. Cursor head: Golden Pyramid-Lotus Pharaonic Staff on hover/click, classic dot otherwise
      if (isInside && mouseX > -10 && mouseY > -10) {
        const sinceClick = now - lastClickTime;
        const recentlyClicked = sinceClick < CLICK_STAFF_HOLD;
        const showStaff = isHover || isDown || recentlyClicked;

        if (showStaff) {
          const tapProgress = Math.min(1, Math.max(0, sinceClick / 260));
          const tapKick = isDown ? 1 : recentlyClicked ? Math.sin(tapProgress * Math.PI) : 0;
          drawPharaohLotusStaff(ctx, mouseX, mouseY, tapKick, isDark);
        } else {
          ctx.save();
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = isDark ? 12 : 8;

          const tipRadius = 3.0;
          ctx.fillStyle = glowColor;
          ctx.beginPath();
          ctx.arc(mouseX, mouseY, tipRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fff6ea';
          ctx.beginPath();
          ctx.arc(mouseX, mouseY, tipRadius * 0.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      if (!isMobile() && (isInside || points.length > 0 || bursts.length > 0)) {
        rafId = requestAnimationFrame(render);
      } else {
        isRendering = false;
      }
    };

    if (!isMobile()) {
      startRender();
    }

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="cursor" id="cursor" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor__canvas" />
    </div>
  );
};
