import type {
  BagPlaceholderProduct,
  CountryOption,
  ExperienceRange,
  JournalPlaceholderArticle,
  PageRoute,
  RecruitmentCategory,
  RecruitmentPosition,
} from '../types';

export const BRAND_IMAGES = {
  heroEditorial: '/src/assets/images/hero_dewole_editorial_1797599986913.jpg',
  atelierStory: '/src/assets/images/story_atelier_documentary_1797599987959.jpg',
  creativeCollab: '/src/assets/images/editorial_creative_collaboration_1797630087403.jpg',
  globalWorkspace: '/src/assets/images/editorial_global_workspace_1797630086083.jpg',
  journalMan: '/src/assets/images/journal_editorial_portrait_1797599990661.jpg',
  journalWoman: '/src/assets/images/journal_woman_editorial_1797630086669.jpg',
  bagOne: '/src/assets/images/bag_ade_structured_tote_1797599988798.jpg',
  bagTwo: '/src/assets/images/bag_ife_sage_crossbody_1797599988177.jpg',
  bagThree: '/src/assets/images/bag_kemi_obsidian_weekender_1797599989569.jpg',
  bagFour: '/src/assets/images/bag_four_navy_folio_1797630085728.jpg',
  bagFive: '/src/assets/images/bag_five_sand_sling_1797630084480.jpg',
} as const;

export const PAGE_METADATA: Record<
  PageRoute,
  {title: string; description: string; path: string}
> = {
  home: {
    title: "Dewole's — International HR & E-Commerce",
    description:
      "Talent has no borders. Opportunity shouldn't either. Dewole's HR connects growing businesses with capable African and international talent.",
    path: '/',
  },
  shop: {
    title: "Shop — Dewole's Bag Collection",
    description:
      "Explore five signature bags in the Dewole's Bag collection — curated silhouettes balancing everyday utility and timeless form.",
    path: '/shop',
  },
  journal: {
    title: "Journal — Dewole's Editorial Publication",
    description:
      "Essays and perspectives exploring African talent in international workplaces, cross-border business, and the evolution of Dewole's.",
    path: '/journal',
  },
  'our-story': {
    title: "Our Story — From Bags to Dewole's HR",
    description:
      "How Dewole's evolved from an online bag business into a connected e-commerce and international HR talent-matching brand.",
    path: '/our-story',
  },
  contact: {
    title: "Contact — Dewole's",
    description:
      "Reach Dewole's in Lagos or London for general enquiries, recruitment opportunities, or talent matching for growing businesses.",
    path: '/contact',
  },
  apply: {
    title: "Apply Now — Dewole's HR Recruitment Application",
    description:
      "Submit your application for Social Media Marketer, GTA Marketer, Brand Designer, or Developer roles with Dewole's HR.",
    path: '/apply',
  },
};

export const RECRUITMENT_POSITIONS: RecruitmentPosition[] = [
  'Social Media Marketer',
  'GTA Marketer',
  'Brand Designer',
  'Developer',
];

export const EXPERIENCE_RANGES: ExperienceRange[] = [
  '0–2 years',
  '3–5 years',
  '6–9 years',
  '10 years and more',
];

export const COUNTRIES: CountryOption[] = [
  {name: 'Nigeria', dialCode: '+234', iso: 'NG', exampleLocal: '809 000 0142'},
  {name: 'United Kingdom', dialCode: '+44', iso: 'GB', exampleLocal: '7700 900123'},
  {name: 'United States', dialCode: '+1', iso: 'US', exampleLocal: '415 555 0198'},
  {name: 'Canada', dialCode: '+1', iso: 'CA', exampleLocal: '416 555 0142'},
  {name: 'Ghana', dialCode: '+233', iso: 'GH', exampleLocal: '24 123 4567'},
  {name: 'Kenya', dialCode: '+254', iso: 'KE', exampleLocal: '712 345 678'},
  {name: 'South Africa', dialCode: '+27', iso: 'ZA', exampleLocal: '82 123 4567'},
  {name: 'United Arab Emirates', dialCode: '+971', iso: 'AE', exampleLocal: '50 123 4567'},
  {name: 'India', dialCode: '+91', iso: 'IN', exampleLocal: '98765 43210'},
  {name: 'Australia', dialCode: '+61', iso: 'AU', exampleLocal: '412 345 678'},
];

export const RECRUITMENT_CATEGORIES: RecruitmentCategory[] = [
  {
    position: 'Social Media Marketer',
    index: '01',
    focus: 'Content, Community & Channel Growth',
    description:
      'People who understand audience rhythm, sharp editorial copy, and how to turn brand stories into lasting community trust.',
    strengths: ['Content strategy', 'Editorial storytelling', 'Platform analytics'],
  },
  {
    position: 'GTA Marketer',
    index: '02',
    focus: 'Targeted Acquisition & Growth Execution',
    description:
      'Strategists focused on clear positioning, campaign execution, and measurable momentum across modern digital channels.',
    strengths: ['Campaign planning', 'Audience targeting', 'Conversion thinking'],
  },
  {
    position: 'Brand Designer',
    index: '03',
    focus: 'Visual Identity & Art Direction',
    description:
      'Designers with strong typographic judgement, visual restraint, and the ability to shape distinct, cohesive brand worlds.',
    strengths: ['Identity systems', 'Digital art direction', 'Layout craft'],
  },
  {
    position: 'Developer',
    index: '04',
    focus: 'Web Engineering & Digital Products',
    description:
      'Thoughtful builders who ship fast, accessible, maintainable digital experiences across storefronts and business tools.',
    strengths: ['Frontend & web architecture', 'Accessibility', 'Clean execution'],
  },
];

export const EDITABLE_BAG_PRODUCTS: BagPlaceholderProduct[] = [
  {
    id: 'bag-01',
    slotLabel: 'Edition 01',
    name: 'Sora Structured Tote',
    price: '£320',
    materialNote: 'Pebbled leather · 38 × 29 × 13 cm',
    description:
      'An architectural everyday carryall with rolled top handles, interior zip compartment, and brass turn-lock hardware built to hold its shape.',
    image: BRAND_IMAGES.bagOne,
    imageAlt: 'Structured earth-brown handbag resting on a warm stone plinth',
    accentTone: 'cream',
  },
  {
    id: 'bag-02',
    slotLabel: 'Edition 02',
    name: 'Sage Field Crossbody',
    price: '£265',
    materialNote: 'Heavyweight canvas & saddle trim · 25 × 19 × 8 cm',
    description:
      'Compact crossbody silhouette combining muted woven canvas with warm leather edging and an adjustable shoulder strap for effortless transit.',
    image: BRAND_IMAGES.bagTwo,
    imageAlt: 'Muted sage and saddle-tan crossbody bag photographed on limestone',
    accentTone: 'sage',
  },
  {
    id: 'bag-03',
    slotLabel: 'Edition 03',
    name: 'Noir Atelier Weekender',
    price: '£410',
    materialNote: 'Full-grain pebbled finish · 51 × 30 × 23 cm',
    description:
      'Cabin-sized travel duffle pairing deep dark leather with warm tan handles, wide brass zipper closure, and detachable shoulder strap.',
    image: BRAND_IMAGES.bagThree,
    imageAlt: 'Dark pebbled travel duffle bag with brown handles on a timber bench',
    accentTone: 'cream',
  },
  {
    id: 'bag-04',
    slotLabel: 'Edition 04',
    name: 'Atlas Document Folio',
    price: '£290',
    materialNote: 'Smooth calfskin · Fits 15" laptop',
    description:
      'Slim structured briefcase in deep navy calfskin tailored for meetings, creative presentations, and daily studio commutes.',
    image: BRAND_IMAGES.bagFour,
    imageAlt: 'Deep navy structured document handbag on a cream plinth',
    accentTone: 'sage',
  },
  {
    id: 'bag-05',
    slotLabel: 'Edition 05',
    name: 'Dune Crescent Sling',
    price: '£245',
    materialNote: 'Warm sand suede & leather strap · 32 × 18 × 9 cm',
    description:
      'Soft curved silhouette finished in warm suede with reinforced earth-toned strap detailing and recessed top zipper.',
    image: BRAND_IMAGES.bagFive,
    imageAlt: 'Curved warm sand suede crescent sling bag on a muted sage stone block',
    accentTone: 'earth',
  },
];

export const EDITABLE_JOURNAL_ARTICLES: JournalPlaceholderArticle[] = [
  {
    id: 'theme-african-talent-global',
    label: 'Issue 04 · Feature Essay',
    theme: 'African talent in an international workplace',
    title: 'African Talent in an International Workplace',
    summary:
      'How perspective, discipline, and creative ambition shape stronger global teams when geography stops limiting opportunity.',
    publishDatePlaceholder: 'November 2026',
    readActionLabel: 'Read Essay',
    image: BRAND_IMAGES.journalWoman,
    imageAlt: 'Portrait of a poised brand designer in an earth-brown blazer against a dark slate wall',
    aspect: 'tall',
    featured: true,
    editorialDraftNote: "Published by Dewole's Editorial Desk · 5 min read",
    draftParagraphs: [
      'Across creative studios, engineering teams, and growing consumer brands, hiring standards are shifting away from familiar postcodes toward genuine craft and judgement.',
      'African professionals working across international time zones bring sharper adaptability, cross-market fluency, and steady commercial focus. Evaluated fairly on output, they raise the bar for everyone around the table.',
      "At Dewole's HR, our core conviction stays simple: good businesses need good people, and good people deserve opportunities that recognise their value.",
    ],
  },
  {
    id: 'theme-working-relationship',
    label: 'Issue 04 · Perspective',
    theme: 'What makes a great working relationship?',
    title: 'What Makes a Great Working Relationship?',
    summary:
      'Examining mutual respect, clear expectations, and fair recognition between growing businesses and the people they hire.',
    publishDatePlaceholder: 'October 2026',
    readActionLabel: 'Read Essay',
    image: BRAND_IMAGES.creativeCollab,
    imageAlt: 'Two creatives reviewing sketches and fabric swatches together in a sunlit studio',
    aspect: 'landscape',
    editorialDraftNote: "Published by Dewole's Editorial Desk · 4 min read",
    draftParagraphs: [
      'Strong working relationships begin long before a contract is signed. Clear communication during recruitment sets the tone for trust, accountability, and long-term retention.',
      'When both employer and candidate know what success looks like—and respect the craft required to reach it—distributed teams operate with remarkable calm and momentum.',
    ],
  },
  {
    id: 'theme-businesses-beyond-borders',
    label: 'Issue 04 · Operations',
    theme: 'Building businesses beyond borders',
    title: 'Building Businesses Beyond Borders',
    summary:
      'Notes on brand consistency, customer care, and assembling reliable teams across different cities and time zones.',
    publishDatePlaceholder: 'October 2026',
    readActionLabel: 'Read Essay',
    image: BRAND_IMAGES.globalWorkspace,
    imageAlt: 'Quiet sunlit studio table with open notebook, ceramic cup, and linen drapes',
    aspect: 'landscape',
    editorialDraftNote: "Published by Dewole's Editorial Desk · 4 min read",
    draftParagraphs: [
      'Operating across borders requires more than modern software. It calls for thoughtful documentation, patience with nuance, and teams empowered to solve problems close to the customer.',
      'The lesson carries straight from e-commerce into people operations: steady systems free good people to do their best work.',
    ],
  },
  {
    id: 'theme-people-behind-brands',
    label: 'Issue 04 · Culture',
    theme: 'The people behind growing brands',
    title: 'The People Behind Growing Brands',
    summary:
      'A closer look at the marketers, designers, and developers whose daily judgement quietly drives modern brands forward.',
    publishDatePlaceholder: 'September 2026',
    readActionLabel: 'Read Essay',
    image: BRAND_IMAGES.journalMan,
    imageAlt: 'Portrait of a creative professional wearing a cream linen blazer beside concrete arches',
    aspect: 'tall',
    editorialDraftNote: "Published by Dewole's Editorial Desk · 3 min read",
    draftParagraphs: [
      'Behind every cohesive visual identity or memorable product launch sits a small group of attentive people making dozens of quiet, disciplined decisions every week.',
      "Recognising and matching that calibre of talent is the heart of Dewole's HR.",
    ],
  },
  {
    id: 'theme-evolution-of-dewoles',
    label: 'Issue 04 · Origins',
    theme: "The evolution of Dewole's",
    title: "The Evolution of Dewole's — From Bags to HR",
    summary:
      "How operating Dewole's Bag shaped our understanding of customers, quality, and the deeper need for intentional talent matching.",
    publishDatePlaceholder: 'September 2026',
    readActionLabel: 'Read Essay',
    image: BRAND_IMAGES.atelierStory,
    imageAlt: 'Workshop workbench with leather hide, pattern papers, and brass hardware',
    aspect: 'landscape',
    editorialDraftNote: "Published by Dewole's Editorial Desk · 4 min read",
    draftParagraphs: [
      "Dewole's started with carefully selected bags and a commitment to thoughtful presentation. Running the storefront taught us every practical rhythm of customer care and brand stewardship.",
      "Over time, one truth stood out above everything else: good products need good people behind them. That lesson grew naturally into Dewole's HR.",
    ],
  },
];

export const EDITABLE_CONTACT_DETAILS = [
  {
    label: 'General Enquiries',
    value: 'hello@dewolehr.com',
    note: 'Brand, partnerships, and general correspondence',
  },
  {
    label: 'HR & Recruitment Desk',
    value: 'info@dewolehr.com',
    note: 'Candidate questions and business hiring briefs',
  },
  {
    label: 'Lagos Office',
    value: '+234 809 000 0142',
    note: '14 Akin Adesola Street, Victoria Island, Lagos, Nigeria',
  },
  {
    label: 'London Office',
    value: '+44 20 7946 0821',
    note: '29 Redchurch Street, Shoreditch, London E2 7DP, UK',
  },
] as const;
