import MediaFrame from './MediaFrame';

export default function ProductCard({ product, onOpen, loading = 'lazy' }) {
  const coverImage = product.images?.[0];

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
        <MediaFrame
          src={coverImage?.src}
          alt={coverImage?.alt || `${product.name} candle`}
          aspectClass="aspect-[4/5]"
          loading={loading}
          badge={product.isPreview ? 'Design preview' : ''}
          placeholderLabel={product.name}
          imgClassName="transition-transform duration-700 ease-emanate group-hover:scale-[1.03]"
        />

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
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
        </div>
      </button>
    </article>
  );
}
