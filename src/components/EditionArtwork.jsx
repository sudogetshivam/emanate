import MediaFrame from './MediaFrame';

export default function EditionArtwork({
  product,
  image,
  loading = 'lazy',
  aspectClass = 'aspect-[4/5]',
  className = '',
}) {
  const variant = product?.id === 'gift-edition' ? 'gift' : 'classic';
  const badge = image?.label || (product?.isPreview ? 'Design preview' : '');

  return (
    <MediaFrame
      src={image?.src}
      alt={image?.alt || `${product?.name || 'Candle'} candle`}
      aspectClass={aspectClass}
      loading={loading}
      badge={badge}
      placeholderLabel={product?.name || ''}
      imgFit="contain"
      imgClassName="edition-art"
      className={`edition-stage edition-stage--${variant} ${className}`}
    >
      <span className="edition-aura" aria-hidden="true" />
      <span className="edition-sparkles" aria-hidden="true" />
      <span className="edition-sheen" aria-hidden="true" />
    </MediaFrame>
  );
}
