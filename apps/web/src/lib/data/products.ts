export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  images?: string[];
  category: 'bags' | 'macrame';
  slug: string;
}

const BAG_PRODUCTS: Omit<Product, 'slug' | 'category'>[] = [
  {
    id: 1,
    name: 'The Black Royale',
    description:
      'Elegant handmade black crochet clutch with a bold bow design and gold chain strap. Stylish, unique, and perfect for evening events. A chic accessory that adds luxury and handcrafted charm to your look.',
    price: 120,
    image: '/img/products/The Black Royale/front.png',
    images: [
      '/img/products/The Black Royale/front.png',
      '/img/products/The Black Royale/2.png',
      '/img/products/The Black Royale/3.png',
      '/img/products/The Black Royale/4.png',
    ],
  },
  {
    id: 2,
    name: 'The Ruby Prestige',
    description:
      'Handmade red crochet clutch with braided texture, gold clasp, and tassel detail. Bold, elegant, and perfect for special occasions. A striking accessory that adds luxury and handcrafted style to your outfit.',
    price: 160,
    image: '/img/products/The Ruby Prestige/front.png',
    images: [
      '/img/products/The Ruby Prestige/front.png',
      '/img/products/The Ruby Prestige/1.png',
      '/img/products/The Ruby Prestige/2.png',
      '/img/products/The Ruby Prestige/3.png',
    ],
  },
  {
    id: 3,
    name: 'The Golden Elegance',
    description:
      'Handmade yellow crochet handbag with bold braided texture, gold chain, and tassel detail. Eye catching design that adds elegance and modern style. Perfect statement accessory for day or evening.',
    price: 170,
    image: '/img/products/The Golden Elegance/front-optimized.png',
    images: [
      '/img/products/The Golden Elegance/front-optimized.png',
      '/img/products/The Golden Elegance/1.png',
      '/img/products/The Golden Elegance/3.png',
      '/img/products/The Golden Elegance/4.png',
    ],
  },
  {
    id: 4,
    name: 'The Luna Bloom',
    description:
      'Handmade pink crochet handbag with elegant texture, floral detail, and gold chain strap. Romantic, stylish, and perfect for special moments. A charming accessory that adds feminine elegance to any outfit.',
    price: 160,
    image: '/img/products/The Luna Bloom/front-optimized.png',
    images: [
      '/img/products/The Luna Bloom/front-optimized.png',
      '/img/products/The Luna Bloom/2.png',
      '/img/products/The Luna Bloom/3.png',
      '/img/products/The Luna Bloom/4.png',
    ],
  },
  {
    id: 5,
    name: 'The Blue Mandala',
    description:
      'Handmade round crochet handbag with a wooden mandala panel, gold chain, and tassel detail. Stylish boho design that stands out. A unique statement bag that adds artisan charm to any outfit.',
    price: 80,
    image: '/img/products/The Blue Mandala/front.png',
    images: [
      '/img/products/The Blue Mandala/front.png',
      '/img/products/The Blue Mandala/1.png',
      '/img/products/The Blue Mandala/2.png',
      '/img/products/The Blue Mandala/3.png',
    ],
  },
  {
    id: 6,
    name: 'The Classic Black Elegance',
    description:
      'Handmade black crochet handbag with elegant texture and gold chain strap. Timeless, stylish, and perfect for day or evening. A sophisticated accessory that adds handmade luxury to any outfit.',
    price: 110,
    image: '/img/products/The Classic Black Elegance/front.png',
    images: [
      '/img/products/The Classic Black Elegance/front.png',
      '/img/products/The Classic Black Elegance/1.png',
      '/img/products/The Classic Black Elegance/2.png',
      '/img/products/The Classic Black Elegance/3.png',
    ],
  },
];

const MACRAME_PRODUCTS: Omit<Product, 'slug' | 'category'>[] = [
  {
    id: 1,
    name: 'The Boho Blue',
    description:
      'Handcrafted blue macrame owl wall hanging with rich texture and bold design. A striking boho decor piece that adds character, warmth, and artisan charm to any room. Unique handmade statement for your wall.',
    price: 80,
    image: '/img/products/The Boho Blue/front-optimized.png',
    images: [
      '/img/products/The Boho Blue/front-optimized.png',
      '/img/products/The Boho Blue/1.png',
      '/img/products/The Boho Blue/2.png',
      '/img/products/The Boho Blue/3.png',
    ],
  },
  {
    id: 2,
    name: 'The Rose Owl',
    description:
      'Handcrafted macrame owl wall hanging in soft rose. Intricate knots, rich texture, and charming eyes bring cozy boho style to any space. A unique artisan decor piece that draws attention.',
    price: 80,
    image: '/img/products/The Rose Owl/front-optimized.png',
    images: [
      '/img/products/The Rose Owl/front-optimized.png',
      '/img/products/The Rose Owl/1.png',
      '/img/products/The Rose Owl/2.png',
      '/img/products/The Rose Owl/3.png',
    ],
  },
  {
    id: 3,
    name: 'The Pastel Dream',
    description:
      'Owl made from soft cotton cords in pastel pink, lavender, and light blue. Fluffy wings and detailed knots create a gentle look. The owl hangs on a natural wooden branch. Perfect for nursery rooms and boho interiors.',
    price: 140,
    image: '/img/products/The Pastel Dream/front.png',
    images: [
      '/img/products/The Pastel Dream/front.png',
      '/img/products/The Pastel Dream/1.png',
      '/img/products/The Pastel Dream/2.png',
      '/img/products/The Pastel Dream/3.png',
    ],
  },
  {
    id: 4,
    name: 'The Dark Whiskers',
    description:
      'The black cat. Carefully knotted cotton cord creates a detailed feline face with expressive eyes and soft fur accents. The piece hangs on a natural wooden branch and finishes with a decorative tassel.',
    price: 140,
    image: '/img/products/The Dark Whiskers/front.png',
    images: [
      '/img/products/The Dark Whiskers/front.png',
      '/img/products/The Dark Whiskers/2.png',
      '/img/products/The Dark Whiskers/3.png',
      '/img/products/The Dark Whiskers/4.png',
    ],
  },
  {
    id: 5,
    name: 'The Forest Owl',
    description:
      'Elegant macrame owl wall decor made with durable cotton cord and natural wood. Deep green tones add warmth and character to any interior. A distinctive handmade accent for boho and nature inspired spaces.',
    price: 145,
    image: '/img/products/The Forest Owl/front.png',
    images: [
      '/img/products/The Forest Owl/front.png',
      '/img/products/The Forest Owl/1.png',
      '/img/products/The Forest Owl/2.png',
      '/img/products/The Forest Owl/3.png',
    ],
  },
  {
    id: 6,
    name: 'The Swing Family',
    description:
      'Handmade macrame scene with four smiling figures on a swing. Warm natural decor made with care and detail. Perfect for family lovers. A charming wall piece and a unique handmade gift.',
    price: 80,
    image: '/img/products/The Swing Family/front.png',
    images: [
      '/img/products/The Swing Family/front.png',
      '/img/products/The Swing Family/1.png',
      '/img/products/The Swing Family/2.png',
      '/img/products/The Swing Family/3.png',
    ],
  },
];

const PLACEHOLDER_IMG =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+';

function withSlug<T extends Omit<Product, 'slug' | 'category'>>(
  items: T[],
  category: 'bags' | 'macrame'
): Product[] {
  return items.map((p, i) => ({
    ...p,
    slug: `${category}-${i + 1}`,
    category,
  }));
}

export const bagProducts: Product[] = withSlug(BAG_PRODUCTS, 'bags');
export const macrameProducts: Product[] = withSlug(MACRAME_PRODUCTS, 'macrame');

const slugMap = new Map<string, Product>();
for (const p of bagProducts) slugMap.set(p.slug, p);
for (const p of macrameProducts) slugMap.set(p.slug, p);

export function getProductBySlug(slug: string): Product | undefined {
  return slugMap.get(slug);
}

export const bestsellers: Product[] = [
  slugMap.get('bags-4')!,
  slugMap.get('bags-3')!,
  slugMap.get('macrame-1')!,
  slugMap.get('macrame-2')!,
].filter(Boolean);

export { PLACEHOLDER_IMG };
