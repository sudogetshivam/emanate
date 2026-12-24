import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ isLightOnBlue = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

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

  const useLightText = isLightOnBlue && !menuOpen;

  const headerBg = menuOpen
    ? 'bg-cream border-ink/15'
    : isLightOnBlue
      ? 'bg-powder-blue border-white/25'
      : 'bg-cream/95 border-ink/15';

  const textColor = useLightText ? 'text-white' : 'text-ink';
  const activeBorder = useLightText ? 'border-white' : 'border-ink';
  const inactiveText = useLightText
    ? 'text-white/80 hover:text-white'
    : 'text-ink/75 hover:text-ink';

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-700 ease-emanate ${headerBg}`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center py-1 transition-opacity duration-500 ease-emanate hover:opacity-80"
            aria-label="EMA-nate home"
          >
            <Logo variant={useLightText ? 'light' : 'dark'} size="sm" />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex min-h-[44px] items-center border-b text-[0.875rem] tracking-[0.14em] uppercase transition-colors duration-500 ease-emanate ${
                    isActive
                      ? `${textColor} ${activeBorder}`
                      : `border-transparent ${inactiveText}`
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu button (44px+ tap target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-[44px] w-[44px] items-center justify-center md:hidden transition-colors duration-500 ease-emanate ${textColor}`}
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

      {/* Mobile full-screen navigation panel */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 top-[76px] z-30 flex flex-col justify-between bg-cream px-6 py-10 md:hidden transition-all duration-500 ease-emanate ${
          menuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col border-t border-ink/15">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[56px] items-center justify-between border-b border-ink/15 font-serif text-[1.75rem] tracking-[0.04em] transition-opacity duration-500 ease-emanate ${
                  isActive ? 'text-ink opacity-100' : 'text-ink/70 hover:opacity-100'
                }`
              }
            >
              <span>{item.label}</span>
              <span className="text-[0.75rem] font-sans tracking-[0.14em] uppercase opacity-50">
                —
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-between border-t border-ink/15 pt-6 text-[0.8125rem] tracking-[0.12em] uppercase text-ink/70">
          <span>Gangtok</span>
          <a
            href="https://instagram.com/emanate.byema"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center hover:text-ink"
          >
            Instagram
          </a>
        </div>
      </div>
    </>
  );
}
