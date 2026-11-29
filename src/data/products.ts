export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductGallerySlide {
  type: 'photo' | 'blueprint';
  src?: string;
  alt: string;
  caption: string;
  garmentType?: 'tee' | 'hoodie' | 'jacket' | 'cap' | 'tote';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionId: 'script-collection';
  collectionName: string;
  category: 'Tees' | 'Shorts & Sets';
  priceTZS: number;
  featured: boolean;
  editionNote?: string;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  gallery: ProductGallerySlide[];
  shortDescription: string;
  description: string;
  specs: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 'plw-sc-001',
    slug: 'palowi-script-tee-white',
    name: 'Palowi® Script Tee — White',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Tees',
    priceTZS: 65000,
    featured: true,
    editionNote: 'Available Now',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Chalk White', hex: '#FFFFFF' },
      { name: 'Heather Grey', hex: '#9CA3AF' },
    ],
    images: [
      '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
      '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
        alt: 'Palowi Script Tee in White urban editorial portrait',
        caption: 'Chalk White · Signature Sweeping Palowi® Script',
      },
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
        alt: 'Palowi Script Tee in White vinyl listening studio scene',
        caption: 'Studio Editorial · Relaxed Streetwear Fit',
      },
      {
        type: 'blueprint',
        alt: 'Technical pattern and measurement blueprint for Palowi Script Tee',
        caption: 'Pattern Spec & Woven Neck Tag Architecture',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Heavyweight combed cotton tee featuring the classic sweeping Palowi® chest script.',
    description:
      'The signature anchor of the Script Collection. Cut in a relaxed unisex streetwear fit with a crisp ribbed crew collar and high-density black Palowi® script screen print across the chest.',
    specs: [
      '100% heavy combed cotton jersey (260 GSM)',
      'High-density matte black Palowi® chest script print',
      'Reinforced ribbed crew neck collar',
      'Available in Dar es Salaam & nationwide dispatch',
    ],
    inStock: true,
  },
  {
    id: 'plw-sc-002',
    slug: 'palowi-script-tee-heather-grey',
    name: 'Palowi® Script Tee — Heather Grey',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Tees',
    priceTZS: 65000,
    featured: true,
    editionNote: 'Available Now',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Heather Grey', hex: '#9CA3AF' },
      { name: 'Chalk White', hex: '#FFFFFF' },
    ],
    images: [
      '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
      '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
        alt: 'Palowi Script Tee in Heather Grey studio lookbook',
        caption: 'Heather Grey · Oversized Relaxed Silhouette',
      },
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
        alt: 'Palowi Script Tee alternate Chalk White colorway',
        caption: 'Companion Colorway · Chalk White',
      },
      {
        type: 'blueprint',
        alt: 'Technical pattern and measurement blueprint for Palowi Script Tee Heather Grey',
        caption: 'Boxy Streetwear Cut & Sizing Spec',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Oversized heather grey cotton tee stamped with bold black Palowi® script lettering.',
    description:
      'Engineered for effortless drape and breathable all-day comfort. Pairs seamlessly with the matching Script Fleece Shorts or tailored denim.',
    specs: [
      'Heavyweight heather grey combed cotton blend',
      'Dropped-shoulder relaxed unisex cut',
      'Crisp jet-black Palowi® script chest print',
      'Pre-shrunk finish for lasting shape',
    ],
    inStock: true,
  },
  {
    id: 'plw-sc-003',
    slug: 'palowi-script-two-piece-set-grey',
    name: 'Palowi® Script Tee & Shorts Set',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Shorts & Sets',
    priceTZS: 130000,
    featured: true,
    editionNote: 'Full Set',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Heather Grey', hex: '#9CA3AF' }],
    images: [
      '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
      '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
        alt: 'Palowi Script Tee and Shorts matching heather grey set',
        caption: 'Complete Matching Uniform · Oversized Tee & Script Shorts',
      },
      {
        type: 'blueprint',
        alt: 'Set pattern and measurement specification',
        caption: 'Two-Piece Uniform Fit Architecture',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Coordinated heather grey Script Tee and matching fleece shorts featuring the Palowi® leg mark.',
    description:
      'Our signature warm-weather uniform from the Script Collection. Combines the oversized Heather Grey Script Tee with heavyweight elastic-waist fleece shorts finished with the Palowi® script on the left leg.',
    specs: [
      'Includes matching Script Tee + Script Fleece Shorts',
      'Deep side welt pockets & elasticated drawstring waist',
      'Dual Palowi® chest and lower-leg script prints',
      'Unisex relaxed streetwear proportions',
    ],
    inStock: true,
  },
  {
    id: 'plw-sc-004',
    slug: 'palowi-script-tee-black',
    name: 'Palowi® Script Tee — Black',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Tees',
    priceTZS: 65000,
    featured: true,
    editionNote: 'Available Now',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Chalk White', hex: '#FFFFFF' },
    ],
    images: [
      '/assets/aistudio/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.jpeg',
      '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Gemini_Generated_Image_uq5gyguq5gyguq5g_161e58f6.jpeg',
        alt: 'Palowi Script Tee in Obsidian Black editorial lounge portrait',
        caption: 'Obsidian Black · Crisp White Palowi® Script',
      },
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
        alt: 'Palowi Script Tee companion studio lookbook',
        caption: 'Studio Editorial · Heavyweight Streetwear Fit',
      },
      {
        type: 'blueprint',
        alt: 'Palowi Script Tee Black garment construction spec',
        caption: 'Heavyweight Tee Pattern & Neck Ribbing Spec',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Heavyweight obsidian black cotton tee featuring the crisp white Palowi® chest script.',
    description:
      'Built for late-night studio sessions and everyday street presence. Cut from 260 GSM obsidian black combed cotton and finished with a high-contrast white Palowi® script chest print.',
    specs: [
      '100% heavy combed cotton jersey (260 GSM)',
      'High-contrast chalk white Palowi® chest script print',
      'Reinforced ribbed crew neck collar',
      'Relaxed unisex streetwear silhouette',
    ],
    inStock: true,
  },
  {
    id: 'plw-sc-005',
    slug: 'palowi-script-fleece-shorts-grey',
    name: 'Palowi® Script Fleece Shorts',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Shorts & Sets',
    priceTZS: 75000,
    featured: false,
    editionNote: 'Available Now',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Heather Grey', hex: '#9CA3AF' }],
    images: [
      '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Gemini_Generated_Image_urpxy4urpxy4urpx_48d909bf.jpeg',
        alt: 'Palowi Script Fleece Shorts in Heather Grey',
        caption: 'Heather Grey · Heavy Loopback Fleece Shorts',
      },
      {
        type: 'blueprint',
        alt: 'Fleece shorts measurement specification',
        caption: 'Above-Knee Cut & Waistband Spec',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Heavyweight heather grey loopback fleece shorts with Palowi® leg script.',
    description:
      'Structured above-knee streetwear shorts cut from breathable loopback fleece with deep side pockets and crisp black Palowi® script detailing.',
    specs: [
      '380 GSM loopback cotton fleece',
      'Elasticated waistband with internal drawcord',
      'Palowi® script print on lower left leg',
      'Deep side-seam pockets',
    ],
    inStock: true,
  },
  {
    id: 'plw-sc-006',
    slug: 'palowi-vinyl-session-script-tee',
    name: 'Palowi® Vinyl Session Script Tee',
    collectionId: 'script-collection',
    collectionName: 'Script Collection',
    category: 'Tees',
    priceTZS: 70000,
    featured: false,
    editionNote: 'Studio Edition',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Chalk White', hex: '#FFFFFF' }],
    images: [
      '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
      '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
    ],
    gallery: [
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Shirt_Vinyl_Listening_Scene_5a346b3e.png',
        alt: 'Palowi Vinyl Session Script Tee overhead editorial shot',
        caption: 'Chalk White · Studio Vinyl Listening Lookbook',
      },
      {
        type: 'photo',
        src: '/assets/aistudio/Palowi_Script_Urban_Portrait_944dd833.png',
        alt: 'Palowi Script Tee close-up front chest detail',
        caption: 'Close-Up · Sweeping Palowi® Script Detail',
      },
      {
        type: 'blueprint',
        alt: 'Vinyl Session Script Tee technical layout',
        caption: 'Heavyweight Tee Pattern Block',
        garmentType: 'tee',
      },
    ],
    shortDescription:
      'Crisp white studio tee celebrating sound, vinyl culture, and the original Palowi® script.',
    description:
      'Inspired by Dar es Salaam listening rooms and analog creative spaces. Heavyweight cotton jersey finished with the unmistakable Palowi® script emblem.',
    specs: [
      '280 GSM heavyweight combed cotton',
      'Relaxed studio fit with reinforced shoulder seams',
      'High-definition black Palowi® script print',
      'Woven PALOWI interior neck label',
    ],
    inStock: true,
  },
];

export const categories: Array<'All' | Product['category']> = [
  'All',
  'Tees',
  'Shorts & Sets',
];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}
