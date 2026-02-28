import type { LucideIcon } from "lucide-react";

export interface CmsData<T> {
  page: string;
  section: string;
  data: T;
}

export interface NavLink {
  id: string;
  text: string;
  link: string;
}

export interface HeroSlide {
    id: string;
    image: string;
    headline_small: string;
    headline_main: string;
    description: string;
    button_text: string;
    button_link: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  keywords: string[];
  alt_text: string;
  short_highlights: string[];
  enabled: boolean;
  short_description: string;
  primaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
  secondaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
}

export interface ServicesHeader {
  isEnable?: boolean;
  headtitle?: string;
  title: string;
  subtitle: string;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
  rating: number;
  avatarUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  specializations: string[];
  avatarUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  keywords: string[];
  buttonText?: string;
  primaryButton?: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
}

export interface TeamHeader {
  title: string;
  subtitle: string;
  isEnable?: boolean;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface TimeSlot {
  id: string;
  time: string;
}

export interface TextContent {
  id: string;
  title: string;
  body: string;
  imageUrl?: string;
  imageUrl2?: string;
}

export interface FaqItem {
  id:string;
  question: string;
  answer: string;
}

export interface BeforeAfterItem {
    id: string;
    beforeImageUrl: string;
    afterImageUrl: string;
    title: string;
    description: string;
}

export type Variant = "v1" | "v2" | "v3" | "v4";
export type Palette = "default" | "green" | "blue" | "rose" | "indigo" | "orange" | "slate" | "stone" | "violet" | "teal" | "red";

export interface SectionHeading {
  id: string;
  title: string;
  subtitle: string;
  isEnable?: boolean;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface FaqSectionData {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
}

export interface FaqHeader {
  title: string;
  subtitle: string;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface FooterData {
  logoUrl: string;
  title: string;
  description: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
  };
  quickLinks: {
    id: string;
    label: string;
    url: string;
  }[];
  services: {
    id: string;
    name: string;
    url: string;
  }[];
  contactInfo: {
    address: string;
    email: string;
    phone1: string;
    phone2: string;
  };
  copyright: string;
  designer: {
    name: string;
    url: string;
  };
}

export interface TopbarData {
  location: string;
  phone: string;
  email: string;
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  mapUrl?: string;
  whatsappNumber?: string;
  callNumber?: string;
  sticky?: boolean;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface NavbarItem {
  id: string;
  text: string;
  link: string;
}

export interface NavbarData {
  items: NavbarItem[];
  logo?: any;
  companyName?: string;
  buttonText?: string;
  sticky?: boolean;
}

export interface CarouselSlide {
  id: string;
  image: string;
  headline_small: string;
  headline_main: string;
  description: string;
  button_text: string;
  button_link: string;
  primaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
  secondaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
}

export interface WhyChooseUsHeader {
  title: string;
  subtitle: string;
  isEnable?: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface HomepageAbout {
  image1: string;
  image2: string;
  experience_years: string;
  subtitle: string;
  title: string;
  description: string;
  features: string[];
  primaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
  secondaryButton: {
    enabled: boolean;
    buttonText: string;
    chooseModuleToOpen: string;
  };
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug?: string;
    schemaMarkup?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  keywords: string[];
  alt_text: string;
}

export interface AppConfig {
    variant: Variant;
    palette: Palette;
}

export interface PageData {
  _id?: string;
  name: string;
  slug: string;
  content: string;
  position: string;
  status: string;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug: string;
    schemaMarkup: string;
  };
  created_at?: string;
  updated_at?: string;
}
export interface NewAboutData {
  isEnable: boolean;
  hero: {
    heading: { html: string };
    subheading: { html: string };
    cta: {
      primary: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
      secondary: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
      tertiary?: { enabled: boolean; text: string; showIcon: boolean; chooseModuleToOpen?: string };
    };
  };
  about: {
    heading: { html: string };
    description: { html: string };
    image: string;
  };
  whatWeDo: {
    heading: { html: string };
    subheading: { html: string };
    services: Array<{
      title: { html: string };
      description: { html: string };
      icon: string;
    }>;
  };
  teams: {
    heading: { html: string };
    list: Array<{
      image: string;
      title: { html: string };
      description: { html: string };
    }>;
  };
  missionVision: {
    mission: { title: { html: string }; description: { html: string } };
    vision: { title: { html: string }; description: { html: string } };
  };
  coreValues: {
    heading: { html: string };
    list: Array<{
      icon: string;
      title: { html: string };
      description: { html: string };
      image: string;
    }>;
  };
  cta: {
    heading: { html: string };
    subheading: { html: string };
    buttons: {
      primary: { text: string; module: string; enabled: boolean; chooseModuleToOpen: string };
      secondary: { text: string; module: string; enabled: boolean; chooseModuleToOpen: string };
      tertiary?: { text: string; enabled: boolean; chooseModuleToOpen: string };
    };
  };
  stats: {
    clients: string;
    clientsText: string;
  };
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    slug: string;
    schemaMarkup?: string;
  };
}
