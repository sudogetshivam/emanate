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
  imgFit = 'cover',
  children = null,
}) {
  const [failed, setFailed] = useState(false);
  const fitClass = imgFit === 'contain' ? 'object-contain' : 'object-cover';
  const badgeModifier =
    badge.trim().toLowerCase() === 'coming soon' ? ' media-frame-badge--soon' : '';

  return (
    <div
      style={{ backgroundColor: 'var(--placeholder-bg)' }}
      className={`theme-transition relative w-full overflow-hidden ${aspectClass} ${className}`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full ${fitClass} ${imgClassName}`}
        />
      ) : (
        <div
          style={{
            backgroundColor: 'var(--placeholder-bg)',
            color: 'var(--placeholder-text)',
          }}
          className="theme-transition flex h-full w-full flex-col items-center justify-center px-4 text-center"
          role="img"
          aria-label={alt}
        >
          <span
            className="h-px w-8"
            style={{ backgroundColor: 'var(--placeholder-line)' }}
            aria-hidden="true"
          />
          {placeholderLabel ? (
            <span className="mt-3 text-[0.6875rem] tracking-[0.16em] uppercase">
              {placeholderLabel}
            </span>
          ) : null}
        </div>
      )}

      {children}

      {badge ? (
        <span
          className={`media-frame-badge${badgeModifier} pointer-events-none absolute top-3 left-3 border border-white/50 bg-[#162032]/55 px-2.5 py-1 text-[0.6875rem] tracking-[0.14em] uppercase text-white backdrop-blur-[2px]`}
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}
