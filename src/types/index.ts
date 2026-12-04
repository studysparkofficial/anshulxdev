export type AppRoute = '/' | '/thank-you' | '/privacy-policy' | '/terms-of-service';

export type WebsiteCategory =
  | 'Business Website'
  | 'E-commerce Store'
  | 'Personal Portfolio'
  | 'Restaurant & Hotel Website'
  | 'Educational & Coaching Website'
  | 'Custom Web Application'
  | 'Website Redesign'
  | 'Responsive UI/UX Development';

export type PricingPackageId = 'starter' | 'business' | 'premium' | 'custom';

export interface ServiceItem {
  id: string;
  title: string;
  category: WebsiteCategory;
  description: string;
  highlights: string[];
  iconName:
    | 'Building2'
    | 'ShoppingBag'
    | 'UserCheck'
    | 'UtensilsCrossed'
    | 'GraduationCap'
    | 'Code2'
    | 'RefreshCw'
    | 'Smartphone';
}

export type PortfolioCategory =
  | 'Restaurant'
  | 'E-commerce'
  | 'Education'
  | 'Business'
  | 'Real-time App'
  | 'Portfolio'
  | 'SaaS';

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  enquiryCategory: WebsiteCategory;
  tagline: string;
  description: string;
  accentFrom: string;
  accentTo: string;
  features: string[];
  techStack: string[];
}

export interface PricingTier {
  id: Exclude<PricingPackageId, 'custom'>;
  name: string;
  priceLabel: string;
  priceValue: string;
  badge?: string;
  description: string;
  features: string[];
  recommended?: boolean;
  ctaLabel: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface TrustPoint {
  title: string;
  description: string;
  iconName:
    | 'BadgeIndianRupee'
    | 'Layers'
    | 'Smartphone'
    | 'MessageSquare'
    | 'Cpu'
    | 'Gauge'
    | 'User';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landing_page?: string;
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  websiteCategory: WebsiteCategory;
  pricingPackage: PricingPackageId;
  estimatedBudget: string;
  expectedDeliveryDate: string;
  requirements: string;
  honeypot: string;
}
