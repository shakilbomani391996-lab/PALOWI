export interface BrandValue {
  title: string;
  description: string;
}

export interface EcosystemDivision {
  id: 'artists' | 'creatives' | 'brands' | 'athletes';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
}

export const brandConfig = {
  name: 'PALOWI',
  established: '2021',
  origin: 'Dar es Salaam, Tanzania',
  acronymMeaning: 'Passion · Love · Wisdom',
  extendedMeaning: [
    { letter: 'P', word: 'Power', note: 'Continuity through every season' },
    { letter: 'A', word: 'Awareness', note: 'Clarity of mind over noise' },
    { letter: 'L', word: 'Loyalty', note: 'Rooted in trust and community' },
    { letter: 'O', word: 'Originality', note: 'Never copy, stay original' },
    { letter: 'W', word: 'Will', note: 'Strength through ups and downs' },
    { letter: 'I', word: 'Identity', note: 'Stay True, Stay You' },
  ],
  sloganPrimary: 'Stay True, Stay You.',
  sloganSecondary: 'JIVIKE UPALOWI.',
  sloganFrequency: 'Life goes up. Life goes down. Stay PALOWI.',
  brandLanguage: [
    'Stay PALOWI',
    'Life Frequency',
    'Ups & Downs',
    'Balance is Power',
    'Trust the Wave',
    'Love is Wisdom',
    'Mind over Noise',
    'Frequency never lies',
  ],
  philosophy: {
    statement:
      'Life moves in waves. Success and struggle exist together. PALOWI teaches balance.',
    waveformLegend: [
      { label: 'Up', meaning: 'Growth & elevation' },
      { label: 'Down', meaning: 'Lessons & resilience' },
      { label: 'Continuous Line', meaning: 'Life continues — Stay PALOWI' },
    ],
    pillars: [
      'Stay strong',
      'Stay loving',
      'Stay wise',
      'Stay real',
      'Stay PALOWI',
    ],
  },
  mission:
    'To create a global streetwear house and creative ecosystem from Tanzania that represents life, culture, wisdom, and balance—empowering youth, artists, creatives, brands, and athletes to move with meaning.',
  vision:
    'To stand as a global symbol of Life Frequency—carrying East African street culture, design discipline, and talent from Dar es Salaam to the world.',
  expansionPath: ['Dar es Salaam', 'Tanzania', 'East Africa', 'Africa', 'Europe & USA', 'Global'],
  values: [
    {
      title: 'Passion',
      description:
        'Relentless creative hunger—every garment, record, and campaign begins with purpose.',
    },
    {
      title: 'Love',
      description:
        'Deep respect for community, craft, and the people shaping culture alongside us.',
    },
    {
      title: 'Wisdom',
      description:
        'Intentional restraint and balance—building enduring value over fleeting noise.',
    },
    {
      title: 'Trust',
      description:
        'Honest heavyweight materials, transparent TZS pricing, and direct personal service.',
    },
    {
      title: 'Culture',
      description:
        'Rooted in contemporary Tanzanian youth, hip hop, street art, and creative leadership.',
    },
    {
      title: 'Balance',
      description:
        'Navigating highs and lows with composure. Up is growth, down is a lesson.',
    },
    {
      title: 'Originality',
      description:
        'Never copy. Every silhouette, graphic, and management strategy is authentically ours.',
    },
    {
      title: 'Strength',
      description:
        'Resilience on the stage, in the studio, on the pitch, and in everyday life.',
    },
    {
      title: 'Vision',
      description:
        'Building from Dar es Salaam toward East Africa, the continent, and global culture.',
    },
    {
      title: 'Freedom',
      description:
        'Self-expression without compromise—Stay True, Stay You. JIVIKE UPALOWI.',
    },
  ] as BrandValue[],
  ecosystem: [
    {
      id: 'artists',
      index: '01',
      title: 'Artists & Musicians',
      subtitle: 'Recording Talent · Stage Styling · Album Capsules',
      description:
        'Full-spectrum representation and creative direction for musicians and performing artists—uniting sonic identity, visual storytelling, and limited Album Drops.',
      capabilities: [
        'Career & creative management',
        'Official album & tour capsule drops',
        'Visual rollouts & wardrobe styling',
      ],
    },
    {
      id: 'creatives',
      index: '02',
      title: 'Creatives & Directors',
      subtitle: 'Photographers · Stylists · Visual Storytellers',
      description:
        'Championing Tanzanian and East African photographers, graphic architects, and directors building iconic cultural imagery for global audiences.',
      capabilities: [
        'Editorial campaign production',
        'Creative bookings & brand placements',
        'Art direction & lookbook curation',
      ],
    },
    {
      id: 'brands',
      index: '03',
      title: 'Partner Brands',
      subtitle: 'Co-Branded Capsules · Identity · Festival Drops',
      description:
        'Strategic brand architecture, cultural positioning, and scarce limited-edition collaboration drops designed with PALOWI craft standards.',
      capabilities: [
        'Brand identity & cultural strategy',
        'Co-branded streetwear collaborations',
        'Festival & live experience merchandise',
      ],
    },
    {
      id: 'athletes',
      index: '04',
      title: 'Athletes',
      subtitle: 'Performance Mindset · Off-Field Identity · Partnerships',
      description:
        'Supporting disciplined athletes who embody Balance is Power—bridging sport, tunnel-walk style, endorsements, and community legacy.',
      capabilities: [
        'Athlete brand positioning & PR',
        'Commercial & apparel partnerships',
        'Signature off-field lifestyle capsules',
      ],
    },
  ] as EcosystemDivision[],
  contact: {
    // Replace with your active WhatsApp number in international format without '+' or spaces
    whatsappNumber: '255712345678',
    whatsappDisplay: '+255 712 345 678',
    email: 'hello@palowi.co.tz',
    instagramHandle: '@palowispace_',
    instagramUrl: 'https://instagram.com/palowispace_',
    studioLocation: 'Dar es Salaam, Tanzania',
    studioHours: 'Mon – Sat · 09:00 – 18:00 EAT',
  },
  deliveryZones: [
    {
      id: 'dar' as const,
      label: 'Around Dar es Salaam',
      shortLabel: 'Dar es Salaam',
      feeTZS: 3000,
      etaNote: 'Same-day / next-day rider dispatch',
    },
    {
      id: 'outside-dar' as const,
      label: 'Outside Dar es Salaam',
      shortLabel: 'Outside Dar',
      feeTZS: 10000,
      etaNote: 'Regional courier dispatch',
    },
  ],
} as const;

export type DeliveryZoneId = (typeof brandConfig.deliveryZones)[number]['id'];

