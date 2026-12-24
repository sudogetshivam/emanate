import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './Logo';
import MediaFrame from './MediaFrame';
import { siteInfo } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function UnboxingSection({ products, onOpenProduct }) {
  const sectionRef = useRef(null);
  const hintRef = useRef(null);
  const ribbonLeftRef = useRef(null);
  const ribbonRightRef = useRef(null);
  const ribbonTailLeftRef = useRef(null);
  const ribbonTailRightRef = useRef(null);
  const ribbonStemRef = useRef(null);
  const lidRef = useRef(null);
  const glowRef = useRef(null);
  const scent1Ref = useRef(null);
  const scent2Ref = useRef(null);
  const scent3Ref = useRef(null);
  const cardsGroupRef = useRef(null);
  const cardLeftRef = useRef(null);
  const cardRightRef = useRef(null);

  const classic = products[0];
  const gift = products[1];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Standard motion: pinned, scrubbed, reversible, under 2 screen heights
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial closed state (transform and opacity only)
        gsap.set(glowRef.current, { opacity: 0, scale: 0.4, transformOrigin: '50% 85%' });
        gsap.set([scent1Ref.current, scent2Ref.current, scent3Ref.current], {
          opacity: 0,
          y: 18,
        });
        gsap.set(cardsGroupRef.current, { pointerEvents: 'none' });
        gsap.set(cardLeftRef.current, {
          opacity: 0,
          y: 52,
          scale: 0.88,
          rotate: -3,
        });
        gsap.set(cardRightRef.current, {
          opacity: 0,
          y: 52,
          scale: 0.88,
          rotate: 3,
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 76px',
            end: '+=160%',
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        // 0. Scroll hint softly fades out as unboxing begins
        tl.to(hintRef.current, { opacity: 0, y: 8, duration: 0.14 }, 0);

        // 1. Ribbon unties (one main movement)
        tl.to(
          ribbonLeftRef.current,
          { x: -34, y: -14, rotate: -22, opacity: 0, duration: 0.24, transformOrigin: '100% 100%' },
          0.04
        );
        tl.to(
          ribbonRightRef.current,
          { x: 34, y: -14, rotate: 22, opacity: 0, duration: 0.24, transformOrigin: '0% 100%' },
          0.04
        );
        tl.to(
          ribbonTailLeftRef.current,
          { x: -16, y: 20, opacity: 0, duration: 0.22 },
          0.08
        );
        tl.to(
          ribbonTailRightRef.current,
          { x: 16, y: 20, opacity: 0, duration: 0.22 },
          0.08
        );
        tl.to(ribbonStemRef.current, { opacity: 0, duration: 0.2 }, 0.12);

        // 2. Lid lifts away gently
        tl.to(
          lidRef.current,
          { y: -62, rotate: -4, opacity: 0, duration: 0.28, transformOrigin: '50% 50%' },
          0.26
        );

        // 3. Warm glow grows from inside the box
        tl.to(
          glowRef.current,
          { opacity: 0.92, scale: 1.15, duration: 0.28 },
          0.44
        );

        // 4. Thin scent lines drift up
        tl.to(
          scent1Ref.current,
          { opacity: 0.72, y: -42, duration: 0.26 },
          0.56
        );
        tl.to(
          scent2Ref.current,
          { opacity: 0.85, y: -56, duration: 0.28 },
          0.6
        );
        tl.to(
          scent3Ref.current,
          { opacity: 0.72, y: -40, duration: 0.26 },
          0.64
        );
        // Scent lines softly fade as cards arrive
        tl.to(
          [scent1Ref.current, scent2Ref.current, scent3Ref.current],
          { opacity: 0, y: -74, duration: 0.2 },
          0.8
        );

        // 5. Classic and Gift Edition cards rise out and settle
        tl.set(cardsGroupRef.current, { pointerEvents: 'auto' }, 0.74);
        tl.to(
          cardLeftRef.current,
          { opacity: 1, y: -12, scale: 1, rotate: -1.5, duration: 0.3 },
          0.74
        );
        tl.to(
          cardRightRef.current,
          { opacity: 1, y: -12, scale: 1, rotate: 1.5, duration: 0.3 },
          0.78
        );
        // Gentle final settle
        tl.to(
          cardLeftRef.current,
          { y: -16, rotate: 0, duration: 0.14 },
          1.0
        );
        tl.to(
          cardRightRef.current,
          { y: -16, rotate: 0, duration: 0.14 },
          1.0
        );
      });

      // Reduced motion fallback: unpinned, open box & cards static and visible
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            ribbonLeftRef.current,
            ribbonRightRef.current,
            ribbonTailLeftRef.current,
            ribbonTailRightRef.current,
            ribbonStemRef.current,
            hintRef.current,
          ],
          { opacity: 0 }
        );
        gsap.set(lidRef.current, { opacity: 0.25, y: -44, rotate: -4 });
        gsap.set(glowRef.current, { opacity: 0.78, scale: 1 });
        gsap.set([scent1Ref.current, scent2Ref.current, scent3Ref.current], {
          opacity: 0.65,
          y: -18,
        });
        gsap.set(cardsGroupRef.current, { pointerEvents: 'auto' });
        gsap.set([cardLeftRef.current, cardRightRef.current], {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="EMA-nate arrival and gift unboxing"
      style={{
        color: 'var(--text-hero)',
        paddingBottom: 'calc(2.5rem + var(--hero-bottom-pad))',
      }}
      className="theme-transition relative z-30 flex min-h-[calc(100svh-76px)] w-full flex-col items-center justify-between overflow-x-clip px-5 pt-10 text-center sm:px-8 sm:pt-12"
    >
      {/* Top Arrival headline — gentle one-time fade */}
      <div className="arrival-fade relative z-10 flex flex-col items-center">
        <Logo variant="current" size="lg" />
        <p
          style={{ color: 'var(--text-hero)' }}
          className="mt-4 font-serif text-[1.25rem] tracking-[0.04em] opacity-95 sm:mt-5 sm:text-[1.5rem]"
        >
          {siteInfo.arrivalText}
        </p>
      </div>

      {/* Central Unboxing Stage */}
      <div className="relative my-6 flex w-full max-w-[680px] flex-1 flex-col items-center justify-center sm:my-8">
        {/* Warm radial glow growing from inside the box (transform + opacity only) */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[230px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[320px] sm:w-[400px]"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--glow-inner) 0%, var(--glow-mid) 48%, rgba(246, 217, 160, 0) 76%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Rising Classic & Gift Edition Cards */}
        <div
          ref={cardsGroupRef}
          className="relative z-30 mb-2 grid w-full max-w-[330px] grid-cols-2 gap-3 sm:max-w-[460px] sm:gap-5 md:max-w-[520px] md:gap-6"
        >
          {classic ? (
            <button
              ref={cardLeftRef}
              type="button"
              onClick={() => onOpenProduct(classic)}
              style={{
                willChange: 'transform, opacity',
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              className="theme-transition flex flex-col border text-left"
              aria-label={`Open ${classic.name} gallery`}
            >
              <MediaFrame
                src={classic.images?.[0]?.src}
                alt={classic.images?.[0]?.alt || classic.name}
                aspectClass="aspect-[4/5]"
                loading="eager"
                badge={classic.isPreview ? 'Design preview' : ''}
                placeholderLabel={classic.name}
              />
              <div className="px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="block font-serif text-[1.05rem] leading-tight sm:text-[1.25rem]">
                  {classic.name}
                </span>
                {classic.scent ? (
                  <span
                    style={{ color: 'var(--text-secondary)' }}
                    className="mt-0.5 block text-[0.6875rem] tracking-[0.12em] uppercase"
                  >
                    {classic.scent}
                  </span>
                ) : null}
              </div>
            </button>
          ) : null}

          {gift ? (
            <button
              ref={cardRightRef}
              type="button"
              onClick={() => onOpenProduct(gift)}
              style={{
                willChange: 'transform, opacity',
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              className="theme-transition flex flex-col border text-left"
              aria-label={`Open ${gift.name} gallery`}
            >
              <MediaFrame
                src={gift.images?.[0]?.src}
                alt={gift.images?.[0]?.alt || gift.name}
                aspectClass="aspect-[4/5]"
                loading="eager"
                badge={gift.isPreview ? 'Design preview' : ''}
                placeholderLabel={gift.name}
              />
              <div className="px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="block font-serif text-[1.05rem] leading-tight sm:text-[1.25rem]">
                  {gift.name}
                </span>
                {gift.scent ? (
                  <span
                    style={{ color: 'var(--text-secondary)' }}
                    className="mt-0.5 block text-[0.6875rem] tracking-[0.12em] uppercase"
                  >
                    {gift.scent}
                  </span>
                ) : null}
              </div>
            </button>
          ) : null}
        </div>

        {/* Fine-line Box SVG (stays powder blue; crisp stroke adapts for dark/light box contrast) */}
        <svg
          viewBox="0 0 260 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 -mt-36 h-auto w-[210px] sm:-mt-44 sm:w-[250px] md:-mt-48 md:w-[270px]"
          aria-hidden="true"
        >
          {/* Thin scent lines drifting up */}
          <path
            ref={scent1Ref}
            d="M108 112C102 98 114 84 106 70C100 58 110 46 104 34"
            stroke="#F6D9A0"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            ref={scent2Ref}
            d="M130 110C138 94 122 80 132 64C140 50 124 38 130 24"
            stroke="#F6D9A0"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            ref={scent3Ref}
            d="M152 112C158 98 146 84 154 70C160 58 150 46 156 34"
            stroke="#F6D9A0"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Ribbon bow & tails */}
          <g ref={ribbonLeftRef}>
            <path
              d="M130 82C112 58 88 58 84 70C80 82 102 86 130 82Z"
              style={{ stroke: 'var(--box-stroke)' }}
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <g ref={ribbonRightRef}>
            <path
              d="M130 82C148 58 172 58 176 70C180 82 158 86 130 82Z"
              style={{ stroke: 'var(--box-stroke)' }}
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            ref={ribbonTailLeftRef}
            d="M124 82C118 94 112 104 106 112"
            style={{ stroke: 'var(--box-stroke)' }}
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            ref={ribbonTailRightRef}
            d="M136 82C142 94 148 104 154 112"
            style={{ stroke: 'var(--box-stroke)' }}
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Box lid */}
          <g ref={lidRef}>
            <rect
              x="44"
              y="82"
              width="172"
              height="30"
              style={{
                fill: 'var(--box-fill)',
                stroke: 'var(--box-stroke)',
              }}
              strokeWidth="1"
            />
          </g>

          {/* Box body */}
          <rect
            x="54"
            y="112"
            width="152"
            height="96"
            style={{
              fill: 'var(--box-fill)',
              stroke: 'var(--box-stroke)',
            }}
            fillOpacity="0.96"
            strokeWidth="1"
          />

          {/* Vertical thin ribbon stem */}
          <line
            ref={ribbonStemRef}
            x1="130"
            y1="82"
            x2="130"
            y2="208"
            style={{ stroke: 'var(--box-stroke)' }}
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Bottom Scroll Hint (kept above the snow drift) */}
      <p
        ref={hintRef}
        className="relative z-[36] text-[0.75rem] tracking-[0.2em] uppercase"
        style={{
          color: 'var(--text-hero-secondary)',
          willChange: 'transform, opacity',
        }}
      >
        Scroll to open
      </p>
    </section>
  );
}
