export type PageRoute =
  | 'home'
  | 'about'
  | 'activities'
  | 'volunteers'
  | 'partners'
  | 'map'
  | 'gallery'
  | 'reflections'
  | 'news'
  | 'brand'
  | 'admin';

export type SponsorTier = 'kim_cuong' | 'vang' | 'bac' | 'dong' | 'bao_tro';

export type NewsCategory =
  | 'Thông báo'
  | 'Tin tức hoạt động'
  | 'Câu chuyện thiện nguyện'
  | 'Dấu mốc'
  | 'Tri ân';

export type ReflectionStatus = 'pending' | 'approved' | 'rejected';

export interface CampaignSettings {
  programName: string;
  themeTitle: string;
  heroTagline: string;
  heroImageUrl: string;
  heroIntro: string;
  volunteersCount: number;
  householdsCount: number;
  giftPackagesCount: number;
  activitiesCount: number;
  eventDateRange: string;
  locationLabel: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  content: string;
  dateLabel: string;
  authorName: string;
  imageUrl: string;
  featured?: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProgramActivity {
  id: string;
  title: string;
  category: string;
  schedule: string;
  location: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  updatedAt?: string;
}

export interface SponsorPartner {
  id: string;
  name: string;
  tier: SponsorTier;
  contribution: string;
  monogram: string;
  website?: string;
  sortOrder: number;
  updatedAt?: string;
}

export interface GalleryMedia {
  id: string;
  title: string;
  category: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl: string;
  caption: string;
  locationLabel?: string;
  dateLabel?: string;
  aspect: 'wide' | 'tall' | 'square';
  updatedAt?: string;
}

export interface VolunteerReflection {
  id: string;
  authorName: string;
  teamName: string;
  roleTitle?: string;
  title: string;
  quote: string;
  content: string;
  imageUrl?: string;
  status: ReflectionStatus;
  authorUid: string;
  submittedAt: string;
  updatedAt?: string;
}

export interface VolunteerProfile {
  id: string;
  fullName: string;
  role: string;
  major?: string;
  team: string;
  duty: string;
  initials: string;
  tone: 'crimson' | 'gold' | 'forest';
  yearsActive: string;
  memory: string;
  isLeadership?: boolean;
}

export interface JourneyStop {
  id: string;
  stepNumber: string;
  title: string;
  placeName: string;
  timeLabel: string;
  dayLabel: string;
  lat: number;
  lng: number;
  summary: string;
  activitiesNote: string;
  imageUrl: string;
  type: 'departure' | 'transit' | 'destination' | 'activity';
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
