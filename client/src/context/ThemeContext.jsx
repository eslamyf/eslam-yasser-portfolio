import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

const getInitialTheme = () => {
  try {
    const domAttr = document.documentElement.getAttribute('data-theme');
    if (domAttr === 'light' || domAttr === 'dark') return domAttr;
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const applyThemeToDom = (nextTheme) => {
  document.documentElement.setAttribute('data-theme', nextTheme);
  try {
    localStorage.setItem('theme', nextTheme);
  } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', nextTheme === 'dark' ? '#1a0f26' : '#fff6ea');
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const toggleTheme = useCallback((e) => {
    // Always read live DOM attribute so EVERY single click flips immediately without lag or freeze
    const liveTheme =
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const nextTheme = liveTheme === 'dark' ? 'light' : 'dark';

    applyThemeToDom(nextTheme);
    setTheme(nextTheme);

    // Subtle non-blocking circular ripple from the toggle button (never intercepts clicks)
    const isReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    let x = window.innerWidth - 75;
    let y = 35;
    if (e) {
      if (
        typeof e.clientX === 'number' &&
        e.clientX > 0 &&
        typeof e.clientY === 'number' &&
        e.clientY > 0
      ) {
        x = e.clientX;
        y = e.clientY;
      } else if (e.currentTarget && typeof e.currentTarget.getBoundingClientRect === 'function') {
        const rect = e.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    const maxR = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const ripple = document.createElement('span');
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${maxR * 2}px;
      height: ${maxR * 2}px;
      margin-left: ${-maxR}px;
      margin-top: ${-maxR}px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 99990;
      background: radial-gradient(circle, ${nextTheme === 'dark' ? 'rgba(255,212,94,0.22)' : 'rgba(255,93,122,0.18)'} 0%, transparent 65%);
      transform: scale(0);
      opacity: 0.9;
      transition: transform 460ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 460ms ease-out;
    `;
    document.body.appendChild(ripple);
    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(1)';
      ripple.style.opacity = '0';
    });
    setTimeout(() => {
      ripple.remove();
    }, 500);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
