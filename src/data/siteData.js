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
  ourStory: {
    eyebrow: 'From Gangtok',
    title: 'Our Story',
    lead: 'EMA-nate began in Gangtok, in the middle of exam preparation.',
    paragraphs: [
      'Between long study hours, stress, and the pressure of everyday life, its founder, a student herself, realised something simple: everyone needs a pause. So she poured a candle for herself, to breathe, to relax. That candle became Blue Vanilla, our very first.',
      'Every EMA-nate candle is still made the same way: hand-poured soy wax, in small batches. No factory. No mass production. Just careful hands, soft blue and white colours, and a warm vanilla fragrance made to calm your room, and your mind.',
      'So when you bring home an EMA-nate candle, you are not just buying a candle. You are bringing home something made slowly, only for you.',
    ],
    closingLead: 'And when you light it, you are not just lighting a candle.',
    closing:
      'You are taking a small pause, from exams, from work, from the hustle, from every kind of pressure.',
  },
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
