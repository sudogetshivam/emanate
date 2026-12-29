export const siteInfo = {
  brandName: 'EMA-nate',
  altName: 'Emanate',
  tagline: 'Scent & Light',
  location: 'Gangtok',
  instagramHandle: '@emanate.byema',
  instagramUrl: 'https://instagram.com/emanate.byema',
  emailPlaceholder: 'emanate.gangtok@gmail.com',
  aboutStatement:
    'Emanate means to radiate scent or light. Our candles do both.',
  founderStoryPlaceholder:
    "Ema's story from Gangtok will be shared here soon.",
  thankYouMessage: 'Thank you for choosing us.',
};

export const products = [
  {
    id: 'classic-edition',
    name: 'Classic Edition',
    category: 'candle',
    scent: 'Blue Vanilla',
    light: '',
    price: 399,
    isPreview: true,
    images: [
      {
        src: '/assets/classic-edition-1.png',
        alt: 'EMA-nate Classic Edition Blue Vanilla candle in its folding box (Design preview)',
        label: 'Design preview',
      },
    ],
    collectionImages: [
      {
        src: '/assets/classic-edition-1.jpg',
        alt: 'EMA-nate Classic Edition Blue Vanilla candle in its open folding box (Design preview)',
        label: 'Design preview',
      },
    ],
    features: [
      '100 ml',
      'Standard packaging',
      'Vanilla scent',
      'Cotton wick',
    ],
    instagramUrl: 'https://instagram.com/emanate.byema',
  },
  {
    id: 'gift-edition',
    name: 'Gift Edition',
    category: 'candle',
    scent: 'Blue Vanilla',
    light: '',
    isPreview: true,
    images: [
      {
        src: '/assets/gift-edition-1.png',
        alt: 'EMA-nate Gift Edition Blue Vanilla candle in its rigid gift box (Coming Soon)',
        label: 'Coming Soon',
      },
    ],
    collectionImages: [
      {
        src: '/assets/gift-edition-1.jpg',
        alt: 'EMA-nate Gift Edition Blue Vanilla candle in its rigid gift box with lid beside it (Coming Soon)',
        label: 'Coming Soon',
      },
    ],
    features: [
      '220 ml',
      'Premium packaging',
      'Vanilla scent with added toppings',
      'Wooden wick',
    ],
    instagramUrl: 'https://instagram.com/emanate.byema',
  },
];

export const instagramPosts = [
  {
    id: 'ig-1',
    image: '/assets/ig-sample-1.jpg',
    alt: 'EMA-nate sample Instagram post 1 — soft light and scent study',
    caption: 'Sample post — Soft light, quietly poured.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'classic-edition',
    isSample: true,
  },
  {
    id: 'ig-2',
    image: '/assets/ig-sample-2.jpg',
    alt: 'EMA-nate sample Instagram post 2 — powder blue packaging preview',
    caption: 'Sample post — Wrapped slowly in powder blue.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'gift-edition',
    isSample: true,
  },
  {
    id: 'ig-3',
    image: '/assets/ig-sample-3.jpg',
    alt: 'EMA-nate sample Instagram post 3 — Blue Vanilla note study',
    caption: 'Sample post — Blue Vanilla, quiet and unhurried.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'classic-edition',
    isSample: true,
  },
  {
    id: 'ig-4',
    image: '/assets/ig-sample-4.jpg',
    alt: 'EMA-nate sample Instagram post 4 — evening glow in Gangtok',
    caption: 'Sample post — Warm light from Gangtok.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'classic-edition',
    isSample: true,
  },
  {
    id: 'ig-5',
    image: '/assets/ig-sample-5.jpg',
    alt: 'EMA-nate sample Instagram post 5 — gift box ribbon detail',
    caption: 'Sample post — Made to be opened slowly.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'gift-edition',
    isSample: true,
  },
  {
    id: 'ig-6',
    image: '/assets/ig-sample-6.jpg',
    alt: 'EMA-nate sample Instagram post 6 — calm corner moment',
    caption: 'Sample post — Radiating scent and light.',
    link: 'https://instagram.com/emanate.byema',
    productId: 'gift-edition',
    isSample: true,
  },
];
