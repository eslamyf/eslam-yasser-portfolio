import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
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

const getShortYear = (dateStr = '') => {
  const m = String(dateStr).match(/\b(20\d{2})\b/);
  return m ? m[1] : dateStr;
};

const getShortTitle = (title = '') => {
  const map = {
    'Python Programming Fundamentals': 'Python Fundamentals',
    'Learn C++ from Scratch': 'C++ from Scratch',
    'The 2026 ICPC Egyptian Collegiate Programming Contest (ECPC)': 'ICPC · ECPC 2026',
    'Cybersecurity Academy (Undergraduate Level)': 'Cybersecurity Academy',
    'NASA International Space Apps Challenge': 'NASA Space Apps',
    'InnovEgypt Program': 'InnovEgypt Program',
    'Startup Innovation Lab': 'Startup Innovation Lab',
  };
  if (map[title]) return map[title];
  return title.length > 26 ? `${title.slice(0, 24).trim()}…` : title;
};

const normalizeCert = (c, i) => {
  const title = c.name || c.title || 'Certificate';
  const rawImg = c.image || (isImageUrl(c.pdfFile) ? c.pdfFile : c.img || '');
  return {
    _id: c._id || `cert-${i}`,
    title,
    short: getShortTitle(title),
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

// Deterministic night-sky stars so re-renders never jump positions
const PYR_STARS = Array.from({ length: 38 }, (_, i) => ({
  left: `${((i * 29 + 7) % 94) + 3}%`,
  top: `${((i * 19 + 5) % 52) + 3}%`,
  delay: `${((i * 0.37) % 2.4).toFixed(2)}s`,
}));

export const VaultCertificates = () => {
  const [certs, setCerts] = useState(() => initialCertificates.map(normalizeCert));
  const [selectedLv, setSelectedLv] = useState(() => initialCertificates.length);
  const [isClimbing, setIsClimbing] = useState(false);
  const [inView, setInView] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  const sectionRef = useRef(null);
  const climbTimerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  // Fetch dynamic certificates from backend if available
  useEffect(() => {
    certificateApi
      .getAll()
      .then((res) => {
        if (res.data?.success && res.data?.data?.length > 0) {
          const mapped = res.data.data.map(normalizeCert);
          setCerts(mapped);
          setSelectedLv(mapped.length);
        }
      })
      .catch(() => {});
  }, []);

  // Trigger pyramid rise & drop animation when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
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

  const stopClimb = useCallback(() => {
    if (climbTimerRef.current) {
      clearInterval(climbTimerRef.current);
      climbTimerRef.current = null;
    }
    setIsClimbing(false);
  }, []);

  useEffect(() => () => stopClimb(), [stopClimb]);

  const handlePickLevel = useCallback(
    (lv) => {
      stopClimb();
      setSelectedLv(lv);
    },
    [stopClimb]
  );

  const handlePrev = useCallback(() => {
    stopClimb();
    setSelectedLv((prev) => Math.max(1, prev - 1));
  }, [stopClimb]);

  const handleNext = useCallback(() => {
    stopClimb();
    setSelectedLv((prev) => Math.min(certs.length, prev + 1));
  }, [certs.length, stopClimb]);

  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handleToggleClimb = useCallback(() => {
    if (isClimbing) {
      stopClimb();
      return;
    }
    if (certs.length === 0) return;

    let current = 1;
    setSelectedLv(1);
    setIsClimbing(true);

    climbTimerRef.current = setInterval(() => {
      current += 1;
      if (current > certs.length) {
        stopClimb();
        return;
      }
      setSelectedLv(current);
    }, 1500);
  }, [certs.length, isClimbing, stopClimb]);

  const activeLv = Math.min(Math.max(1, selectedLv), Math.max(1, certs.length));
  const activeCert = certs[activeLv - 1] || certs[0];

  // Top-to-bottom steps for desktop pyramid (40% summit -> 96% base)
  const reversedSteps = useMemo(() => {
    const total = certs.length;
    return [...certs].reverse().map((cert, idx) => {
      const lv = total - idx;
      const ratio = total > 1 ? idx / (total - 1) : 1;
      const widthPct = Math.round(40 + ratio * 56);
      return { cert, lv, widthPct };
    });
  }, [certs]);

  const sunStyle = {
    transform: `translateY(${(certs.length - activeLv) * 9}px) scale(${(0.84 + activeLv * 0.025).toFixed(3)})`,
  };

  if (!activeCert) return null;

  return (
    <div
      className={`wrap pyr-proof ${inView ? 'is-in' : ''}`}
      id="vault"
      ref={sectionRef}
    >
      {/* Mobile-only: Compact Cairo Sunset Mini-Pyramid Stepper Bar */}
      <div className="pyr-mbar" aria-label="Certificates quick pyramid navigation">
        <div className="pyr-mbar__sky" aria-hidden="true">
          <span className="pyr-mbar__sun" />
          <div className="pyr-mbar__stars">
            {PYR_STARS.slice(0, 14).map((s, idx) => (
              <i key={idx} style={{ left: s.left, top: s.top, animationDelay: s.delay }} />
            ))}
          </div>
        </div>

        <div className="pyr-mbar__top">
          <button
            type="button"
            className="pyr-mbar__climb"
            onClick={handleToggleClimb}
            aria-pressed={isClimbing}
          >
            <i className={`fa-solid ${isClimbing ? 'fa-pause' : 'fa-play'}`} aria-hidden="true" />
            <span>{isClimbing ? 'Pause' : 'Climb'}</span>
          </button>

          <span className="pyr-mbar__lvl" aria-live="polite">
            <i className="fa-solid fa-trophy" aria-hidden="true" />
            <span>
              LV.{String(activeLv).padStart(2, '0')} / {String(certs.length).padStart(2, '0')}
            </span>
          </span>

          <div className="pyr-mbar__arrows">
            <button
              type="button"
              className="pyr-mbar__arrow"
              onClick={handlePrev}
              disabled={activeLv <= 1}
              aria-label="Previous certificate level"
            >
              <i className="fa-solid fa-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="pyr-mbar__arrow"
              onClick={handleNext}
              disabled={activeLv >= certs.length}
              aria-label="Next certificate level"
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Ascending mini-pyramid bars (tap any level 01..N right above the card!) */}
        <div className="pyr-mbar__steps" role="tablist" aria-label="Select certificate level">
          {certs.map((cert, idx) => {
            const lv = idx + 1;
            const isSelected = lv === activeLv;
            const isLit = lv <= activeLv;
            const pct = certs.length > 1 ? 36 + (idx / (certs.length - 1)) * 64 : 100;

            return (
              <button
                key={cert._id || lv}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="pyrCertDetail"
                aria-label={`Level ${lv}: ${cert.title}`}
                className={`pyr-mbar__step ${isLit ? 'is-lit' : ''} ${isSelected ? 'is-sel' : ''}`}
                style={{ '--h': `${Math.round(pct)}%` }}
                onClick={() => handlePickLevel(lv)}
              >
                {isSelected && (
                  <i className="fa-solid fa-star pyr-mbar__star" aria-hidden="true" />
                )}
                <span className="pyr-mbar__bar">
                  <span>{String(lv).padStart(2, '0')}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="pyr-mbar__ground" aria-hidden="true" />
      </div>

      <div className="pyr-layout">
        {/* Desktop: Full Interactive Egyptian Step Pyramid */}
        <div className="pyr" aria-label="Certificates pyramid">
          <button
            type="button"
            className="pyr__climb"
            onClick={handleToggleClimb}
            aria-pressed={isClimbing}
          >
            <i
              className={`fa-solid ${isClimbing ? 'fa-pause' : 'fa-play'}`}
              aria-hidden="true"
            />
            <span>{isClimbing ? 'Pause' : 'Climb'}</span>
          </button>

          <div className="pyr__lvl" aria-live="polite">
            <i className="fa-solid fa-trophy" aria-hidden="true" />
            <span>
              LEVEL {activeLv} / {certs.length}
            </span>
          </div>

          <div className="pyr__stars" aria-hidden="true">
            {PYR_STARS.map((s, idx) => (
              <i
                key={idx}
                style={{ left: s.left, top: s.top, animationDelay: s.delay }}
              />
            ))}
          </div>

          <div className="pyr__sun" style={sunStyle} aria-hidden="true" />

          <div className="pyr__capstone" aria-hidden="true">
            <i className="fa-solid fa-star" />
          </div>

          <div className="pyr__steps" role="tablist" aria-label="Certificates by level">
            {reversedSteps.map(({ cert, lv, widthPct }) => {
              const isSelected = lv === activeLv;
              const isLit = lv <= activeLv;
              const num = String(lv).padStart(2, '0');

              return (
                <button
                  key={cert._id || lv}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="pyrCertDetail"
                  title={cert.title}
                  className={`pyr__step ${isLit ? 'is-lit' : ''} ${isSelected ? 'is-sel' : ''}`}
                  style={{ '--w': `${widthPct}%`, '--lv': lv }}
                  onClick={() => handlePickLevel(lv)}
                >
                  <span className="pyr__step-main">
                    <span className="pyr__step-n">LV.{num}</span>
                    <span className="pyr__step-t">{cert.short}</span>
                  </span>
                  <span className="pyr__step-y">{getShortYear(cert.date)}</span>
                </button>
              );
            })}
          </div>

          <div className="pyr__ground" aria-hidden="true" />
        </div>

        {/* Active Certificate Credential Card (Swipeable on Mobile!) */}
        <div
          className="pyr-detail"
          id="pyrCertDetail"
          role="tabpanel"
          aria-live="polite"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <article className="pyr-cred" key={activeCert._id || activeLv}>
            <div className="pyr-cred__grid">
              <div className="pyr-cred__info">
                <div className="pyr-cred__top">
                  <span className="pyr-cred__verified">
                    <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                    <span>Verified credential</span>
                  </span>
                  {activeCert.credentialId && (
                    <span className="pyr-cred__id">{activeCert.credentialId}</span>
                  )}
                </div>

                <h3>{activeCert.title}</h3>

                <div className="pyr-cred__who">
                  {activeCert.org}
                  {activeCert.duration ? ` · ${activeCert.duration}` : ''}
                </div>

                <div className="pyr-cred__meta">
                  <span>
                    <i className="fa-solid fa-mountain" aria-hidden="true" />
                    Level {String(activeLv).padStart(2, '0')} of {String(certs.length).padStart(2, '0')}
                  </span>
                  <span>
                    <i className="fa-regular fa-calendar" aria-hidden="true" />
                    {activeCert.date}
                  </span>
                </div>

                {activeCert.desc && <p className="pyr-cred__desc">{activeCert.desc}</p>}

                <ul className="tags">
                  {activeCert.tags?.map((tag, tIdx) => (
                    <li key={tIdx}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="pyr-cred__visual">
                {activeCert.img ? (
                  <button
                    type="button"
                    className="pyr-cred__thumb"
                    onClick={() => setSelectedImg(activeCert.img)}
                    aria-label={`Preview ${activeCert.title} certificate image`}
                    title="Click to view full certificate"
                  >
                    <img src={activeCert.img} alt={activeCert.title} loading="lazy" />
                    <span className="pyr-cred__zoom" aria-hidden="true">
                      <i className="fa-solid fa-magnifying-glass-plus" />
                    </span>
                  </button>
                ) : (
                  <a
                    href={activeCert.link}
                    target={activeCert.link === '#' ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="pyr-cred__thumb pyr-cred__thumb--placeholder"
                    title="View certificate document"
                  >
                    <span className="pyr-cred__ph">
                      <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                      <span>
                        CERTIFICATE
                        <br />
                        {activeCert.org.split('·')[0].trim()}
                      </span>
                    </span>
                  </a>
                )}
                <span className="pyr-cred__seal" aria-hidden="true">
                  VERIFIED
                </span>
              </div>
            </div>

            <a
              className="pyr-cred__view"
              href={activeCert.link}
              target={activeCert.link === '#' ? '_self' : '_blank'}
              rel="noopener noreferrer"
            >
              <span>View credential / Details</span>
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
            </a>
          </article>

          <p className="pyr-swipe-hint" aria-hidden="true">
            <i className="fa-solid fa-arrows-left-right" />
            <span>Swipe card or tap a level above</span>
          </p>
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
            <img src={selectedImg} alt={`${activeCert.title} full view`} />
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
