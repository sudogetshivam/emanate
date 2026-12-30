import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import UnboxingSection from '../components/UnboxingSection';
import ProductCard from '../components/ProductCard';
import ProductGalleryModal from '../components/ProductGalleryModal';
// import InstagramGrid from '../components/InstagramGrid';
import Reveal from '../components/Reveal';
import ThankYouCard from '../components/ThankYouCard';
import { useWinterMode } from '../context/WinterContext';
import { products } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const candleProducts = products.filter((item) => item.category === 'candle');

const LIGHT_START = '#9DB6CC';
const LIGHT_END = '#F3EFE6';
const WINTER_START = '#1E2B42';
const WINTER_END = '#162032';

function getThemeBackground(progress, isWinter) {
  const from = isWinter ? WINTER_START : LIGHT_START;
  const to = isWinter ? WINTER_END : LIGHT_END;
  return gsap.utils.interpolate(from, to, progress);
}

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const collectionRef = useRef(null);
  const progressRef = useRef(0);
  const { winterMode } = useWinterMode();
  const winterRef = useRef(winterMode);

  useEffect(() => {
    winterRef.current = winterMode;
    const section = collectionRef.current;
    if (!section) return;

    // Smoothly transition the current background color without tearing down
    // or resetting any ScrollTrigger / pinned unboxing position
    const target = getThemeBackground(progressRef.current, winterMode);
    gsap.to(section, {
      backgroundColor: target,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [winterMode]);

  // Single ScrollTrigger instance for the collection background transition
  useEffect(() => {
    const section = collectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'top 40%',
          scrub: 0.6,
          invalidateOnRefresh: true,
          refreshPriority: -1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            gsap.set(section, {
              backgroundColor: getThemeBackground(self.progress, winterRef.current),
            });
          },
        });
        progressRef.current = trigger.progress;
        gsap.set(section, {
          backgroundColor: getThemeBackground(trigger.progress, winterRef.current),
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        progressRef.current = 1;
        gsap.set(section, {
          backgroundColor: winterRef.current ? WINTER_END : LIGHT_END,
        });
      });

      return () => mm.revert();
    }, collectionRef);

    // Ensure trigger positions are measured after UnboxingSection creates its pin-spacer
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <div className="w-full">
      {/* 1 & 2. Arrival + Pinned Unboxing Scroll Story (hero backdrop stays behind z-20 snow) */}
      <div
        style={{ backgroundColor: 'var(--bg-hero)' }}
        className="theme-transition relative"
      >
        <UnboxingSection
          products={candleProducts}
          onOpenProduct={setSelectedProduct}
        />
      </div>

      {/* 3. Collection preview (background eases between hero and main theme colors) */}
      <section
        ref={collectionRef}
        aria-labelledby="collection-heading"
        style={{ color: 'var(--text-primary)' }}
        className="w-full px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p
                style={{ color: 'var(--text-secondary)' }}
                className="text-[0.75rem] tracking-[0.16em] uppercase"
              >
                Candles
              </p>
              <h2
                id="collection-heading"
                className="mt-2 font-serif text-[2rem] leading-tight tracking-[0.02em] sm:text-[2.5rem]"
              >
                The Collection
              </h2>
            </div>

            <Link
              to="/products"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
              className="group inline-flex min-h-[44px] items-center gap-2 border-b text-[0.8125rem] tracking-[0.14em] uppercase transition-[opacity,border-color] duration-500 ease-emanate hover:opacity-80"
            >
              See products
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-emanate group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {candleProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 90} className="relative z-30 h-full">
                <ProductCard
                  product={product}
                  onOpen={setSelectedProduct}
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sample Instagram grid (temporarily hidden) */}
      {/* <InstagramGrid /> */}

      {/* 5. Thank-you card (turns over once) */}
      <ThankYouCard />

      <ProductGalleryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
