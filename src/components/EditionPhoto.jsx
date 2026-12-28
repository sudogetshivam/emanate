import MediaFrame from './MediaFrame';

export default function EditionPhoto({
  product,
  image,
  loading = 'lazy',
  aspectClass = 'aspect-[4/5]',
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
      imgFit="cover"
      imgClassName="edition-photo-img"
      className={`edition-photo edition-photo--${variant}`}
    >
      <span className="edition-photo-glow" aria-hidden="true" />
      <span className="edition-photo-sheen" aria-hidden="true" />
    </MediaFrame>
  );
}
