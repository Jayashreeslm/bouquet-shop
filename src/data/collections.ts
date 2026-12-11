export interface FloralCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  stemCount: string;
}

export const COLLECTIONS: FloralCollection[] = [
  {
    id: 'rose-elegance',
    slug: 'rose-elegance',
    title: 'Rose Elegance',
    subtitle: 'Crimson & Blush Velvet',
    description:
      'Velvet Black Baccara and garden roses paired with dark-centered anemones, scabiosa, and eucalyptus.',
    image: '/src/assets/images/flower_crimson_velvet_1797007446716.jpg',
    stemCount: '18 – 36 Stems',
  },
  {
    id: 'pastel-dreams',
    slug: 'pastel-dreams',
    title: 'Pastel Dreams',
    subtitle: 'Peonies & Ranunculus',
    description:
      'Lush coral charm peonies, apricot ranunculus, and airy meadow sprigs wrapped in warm raw linen.',
    image: '/src/assets/images/flower_peony_coral_1797007445593.jpg',
    stemCount: '15 – 28 Stems',
  },
  {
    id: 'romantic-blooms',
    slug: 'romantic-blooms',
    title: 'Romantic Blooms',
    subtitle: 'Roses & Casablanca Lilies',
    description:
      'Signature blush roses and fragrant ivory lilies wrapped in translucent pink paper with satin ribbon.',
    image: '/images/products/pink-rose-bouquet.webp',
    stemCount: '20 – 32 Stems',
  },
  {
    id: 'luxury-bouquets',
    slug: 'luxury-bouquets',
    title: 'Luxury Bouquets',
    subtitle: 'Orchids & Calla Lilies',
    description:
      'Sculptural cascading white Phalaenopsis orchids and ivory calla lilies framed by glossy botanical leaves.',
    image: '/src/assets/images/flower_white_orchids_1797007447400.jpg',
    stemCount: 'Atelier Reserve',
  },
  {
    id: 'wedding-flowers',
    slug: 'wedding-flowers',
    title: 'Wedding Flowers',
    subtitle: 'Delphinium & Lavender',
    description:
      'Powder-blue delphinium spires, fragrant French lavender, chamomile daisies, and olive branches.',
    image: '/src/assets/images/flower_lavender_delphinium_1797007445321.jpg',
    stemCount: 'Bespoke Sizing',
  },
  {
    id: 'seasonal-flowers',
    slug: 'seasonal-flowers',
    title: 'Seasonal Flowers',
    subtitle: 'Sunflowers, Dahlias & Tulips',
    description:
      'Golden sunflowers, terracotta café-au-lait dahlias, and Dutch parrot tulips cut fresh at dawn.',
    image: '/src/assets/images/flower_sunflower_dahlias_1797007444789.jpg',
    stemCount: '14 – 24 Stems',
  },
];
