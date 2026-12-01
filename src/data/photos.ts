export type PhotoOrientation = 'portrait' | 'landscape' | 'square';

export type PhotoCategory =
  | 'all'
  | 'solo'
  | 'childhood'
  | 'family'
  | 'with-me'
  | 'celebration';

export interface PhotoMemory {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<PhotoCategory, 'all'>;
  orientation: PhotoOrientation;
  frameStyle: 'polaroid' | 'editorial';
  tiltDeg?: number;
  objectPosition?: string;
  rotateDeg?: -90 | 90 | 180;
  isPlaceholder?: boolean;
}

export const PHOTO_CATEGORIES: { id: PhotoCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'solo', label: 'Mummy' },
  { id: 'childhood', label: 'Childhood' },
  { id: 'family', label: 'Family' },
  { id: 'with-me', label: 'With Me' },
  { id: 'celebration', label: 'Celebrations' },
];

export const PHOTO_MEMORIES: PhotoMemory[] = [
  {
    id: 'memory-1',
    src: '/images/memory-family.jpeg',
    alt: 'Mummy in a mustard anarkali standing beside her son smiling',
    caption: 'Standing beside you, always grateful',
    category: 'with-me',
    orientation: 'portrait',
    frameStyle: 'polaroid',
    tiltDeg: -1.4,
    objectPosition: '50% 12%',
    isPlaceholder: false,
  },
  {
    id: 'memory-2',
    src: '/images/memory-together.jpeg',
    alt: 'Mummy and her son smiling closely together',
    caption: 'A quiet moment together, forever treasured',
    category: 'with-me',
    orientation: 'landscape',
    frameStyle: 'editorial',
    tiltDeg: 1.1,
    rotateDeg: -90,
    objectPosition: '50% 45%',
    isPlaceholder: false,
  },
  {
    id: 'memory-3',
    src: '/images/memory-childhood.jpeg',
    alt: 'Mummy looking tenderly at the little child in her arms',
    caption: 'Safe in your arms from the very beginning',
    category: 'childhood',
    orientation: 'portrait',
    frameStyle: 'polaroid',
    tiltDeg: 1.5,
    objectPosition: '50% 28%',
    isPlaceholder: false,
  },
  {
    id: 'memory-4',
    src: '/images/memory-solo.jpeg',
    alt: 'Mummy sitting outdoors with a young child beside her',
    caption: 'Warmth and gentle smiles together',
    category: 'family',
    orientation: 'portrait',
    frameStyle: 'editorial',
    tiltDeg: -1.1,
    objectPosition: '50% 22%',
    isPlaceholder: false,
  },
  {
    id: 'memory-5',
    src: '/images/memory-celebration.jpeg',
    alt: 'Mummy in a purple gown hugging a young boy on a red booth',
    caption: 'Held close with unconditional love',
    category: 'celebration',
    orientation: 'portrait',
    frameStyle: 'polaroid',
    tiltDeg: 1.3,
    objectPosition: '50% 38%',
    isPlaceholder: false,
  },
  {
    id: 'memory-6',
    src: '/images/memory-smile.jpeg',
    alt: 'Mummy smiling playfully while holding a little child',
    caption: 'Playful hearts and your bright smile',
    category: 'childhood',
    orientation: 'portrait',
    frameStyle: 'editorial',
    tiltDeg: -1.3,
    objectPosition: '50% 18%',
    isPlaceholder: false,
  },
  {
    id: 'memory-7',
    src: '/images/hero-portrait.jpeg',
    alt: 'Solo portrait of Mummy smiling in a mint and gold saree',
    caption: 'The grace and warmth at the heart of our home',
    category: 'solo',
    orientation: 'portrait',
    frameStyle: 'polaroid',
    tiltDeg: 1.2,
    objectPosition: '50% 12%',
    isPlaceholder: false,
  },
];
