import type {
  FAQItem,
  PortfolioProject,
  PricingTier,
  ProcessStep,
  ServiceItem,
  TrustPoint,
} from '../types';

export const CONTACT_EMAIL = 'anshulxdev@gmail.com';

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business Website Development',
    category: 'Business Website',
    description:
      'High-converting, trustworthy websites tailored to represent your brand, showcase your services, and turn visitors into enquiries.',
    highlights: ['Conversion-focused layout', 'Fast loading speed', 'SEO-ready structure'],
    iconName: 'Building2',
  },
  {
    id: 'ecommerce-websites',
    title: 'E-Commerce Websites',
    category: 'E-commerce Store',
    description:
      'Clean online storefronts with intuitive product browsing, cart flows, and mobile checkout designed to make buying effortless.',
    highlights: ['Product catalog & filters', 'Smooth cart experience', 'Payment gateway ready'],
    iconName: 'ShoppingBag',
  },
  {
    id: 'personal-portfolios',
    title: 'Personal Portfolio Websites',
    category: 'Personal Portfolio',
    description:
      'Distinctive digital portfolios for creators, consultants, engineers, and freelancers who want their work to stand out.',
    highlights: ['Case study layouts', 'Interactive previews', 'Direct contact flow'],
    iconName: 'UserCheck',
  },
  {
    id: 'restaurant-hotel',
    title: 'Restaurant & Hotel Websites',
    category: 'Restaurant & Hotel Website',
    description:
      'Appetizing digital experiences with interactive menus, room showcases, table booking enquiries, and Google Maps integration.',
    highlights: ['Digital menu display', 'Reservation enquiries', 'Mobile-friendly access'],
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'educational-coaching',
    title: 'Educational & Coaching Websites',
    category: 'Educational & Coaching Website',
    description:
      'Structured platforms for tutors, institutes, and course creators featuring curriculum breakdowns, batch schedules, and student enquiries.',
    highlights: ['Course & batch pages', 'Lead capture forms', 'Clean reading experience'],
    iconName: 'GraduationCap',
  },
  {
    id: 'custom-web-apps',
    title: 'Custom Web Applications',
    category: 'Custom Web Application',
    description:
      'Interactive dashboards, booking portals, and tailored web software built with modern frontend and backend architectures.',
    highlights: ['Tailored workflows', 'API & database integration', 'Scalable codebase'],
    iconName: 'Code2',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    category: 'Website Redesign',
    description:
      'Transform outdated, slow, or non-responsive websites into modern, fast, mobile-first experiences without losing your brand identity.',
    highlights: ['Modern visual refresh', 'Speed & Core Web Vitals', 'Mobile usability fix'],
    iconName: 'RefreshCw',
  },
  {
    id: 'responsive-ui-ux',
    title: 'Responsive UI/UX Development',
    category: 'Responsive UI/UX Development',
    description:
      'Pixel-accurate interfaces engineered for Android, iPhone, tablets, and desktops with accessible navigation and smooth interactions.',
    highlights: ['Mobile-first layouts', 'Accessible components', 'Micro-interactions'],
    iconName: 'Smartphone',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'restaurant-concept',
    title: 'Kesar & Flame — Modern Bistro',
    category: 'Restaurant',
    enquiryCategory: 'Restaurant & Hotel Website',
    tagline: 'Interactive dining menu & instant table reservation experience',
    description:
      'Concept project demonstrating a modern hospitality website with categorized dishes, dietary filters, chef specials, and a quick reservation request flow.',
    accentFrom: '#f59e0b',
    accentTo: '#ef4444',
    features: ['Filterable Menu', 'Table Booking UI', 'Mobile-First Layout'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'ecommerce-concept',
    title: 'Vastra Studio — Fashion Storefront',
    category: 'E-commerce',
    enquiryCategory: 'E-commerce Store',
    tagline: 'Minimalist apparel storefront with live cart & size selection',
    description:
      'Concept project showcasing an online clothing brand with category filtering, size selection, instant cart drawer updates, and clean checkout summary.',
    accentFrom: '#ec4899',
    accentTo: '#8b5cf6',
    features: ['Size & Variant Picker', 'Live Cart Counter', 'Clean Product Grid'],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'education-concept',
    title: 'ApexPrep — Learning Platform',
    category: 'Education',
    enquiryCategory: 'Educational & Coaching Website',
    tagline: 'Structured course catalog & interactive curriculum viewer',
    description:
      'Concept project designed for coaching institutes and online educators, featuring module breakdowns, batch timings, and a streamlined admission enquiry flow.',
    accentFrom: '#3b82f6',
    accentTo: '#06b6d4',
    features: ['Curriculum Accordion', 'Batch Schedule', 'Enquiry Capture'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'business-concept',
    title: 'VertexAdvisory — Corporate Landing',
    category: 'Business',
    enquiryCategory: 'Business Website',
    tagline: 'High-trust B2B landing page built for ad campaign conversions',
    description:
      'Concept project demonstrating a crisp corporate service website optimized for Google Ads traffic with clear value propositions and direct consultation booking.',
    accentFrom: '#2563eb',
    accentTo: '#6366f1',
    features: ['Ad-Ready Hero', 'Service Breakdown', 'Lead Form Flow'],
    techStack: ['Vite', 'React', 'Framer Motion'],
  },
  {
    id: 'chat-concept',
    title: 'PulseChat — Real-Time Messaging UI',
    category: 'Real-time App',
    enquiryCategory: 'Custom Web Application',
    tagline: 'Low-latency team messaging interface with live channel switching',
    description:
      'Concept project illustrating a responsive web application interface with instant message composition, channel switching, and online presence indicators.',
    accentFrom: '#10b981',
    accentTo: '#3b82f6',
    features: ['Live Message Input', 'Channel Switcher', 'Responsive Sidebar'],
    techStack: ['React', 'TypeScript', 'WebSockets Ready'],
  },
  {
    id: 'portfolio-concept',
    title: 'Aarav Mehta — Creative Portfolio',
    category: 'Portfolio',
    enquiryCategory: 'Personal Portfolio',
    tagline: 'Editorial personal brand website for independent professionals',
    description:
      'Concept project showcasing a clean, typographic portfolio layout with filterable case studies, skill highlights, and direct client contact.',
    accentFrom: '#8b5cf6',
    accentTo: '#3b82f6',
    features: ['Work Filter Tabs', 'Minimalist Typography', 'Fast Navigation'],
    techStack: ['React', 'Framer Motion', 'Tailwind CSS'],
  },
  {
    id: 'saas-concept',
    title: 'MetricFlow — SaaS Analytics Dashboard',
    category: 'SaaS',
    enquiryCategory: 'Custom Web Application',
    tagline: 'Interactive executive dashboard with timeframe & metric controls',
    description:
      'Concept project demonstrating a modern SaaS web application interface with interactive timeframe toggles, KPI cards, and clean data visualization.',
    accentFrom: '#38bdf8',
    accentTo: '#818cf8',
    features: ['Timeframe Switcher', 'Interactive Charts', 'Dark Glass UI'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceLabel: '₹2,999',
    priceValue: '2,999',
    description: 'Ideal for local businesses, freelancers, and startups launching their first online presence.',
    features: [
      'Single-page website',
      'Responsive design (mobile, tablet & desktop)',
      'Contact information & direct enquiry link',
      'Basic SEO setup',
      'Modern user interface',
    ],
    ctaLabel: 'Choose Starter — ₹2,999',
  },
  {
    id: 'business',
    name: 'Business',
    priceLabel: '₹4,999',
    priceValue: '4,999',
    badge: 'Most Popular',
    recommended: true,
    description: 'Built for growing businesses that need multiple pages, lead capture forms, and polished motion.',
    features: [
      'Up to five pages',
      'Responsive design (mobile, tablet & desktop)',
      'Functional contact & enquiry form',
      'Custom animations',
      'Basic SEO setup',
      'Social media integration',
    ],
    ctaLabel: 'Choose Business — ₹4,999',
  },
  {
    id: 'premium',
    name: 'Premium',
    priceLabel: 'Starting at ₹9,999',
    priceValue: '9,999+',
    description: 'Tailored web applications and bespoke websites with custom UI/UX and backend integrations.',
    features: [
      'Custom website development',
      'Advanced animations & micro-interactions',
      'Custom UI/UX design',
      'Backend integration where agreed',
      'Database integration where agreed',
      'Advanced functionality based on requirements',
    ],
    ctaLabel: 'Choose Premium — ₹9,999+',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Share your requirements.',
    description:
      'Fill out the quick project enquiry form with your business details, goals, and preferred package.',
    detail: 'Takes under 2 minutes — no technical jargon required.',
  },
  {
    stepNumber: '02',
    title: 'Discuss the design, features and pricing.',
    description:
      'We review your requirements together, align on layout, features, timeline, and confirm exact transparent pricing.',
    detail: 'Clear scope agreed upfront before any work begins.',
  },
  {
    stepNumber: '03',
    title: 'Develop and review your website.',
    description:
      'Your website is built with modern, fast technologies and shared via a live preview link for your feedback.',
    detail: 'Test on your phone and desktop before final approval.',
  },
  {
    stepNumber: '04',
    title: 'Launch your website.',
    description:
      'Once approved, we deploy your website live, verify mobile responsiveness, SEO tags, and enquiry forms.',
    detail: 'Ready to share with customers and run ads.',
  },
];

export const TRUST_POINTS: TrustPoint[] = [
  {
    title: 'Affordable pricing',
    description: 'Clear packages starting at ₹2,999 so small and growing businesses can get a premium website without agency bloat.',
    iconName: 'BadgeIndianRupee',
  },
  {
    title: 'Custom-built websites',
    description: 'Every website is crafted around your business goals, content, and brand — not a cluttered cookie-cutter template.',
    iconName: 'Layers',
  },
  {
    title: 'Mobile-first development',
    description: 'Designed and tested for Android phones, iPhones, tablets, and desktops where most of your customers browse.',
    iconName: 'Smartphone',
  },
  {
    title: 'Transparent communication',
    description: 'Clear timelines, honest scope discussions, and upfront pricing with zero hidden fees or surprise charges.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Modern technologies',
    description: 'Built with React, TypeScript, and modern web standards for reliability, security, and long-term maintainability.',
    iconName: 'Cpu',
  },
  {
    title: 'Performance-focused development',
    description: 'Clean code, optimized assets, and fast initial page loads to maximize Google Ads quality and visitor conversions.',
    iconName: 'Gauge',
  },
  {
    title: 'Direct communication with the developer',
    description: 'You talk directly with the person designing and building your website — no middlemen or account managers.',
    iconName: 'User',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'Our Starter single-page website is ₹2,999, our Business multi-page website (up to 5 pages) is ₹4,999, and Premium custom websites or web applications start at ₹9,999 depending on features. Domain registration, hosting, ongoing maintenance, and additional custom functionality may cost extra and are discussed transparently before starting.',
  },
  {
    question: 'How long does development take?',
    answer:
      'A Starter single-page website typically takes 3–5 business days once your content and requirements are finalized. Business websites usually take 5–10 business days, while Premium custom projects depend on the agreed feature scope.',
  },
  {
    question: 'Do I need to purchase a domain?',
    answer:
      'Yes, a custom domain name (such as yourbusiness.com or yourbusiness.in) and hosting are separate from development packages. If you do not already own a domain, we can guide you step-by-step on purchasing one in your own name so you retain 100% ownership.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. We can modernize your existing website with a fresh design, faster loading speeds, better mobile responsiveness, and clearer call-to-action sections while preserving your existing domain and core brand identity.',
  },
  {
    question: 'Will my website work on mobile devices?',
    answer:
      'Absolutely. Every website we build follows a mobile-first approach and is tested across Android devices, iPhones, tablets, and desktop screens to ensure smooth navigation, readable typography, and zero horizontal scrolling.',
  },
  {
    question: 'Can I request custom features?',
    answer:
      'Yes. Whether you need booking enquiries, custom interactive calculators, backend APIs, or database integrations, you can mention your requirements in the enquiry form and we will include them in a tailored Premium scope.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Payments are structured transparently in milestones—typically an initial deposit to begin development after scope approval, and the remaining balance upon preview review before final launch. Exact terms are confirmed clearly before starting.',
  },
  {
    question: 'Do you provide maintenance?',
    answer:
      'Yes. Basic post-launch support is included to ensure a smooth launch, and ongoing maintenance, content updates, or feature additions can be arranged separately based on your needs.',
  },
];
