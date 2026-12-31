import type { ImageMetadata } from 'astro';

export type Collection = 'men' | 'women' | 'kids';
type Brand = { name: string; slug: string; for: Collection[]; lens?: true };

const m = 'men', w = 'women', k = 'kids';
export const brands: Brand[] = [
  { name: 'Ray-Ban', slug: 'ray-ban', for: [m, w, k] },
  { name: 'Prada', slug: 'prada', for: [m, w] },
  { name: 'Gucci', slug: 'gucci', for: [m, w] },
  { name: 'Dior', slug: 'dior', for: [w] },
  { name: 'Tom Ford', slug: 'tom-ford', for: [m, w] },
  { name: 'Persol', slug: 'persol', for: [m] },
  { name: 'Dolce & Gabbana', slug: 'dandg', for: [m, w] },
  { name: 'Silhouette', slug: 'silhouette', for: [m, w] },
  { name: 'Versace', slug: 'versace', for: [m] },
  { name: 'Armani', slug: 'armani', for: [m, w] },
  { name: 'Burberry', slug: 'burberry', for: [m] },
  { name: 'Ralph Lauren', slug: 'ralph-lauren', for: [m, w, k] },
  { name: 'Hugo Boss', slug: 'hugo-boss', for: [m] },
  { name: 'Carolina Herrera', slug: 'carolina-herrera', for: [w] },
  { name: 'Michael Kors', slug: 'michael-kors', for: [w] },
  { name: 'Oakley', slug: 'oakley', for: [m] },
  { name: 'Porsche Design', slug: 'porsche-design', for: [m] },
  { name: 'Carrera', slug: 'carrera', for: [m, k] },
  { name: 'Polaroid', slug: 'polaroid', for: [m, w, k] },
  { name: 'Tous', slug: 'tous', for: [w, k] },
  { name: 'Nina Ricci', slug: 'nina-ricci', for: [w] },
  { name: 'Trussardi', slug: 'trussardi', for: [m, w] },
  { name: 'Zeiss', slug: 'zeiss', for: [], lens: true },
  { name: 'Essilor', slug: 'essilor', for: [], lens: true },
  { name: 'Bausch + Lomb', slug: 'bausch-and-lomb', for: [], lens: true },
  { name: 'CooperVision', slug: 'coopervision', for: [], lens: true },
];

type Glob = Record<string, { default: ImageMetadata }>;
const logos = import.meta.glob('../assets/brands/*.png', { eager: true }) as Glob;
const portraits = import.meta.glob('../assets/portraits/*.jpg', { eager: true }) as Glob;

export const logoOf = (slug: string) => logos[`../assets/brands/${slug}.png`]?.default;
export const portraitOf = (slug: string) => portraits[`../assets/portraits/${slug}.jpg`]?.default;
