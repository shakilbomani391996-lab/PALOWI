export interface ArtistProject {
  title: string;
  type: string;
  status: 'Released' | 'In Development' | 'Creative Development';
  summary: string;
  listenUrl?: string;
  note?: string;
}

export interface RecordedRelease {
  title: string;
  credits: string;
  year: string;
}

export interface ArtistProfile {
  id: string;
  slug: string;
  rosterNumber: string;
  stageName: string;
  fullName: string;
  nameMeaning: string;
  role: string;
  division: string;
  base: string;
  primaryMarket: string;
  portraitImage: string;
  oneLineIntro: string;
  shortBio: string;
  officialBio: string[];
  coreIdentity: string;
  creativePurpose: string;
  coreThemes: string[];
  artisticValues: string[];
  audiencePromise: string;
  soundDirection: {
    genre: string;
    direction: string;
    sonicElements: string;
    influences: string[];
    languageContext: string;
  };
  projects: ArtistProject[];
  workingCatalogue: RecordedRelease[];
  positioningPillars: Array<{ title: string; detail: string }>;
  opportunities: string[];
  contact: {
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    musicUrl: string;
    musicPlatform: string;
  };
}

export const roster: ArtistProfile[] = [
  {
    id: 'art-001',
    slug: 'shakil-gig',
    rosterNumber: 'Roster 01 · Inaugural Artist',
    stageName: 'Shakil G.I.G',
    fullName: 'Shakil Bomani',
    nameMeaning: 'God Is Good',
    role: 'Independent Hip-Hop Artist · Songwriter · Creative',
    division: 'Artists & Musicians',
    base: 'Dar es Salaam, Tanzania',
    primaryMarket: 'Tanzania & East Africa, with international reach',
    portraitImage: '/assets/aistudio/Screenshot_20221012-221028_Instagram_5d590271.jpg',
    oneLineIntro:
      'Shakil G.I.G is a Tanzanian hip-hop artist turning lived experiences, spirituality, and self-discovery into soulful, narrative-driven music.',
    shortBio:
      'Shakil G.I.G is an independent hip-hop artist from Dar es Salaam, Tanzania. Known for his reflective approach to songwriting and the meaning "God Is Good" behind his name, he explores lived experiences, spirituality, identity, growth, and ambition through soulful, narrative-driven hip-hop. With KUTA in his catalogue and the unreleased album WALI MAHARAGE and planned SHAQSTROLOGY in development, he is building a distinctive artistic identity rooted in personal truth and East African culture.',
    officialBio: [
      'Shakil G.I.G, born Shakil Bomani, is an independent Tanzanian hip-hop artist and creative based in Dar es Salaam. His artistic identity is rooted in storytelling, personal experiences, self-discovery, spirituality, ambition, and the realities of everyday life.',
      'Known artistically as G.I.G — God Is Good — Shakil approaches music as a vehicle for expression, reflection, and personal transformation. His creative direction brings together soulful hip-hop, introspective writing, and an interest in exploring the relationship between individual identity and the world around us.',
      'His catalogue includes the KUTA project and collaborative releases with other artists. Beyond his existing work, he is developing a larger artistic narrative through WALI MAHARAGE, his unreleased debut album conceived as a collection of different experiences, and SHAQSTROLOGY, a planned second album exploring astrology, spirituality, numbers, existence, and personal identity through soulful hip-hop and cosmic experimentation.',
      'Operating independently within the PALOWI ecosystem, Shakil is building an artistic platform that connects music, visual creativity, culture, and entrepreneurship. For Shakil G.I.G, music is more than entertainment—it is a way to document experience, question identity, communicate ideas, and turn personal reflection into something others can recognize in themselves.',
    ],
    coreIdentity: 'The Reflective Storyteller',
    creativePurpose:
      'To transform personal experiences and questions about life into music that encourages reflection, understanding, and growth.',
    coreThemes: [
      'Identity and self-discovery',
      'Spirituality and faith',
      'Personal experiences and memory',
      'Ambition, discipline, and growth',
      'Social and everyday realities',
      'Existence, meaning, and consciousness',
    ],
    artisticValues: [
      'Authenticity',
      'Depth',
      'Curiosity',
      'Cultural connection',
      'Creative independence',
      'Continuous development',
    ],
    audiencePromise:
      'Music that gives listeners something to feel, recognize, question, and think about beyond the first listen.',
    soundDirection: {
      genre: 'Hip-Hop / Rap',
      direction: 'Soulful, introspective, narrative-driven',
      sonicElements:
        'Soul samples, atmospheric production, expressive vocal delivery, cinematic transitions, and experimental textures.',
      influences: [
        'Kendrick Lamar',
        'Jay-Z',
        'Kanye West',
        'Tyler, the Creator',
        'Michael Jackson',
      ],
      languageContext:
        'Tanzanian and East African context bridging Swahili, English, lived local experience, and globally recognizable themes.',
    },
    projects: [
      {
        title: 'KUTA',
        type: 'EP / Music Project',
        status: 'Released',
        summary:
          'Part of Shakil G.I.G’s released catalogue and an entry point for listeners discovering his reflective storytelling.',
        listenUrl: 'https://audiomack.com/shakilgig/album/kuta',
        note: 'Available to stream on Audiomack.',
      },
      {
        title: 'WALI MAHARAGE',
        type: 'Debut Album',
        status: 'In Development',
        summary:
          'Conceived as a collection of different experiences—documenting the situations, emotions, lessons, and perspectives that shape the artist’s worldview.',
        note: 'Upcoming / unreleased album in active development.',
      },
      {
        title: 'SHAQSTROLOGY',
        type: 'Planned Second Album',
        status: 'Creative Development',
        summary:
          'Inspired by astrology, spirituality, numbers, existence, and personal identity—connecting soulful hip-hop and cosmic experimentation into one continuous narrative.',
        note: 'Concept & sonic architecture in development.',
      },
    ],
    workingCatalogue: [
      { title: 'PONA', credits: 'feat. Brian Simba', year: '2024' },
      { title: "Don't Kill My Vibe", credits: 'feat. Chid Benz & Brian Simba', year: '2024' },
      { title: 'Shabaha', credits: 'feat. GFTD SON', year: '2023' },
      {
        title: 'Mamlaka',
        credits: 'with Capachido, Mozeh Thomas, Prisy Billy & DobePro',
        year: '2021',
      },
      { title: 'Ngwea', credits: 'feat. Ghafla Bin Vuu', year: '2021' },
      {
        title: 'The Last Cypher',
        credits: 'Fredrick Mulla, PAPA, Shakil G.I.G & Navie',
        year: 'Working Catalogue',
      },
    ],
    positioningPillars: [
      {
        title: 'Personal Storytelling',
        detail: 'Lived experiences are the starting point for every record.',
      },
      {
        title: 'Spiritual Inquiry',
        detail: 'Faith, existence, and identity form the heart of the creative conversation.',
      },
      {
        title: 'Long-Form Thinking',
        detail:
          'Projects like WALI MAHARAGE and SHAQSTROLOGY are built around cohesive worldbuilding.',
      },
      {
        title: 'East African Roots',
        detail: 'Dar es Salaam grounds the work in an authentic social and cultural context.',
      },
      {
        title: 'Independent Ambition',
        detail:
          'Connecting music with fashion, visuals, and creative entrepreneurship under PALOWI.',
      },
    ],
    opportunities: [
      'Recording, distribution, and artist development',
      'Live performances, showcases, and festivals',
      'Brand partnerships and co-created PALOWI merchandise',
      'Music videos and audiovisual storytelling',
      'Media interviews, podcasts, and editorial features',
      'Creative collaborations with artists and producers',
      'Community and youth-focused creative initiatives',
    ],
    contact: {
      email: 'shakilbomani391996@gmail.com',
      instagramHandle: '@shakilg.i.g',
      instagramUrl: 'https://www.instagram.com/shakilg.i.g/?hl=en',
      musicUrl: 'https://audiomack.com/shakilgig/album/kuta',
      musicPlatform: 'Audiomack',
    },
  },
];

export function getArtistBySlug(slug: string | undefined): ArtistProfile | undefined {
  return roster.find((artist) => artist.slug === slug);
}
