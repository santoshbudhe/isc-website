export interface Company {
  id: string;
  name: string;
  establishedYear: number;
  experienceLabel: string;
  tagline?: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  serviceAreas?: string[];
  branches?: string[];
  logoPrimaryUrl: string;
  logoWhiteUrl: string;
  faviconUrl: string;
  heroDesktopUrl: string;
  heroMobileUrl: string;
  active: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  imageUrl: string;
  sortOrder: number;
  featured: boolean;
  active: boolean;
  detailedDescription?: string;
  keyFeatures?: string[];
  applications?: string[];
  specifications?: Array<{ label: string; value: string }>;
}

export interface Brand {
  id: string;
  name: string;
  description?: string;
  badge?: string;
  logoUrl: string;
  sortOrder: number;
  featured: boolean;
  active: boolean;
}

export interface Industry {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  sortOrder: number;
  featured: boolean;
  active: boolean;
}

export interface TrustBadge {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  sortOrder: number;
  featured?: boolean;
  active: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  sortOrder: number;
  featured?: boolean;
  active: boolean;
}

export interface HowItWorksItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  sortOrder: number;
  active: boolean;
}

export interface HomepageHero {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaAction: 'call' | 'whatsapp' | 'inquiry';
  secondaryCtaLabel: string;
  secondaryCtaAction: 'call' | 'whatsapp' | 'inquiry';
}

export interface HomepageSection {
  id: string;
  enabled: boolean;
  sortOrder: number;
  title?: string;
  subtitle?: string;
}

export interface Homepage {
  id: string;
  hero: HomepageHero;
  sections: HomepageSection[];
  active: boolean;
}

export interface IndustrialWebsiteData {
  company: Company;
  homepage: Homepage;
  categories: Category[];
  brands: Brand[];
  industries: Industry[];
  trustBadges: TrustBadge[];
  whyChooseUs: WhyChooseUsItem[];
  howItWorks: HowItWorksItem[];
}
