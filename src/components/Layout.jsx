import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WinterSnow from './WinterSnow';
import ShiroKuroChat from './ShiroKuroChat';

const pageTitles = {
  '/': 'EMA-nate — Scent & Light',
  '/products': 'Products — EMA-nate',
  '/about': 'About — EMA-nate',
  '/contact': 'Contact — EMA-nate',
};

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const progressRef = useRef(null);

  useEffect(() => {
    document.title = pageTitles[pathname] || 'EMA-nate — Scent & Light';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  // Thin top scroll-progress bar, updated via rAF for smoothness
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let rafId = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    // Re-measure after route content (and GSAP pin spacers) settles
    const settleId = window.setTimeout(schedule, 120);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-main)',
        color: 'var(--text-primary)',
      }}
      className="theme-transition flex min-h-svh flex-col"
    >
      <div ref={progressRef} aria-hidden="true" className="scroll-progress" />
      <Navbar isLightOnBlue={isHome} />
      <main key={pathname} className="page-crossfade flex-1">
        <Outlet />
      </main>
      <Footer />
      <WinterSnow />
      <ShiroKuroChat />
    </div>
  );
}
