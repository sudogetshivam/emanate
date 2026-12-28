import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { useWinterMode } from '../context/WinterContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function SnowflakeIcon({ className = '' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clean 1px thin-line 6-axis snowflake */}
      <path
        d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M9.8 5.2L12 7.4L14.2 5.2M9.8 18.8L12 16.6L14.2 18.8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.2 10.6L8 11L7 13.7M18.8 13.4L16 13L17 10.3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon({ className = '' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clean 1px thin-line sun matching the snowflake weight */}
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1" />
      <path
        d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ isLightOnBlue = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { winterMode, toggleWinterMode } = useWinterMode();

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const useHeroStyle = isLightOnBlue && !menuOpen;

  const headerStyle = {
    backgroundColor: menuOpen
      ? 'var(--bg-main)'
      : useHeroStyle
        ? 'var(--bg-header-hero)'
        : 'var(--bg-header)',
    borderColor: menuOpen
      ? 'var(--border-subtle)'
      : useHeroStyle
        ? 'var(--border-header-hero)'
        : 'var(--border-subtle)',
    color: useHeroStyle ? 'var(--text-hero)' : 'var(--text-primary)',
  };

  return (
    <>
      <header
        style={headerStyle}
        className="theme-transition sticky top-0 z-50 w-full border-b"
      >
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center py-1 transition-opacity duration-500 ease-emanate hover:opacity-80"
            aria-label="EMA-nate home"
          >
            <Logo variant="current" size="sm" />
          </Link>

          {/* Desktop navigation + Winter toggle */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex md:items-center md:gap-7"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link inline-flex min-h-[44px] items-center text-[0.875rem] tracking-[0.14em] uppercase transition-opacity duration-500 ease-emanate ${
                    isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={toggleWinterMode}
              aria-label={winterMode ? 'Switch to Summer mode' : 'Switch to Winter mode'}
              style={{
                borderColor: winterMode
                  ? 'var(--color-warm-glow)'
                  : useHeroStyle
                    ? 'var(--border-header-hero)'
                    : 'var(--border-subtle)',
                color: winterMode ? 'var(--color-warm-glow)' : 'currentColor',
              }}
              className="theme-transition inline-flex min-h-[44px] items-center gap-2 border px-3.5 text-[0.75rem] tracking-[0.14em] uppercase hover:opacity-90 active:scale-[0.98]"
            >
              {winterMode ? <SunIcon /> : <SnowflakeIcon />}
              <span>{winterMode ? 'Summer' : 'Winter'}</span>
            </button>
          </nav>

          {/* Mobile menu button (44px+ tap target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-[44px] w-[44px] items-center justify-center md:hidden transition-opacity duration-500 ease-emanate hover:opacity-80"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 8.5H20M4 15.5H20"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-screen navigation panel (above snow canvas z-30) */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        style={{
          backgroundColor: 'var(--bg-main)',
          color: 'var(--text-primary)',
        }}
        className={`theme-transition fixed inset-0 top-[76px] z-40 flex flex-col justify-between px-6 py-10 md:hidden transition-[opacity,transform] duration-500 ease-emanate ${
          menuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <div>
          <nav
            aria-label="Mobile navigation"
            style={{ borderColor: 'var(--border-subtle)' }}
            className="flex flex-col border-t"
          >
            {navLinks.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                style={{
                  borderColor: 'var(--border-subtle)',
                  transitionDelay: menuOpen ? `${110 + index * 55}ms` : '0ms',
                }}
                className={({ isActive }) =>
                  `flex min-h-[56px] items-center justify-between border-b font-serif text-[1.75rem] tracking-[0.04em] transition-[opacity,transform] duration-500 ease-emanate ${
                    menuOpen ? 'translate-y-0' : 'translate-y-3'
                  } ${
                    menuOpen
                      ? isActive
                        ? 'opacity-100'
                        : 'opacity-70 hover:opacity-100'
                      : 'opacity-0'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-sans text-[0.75rem] tracking-[0.14em] uppercase opacity-50">
                  —
                </span>
              </NavLink>
            ))}
          </nav>

          {/* Mobile Winter Mode toggle (≥44px tap target) */}
          <button
            type="button"
            onClick={toggleWinterMode}
            aria-label={winterMode ? 'Switch to Summer mode' : 'Switch to Winter mode'}
            style={{
              borderColor: winterMode ? 'var(--color-warm-glow)' : 'var(--border-subtle)',
              color: winterMode ? 'var(--color-warm-glow)' : 'var(--text-primary)',
              transitionDelay: menuOpen ? `${110 + navLinks.length * 55}ms` : '0ms',
            }}
            className={`mt-8 flex min-h-[52px] w-full items-center justify-between border px-4 text-[0.8125rem] tracking-[0.16em] uppercase transition-[opacity,transform,border-color,color] duration-500 ease-emanate active:scale-[0.99] ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              {winterMode ? <SunIcon /> : <SnowflakeIcon />}
              <span>{winterMode ? 'Summer' : 'Winter'}</span>
            </span>
            <span className="opacity-75">Switch</span>
          </button>
        </div>

        <div
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
            transitionDelay: menuOpen ? `${160 + navLinks.length * 55}ms` : '0ms',
          }}
          className={`flex items-center justify-between border-t pt-6 text-[0.8125rem] tracking-[0.12em] uppercase transition-[opacity,transform] duration-500 ease-emanate ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <span>Gangtok</span>
          <a
            href="https://instagram.com/emanate.byema"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center hover:opacity-100"
          >
            Instagram
          </a>
        </div>
      </div>
    </>
  );
}
