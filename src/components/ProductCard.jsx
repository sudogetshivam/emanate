import MediaFrame from './MediaFrame';

export default function ProductCard({ product, onOpen, loading = 'lazy' }) {
  const coverImage = product.images?.[0];

  return (
    <article className="group flex h-full flex-col border border-ink/15 bg-cream transition-[border-color,transform] duration-500 ease-emanate hover:border-ink/35 active:scale-[0.99]">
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
            <h2 className="font-serif text-[1.75rem] leading-tight tracking-[0.02em] text-ink sm:text-[2rem]">
              {product.name}
            </h2>

            {(product.scent || product.light) && (
              <dl className="mt-5 space-y-2.5 border-t border-ink/15 pt-4 text-[0.875rem]">
                {product.scent ? (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[0.75rem] tracking-[0.14em] uppercase text-ink/60">
                      Scent
                    </dt>
                    <dd className="text-ink">{product.scent}</dd>
                  </div>
                ) : null}

                {product.light ? (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[0.75rem] tracking-[0.14em] uppercase text-ink/60">
                      Light
                    </dt>
                    <dd className="text-ink">{product.light}</dd>
                  </div>
                ) : null}
              </dl>
            )}
          </div>

          <span className="mt-6 inline-flex min-h-[44px] items-center justify-between border-t border-ink/15 pt-3 text-[0.75rem] tracking-[0.16em] uppercase text-ink/80">
            <span>View gallery</span>
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </button>
    </article>
  );
}
