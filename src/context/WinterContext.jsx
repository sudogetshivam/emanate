import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STORAGE_KEY = 'emanate-winter-mode';
const WinterContext = createContext({
  winterMode: false,
  toggleWinterMode: () => {},
});

export function WinterProvider({ children }) {
  const [winterMode, setWinterMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      // Winter Mode is the default unless the visitor explicitly chose Summer.
      return window.localStorage.getItem(STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (winterMode) {
      root.classList.add('winter');
    } else {
      root.classList.remove('winter');
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, String(winterMode));
    } catch {
      // Ignore storage errors (private browsing)
    }

    // Keep the browser UI color in sync with the active theme
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute('content', winterMode ? '#162032' : '#9DB6CC');
    }

    // Update ScrollTrigger positions after footer snow-clearance padding changes
    // without resetting or jumping the pinned unboxing progress
    const timer = window.setTimeout(() => {
      if (gsap && ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [winterMode]);

  const toggleWinterMode = useCallback(() => {
    setWinterMode((prev) => !prev);
  }, []);

  return (
    <WinterContext.Provider value={{ winterMode, toggleWinterMode }}>
      {children}
    </WinterContext.Provider>
  );
}

export function useWinterMode() {
  return useContext(WinterContext);
}
