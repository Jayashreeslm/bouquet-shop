export interface FloralProduct {
  id: string;
  name: string;
  collectionId: string;
  collectionLabel: string;
  price: number;
  image: string;
  note: string;
  description: string;
  stems: string[];
  sizes: { label: string; multiplier: number; stems: string }[];
}

export const PRODUCTS: FloralProduct[] = [
  {
    id: 'coral-peony-bouquet',
    name: 'Coral Peony & Ranunculus',
    collectionId: 'pastel-dreams',
    collectionLabel: 'Pastel Dreams',
    price: 118,
    image: '/src/assets/images/flower_peony_coral_1797007445593.jpg',
    note: 'Peonies · Ranunculus',
    description:
      'Radiant coral charm peonies and layered apricot ranunculus wrapped in raw cream linen with peach silk ribbon.',
    stems: ['Coral Charm Peonies', 'Apricot Ranunculus', 'Waxflower', 'Silver Eucalyptus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '16 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '24 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.7, stems: '34 Stems' },
    ],
  },
  {
    id: 'crimson-velvet-anemone',
    name: 'Crimson Velvet & Anemone',
    collectionId: 'rose-elegance',
    collectionLabel: 'Rose Elegance',
    price: 124,
    image: '/src/assets/images/flower_crimson_velvet_1797007446716.jpg',
    note: 'Velvet Roses · Anemones',
    description:
      'Moody deep-burgundy garden roses contrasted with snow-white anemones, plum scabiosa, and charcoal silk ribbon.',
    stems: ['Crimson Garden Roses', 'Panda White Anemones', 'Plum Scabiosa', 'Seeded Eucalyptus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '18 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '28 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.75, stems: '38 Stems' },
    ],
  },
  {
    id: 'white-orchid-cascade',
    name: 'White Orchid & Calla',
    collectionId: 'luxury-bouquets',
    collectionLabel: 'Luxury Bouquets',
    price: 156,
    image: '/src/assets/images/flower_white_orchids_1797007447400.jpg',
    note: 'Phalaenopsis · Calla Lilies',
    description:
      'Architectural cascade of white moth orchids and sculptural ivory calla lilies framed by glossy tropical foliage.',
    stems: ['White Phalaenopsis Orchids', 'Ivory Calla Lilies', 'Green Anthurium', 'Monstera Leaf'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '14 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '22 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.75, stems: '32 Stems' },
    ],
  },
  {
    id: 'lavender-delphinium-meadow',
    name: 'Lavender & Blue Delphinium',
    collectionId: 'wedding-flowers',
    collectionLabel: 'Wedding Flowers',
    price: 92,
    image: '/src/assets/images/flower_lavender_delphinium_1797007445321.jpg',
    note: 'Delphinium · Lavender',
    description:
      'Fragrant French lavender bundles, sky-blue delphinium spires, chamomile daisies, and silver olive branches.',
    stems: ['Blue Delphinium', 'French Lavender', 'Chamomile Daisies', 'Olive Foliage'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '20 Stems' },
      { label: 'Grand', multiplier: 1.3, stems: '30 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.65, stems: '42 Stems' },
    ],
  },
  {
    id: 'sunflower-dahlia-harvest',
    name: 'Sunflower & Terracotta Dahlia',
    collectionId: 'seasonal-flowers',
    collectionLabel: 'Seasonal Flowers',
    price: 98,
    image: '/src/assets/images/flower_sunflower_dahlias_1797007444789.jpg',
    note: 'Sunflowers · Dahlias',
    description:
      'Sun-drenched golden sunflowers paired with blush café-au-lait dahlias, amber marigolds, and garden sage.',
    stems: ['Golden Sunflowers', 'Terracotta Dahlias', 'Amber Marigolds', 'Garden Sage'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '16 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '24 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.7, stems: '34 Stems' },
    ],
  },
  {
    id: 'dutch-parrot-tulips',
    name: 'Dutch Parrot Tulips & Sweet Pea',
    collectionId: 'seasonal-flowers',
    collectionLabel: 'Seasonal Flowers',
    price: 86,
    image: '/src/assets/images/flower_tulip_meadow_1797007448191.jpg',
    note: 'Parrot Tulips · Mimosa',
    description:
      'Feathered blush and buttercream Dutch parrot tulips dancing beside lilac sweet pea and golden mimosa sprigs.',
    stems: ['Apricot Parrot Tulips', 'Lilac Sweet Pea', 'Golden Mimosa', 'Spring Tendrils'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '18 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '26 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.7, stems: '36 Stems' },
    ],
  },
  {
    id: 'pink-rose-bouquet',
    name: 'Pink Rose Bouquet',
    collectionId: 'romantic-blooms',
    collectionLabel: 'Romantic Blooms',
    price: 88,
    image: '/images/products/pink-rose-bouquet.webp',
    note: 'Sweetheart Roses · Lilies',
    description:
      'Velvet blush sweetheart roses nestled among fragrant white lilies, airy baby’s breath, and crisp eucalyptus stems.',
    stems: ['Blush Garden Roses', 'Oriental White Lilies', 'Gypsophila Mist', 'Silver Eucalyptus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '18 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '28 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.75, stems: '40 Stems' },
    ],
  },
  {
    id: 'white-lily-bouquet',
    name: 'White Lily Bouquet',
    collectionId: 'wedding-flowers',
    collectionLabel: 'Wedding Flowers',
    price: 96,
    image: '/images/products/white-lily-bouquet.webp',
    note: 'Casablanca Lilies · Roses',
    description:
      'Luminous Casablanca lilies opening beside pale pink roses and wild chamomile-like filler on fresh-cut greens.',
    stems: ['Casablanca Lilies', 'Pale Pink Roses', 'Meadow Fern', 'Seeded Eucalyptus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '16 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '24 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.75, stems: '36 Stems' },
    ],
  },
  {
    id: 'blush-romance',
    name: 'Blush Romance',
    collectionId: 'romantic-blooms',
    collectionLabel: 'Romantic Blooms',
    price: 112,
    image: '/images/products/blush-romance.webp',
    note: 'Tea Roses · Satin Wrap',
    description:
      'Softly layered rosebuds and snow-white petals enveloped in warm blush crepe paper and finished with satin ribbon.',
    stems: ['Tea Roses', 'White Lily Buds', 'Baby’s Breath', 'Italian Ruscus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '20 Stems' },
      { label: 'Grand', multiplier: 1.3, stems: '30 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.65, stems: '42 Stems' },
    ],
  },
  {
    id: 'garden-dreams',
    name: 'Garden Dreams',
    collectionId: 'pastel-dreams',
    collectionLabel: 'Pastel Dreams',
    price: 94,
    image: '/images/products/garden-dreams.webp',
    note: 'Heritage Roses · Foliage',
    description:
      'An organic, newly gathered composition celebrating natural stem movement, soft rose tones, and silver foliage.',
    stems: ['Heritage Pink Roses', 'Silver-Dollar Eucalyptus', 'Queen Anne’s Lace', 'Lily Buds'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '18 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '26 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.7, stems: '38 Stems' },
    ],
  },
  {
    id: 'eternal-love',
    name: 'Eternal Love',
    collectionId: 'luxury-bouquets',
    collectionLabel: 'Luxury Bouquets',
    price: 138,
    image: '/images/products/eternal-love.webp',
    note: 'Reserve Stems · Silk Bow',
    description:
      'Our signature grand gesture — generous full-bloom pink roses balanced with star-like white lilies and a silk bow.',
    stems: ['Reserve Pink Roses', 'Double White Lilies', 'Cloud Gypsophila', 'Eucalyptus'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '24 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '36 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.7, stems: '50 Stems' },
    ],
  },
  {
    id: 'spring-symphony',
    name: 'Spring Symphony',
    collectionId: 'rose-elegance',
    collectionLabel: 'Rose Elegance',
    price: 82,
    image: '/images/products/spring-symphony.webp',
    note: 'Morning Harvest',
    description:
      'Freshly harvested seasonal roses and lilies arranged for bright morning rooms and lasting vase life.',
    stems: ['Seasonal Pink Roses', 'White Lily Stems', 'Wild Gypsophila', 'Garden Greenery'],
    sizes: [
      { label: 'Classic', multiplier: 1, stems: '15 Stems' },
      { label: 'Grand', multiplier: 1.35, stems: '22 Stems' },
      { label: 'Atelier Reserve', multiplier: 1.75, stems: '32 Stems' },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Coral Charm Peonies in Morning Light',
    caption: 'Apricot ranunculus and coral peonies wrapped in raw Belgian linen',
    image: '/src/assets/images/flower_peony_coral_1797007445593.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-2',
    title: 'Architectural Phalaenopsis Cascade',
    caption: 'White moth orchids and ivory calla lilies on pale travertine',
    image: '/src/assets/images/flower_white_orchids_1797007447400.jpg',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-3',
    title: 'Dutch Parrot Tulips & Lilac Sweet Pea',
    caption: 'Ruffled apricot petals gathered with fragrant yellow mimosa',
    image: '/src/assets/images/flower_tulip_meadow_1797007448191.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-4',
    title: 'French Lavender & Blue Delphinium',
    caption: 'Aromatic meadow spires paired with daisies and silver olive',
    image: '/src/assets/images/flower_lavender_delphinium_1797007445321.jpg',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-5',
    title: 'Velvet Burgundy Roses & Anemones',
    caption: 'Fine-art study in crimson petals and charcoal silk ribbon',
    image: '/src/assets/images/flower_crimson_velvet_1797007446716.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-6',
    title: 'Golden Sunflowers & Terracotta Dahlias',
    caption: 'Warm late-summer harvest tied with woven kraft and linen',
    image: '/src/assets/images/flower_sunflower_dahlias_1797007444789.jpg',
    aspectClass: 'aspect-[4/5]',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  occasion: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Every petal arrived dewy and luminous. My mother had previously received generic boxed stems that wilted in two days, yet the Coral Peony Bouquet stayed sculptural on her dining table for ten full mornings.',
    author: 'Camille Laurent',
    role: 'Art Director, Maison Verre',
    occasion: 'Anniversary Bouquet · Coral Peony & Ranunculus',
  },
  {
    id: 'test-2',
    quote:
      'We commissioned Fresh Flowers for an intimate 40-guest dinner after struggling to find a studio that understood quiet restraint. Their white orchids and blue delphinium transformed the room effortlessly.',
    author: 'Julian Vance',
    role: 'Principal Architect, Vance & Co.',
    occasion: 'Private Gallery Dinner · White Orchid Cascade',
  },
  {
    id: 'test-3',
    quote:
      'Opening the hand-pleated linen wrap felt like unwrapping a piece of couture. From the subtle fragrance of the French lavender to the weight of the silk ribbon, nothing feels mass-produced.',
    author: 'Elena Rostova',
    role: 'Editorial Stylist, Atelier Nord',
    occasion: 'Seasonal Subscription · Crimson Velvet & Anemone',
  },
];
