import { siteInfo } from '../data/siteData';

export function getBuyLabel(product) {
  return typeof product.price === 'number' ? 'Buy Now' : 'Pre-book';
}

export function getBuyMessage(product) {
  return `Hi EMA-nate! I'm interested in buying the ${product.name} candle. Could you please share the availability and ordering details?`;
}

export function getBuyUrl(product) {
  const username = (product.instagramHandle || siteInfo.instagramHandle || 'emanate.byema')
    .replace(/^@/, '');
  return `https://ig.me/m/${username}?text=${encodeURIComponent(getBuyMessage(product))}`;
}

export function copyBuyMessage(product) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(getBuyMessage(product)).catch(() => {});
  }
}
