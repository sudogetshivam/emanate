import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import UnboxingSection from '../components/UnboxingSection';
import ProductCard from '../components/ProductCard';
import ProductGalleryModal from '../components/ProductGalleryModal';
import InstagramGrid from '../components/InstagramGrid';
import Reveal from '../components/Reveal';
import ThankYouCard from '../components/ThankYouCard';
import { products } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const candleProducts = products.filter((item) => item.category === 'candle');

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const collectionRef = useRef(null);

  // Soft background transition from powder blue to cream as the collection arrives
  useEffect(() => {
    const section = collectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          section,
          { backgroundColor: '#9DB6CC' },
          {
            backgroundColor: '#F3EFE6',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 40%',
              scrub: 0.6,
              invalidateOnRefresh: true,
              refreshPriority: -1,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(section, { backgroundColor: '#F3EFE6' });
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
      {/* 1 & 2. Arrival + Pinned Unboxing Scroll Story */}
      <UnboxingSection
        products={candleProducts}
        onOpenProduct={setSelectedProduct}
      />

      {/* 3. Collection preview (background eases from powder blue to cream) */}
      <section
        ref={collectionRef}
        aria-labelledby="collection-heading"
        className="w-full bg-cream px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/60">
                Candles
              </p>
              <h2
                id="collection-heading"
                className="mt-2 font-serif text-[2rem] leading-tight tracking-[0.02em] text-ink sm:text-[2.5rem]"
              >
                The Collection
              </h2>
            </div>

            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center border-b border-ink/40 text-[0.8125rem] tracking-[0.14em] uppercase text-ink transition-[opacity,border-color] duration-500 ease-emanate hover:border-ink hover:opacity-80"
            >
              See products
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {candleProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 90} className="h-full">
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

      {/* 4. Sample Instagram grid */}
      <InstagramGrid />

      {/* 5. Thank-you card (turns over once) */}
      <ThankYouCard />

      <ProductGalleryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
