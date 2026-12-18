export type PageRoute =
  | 'home'
  | 'shop'
  | 'journal'
  | 'our-story'
  | 'contact'
  | 'apply';

export type ThemeMode = 'dark' | 'light';

export type RecruitmentPosition =
  | 'Social Media Marketer'
  | 'GTA Marketer'
  | 'Brand Designer'
  | 'Developer';

export type ExperienceRange =
  | '0–2 years'
  | '3–5 years'
  | '6–9 years'
  | '10 years and more';

export interface CountryOption {
  name: string;
  dialCode: string;
  iso: string;
  exampleLocal: string;
}

export interface BagPlaceholderProduct {
  id: string;
  slotLabel: string;
  name: string;
  price: string;
  materialNote: string;
  description: string;
  image: string;
  imageAlt: string;
  accentTone: 'cream' | 'sage' | 'earth';
}

export interface JournalPlaceholderArticle {
  id: string;
  label: string;
  theme: string;
  title: string;
  summary: string;
  publishDatePlaceholder: string;
  readActionLabel: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'landscape' | 'square';
  featured?: boolean;
  editorialDraftNote: string;
  draftParagraphs: string[];
}

export interface RecruitmentCategory {
  position: RecruitmentPosition;
  index: string;
  focus: string;
  description: string;
  strengths: string[];
}
