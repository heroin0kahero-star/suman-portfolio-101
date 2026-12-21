export type EditionId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface EditionMeta {
  id: EditionId;
  code: string;
  shortLabel: string;
  title: string;
  folio: string;
  // Coordinates on the 3400x2100 virtual walnut desk canvas (center point & angle)
  deskX: number;
  deskY: number;
  deskRotate: number;
  paperSeed: number;
  ambientShift: {
    warmth: string;
    glowX: string;
    glowY: string;
  };
}

export const EDITIONS: EditionMeta[] = [
  {
    id: 1,
    code: 'EDITION 01',
    shortLabel: 'Front Page',
    title: 'THE FRONT PAGE',
    folio: 'VOL. I · NO. 01 · FRONT',
    deskX: 1020,
    deskY: 510,
    deskRotate: -1.4,
    paperSeed: 101,
    ambientShift: { warmth: 'rgba(184, 118, 56, 0.16)', glowX: '28%', glowY: '30%' },
  },
  {
    id: 2,
    code: 'EDITION 02',
    shortLabel: 'The Editor',
    title: 'THE EDITOR',
    folio: 'VOL. I · NO. 02 · PROFILE',
    deskX: 2180,
    deskY: 480,
    deskRotate: 1.5,
    paperSeed: 202,
    ambientShift: { warmth: 'rgba(176, 108, 48, 0.14)', glowX: '50%', glowY: '26%' },
  },
  {
    id: 3,
    code: 'EDITION 03',
    shortLabel: 'The Index',
    title: 'THE INDEX',
    folio: 'VOL. I · NO. 03 · SERVICES',
    deskX: 3340,
    deskY: 520,
    deskRotate: -1.1,
    paperSeed: 303,
    ambientShift: { warmth: 'rgba(162, 98, 44, 0.14)', glowX: '74%', glowY: '32%' },
  },
  {
    id: 4,
    code: 'EDITION 04',
    shortLabel: 'Selected Works',
    title: 'SELECTED WORKS',
    folio: 'VOL. I · NO. 04 · ARCHIVE',
    deskX: 560,
    deskY: 1460,
    deskRotate: 1.2,
    paperSeed: 404,
    ambientShift: { warmth: 'rgba(154, 72, 42, 0.16)', glowX: '24%', glowY: '68%' },
  },
  {
    id: 5,
    code: 'EDITION 05',
    shortLabel: 'Printing Press',
    title: 'THE PRINTING PRESS',
    folio: 'VOL. I · NO. 05 · PROCESS',
    deskX: 1640,
    deskY: 1490,
    deskRotate: -1.5,
    paperSeed: 505,
    ambientShift: { warmth: 'rgba(168, 106, 52, 0.14)', glowX: '48%', glowY: '72%' },
  },
  {
    id: 6,
    code: 'EDITION 06',
    shortLabel: 'Rate Card',
    title: 'THE RATE CARD',
    folio: 'VOL. I · NO. 06 · TARIFFS',
    deskX: 2720,
    deskY: 1450,
    deskRotate: 1.3,
    paperSeed: 606,
    ambientShift: { warmth: 'rgba(182, 122, 58, 0.16)', glowX: '70%', glowY: '68%' },
  },
  {
    id: 7,
    code: 'EDITION 07',
    shortLabel: 'Colophon',
    title: 'THE COLOPHON',
    folio: 'VOL. I · NO. 07 · DISPATCH',
    deskX: 3800,
    deskY: 1480,
    deskRotate: -0.9,
    paperSeed: 707,
    ambientShift: { warmth: 'rgba(148, 88, 44, 0.15)', glowX: '84%', glowY: '70%' },
  },
];

/**
 * Where the "second design" lives. Same domain, sub-path, so the button is a
 * plain full-page navigation. Override with VITE_SECOND_SITE_URL (e.g. the
 * standalone Vercel URL) if the second site is hosted separately.
 */
export const SECOND_SITE_URL: string =
  (import.meta.env.VITE_SECOND_SITE_URL as string | undefined) || '/second/';

export const CONTACT = {
  name: 'Suman',
  location: 'Thalaghattapura, Bangalore, India',
  email: 'sumankd0000@gmail.com',
  emailLink: 'mailto:sumankd0000@gmail.com?subject=Project%20Inquiry',
  whatsappBase: 'https://wa.me/918792009091',
  whatsappGeneral:
    'https://wa.me/918792009091?text=Hi%20Suman%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20a%20website%20for%20my%20business',
  copyright: '© 2026 Suman · Websites, Ads & Social Media for Local Businesses',
};

export const PORTRAITS = {
  main: '/images/portraits/suman-main.jpeg',
  red: '/images/portraits/suman-red.webp',
  stylized3d: '/images/portraits/suman-3d.webp',
};

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
  department: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    title: 'Websites that fit your business',
    description:
      'A custom, mobile-first site built around how customers actually find and choose you, not a template with your logo dropped in.',
    department: 'Design & Engineering',
  },
  {
    num: '02',
    title: 'Found on Google',
    description:
      'Clear page structure, local search basics, and copy that answers the questions customers are already typing.',
    department: 'Local Search',
  },
  {
    num: '03',
    title: 'Ads that bring enquiries',
    description:
      'Google and Meta campaigns set up, measured, and adjusted to turn attention into calls and messages.',
    department: 'Paid Acquisition',
  },
  {
    num: '04',
    title: 'Social media handled',
    description:
      'A steady presence on the platforms your customers already use, without them having to chase every post.',
    department: 'Content & Channels',
  },
  {
    num: '05',
    title: 'Enquiries that land',
    description:
      'Contact forms, WhatsApp, appointment requests, and a simple follow-up flow so good leads do not sit unanswered.',
    department: 'Lead Routing',
  },
];

export interface ClientProject {
  id: 'zenvora' | 'kites' | 'titan';
  num: string;
  name: string;
  category: string;
  year: string;
  url: string;
  description: string;
  tags: string[];
  heroImage: string;
  logoImage?: string;
  clipClass: string;
  tiltDeg: number;
  inkNote: string;
}

export const PROJECTS: ClientProject[] = [
  {
    id: 'zenvora',
    num: 'PROJECT 01',
    name: 'Zenvora Aesthetics',
    category: 'Aesthetic Clinic',
    year: '2026',
    url: 'https://www.zenvoraaesthetics.in/',
    description:
      'A premium aesthetic clinic website I designed and built — clean, soft-neutral skincare and clinic visuals for Zenvora Aesthetics in Indiranagar.',
    tags: ['Aesthetic Clinic', 'Skincare', 'Web Design'],
    heroImage: '/images/projects/zenvora-hero.jpg',
    clipClass: 'torn-clip-a',
    tiltDeg: -1.6,
    inkNote: 'Indiranagar · Live 2026',
  },
  {
    id: 'kites',
    num: 'PROJECT 02',
    name: 'Kites Sports Foundation',
    category: 'Sports Foundation',
    year: '2025',
    url: 'https://www.kitessportsfoundation.in/',
    description:
      'Informational site for a sports foundation: programmes, events and community outreach in a bold, high-energy layout.',
    tags: ['Web Development', 'Sports', 'Non-Profit'],
    heroImage: '/images/projects/kites-hero.png',
    logoImage: '/images/projects/kites-logo.jpeg',
    clipClass: 'torn-clip-b',
    tiltDeg: 1.4,
    inkNote: 'Bengaluru · Live 2025',
  },
  {
    id: 'titan',
    num: 'PROJECT 03',
    name: 'Play 365 Titan FA',
    category: 'Football Academy',
    year: '2025',
    url: 'https://www.play365titanfa.in/',
    description:
      'Web portal for a football academy: news, fixtures and a talent showcase.',
    tags: ['Web Development', 'Football', 'Academy Portal'],
    heroImage: '/images/projects/titan-hero.webp',
    logoImage: '/images/projects/titan-logo.png',
    clipClass: 'torn-clip-c',
    tiltDeg: -1.1,
    inkNote: 'Academy Portal · Live 2025',
  },
];

export interface ProcessStage {
  num: string;
  title: string;
  description: string;
  keywords: string[];
  pressStep: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    num: '01',
    title: 'Brief',
    description: 'We discuss your business goals, audience, and what success looks like.',
    keywords: ['Goals', 'Audience', 'Scope'],
    pressStep: 'Galley Proof',
  },
  {
    num: '02',
    title: 'Design mockup',
    description: 'I share a visual direction before writing a single line of code.',
    keywords: ['Direction', 'Layout', 'Review'],
    pressStep: 'Typesetting',
  },
  {
    num: '03',
    title: 'Build',
    description: 'Fast, responsive development with clean, maintainable code.',
    keywords: ['Responsive', 'Performance', 'Clean code'],
    pressStep: 'Plate Etching',
  },
  {
    num: '04',
    title: 'Launch and support',
    description: 'Go live, then I help you keep the site updated and performing.',
    keywords: ['Go live', 'Handover', 'Support'],
    pressStep: 'First Edition',
  },
  {
    num: '05',
    title: 'Grow',
    description:
      'We improve what the data shows: search, ads, content, and the next round of pages.',
    keywords: ['SEO', 'Content', 'Next round'],
    pressStep: 'Wide Circulation',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
  editionNote: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'landing',
    name: 'LANDING PAGE',
    price: '₹9,999–₹13,999',
    features: [
      'Single-page scope — hero and CTA.',
      'Mobile-responsive layout.',
      'Contact form.',
      'Fast turnaround.',
    ],
    editionNote: 'Compact Notice',
  },
  {
    id: 'starter',
    name: 'STARTER SITE',
    price: '₹15,999–₹19,999',
    features: [
      'Up to 4 pages.',
      'Mobile-responsive layout.',
      'Standard design.',
      'Contact form.',
    ],
    editionNote: 'Local Standard',
  },
  {
    id: 'growth',
    name: 'GROWTH SITE',
    price: '₹29,999–₹39,999',
    features: [
      'Up to 8 pages.',
      'Booking / appointment integration.',
      'Custom design.',
      'Mobile-responsive layout.',
      'Contact form.',
      'Basic CMS.',
    ],
    editionNote: 'Full Spread',
  },
  {
    id: 'custom',
    name: 'CUSTOM BUILD',
    price: '₹50,000 and above',
    features: [
      '10+ pages.',
      'Fully custom design.',
      'CMS + e-commerce / booking as needed.',
      'Industry-specific features.',
      'Mobile-responsive layout.',
      'Contact form.',
    ],
    featured: true,
    editionNote: 'Lead Commission',
  },
];

export function buildPackageWhatsAppUrl(tierName: string, price: string): string {
  const message = `Hi Suman, I saw your portfolio (The Suman Edition) and I'm interested in the ${tierName} package (${price}) for my business.`;
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}
