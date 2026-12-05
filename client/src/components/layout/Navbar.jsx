import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Logo } from '../../assets/Logo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: 'M3 11l9-8 9 8M5 10v10h14V10' },
  { id: 'about', label: 'About', path: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6' },
  { id: 'services', label: 'Services', path: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
  { id: 'projects', label: 'Projects', path: 'M3 7h6l2 2h10v10H3z' },
  { id: 'skills', label: 'Skills', path: 'M13 2L4 14h7l-1 8 9-12h-7z' },
  { id: 'journey', label: 'Journey', path: 'M5 21V4M5 4h13l-3 4 3 4H5' },
  { id: 'proof', label: 'Proof', path: 'M12 14a6 6 0 100-12 6 6 0 000 12zM8.5 13L7 22l5-3 5 3-1.5-9' },
  { id: 'contact', label: 'Contact', path: 'M3 5h18v14H3zM3 6l9 7 9-7' },
];

const RING_CIRCUMFERENCE = 144.5;
const SCROLL_THRESHOLD = 140;
const MOBILE_BP = 860;

const NavIcon = ({ d }) => (
  <svg className="dock-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

const ThemeIcon = ({ isDark }) =>
  isDark ? (
    <svg className="dock-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg className="dock-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showAllLabels, setShowAllLabels] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cloudRef = useRef(null);
  const ulRef = useRef(null);
  const dockPillRef = useRef(null);
  const ringRef = useRef(null);
  const topLinkNodesRef = useRef({});
  const dockLinkNodesRef = useRef({});
  const hoveredIdRef = useRef(null);

  const placeCloud = useCallback((sectionId) => {
    const link = topLinkNodesRef.current[sectionId];
    const cloud = cloudRef.current;
    const ul = ulRef.current;
    if (!link || !cloud || !ul || link.offsetWidth === 0) return;

    cloud.style.left = `${link.offsetLeft - 10}px`;
    cloud.style.width = `${link.offsetWidth + 20}px`;
    cloud.style.opacity = '1';

    ul.style.left = `${link.offsetLeft}px`;
    ul.style.width = `${link.offsetWidth}px`;
    ul.style.opacity = '1';
  }, []);

  const placeDockPill = useCallback((sectionId) => {
    const link = dockLinkNodesRef.current[sectionId];
    const pill = dockPillRef.current;
    if (!link || !pill) return;

    const isMobile = window.innerWidth <= MOBILE_BP;
    if (isMobile) {
      pill.style.left = `${link.offsetLeft}px`;
      pill.style.top = '';
    } else {
      pill.style.top = `${link.offsetTop}px`;
      pill.style.left = '';
    }
    pill.style.opacity = '1';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const scrolled = y > SCROLL_THRESHOLD;
      setIsScrolled(scrolled);
      if (scrolled) {
        setDrawerOpen(false);
      }

      if (ringRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        ringRef.current.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - progress)}`;
      }

      const sections = NAV_ITEMS
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      if (sections.length === 0) return;

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const scrollPos = y + window.innerHeight * 0.4;
      let current = sections[0].id;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          current = sections[i].id;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const syncIndicators = () => {
      placeCloud(hoveredIdRef.current || activeSection);
      placeDockPill(activeSection);
    };

    const rafId = requestAnimationFrame(syncIndicators);
    window.addEventListener('resize', syncIndicators, { passive: true });

    let fontsCancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) syncIndicators();
      });
    }

    return () => {
      fontsCancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncIndicators);
    };
  }, [activeSection, isScrolled, placeCloud, placeDockPill]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const topHidden = isScrolled && !drawerOpen;
  const isDark = theme === 'dark';

  return (
    <>
      {/* ========== STATE 1: Transparent Hero Top Bar with Floating Cloud ========== */}
      <header
        className={`top-nav ${topHidden ? 'is-hidden' : ''}`}
        id="nav"
        aria-hidden={topHidden}
        inert={topHidden ? '' : undefined}
      >
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="top-nav__logo"
          aria-label="Eslam Yasser — home"
        >
          <Logo size={40} className="top-nav__logo-mark" />
          <span className="top-nav__name">Eslam</span>
        </a>

        <nav
          className="top-nav__links"
          aria-label="Primary"
          onMouseLeave={() => {
            hoveredIdRef.current = null;
            placeCloud(activeSection);
          }}
        >
          <div className="top-nav__cloud" ref={cloudRef} aria-hidden="true">
            <svg viewBox="0 0 100 50" preserveAspectRatio="none">
              <path
                vectorEffect="non-scaling-stroke"
                d="M8 44Q-2 44 2 34Q5 26 15 28Q14 12 30 12Q38 0 52 8Q64-2 74 10Q90 8 92 24Q104 28 98 38Q95 46 84 44Z"
              />
            </svg>
          </div>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                topLinkNodesRef.current[item.id] = el;
              }}
              href={`#${item.id}`}
              onClick={(e) => scrollTo(e, item.id)}
              onMouseEnter={() => {
                hoveredIdRef.current = item.id;
                placeCloud(item.id);
              }}
              onFocus={() => {
                hoveredIdRef.current = item.id;
                placeCloud(item.id);
              }}
              onBlur={() => {
                hoveredIdRef.current = null;
                placeCloud(activeSection);
              }}
              className={activeSection === item.id ? 'is-active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}

          <span className="top-nav__ul" ref={ulRef} aria-hidden="true" />
        </nav>

        <div className="top-nav__right">
          <button
            type="button"
            className="top-nav__theme"
            id="themeToggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
          >
            <ThemeIcon isDark={isDark} />
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollTo(e, 'contact')}
            className="top-nav__hire"
          >
            Hire me
          </a>

          <button
            type="button"
            className="top-nav__burger"
            id="burger"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="drawer"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ========== STATE 2: Scrolled Floating Side Dock (Desktop) / Bottom Dock (Mobile) ========== */}
      <aside
        className={`side-dock ${isScrolled ? 'is-visible' : ''} ${showAllLabels ? 'is-all' : ''}`}
        id="sideDock"
        aria-label="Section navigation dock"
        aria-hidden={!isScrolled}
        inert={!isScrolled ? '' : undefined}
      >
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="dock-logo"
          style={{ '--i': 0 }}
          aria-label="Back to top"
        >
          <svg className="dock-ring" viewBox="0 0 52 52" aria-hidden="true">
            <circle
              className="dock-ring__track"
              cx="26"
              cy="26"
              r="23"
              fill="none"
              strokeWidth="3"
            />
            <circle
              ref={ringRef}
              className="dock-ring__fill"
              cx="26"
              cy="26"
              r="23"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>
          <Logo size={34} className="dock-logo__mark" />
        </a>

        <span className="dock-sep" style={{ '--i': 1 }} aria-hidden="true" />
        <span className="dock-pill" ref={dockPillRef} aria-hidden="true" />

        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              ref={(el) => {
                dockLinkNodesRef.current[item.id] = el;
              }}
              href={`#${item.id}`}
              onClick={(e) => scrollTo(e, item.id)}
              className={`dock-item ${isActive ? 'is-on' : ''}`}
              data-section={item.id}
              style={{ '--i': idx + 2 }}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
            >
              <NavIcon d={item.path} />
              <span className="dock-tip" aria-hidden="true">
                <NavIcon d={item.path} />
                {item.label}
              </span>
            </a>
          );
        })}

        <span className="dock-sep" style={{ '--i': 10 }} aria-hidden="true" />

        <button
          type="button"
          className={`dock-item dock-labels-btn ${showAllLabels ? 'is-toggled' : ''}`}
          style={{ '--i': 11 }}
          onClick={() => setShowAllLabels((prev) => !prev)}
          aria-label={showAllLabels ? 'Hide section names' : 'Show all section names'}
          aria-pressed={showAllLabels}
        >
          <NavIcon d="M4 6h16M4 12h16M4 18h10" />
          <span className="dock-tip" aria-hidden="true">
            {showAllLabels ? 'Hide names' : 'Show names'}
          </span>
        </button>

        <button
          type="button"
          className="dock-item dock-theme-btn"
          style={{ '--i': 12 }}
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
        >
          <ThemeIcon isDark={isDark} />
          <span className="dock-tip" aria-hidden="true">
            {isDark ? 'Light mode' : 'Dark mode'}
          </span>
        </button>

        <a
          href="#contact"
          onClick={(e) => scrollTo(e, 'contact')}
          className="dock-item dock-hire"
          style={{ '--i': 13 }}
          aria-label="Hire me"
        >
          <NavIcon d="M7 17L17 7M8 7h9v9" />
          <span className="dock-tip" aria-hidden="true">
            Hire me
          </span>
        </a>
      </aside>

      {/* ========== Mobile Top Drawer (when at Hero top on <= 860px) ========== */}
      <div
        className={`drawer ${drawerOpen ? 'is-open' : ''}`}
        id="drawer"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen ? '' : undefined}
      >
        <nav aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollTo(e, item.id)}
              className={activeSection === item.id ? 'is-active' : ''}
              tabIndex={drawerOpen ? 0 : -1}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};
