export type DimensionSlug =
  | 'music'
  | 'fashion'
  | 'creative'
  | 'media'
  | 'knowledge'
  | 'technology'
  | 'culture'
  | 'foundation';

export interface DimensionLink {
  label: string;
  to: string;
  external?: boolean;
}

export interface PalowiDimension {
  index: string;
  slug: DimensionSlug;
  title: string;
  shortName: string;
  domain: string;
  phaseStatus: 'Active' | 'In Development' | 'Foundation Charter';
  tagline: string;
  summary: string;
  editorialParagraphs: string[];
  disciplines: string[];
  image: string;
  imageAlt: string;
  figureCaption: string;
  relatedLinks: DimensionLink[];
}

export const palowiDimensions: PalowiDimension[] = [
  {
    index: '01',
    slug: 'music',
    title: 'PALOWI MUSIC',
    shortName: 'Music',
    domain: 'Sound · Recording · Artist Representation',
    phaseStatus: 'Active',
    tagline: 'Narrative-driven sound rooted in lived East African truth.',
    summary:
      'Artist representation, release direction, and sonic storytelling connecting Dar es Salaam recording talent with global listening culture.',
    editorialParagraphs: [
      'PALOWI Music approaches sound as permanent cultural documentation rather than disposable content. From album worldbuilding to visual rollouts and limited capsule releases, the division pairs disciplined artist representation with long-form creative integrity.',
      'Inaugural roster artist Shakil G.I.G anchors the current catalogue—bridging Swahili and English reflection through the released EP KUTA and upcoming albums WALI MAHARAGE and SHAQSTROLOGY.',
    ],
    disciplines: [
      'Independent artist representation',
      'Album & EP narrative direction',
      'Listening sessions & live showcases',
      'Artist-led capsule merchandise',
    ],
    image: '/assets/aistudio/Screenshot_20221012-221028_Instagram_5d590271.jpg',
    imageAlt: 'Portrait of inaugural PALOWI artist Shakil G.I.G in Dar es Salaam',
    figureCaption: 'Fig. 01 — Shakil G.I.G, inaugural roster artist within PALOWI Music.',
    relatedLinks: [
      { label: 'Open Shakil G.I.G EPK', to: '/artists/shakil-gig' },
      { label: 'Stream KUTA on Audiomack', to: 'https://audiomack.com/shakilgig/album/kuta', external: true },
      { label: 'View Ecosystem Management', to: '/ecosystem' },
    ],
  },
  {
    index: '02',
    slug: 'fashion',
    title: 'PALOWI FASHION',
    shortName: 'Fashion',
    domain: 'Apparel · Streetwear · Limited Drops',
    phaseStatus: 'Active',
    tagline: 'Heavyweight garments built on discipline, script identity, and scarcity.',
    summary:
      'The flagship garment house currently anchored by the active Script Collection in Tanzanian Shillings (TZS), with five future lines in development.',
    editorialParagraphs: [
      'Every PALOWI garment translates philosophy into physical form. Rather than perpetual seasonal turnover, the house releases intentionally scoped collections grounded in durable combed cotton, loopback fleece, and direct Dar es Salaam dispatch.',
      'The Script Collection is currently the sole active release available to order, while Life Frequency, Most Relevant Brand, PALOWI Luxury, PALOWI Military, and Special Drops progress through studio development.',
    ],
    disciplines: [
      'Heavyweight cut-and-sew essentials',
      'Signature Palowi® script editions',
      'Limited album & cultural drops',
      'Direct studio dispatch across Tanzania',
    ],
    image: '/assets/optimized/home-script-black-tee.webp',
    imageAlt: 'Black Palowi Script Tee editorial street portrait',
    figureCaption: 'Fig. 02 — Script Collection active drop featuring heavyweight monochrome cotton.',
    relatedLinks: [
      { label: 'Shop Script Collection', to: '/shop' },
      { label: 'Explore Collections Lookbook', to: '/collections' },
    ],
  },
  {
    index: '03',
    slug: 'creative',
    title: 'PALOWI CREATIVE',
    shortName: 'Creative',
    domain: 'Direction · Photography · Visual Systems',
    phaseStatus: 'Active',
    tagline: 'Visual architecture and campaign craft shaped from Dar es Salaam.',
    summary:
      'Editorial art direction, photography, wardrobe styling, and brand identity work supporting artists, independent brands, and cultural releases.',
    editorialParagraphs: [
      'PALOWI Creative operates as the visual backbone of the universe. Every photograph, typographic hierarchy, garment blueprint, and album rollout begins with restrained composition and unmistakable cultural clarity.',
      'Working across our internal capsules and partner briefs, the creative desk collaborates with Tanzanian and East African photographers, stylists, graphic architects, and directors.',
    ],
    disciplines: [
      'Campaign & lookbook art direction',
      'Brand identity & visual systems',
      'Wardrobe & stage styling',
      'Editorial photography & curation',
    ],
    image: '/src/assets/images/mrb_studio_jacket_1795925720285.jpg',
    imageAlt: 'Monochrome editorial portrait showcasing structured PALOWI creative direction',
    figureCaption: 'Fig. 03 — Studio direction study exploring monochrome structure and silhouette.',
    relatedLinks: [
      { label: 'Submit a Creative Brief', to: '/ecosystem#ecosystem-inquiry' },
      { label: 'Read the Brand Bible', to: '/about' },
    ],
  },
  {
    index: '04',
    slug: 'media',
    title: 'PALOWI MEDIA',
    shortName: 'Media',
    domain: 'Film · Sound Sessions · Editorial Press',
    phaseStatus: 'In Development',
    tagline: 'Documenting contemporary African craft with cinematic stillness.',
    summary:
      'The storytelling and broadcast arm designed for short-form documentaries, analog listening sessions, artist conversations, and editorial features.',
    editorialParagraphs: [
      'PALOWI Media is being architected as an independent editorial publication and audiovisual studio—preserving the voices, studios, and working processes behind East African culture without chasing algorithmic noise.',
      'Phase 1 establishes the structural foundation prior to future documentary commissions, filmed listening rooms, and digital monographs.',
    ],
    disciplines: [
      'Documentary & portrait filmmaking',
      'Recorded vinyl & listening sessions',
      'Long-form artist interviews',
      'Digital monograph publishing',
    ],
    image: '/src/assets/images/palowi_media_cinema_1798528224031.jpg',
    imageAlt: 'Black and white cinematic still of an East African analog sound and film studio',
    figureCaption: 'Fig. 04 — Studio environment reference for PALOWI Media audiovisual productions.',
    relatedLinks: [
      { label: 'Press & Media Enquiries', to: '/contact' },
      { label: 'Explore Shakil G.I.G Profile', to: '/artists/shakil-gig' },
    ],
  },
  {
    index: '05',
    slug: 'knowledge',
    title: 'PALOWI KNOWLEDGE',
    shortName: 'Knowledge',
    domain: 'Philosophy · Archive · Research',
    phaseStatus: 'In Development',
    tagline: 'Clarity of mind over noise—turning lived lessons into shared study.',
    summary:
      'A growing institutional library housing the PALOWI philosophy, Life Frequency framework, cultural essays, and creative references.',
    editorialParagraphs: [
      'At the center of PALOWI stands Wisdom: the discipline to pause, observe patterns, and document lessons that endure beyond a trend cycle. PALOWI Knowledge organizes that philosophy alongside research into African design, sound, entrepreneurship, and balance.',
      'Its Phase 1 foundation anchors our public Brand Bible and extended P·A·L·O·W·I framework—Power, Awareness, Loyalty, Originality, Will, and Identity.',
    ],
    disciplines: [
      'Life Frequency philosophy essays',
      'Design & cultural archive notes',
      'Independent brand frameworks',
      'Creative literacy & references',
    ],
    image: '/src/assets/images/palowi_knowledge_archive_1798528224135.jpg',
    imageAlt: 'Minimalist monochrome concrete research library with diagonal sunlight and subtle blue glass reflection',
    figureCaption: 'Fig. 05 — Spatial reference for the PALOWI Knowledge archive and study room.',
    relatedLinks: [
      { label: 'Read Brand Bible & Philosophy', to: '/about' },
      { label: 'Join PALOWIANS Dialogue', to: '/palowians' },
    ],
  },
  {
    index: '06',
    slug: 'technology',
    title: 'PALOWI TECHNOLOGY',
    shortName: 'Technology',
    domain: 'Digital Systems · Platforms · Architecture',
    phaseStatus: 'Foundation Charter',
    tagline: 'Modern digital infrastructure built with African institutional ambition.',
    summary:
      'The technical foundation powering the PALOWI Digital Universe, evolving carefully from clean web architecture toward future creative tools.',
    editorialParagraphs: [
      'PALOWI Technology exists to ensure our creative house owns its digital architecture, presentation standards, and audience relationships. In Phase 1, the focus is speed, accessibility, semantic structure, and maintainable client-side systems without premature backend complexity.',
      'No unverified platforms or speculative tools are claimed as live today; this dimension serves as the architectural charter guiding disciplined future releases.',
    ],
    disciplines: [
      'Fast, accessible web architecture',
      'Digital catalogue & archive systems',
      'Multilingual EN / SW interface craft',
      'Privacy-conscious platform design',
    ],
    image: '/src/assets/images/palowi_tech_sculpture_1798528223858.jpg',
    imageAlt: 'Minimalist African futurist monochrome concrete architecture with a thin vertical electric blue light seam',
    figureCaption: 'Fig. 06 — Architectural geometry study representing PALOWI Technology.',
    relatedLinks: [
      { label: 'Technical & Partnership Inquiries', to: '/contact' },
      { label: 'Explore All Dimensions', to: '/dimensions' },
    ],
  },
  {
    index: '07',
    slug: 'culture',
    title: 'PALOWI CULTURE',
    shortName: 'Culture',
    domain: 'Community · PALOWIANS · Heritage',
    phaseStatus: 'Active',
    tagline: 'Stay True, Stay You—rooted in Dar es Salaam, open to the world.',
    summary:
      'The living social fabric of PALOWI, uniting wearers, artists, creatives, and athletes inside the official PALOWIANS community space.',
    editorialParagraphs: [
      'Culture is never manufactured inside a studio alone—it lives in the people who wear the work, share the music, gather at listening rooms, and carry JIVIKE UPALOWI into daily life.',
      'Through PALOWIANS and our official community channel @palowispace_, PALOWI Culture connects supporters across Tanzania, East Africa, and the global diaspora around Passion, Love, and Wisdom.',
    ],
    disciplines: [
      'PALOWIANS official community circle',
      'Streetwear & hip-hop dialogue',
      'Swahili & global cultural exchange',
      'Community lookbooks & gatherings',
    ],
    image: '/assets/optimized/home-script-street.webp',
    imageAlt: 'Monochrome editorial street scene representing PALOWI Culture and community',
    figureCaption: 'Fig. 07 — Community presence from the Script Collection street editorial.',
    relatedLinks: [
      { label: 'Enter PALOWIANS Community', to: '/palowians' },
      { label: 'Follow @palowispace_', to: 'https://www.instagram.com/palowispace_/', external: true },
    ],
  },
  {
    index: '08',
    slug: 'foundation',
    title: 'PALOWI FOUNDATION',
    shortName: 'Foundation',
    domain: 'Mentorship · Youth · Long-Term Impact',
    phaseStatus: 'Foundation Charter',
    tagline: 'Investing patience, craft, and guidance into the next generation.',
    summary:
      'A long-horizon institutional charter committed to youth creative mentorship, design education, and community-rooted cultural stewardship.',
    editorialParagraphs: [
      'PALOWI Foundation represents the institution’s long-term social commitment beyond commerce. Grounded in Love and Wisdom, its mandate centers on sharing practical studio knowledge, opening creative dialogue, and supporting emerging voices in East Africa.',
      'At Phase 1, the foundation is published as an active charter—inviting educators, cultural organizers, and founding collaborators to help shape future mentorship workshops and community initiatives without fabricating completed program metrics.',
    ],
    disciplines: [
      'Creative mentorship & studio talks',
      'Youth design & music education charter',
      'Community workshop collaboration',
      'Transparent long-term stewardship',
    ],
    image: '/src/assets/images/palowi_foundation_space_1798528224676.jpg',
    imageAlt: 'Black and white documentary photograph of an East African creative mentorship workshop table',
    figureCaption: 'Fig. 08 — Mentorship workshop study guiding the PALOWI Foundation charter.',
    relatedLinks: [
      { label: 'Discuss Founding Collaboration', to: '/contact' },
      { label: 'Meet the PALOWIANS Community', to: '/palowians' },
    ],
  },
];

export function getDimensionBySlug(slug: string | undefined): PalowiDimension | undefined {
  return palowiDimensions.find((dimension) => dimension.slug === slug);
}

export const knowledgePillars = [
  {
    index: '01',
    title: 'Life Frequency',
    detail:
      'Life moves in waves. Success and struggle coexist—up represents growth, down represents lessons, and the continuous line represents composure.',
  },
  {
    index: '02',
    title: 'P · A · L · O · W · I',
    detail:
      'Power, Awareness, Loyalty, Originality, Will, and Identity. A disciplined vocabulary for independent creators navigating a noisy world.',
  },
  {
    index: '03',
    title: 'Cultural Sovereignty',
    detail:
      'Building global creative standards directly from Dar es Salaam—honoring Swahili heritage, independent ownership, and authentic voice.',
  },
] as const;

export const collaborationTracks = [
  {
    index: '01',
    title: 'Artists & Musicians',
    dimension: 'PALOWI MUSIC',
    summary: 'Representation, album rollout direction, live showcases, and official artist capsule drops.',
    to: '/ecosystem#ecosystem-inquiry',
  },
  {
    index: '02',
    title: 'Creative & Visual Partners',
    dimension: 'PALOWI CREATIVE · MEDIA',
    summary: 'Photographers, directors, stylists, filmmakers, and writers building enduring cultural narratives.',
    to: '/ecosystem#ecosystem-inquiry',
  },
  {
    index: '03',
    title: 'Brands & Special Drops',
    dimension: 'PALOWI FASHION',
    summary: 'Co-branded garments, cultural festival releases, and intentional identity collaborations.',
    to: '/contact',
  },
  {
    index: '04',
    title: 'Knowledge & Foundation',
    dimension: 'PALOWI KNOWLEDGE · FOUNDATION',
    summary: 'Workshops, mentorship dialogues, educational institutions, and long-horizon cultural stewardship.',
    to: '/contact',
  },
] as const;
