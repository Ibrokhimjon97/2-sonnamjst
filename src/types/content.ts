export type MenuItem = {
  id: string;
  label: string;
  href: string;
  children?: MenuItem[];
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "telegram" | "youtube" | "twitter";
};

export type SiteSettings = {
  siteName: string;
  siteShortName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  mapEmbedUrl: string;
  socials: SocialLink[];
};

export type HeroSection = {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  backgroundImage: string;
  features: { id: string; icon: string; label: string }[];
};

export type StatItem = {
  id: string;
  value: string;
  label: string;
  icon: string;
};

export type ProgramItem = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  duration: string;
  language: string;
  studentsCount: string;
  image: string;
  icon: string;
  features: string[];
  careers: string[];
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: string;
  category: string;
  date: string;
  author: string;
  views: number;
};

export type FeatureItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
};

export type LeadershipMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  email?: string;
  phone?: string;
};

export type GalleryItem = {
  id: string;
  src: string;
  caption: string;
  category: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type SiteContent = {
  settings: SiteSettings;
  menu: MenuItem[];
  hero: HeroSection;
  stats: StatItem[];
  whyUs: {
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  programs: ProgramItem[];
  news: NewsItem[];
  testimonials: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  about: {
    title: string;
    subtitle: string;
    historyTitle: string;
    historyText: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    image: string;
    leadership: LeadershipMember[];
  };
  admissions: {
    title: string;
    subtitle: string;
    image: string;
    steps: { id: string; step: string; title: string; description: string }[];
    requirements: string[];
    documents: string[];
  };
  students: {
    title: string;
    subtitle: string;
    cards: {
      id: string;
      icon: string;
      title: string;
      description: string;
      href: string;
    }[];
  };
  gallery: GalleryItem[];
  contact: {
    title: string;
    subtitle: string;
  };
  faq: FaqItem[];
  cta: {
    title: string;
    description: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
    image: string;
  };
};

export type ContentRevision = {
  content: SiteContent;
  updatedAt: string;
};
