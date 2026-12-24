import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WinterSnow from './WinterSnow';

const pageTitles = {
  '/': 'EMA-nate — Scent & Light',
  '/products': 'Products — EMA-nate',
  '/about': 'About — EMA-nate',
  '/contact': 'Contact — EMA-nate',
};

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    document.title = pageTitles[pathname] || 'EMA-nate — Scent & Light';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-main)',
        color: 'var(--text-primary)',
      }}
      className="theme-transition flex min-h-svh flex-col"
    >
      <Navbar isLightOnBlue={isHome} />
      <main key={pathname} className="page-crossfade flex-1">
        <Outlet />
      </main>
      <Footer />
      <WinterSnow />
    </div>
  );
}
