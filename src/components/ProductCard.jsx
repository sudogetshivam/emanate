import EditionPhoto from './EditionPhoto';
import { copyBuyMessage, getBuyUrl } from '../utils/buyLink';

export default function ProductCard({ product, onOpen, loading = 'lazy' }) {
  const coverImage = product.collectionImages?.[0] ?? product.images?.[0];
  const hasPrice = typeof product.price === 'number';
  const priceLabel = hasPrice ? `₹${product.price.toLocaleString('en-IN')}` : null;
  const buyUrl = getBuyUrl(product);

  return (
    <article
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
      className="card-lift group relative z-30 flex h-full flex-col border"
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="flex w-full flex-1 flex-col text-left focus-visible:outline-offset-[-4px]"
        aria-label={`Open gallery for ${product.name}`}
      >
        <EditionPhoto
          product={product}
          image={coverImage}
          loading={loading}
        />

        <div
          className={`flex flex-1 flex-col p-6 sm:p-7 ${
            hasPrice ? 'pb-5 sm:pb-6' : ''
          }`}
        >
          <div>
            <h2 className="font-serif text-[1.75rem] leading-tight tracking-[0.02em] sm:text-[2rem]">
              {product.name}
            </h2>

            {(product.scent || product.light) && (
              <dl
                style={{ borderColor: 'var(--border-subtle)' }}
                className="mt-5 space-y-2.5 border-t pt-4 text-[0.875rem]"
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

          {!hasPrice ? (
            <span
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-between border-t pt-3 text-[0.75rem] tracking-[0.16em] uppercase opacity-85"
            >
              <span>View gallery</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 ease-emanate group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          ) : null}
        </div>
      </button>

      {hasPrice ? (
        <div className="px-6 pb-6 sm:px-7 sm:pb-7">
          <div
            style={{ borderColor: 'var(--border-subtle)' }}
            className="flex items-center justify-between gap-4 border-t pt-4"
          >
            <span
              className="font-serif text-[1.5rem] leading-none tracking-[0.02em]"
              aria-label={`Price ${priceLabel}`}
            >
              {priceLabel}
            </span>

            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => copyBuyMessage(product)}
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
              className="inline-flex min-h-[44px] items-center justify-center px-5 text-[0.75rem] tracking-[0.14em] uppercase transition-[opacity,transform] duration-500 ease-emanate hover:opacity-90 active:scale-[0.99]"
              aria-label={`Buy ${product.name} on Instagram for ${priceLabel}`}
            >
              Buy Now
            </a>
          </div>
        </div>
      ) : null}
    </article>
  );
}
