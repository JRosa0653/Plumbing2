export interface Service {
  id: string;
  name: string;
  category: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  startingPrice: string;
  benefits: string[];
  emergencyAvailable: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceTag: string;
  beforePhoto?: string;
  afterPhoto?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  photo: string;
  certifications: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  slug: string;
}

export type LeadStatus = 'new' | 'contacted' | 'scheduled' | 'completed';

export interface Lead {
  id: string;
  type: 'quote' | 'contact';
  name: string;
  phone: string;
  email: string;
  serviceNeeded?: string;
  propertyType?: string;
  description: string;
  preferredContact?: string;
  preferredDate?: string;
  photoUrl?: string;
  status: LeadStatus;
  dateSubmitted: string;
  notes?: string;
}

export interface CompanyInfo {
  name: string;
  phone: string;
  emergencyPhone: string;
  email: string;
  address: string;
  licenseNumber: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  serviceAreas: {
    city: string;
    zipCode: string;
    responseTime: string;
  }[];
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  robotsTxt: string;
  sitemapXml: string;
  // Extended on-page SEO
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  siteUrl: string;
}

export interface PageContent {
  heroHeadline: string;
  heroHeadlineAccent: string;
  heroSubtitle: string;
  heroBadgeRating: string;
  heroBadgeReviewCount: string;
  heroGuarantee1: string;
  heroGuarantee2: string;
  heroGuarantee3: string;
  heroGuarantee4: string;
}
