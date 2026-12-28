import { useEffect, useRef, useState } from 'react';
import MediaFrame from './MediaFrame';
import { siteInfo } from '../data/siteData';

export default function ProductGalleryModal({ product, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef(null);
  const closeButtonRef = useRef(null);

  const images = product?.images ?? [];
  const total = images.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, total, onClose]);

  if (!product) return null;

  const goPrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (event) => {
    pointerStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (pointerStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) goNext();
    if (deltaX > 0) goPrev();
  };

  const igUrl = product.instagramUrl || siteInfo.instagramUrl;

  return (
    <div
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
      className="modal-backdrop-in fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-product-title"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
        className="modal-panel-in theme-transition relative flex max-h-[92svh] w-full max-w-[960px] flex-col overflow-y-auto border md:grid md:grid-cols-12"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          style={{
            backgroundColor: 'var(--modal-close-bg)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
          className="absolute top-3 right-3 z-20 inline-flex h-[44px] w-[44px] items-center justify-center border"
          aria-label="Close gallery"
        >
          <svg
            width="18"
            height="18"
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
        </button>

        {/* Swipeable gallery track */}
        <div className="relative md:col-span-7">
          <div
            className="overflow-hidden touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-emanate"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={image.src} className="w-full shrink-0">
                  <MediaFrame
                    src={image.src}
                    alt={image.alt}
                    aspectClass="aspect-[4/5]"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    badge={image.label || (product.isPreview ? 'Design preview' : '')}
                    placeholderLabel={`${product.name} — ${index + 1} / ${total}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {total > 1 ? (
            <div
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
              className="theme-transition flex items-center justify-between border-t px-3 py-2"
            >
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-[44px] min-w-[44px] items-center justify-center text-[0.75rem] tracking-[0.14em] uppercase"
                aria-label="Previous image"
              >
                ← Prev
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`View image ${index + 1} of ${total}`}
                    onClick={() => setActiveIndex(index)}
                    className="inline-flex h-[44px] w-[28px] items-center justify-center"
                  >
                    <span
                      style={{
                        borderColor: 'var(--text-primary)',
                        backgroundColor:
                          index === activeIndex ? 'var(--text-primary)' : 'transparent',
                      }}
                      className="block h-[6px] w-[6px] rounded-full border"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-[44px] min-w-[44px] items-center justify-center text-[0.75rem] tracking-[0.14em] uppercase"
                aria-label="Next image"
              >
                Next →
              </button>
            </div>
          ) : null}
        </div>

        {/* Product details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5 md:pt-14">
          <div>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="text-[0.75rem] tracking-[0.16em] uppercase"
            >
              Candle
            </p>
            <h2
              id="gallery-product-title"
              className="mt-2 font-serif text-[2rem] leading-tight tracking-[0.02em] sm:text-[2.25rem]"
            >
              {product.name}
            </h2>

            {(product.scent || product.light) && (
              <dl
                style={{ borderColor: 'var(--border-subtle)' }}
                className="mt-6 space-y-3 border-t pt-5 text-[0.9375rem]"
              >
                {product.scent ? (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt
                      style={{ color: 'var(--text-secondary)' }}
                      className="text-[0.75rem] tracking-[0.14em] uppercase"
                    >
                      Scent
                    </dt>
                    <dd>{product.scent}</dd>
                  </div>
                ) : null}

                {product.light ? (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt
                      style={{ color: 'var(--text-secondary)' }}
                      className="text-[0.75rem] tracking-[0.14em] uppercase"
                    >
                      Light
                    </dt>
                    <dd>{product.light}</dd>
                  </div>
                ) : null}
              </dl>
            )}
          </div>

          <div
            style={{ borderColor: 'var(--border-subtle)' }}
            className="mt-8 flex flex-col gap-3 border-t pt-6"
          >
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center px-6 text-[0.8125rem] tracking-[0.14em] uppercase transition-[opacity,transform] duration-500 ease-emanate hover:opacity-90 active:scale-[0.99]"
            >
              Enquire on Instagram
            </a>

            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center border px-6 text-[0.8125rem] tracking-[0.14em] uppercase transition-[border-color,opacity,transform] duration-500 ease-emanate hover:opacity-85 active:scale-[0.99]"
            >
              View on Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
