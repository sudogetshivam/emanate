import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductGalleryModal from '../components/ProductGalleryModal';
import Reveal from '../components/Reveal';
import { products } from '../data/siteData';

const candleProducts = products.filter((item) => item.category === 'candle');

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section
      style={{ color: 'var(--text-primary)' }}
      className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <Reveal as="header" className="max-w-[600px]">
        <p
          style={{ color: 'var(--text-secondary)' }}
          className="text-[0.75rem] tracking-[0.18em] uppercase"
        >
          Candles
        </p>
        <h1 className="mt-2 font-serif text-[2.5rem] leading-tight tracking-[0.02em] sm:text-[3.25rem]">
          Products
        </h1>
        <p
          style={{ color: 'var(--text-secondary)' }}
          className="mt-4 text-[0.9375rem] leading-relaxed"
        >
          Select either edition to view the gallery and enquire on Instagram.
        </p>
      </Reveal>

      {/* 1 column on mobile, 2 columns side by side on desktop */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {candleProducts.map((product, index) => (
          <Reveal key={product.id} delay={index * 90} className="relative z-30 h-full">
            <ProductCard
              product={product}
              onOpen={setSelectedProduct}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </Reveal>
        ))}
      </div>

      <ProductGalleryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
