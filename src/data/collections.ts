export interface Collection {
  id:
    | 'script-collection'
    | 'life-frequency'
    | 'most-relevant-brand'
    | 'palowi-luxury'
    | 'palowi-military'
    | 'special-drops';
  slug:
    | 'script-collection'
    | 'life-frequency'
    | 'most-relevant-brand'
    | 'palowi-luxury'
    | 'palowi-military'
    | 'special-drops';
  name: string;
  code: string;
  status: 'Available Now' | 'Upcoming';
  tier: 'Core' | 'Signature' | 'Luxury' | 'Utility' | 'Scarce Drop';
  tagline: string;
  description: string;
  coverImage: string;
  lookbookImages?: string[];
  editorialNote: string;
}

export const collections: Collection[] = [
  {
    id: 'script-collection',
    slug: 'script-collection',
    name: 'Script Collection',
    code: '01. Active Drop',
    status: 'Available Now',
    tier: 'Core',
    tagline: 'The signature Palowi® script — available now.',
    description:
      'Currently the only active PALOWI release available to order. Built around the classic sweeping Palowi® script mark across heavyweight combed cotton tees in Chalk White, Obsidian Black, and Heather Grey, alongside matching fleece shorts sets.',
    coverImage: '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
    lookbookImages: [
      '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
      '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
      '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.jpeg',
    ],
    editorialNote: 'Available Now · Heavyweight Script Tees (White, Black, Grey) & Fleece Shorts Sets.',
  },
  {
    id: 'life-frequency',
    slug: 'life-frequency',
    name: 'Life Frequency',
    code: '02. Upcoming',
    status: 'Upcoming',
    tier: 'Signature',
    tagline: 'Life goes up. Life goes down. Stay PALOWI.',
    description:
      'Upcoming release anchored by the official PALOWI Waveform symbol—celebrating balance through growth and lessons.',
    coverImage: '/src/assets/images/life_frequency_white_tee_1795925720060.jpg',
    editorialNote: 'Upcoming drop · Waveform & frequency capsule.',
  },
  {
    id: 'most-relevant-brand',
    slug: 'most-relevant-brand',
    name: 'Most Relevant Brand',
    code: '03. Upcoming',
    status: 'Upcoming',
    tier: 'Signature',
    tagline: 'Unapologetic Tanzanian streetwear identity.',
    description:
      'Upcoming outerwear and statement silhouettes proclaiming JIVIKE UPALOWI—confidence grounded in Passion, Love, and Wisdom.',
    coverImage: '/src/assets/images/mrb_studio_jacket_1795925720285.jpg',
    editorialNote: 'Upcoming drop · Structured twill & outerwear.',
  },
  {
    id: 'palowi-luxury',
    slug: 'palowi-luxury',
    name: 'PALOWI Luxury',
    code: '04. Upcoming',
    status: 'Upcoming',
    tier: 'Luxury',
    tagline: 'Crown wisdom. Black, cream, and brushed gold.',
    description:
      'Upcoming elevated line pairing deep obsidian blacks and warm archival cream with restrained gold embroidery.',
    coverImage: '/src/assets/images/palowi_canvas_tote_1795925720792.jpg',
    editorialNote: 'Upcoming drop · Black + Gold luxury capsule.',
  },
  {
    id: 'palowi-military',
    slug: 'palowi-military',
    name: 'PALOWI Military',
    code: '05. Upcoming',
    status: 'Upcoming',
    tier: 'Utility',
    tagline: 'Disciplined silhouettes in earth and dark green.',
    description:
      'Upcoming utilitarian street gear built for durability and daily endurance in obsidian and earth olive.',
    coverImage: '/src/assets/images/hero_palowi_editorial_1795925719377.jpg',
    editorialNote: 'Upcoming drop · Reinforced utility fabrics.',
  },
  {
    id: 'special-drops',
    slug: 'special-drops',
    name: 'Special Drops',
    code: '06. Upcoming',
    status: 'Upcoming',
    tier: 'Scarce Drop',
    tagline: 'Album Drops · Festival Drops · Artist Collaborations.',
    description:
      'Upcoming scarce releases produced in partnership with PALOWI-managed artists, athletes, creatives, and cultural festivals.',
    coverImage: '/src/assets/images/palowi_studio_cap_1795925721741.jpg',
    editorialNote: 'Upcoming drop · Co-branded with PALOWI Ecosystem talent.',
  },
];

export const activeCollection = collections[0];
export const upcomingCollections = collections.slice(1);

export function getCollectionBySlug(slug: string | undefined): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}
