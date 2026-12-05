import React, { useState, useEffect, useRef, useCallback } from 'react';
import { initialCertificates } from '../../data/initialData';
import { certificateApi } from '../../api/client';

const normalizeImg = (raw) =>
  raw && typeof raw === 'string'
    ? raw
        .replace('azk1xpfli', 'azk1xpfi')
        .replace('nnzkclycuu6mnbxg8c3v.png', 'nnzkclycuu6mnbcg8c3v.png')
    : '';

const isImageUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const clean = url.trim().toLowerCase().split('?')[0].split('#')[0];
  return (
    clean.startsWith('data:image/') ||
    clean.includes('/image/upload/') ||
    clean.includes('/uploads/images/') ||
    /\.(png|jpe?g|webp|gif|svg|avif|bmp|ico)$/i.test(clean)
  );
};

const normalizeCert = (c, i) => {
  const title = c.name || c.title || 'Certificate';
  const rawImg = c.image || (isImageUrl(c.pdfFile) ? c.pdfFile : c.img || '');
  return {
    _id: c._id || `cert-${i}`,
    title,
    org: c.org || c.issuer || c.subtitle || c.organization || 'Verified Institution',
    date: c.date || c.issueDate || c.year || '2026',
    duration: c.duration || '',
    credentialId: c.credentialId || '',
    desc: c.description || c.desc || '',
    tags:
      Array.isArray(c.skills) && c.skills.length > 0
        ? c.skills
        : Array.isArray(c.tags) && c.tags.length > 0
          ? c.tags
          : ['Software Engineering', 'Problem Solving'],
    link: c.link || c.credentialUrl || c.certificateUrl || c.pdfFile || '#',
    img: normalizeImg(rawImg),
  };
};

const PARALLAX_SHAPES = [
  { kind: 'c', speed: 0.25 },
  { kind: 't', speed: 0.5 },
  { kind: 's', speed: 0.35 },
  { kind: 'q', speed: 0.6 },
];

const PharaohMaskSvg = () => (
  <svg viewBox="0 0 40 48" aria-hidden="true">
    <g stroke="#2a1638" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M5 16Q20-4 35 16L39 45 28 41V26H12V41L1 45Z" fill="#e8b923" />
      <path d="M8 20 5 41M13 14 11 38M32 20l3 21M27 14l2 24" stroke="#1a3a8a" strokeWidth="2.4" fill="none" />
      <ellipse cx="20" cy="23" rx="8" ry="11" fill="#f6d27a" />
      <path d="M17.5 41h5v6h-5Z" fill="#1a3a8a" />
    </g>
    <path d="M13 21h5M22 21h5" stroke="#2a1638" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M16 29q4 3 8 0" stroke="#2a1638" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M12 14Q20 8 28 14" stroke="#d63058" strokeWidth="3" fill="none" />
  </svg>
);

export const VaultCertificates = () => {
  const [certs, setCerts] = useState(() => initialCertificates.map(normalizeCert));
  const [activeIdx, setActiveIdx] = useState(0);
  const [rollKey, setRollKey] = useState(0);
  const [selectedImg, setSelectedImg] = useState(null);

  const secRef = useRef(null);
  const pinRef = useRef(null);
  const trackWrapRef = useRef(null);
  const trackRef = useRef(null);
  const ghostRef = useRef(null);
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const pharaohRef = useRef(null);
  const shapeRefs = useRef([]);
  const activeIdxRef = useRef(0);
  const boomedRef = useRef(false);

  // Fetch dynamic certificates from backend if available
  useEffect(() => {
    certificateApi
      .getAll()
      .then((res) => {
        if (res.data?.success && res.data?.data?.length > 0) {
          setCerts(res.data.data.map(normalizeCert));
        }
      })
      .catch(() => {});
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    if (!selectedImg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedImg(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedImg]);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.innerWidth <= 860;

  // Confetti burst when reaching the summit / final certificate
  const triggerBoom = useCallback(() => {
    if (prefersReducedMotion()) return;
    const pin = pinRef.current;
    const rail = railRef.current;
    const pharaoh = pharaohRef.current;
    if (!pin || !rail || !pharaoh) return;

    const cols = ['#ffd45e', '#2ba6b4', '#1a3a8a', '#d6305a'];
    const pinRect = pin.getBoundingClientRect();
    const phRect = pharaoh.getBoundingClientRect();
    const x = phRect.left - pinRect.left + phRect.width / 2;
    const y = Math.max(40, phRect.top - pinRect.top);

    for (let i = 0; i < 46; i++) {
      const piece = document.createElement('i');
      piece.className = 'cred-cf';
      piece.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]}`;
      pin.appendChild(piece);
      const a = Math.random() * Math.PI;
      const v = 130 + Math.random() * 290;
      const anim = piece.animate(
        [
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * v * -1}px,${-Math.sin(a) * v}px) rotate(${Math.random() * 720}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 1150 + Math.random() * 550,
          easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
        }
      );
      anim.onfinish = () => piece.remove();
    }
  }, []);

  // Apply visual progress p in [0, 1] to parallax, rail, pharaoh, counter & confetti
  const applyProgress = useCallback(
    (p, totalDist, isDesktop) => {
      const clamped = Math.min(1, Math.max(0, p));

      if (isDesktop && trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-clamped * totalDist}px, 0, 0)`;
      } else if (trackRef.current) {
        trackRef.current.style.transform = '';
      }

      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate3d(${-clamped * totalDist * 0.35}px, 0, 0)`;
      }

      const vw = window.innerWidth;
      shapeRefs.current.forEach((el, i) => {
        if (!el) return;
        const sp = PARALLAX_SHAPES[i]?.speed ?? 0.35;
        const rot = clamped * 360 * (i % 2 ? -1 : 1);
        const baseOffset = ((i * 28 + 10) * vw) / 100;
        el.style.transform = `translate3d(${baseOffset - clamped * totalDist * sp}px, 0, 0) rotate(${rot}deg)`;
      });

      if (fillRef.current) fillRef.current.style.width = `${clamped * 100}%`;
      if (pharaohRef.current) pharaohRef.current.style.left = `${clamped * 100}%`;

      const idx = Math.round(clamped * Math.max(0, certs.length - 1));
      if (idx !== activeIdxRef.current) {
        activeIdxRef.current = idx;
        setActiveIdx(idx);
        setRollKey((k) => k + 1);
      }

      const threshold = isDesktop ? 0.985 : 0.94;
      if (clamped > threshold && !boomedRef.current) {
        boomedRef.current = true;
        triggerBoom();
      }
      if (clamped < 0.78) {
        boomedRef.current = false;
      }
    },
    [certs.length, triggerBoom]
  );

  // Desktop sticky scroll-pin engine & responsive resize management
  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    const trackWrap = trackWrapRef.current;
    if (!sec || !track) return;

    const getDesktopDist = () => Math.max(0, track.scrollWidth - window.innerWidth);

    const updateLayout = () => {
      const mobile = isMobileViewport() || prefersReducedMotion();
      if (mobile) {
        sec.style.height = 'auto';
        if (track) track.style.transform = '';
        if (trackWrap) {
          const maxScroll = Math.max(1, trackWrap.scrollWidth - trackWrap.clientWidth);
          const p = trackWrap.scrollLeft / maxScroll;
          applyProgress(p, maxScroll, false);
        }
        return;
      }

      const d = getDesktopDist();
      sec.style.height = `${d + window.innerHeight}px`;
      const max = Math.max(1, sec.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / max));
      applyProgress(p, d, true);
    };

    const onWindowScroll = () => {
      if (isMobileViewport() || prefersReducedMotion()) return;
      const d = getDesktopDist();
      const max = Math.max(1, sec.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / max));
      applyProgress(p, d, true);
    };

    const onMobileScroll = () => {
      if (!isMobileViewport() && !prefersReducedMotion()) return;
      if (!trackWrap) return;
      const maxScroll = Math.max(1, trackWrap.scrollWidth - trackWrap.clientWidth);
      const p = trackWrap.scrollLeft / maxScroll;
      applyProgress(p, maxScroll, false);
    };

    updateLayout();
    const raf = requestAnimationFrame(updateLayout);
    const t = setTimeout(updateLayout, 250);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateLayout);
      ro.observe(track);
    }

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', updateLayout);
    if (trackWrap) trackWrap.addEventListener('scroll', onMobileScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', updateLayout);
      if (trackWrap) trackWrap.removeEventListener('scroll', onMobileScroll);
    };
  }, [certs.length, applyProgress]);

  // Jump cleanly to any certificate index (works on both desktop sticky & mobile swipe!)
  const jumpToCert = useCallback(
    (idx) => {
      const clampedIdx = Math.min(Math.max(0, idx), Math.max(0, certs.length - 1));
      const ratio = certs.length > 1 ? clampedIdx / (certs.length - 1) : 0;

      if (isMobileViewport() || prefersReducedMotion()) {
        const trackWrap = trackWrapRef.current;
        if (!trackWrap) return;
        const maxScroll = Math.max(0, trackWrap.scrollWidth - trackWrap.clientWidth);
        trackWrap.scrollTo({
          left: ratio * maxScroll,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
        return;
      }

      const sec = secRef.current;
      if (!sec) return;
      const secTop = sec.getBoundingClientRect().top + window.scrollY;
      const max = Math.max(0, sec.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: secTop + ratio * max,
        behavior: 'smooth',
      });
    },
    [certs.length]
  );

  // 3D hover tilt on certificate preview frame
  const handleCertMouseMove = (e) => {
    if (isMobileViewport() || prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 18;
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 18;
    el.style.transform = `perspective(500px) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg)`;
  };

  const handleCertMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  const totalStr = String(certs.length).padStart(2, '0');
  const currentStr = String(activeIdx + 1).padStart(2, '0');

  return (
    <div className="cred-sec" id="vault" ref={secRef}>
      <div className="cred-pin" ref={pinRef}>
        {/* Background parallax ghost typography & geometric shapes */}
        <div className="cred-ghost" ref={ghostRef} aria-hidden="true">
          CREDENTIALS · CREDENTIALS · CREDENTIALS
        </div>

        {PARALLAX_SHAPES.map((sh, i) => (
          <div
            key={sh.kind}
            ref={(el) => {
              shapeRefs.current[i] = el;
            }}
            className={`cred-sh cred-sh--${sh.kind}`}
            aria-hidden="true"
          >
            {sh.kind === 's' && <i className="fa-solid fa-star" />}
          </div>
        ))}

        {/* Header: Existing 06 Credentials heading + rolling 01 / 07 counter */}
        <div className="cred-head">
          <div>
            <p className="cred-kicker">
              <span>06</span> — CREDENTIALS
            </p>
            <h2 className="cred-title">Certificates &amp; licenses.</h2>
          </div>

          <div className="cred-count" aria-live="polite" aria-label={`Certificate ${activeIdx + 1} of ${certs.length}`}>
            <span key={rollKey} className="cred-count__num is-roll">
              {currentStr}
            </span>
            <small>/ {totalStr}</small>
          </div>
        </div>

        {/* Horizontal Ticket Cards Track */}
        <div className="cred-track-wrap" ref={trackWrapRef}>
          <div className="cred-track" ref={trackRef}>
            {certs.map((cert, i) => {
              const isOn = activeIdx === i;
              const isFinal = i === certs.length - 1;
              const num = String(i + 1).padStart(2, '0');

              return (
                <article
                  key={cert._id || i}
                  className={`cred-card ${isOn ? 'is-on' : ''} ${isFinal ? 'is-final' : ''}`}
                  onClick={() => {
                    if (!isOn) jumpToCert(i);
                  }}
                >
                  <div className="cred-card__top">
                    <span className="cred-card__v">
                      <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                      <span>Verified credential</span>
                    </span>
                    <span className="cred-card__lv">LV.{num}</span>
                  </div>

                  {/* Certificate preview thumbnail + VERIFIED pop stamp */}
                  <div className="cred-cert-wrap">
                    {cert.img ? (
                      <button
                        type="button"
                        className="cred-cert"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImg({ src: cert.img, title: cert.title });
                        }}
                        onMouseMove={handleCertMouseMove}
                        onMouseLeave={handleCertMouseLeave}
                        aria-label={`Preview ${cert.title} certificate`}
                        title="Click to view full certificate"
                      >
                        <img src={cert.img} alt={cert.title} loading="lazy" />
                        <span className="cred-cert__zoom" aria-hidden="true">
                          <i className="fa-solid fa-magnifying-glass-plus" />
                        </span>
                      </button>
                    ) : (
                      <div
                        className="cred-cert"
                        onMouseMove={handleCertMouseMove}
                        onMouseLeave={handleCertMouseLeave}
                      >
                        <i className="fa-solid fa-graduation-cap cred-cert__icon" aria-hidden="true" />
                        <b>CERTIFICATE</b>
                      </div>
                    )}
                    <span className="cred-stamp" aria-hidden="true">
                      VERIFIED
                    </span>
                  </div>

                  <h3>{cert.title}</h3>

                  <div className="cred-org">
                    {cert.org}
                    {cert.duration ? ` · ${cert.duration}` : ''}
                  </div>

                  <div className="cred-meta">
                    <span>
                      <i className="fa-solid fa-mountain" aria-hidden="true" />
                      Level {num} of {totalStr}
                    </span>
                    <span>
                      <i className="fa-regular fa-calendar" aria-hidden="true" />
                      {cert.date}
                    </span>
                  </div>

                  {cert.desc && <p className="cred-desc">{cert.desc}</p>}

                  <div className="cred-tags">
                    {cert.tags?.map((tag, tIdx) => (
                      <span key={tIdx}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="cred-link"
                    href={cert.link}
                    target={cert.link === '#' ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>View credential / Details</span>
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  </a>

                  <div className="cred-big" aria-hidden="true">
                    {num}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Golden Pyramid Milestone Rail + Floating Pharaoh Mask */}
        <div className="cred-rail-bar">
          <button
            type="button"
            className="cred-nav-btn"
            onClick={() => jumpToCert(activeIdx - 1)}
            disabled={activeIdx <= 0}
            aria-label="Previous certificate"
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>

          <div className="cred-rail" ref={railRef}>
            <i className="cred-rail__fill" ref={fillRef} aria-hidden="true" />
            {certs.map((cert, i) => {
              const leftPct = certs.length > 1 ? (i / (certs.length - 1)) * 100 : 0;
              return (
                <button
                  key={cert._id || i}
                  type="button"
                  className={`cred-rail__pyr ${i <= activeIdx ? 'is-on' : ''}`}
                  style={{ left: `${leftPct}%` }}
                  onClick={() => jumpToCert(i)}
                  aria-label={`Jump to certificate ${i + 1}: ${cert.title}`}
                  title={cert.title}
                />
              );
            })}
            <span className="cred-pharaoh" ref={pharaohRef} aria-hidden="true">
              <PharaohMaskSvg />
            </span>
          </div>

          <button
            type="button"
            className="cred-nav-btn"
            onClick={() => jumpToCert(activeIdx + 1)}
            disabled={activeIdx >= certs.length - 1}
            aria-label="Next certificate"
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal for Full-Size Certificate Preview */}
      {selectedImg && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate full preview"
          onClick={() => setSelectedImg(null)}
        >
          <div className="cert-modal__box" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImg.src} alt={`${selectedImg.title} full view`} />
            <button
              type="button"
              className="cert-modal__close"
              onClick={() => setSelectedImg(null)}
              aria-label="Close certificate preview"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
