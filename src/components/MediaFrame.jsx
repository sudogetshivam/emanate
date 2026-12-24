import { useState } from 'react';

export default function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/5]',
  loading = 'lazy',
  badge = '',
  placeholderLabel = '',
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-powder-blue ${aspectClass} ${className}`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-powder-blue px-4 text-center text-white/85"
          role="img"
          aria-label={alt}
        >
          <span className="h-px w-8 bg-white/45" aria-hidden="true" />
          {placeholderLabel ? (
            <span className="mt-3 text-[0.6875rem] tracking-[0.16em] uppercase text-white/80">
              {placeholderLabel}
            </span>
          ) : null}
        </div>
      )}

      {badge ? (
        <span className="pointer-events-none absolute top-3 left-3 border border-white/50 bg-ink/45 px-2.5 py-1 text-[0.6875rem] tracking-[0.14em] uppercase text-white backdrop-blur-[2px]">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
