import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { siteInfo } from '../data/siteData';

export default function ThankYouCard() {
  const containerRef = useRef(null);
  const [flipped, setFlipped] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (flipped) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFlipped(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [flipped]);

  return (
    <section
      ref={containerRef}
      aria-label="Thank you note"
      style={{ backgroundColor: 'var(--bg-main)' }}
      className="theme-transition w-full px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="relative z-30 mx-auto max-w-[540px]" style={{ perspective: '1200px' }}>
        <div
          className="relative grid w-full transition-transform duration-[950ms] ease-emanate"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front face (powder blue cover; dark navy logo on muted blue in Winter Mode) */}
          <div
            aria-hidden={flipped}
            className="theme-transition col-start-1 row-start-1 flex min-h-[290px] flex-col items-center justify-center border px-8 py-16 text-center sm:min-h-[320px] sm:px-12 sm:py-20"
            style={{
              backgroundColor: 'var(--card-cover-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--card-cover-text)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg) translateZ(1px)',
            }}
          >
            <Logo variant="current" size="md" />
            <span
              className="mt-6 h-px w-10"
              style={{ backgroundColor: 'var(--card-cover-line)' }}
              aria-hidden="true"
            />
          </div>

          {/* Back face (message revealed after one-time turn) */}
          <div
            aria-hidden={!flipped}
            className="theme-transition col-start-1 row-start-1 flex min-h-[290px] flex-col items-center justify-center border px-8 py-16 text-center sm:min-h-[320px] sm:px-12 sm:py-20"
            style={{
              backgroundColor: 'var(--bg-card-alt)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
            }}
          >
            <span
              className="h-px w-10"
              style={{ backgroundColor: 'var(--border-strong)' }}
              aria-hidden="true"
            />
            <p className="mt-8 font-serif text-[1.875rem] leading-snug tracking-[0.02em] sm:text-[2.25rem]">
              {siteInfo.thankYouMessage}
            </p>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="mt-6 text-[0.75rem] tracking-[0.18em] uppercase"
            >
              {siteInfo.brandName} · {siteInfo.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
