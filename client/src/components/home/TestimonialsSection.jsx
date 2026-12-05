import React, { useState, useEffect, useRef, useCallback } from 'react';
import { initialTestimonials } from '../../data/initialData';
import { testimonialApi } from '../../api/client';
import { VaultCertificates } from './VaultCertificates';

const MARQUEE_KEYWORDS = [
  'Clean code',
  'Fast delivery',
  'Great communication',
  'Secure',
  'Well documented',
  '100% tested',
  'Creative',
  'Reliable',
];

const FALLBACK_TAGS = ['MEAN Stack', 'CS Mentorship', 'Product Build', 'Backend API'];
const HEAD_WORDS = ['What', 'people', 'say.'];

const normalizeTestimonial = (t, i) => {
  const author = t.author || t.name || 'Client';
  const initials =
    t.initials ||
    author
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  return {
    _id: t._id || `test-${i}`,
    quote: t.quote || t.content || '',
    author,
    role: t.role || t.title || 'Verified Reviewer',
    initials,
    tag: t.tag || t.project || FALLBACK_TAGS[i % FALLBACK_TAGS.length],
  };
};

export const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState(() =>
    initialTestimonials.map(normalizeTestimonial)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [rollKey, setRollKey] = useState(0);
  const [headIn, setHeadIn] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDx, setDragDx] = useState(0);
  const [flying, setFlying] = useState(null); // { idx, dir } | null

  const sayRef = useRef(null);
  const headRef = useRef(null);
  const floatRefs = useRef([]);
  const dragRef = useRef({ active: false, startX: 0, dx: 0, pointerId: null });
  const flyTimerRef = useRef(null);
  const inViewRef = useRef(false);

  // Fetch dynamic testimonials from backend if available
  useEffect(() => {
    testimonialApi
      .getAll()
      .then((res) => {
        if (res.data?.success && res.data?.data?.length > 0) {
          setTestimonials(res.data.data.map(normalizeTestimonial));
        }
      })
      .catch(() => {});
  }, []);

  // Reveal heading word-by-word when scrolled into view & track visibility for keyboard nav
  useEffect(() => {
    const headEl = headRef.current;
    const sayEl = sayRef.current;
    if (typeof IntersectionObserver === 'undefined') {
      setHeadIn(true);
      return;
    }

    const headObs =
      headEl &&
      new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setHeadIn(true);
            headObs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
    if (headObs && headEl) headObs.observe(headEl);

    const viewObs =
      sayEl &&
      new IntersectionObserver(
        (entries) => {
          inViewRef.current = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.2 }
      );
    if (viewObs && sayEl) viewObs.observe(sayEl);

    return () => {
      if (headObs) headObs.disconnect();
      if (viewObs) viewObs.disconnect();
    };
  }, []);

  // Mouse parallax for decorative floating shapes (desktop only)
  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e) => {
      if (window.innerWidth <= 820 || !inViewRef.current) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      floatRefs.current.forEach((el, i) => {
        if (!el) return;
        const factor = 28 + i * 16;
        el.style.transform = `translate3d(${(x * factor).toFixed(1)}px, ${(y * factor).toFixed(1)}px, 0)`;
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    return () => {
      if (flyTimerRef.current) clearTimeout(flyTimerRef.current);
    };
  }, []);

  const total = testimonials.length;

  const goTo = useCallback(
    (nextIndex) => {
      if (total === 0) return;
      const normalized = ((nextIndex % total) + total) % total;
      setCurrentIdx(normalized);
      setRollKey((k) => k + 1);
    },
    [total]
  );

  const flyCard = useCallback(
    (dir = 1) => {
      if (total <= 1 || flying) return;
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        goTo(currentIdx + 1);
        return;
      }

      setFlying({ idx: currentIdx, dir });
      if (flyTimerRef.current) clearTimeout(flyTimerRef.current);
      flyTimerRef.current = setTimeout(() => {
        setFlying(null);
        goTo(currentIdx + 1);
      }, 360);
    },
    [currentIdx, flying, goTo, total]
  );

  const handlePrev = useCallback(() => {
    if (flying) return;
    goTo(currentIdx - 1);
  }, [currentIdx, flying, goTo]);

  // Keyboard arrow navigation when Testimonials section is in view (skip when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!inViewRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') flyCard(1);
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flyCard, handlePrev]);

  // Pointer drag handlers for the top card (mouse + touch)
  const handlePointerDown = (e, isTop) => {
    if (!isTop || flying || total <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      dx: 0,
      pointerId: e.pointerId,
    };
    setIsDragging(true);
    setDragDx(0);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.dx = dx;
    setDragDx(dx);
  };

  const finishDrag = () => {
    if (!dragRef.current.active) return;
    const dx = dragRef.current.dx;
    dragRef.current = { active: false, startX: 0, dx: 0, pointerId: null };
    setIsDragging(false);
    setDragDx(0);

    if (Math.abs(dx) > 90) {
      flyCard(dx > 0 ? 1 : -1);
    }
  };

  const active = testimonials[currentIdx] || testimonials[0];
  const currentNum = String(currentIdx + 1).padStart(2, '0');
  const totalNum = String(total).padStart(2, '0');

  return (
    <section className="section proof" id="proof">
      <VaultCertificates />

      {/* 07 Kind Words · Draggable Stacked Deck + Tilted Marquee */}
      <div className="say" id="say" ref={sayRef}>
        {/* Decorative mouse-parallax floating shapes */}
        <div
          className="say-fl say-fl--a"
          ref={(el) => {
            floatRefs.current[0] = el;
          }}
          aria-hidden="true"
        />
        <div
          className="say-fl say-fl--b"
          ref={(el) => {
            floatRefs.current[1] = el;
          }}
          aria-hidden="true"
        />
        <div
          className="say-fl say-fl--c"
          ref={(el) => {
            floatRefs.current[2] = el;
          }}
          aria-hidden="true"
        >
          <i className="fa-solid fa-star" />
        </div>
        <div
          className="say-fl say-fl--d"
          ref={(el) => {
            floatRefs.current[3] = el;
          }}
          aria-hidden="true"
        />

        <div className="say-inner">
          <div className={`say-head ${headIn ? 'is-in' : ''}`} ref={headRef}>
            <small>07 KIND WORDS</small>
            <h2>
              {HEAD_WORDS.map((word, idx) => (
                <span key={word}>
                  <i style={{ '--i': idx * 3 }}>{word}</i>
                </span>
              ))}
            </h2>
          </div>

          <div className={`say-stage ${isDragging ? 'is-drag' : ''}`}>
            {/* Left info, rolling counter, controls & auto-advance bar */}
            <div className="say-side">
              <div className="say-num" aria-live="polite" aria-label={`Testimonial ${currentIdx + 1} of ${total}`}>
                <span key={rollKey} className="say-num__cur is-roll">
                  {currentNum}
                </span>
                <small>/ {totalNum}</small>
              </div>

              {active && (
                <div className="say-who">
                  <b>{active.author}</b>
                  <em>{active.role}</em>
                </div>
              )}

              <div className="say-ctl">
                <button
                  type="button"
                  id="qPrev"
                  aria-label="Previous testimonial"
                  onClick={handlePrev}
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  id="qNext"
                  aria-label="Next testimonial"
                  onClick={() => flyCard(1)}
                >
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
              </div>

              {total > 1 && (
                <div className="say-bar" aria-hidden="true">
                  <i
                    key={rollKey}
                    className="is-go"
                    onAnimationEnd={() => flyCard(1)}
                  />
                </div>
              )}

              <p className="say-hint" lang="ar" dir="rtl">
                اسحب الكارت أو دوس على الأسهم
              </p>
            </div>

            {/* Right draggable stacked cards */}
            <div className="say-stack" aria-live="polite">
              {testimonials.map((t, k) => {
                const pos = (k - currentIdx + total) % total;
                const isTop = pos === 0;
                const isFlyingThis = flying && flying.idx === k;

                let inlineStyle = { zIndex: total - pos };
                if (isFlyingThis) {
                  inlineStyle = {
                    ...inlineStyle,
                    transition: 'transform 0.36s ease-in, opacity 0.36s ease-in',
                    opacity: 0,
                    transform: `translate(${flying.dir * 125}%, -10%) rotate(${flying.dir * 22}deg)`,
                  };
                } else if (isTop && isDragging) {
                  inlineStyle = {
                    ...inlineStyle,
                    transition: 'none',
                    transform: `translateX(${dragDx}px) rotate(${(dragDx / 18).toFixed(1)}deg)`,
                  };
                }

                const words = (t.quote || '').split(/\s+/).filter(Boolean);

                return (
                  <article
                    key={t._id || k}
                    className={`say-card ${isTop ? 'is-top' : ''}`}
                    data-p={pos}
                    style={inlineStyle}
                    aria-hidden={!isTop}
                    onPointerDown={(e) => handlePointerDown(e, isTop)}
                    onPointerMove={isTop ? handlePointerMove : undefined}
                    onPointerUp={isTop ? finishDrag : undefined}
                    onPointerCancel={isTop ? finishDrag : undefined}
                  >
                    <i className="fa-solid fa-quote-right say-qm" aria-hidden="true" />

                    <div className="say-stars" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((starIdx) => (
                        <i
                          key={`${starIdx}-${isTop ? rollKey : 'bg'}`}
                          className="fa-solid fa-star"
                          style={{ '--i': starIdx }}
                        />
                      ))}
                    </div>

                    <blockquote className="say-txt">
                      {words.map((word, wIdx) => (
                        <span
                          key={`${wIdx}-${isTop ? rollKey : 'bg'}`}
                          className="say-word"
                          style={{ '--i': wIdx }}
                        >
                          {word}
                        </span>
                      ))}
                    </blockquote>

                    <div className="say-by">
                      <span className="say-av" aria-hidden="true">
                        {t.initials}
                      </span>
                      <div className="say-by__meta">
                        <b>{t.author}</b>
                        <em>{t.role}</em>
                      </div>
                      <span className="say-tag">{t.tag}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tilted Poster Keyword Marquee */}
        <div className="say-mq" aria-hidden="true">
          <div className="say-mq__track">
            {[...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS].map((kw, idx) => (
              <span key={idx}>
                {kw} <i className="fa-solid fa-star" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
