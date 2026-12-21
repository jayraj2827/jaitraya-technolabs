import { SITE } from '../../data/site';

export interface ConfigurableProduct {
  id: string;
  tag: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  imagePosition: 'right' | 'left';
  inquiryType: string;
}

export const PRODUCTS_DATA = {
  meta: {
    title: 'Products — Jaitraya TechnoLabs LLP | Mulyankan AI, MIRA & Business Platforms',
    description:
      'Flagship AI platforms (Mulyankan AI & MIRA Workstation) alongside configurable enterprise solutions including E-commerce, Learning Management System (LMS), and Point of Sale (POS).',
    canonicalPath: '/products'
  },

  hero: {
    eyebrow: 'Ready-Made, Made-To-Order · Our Platforms',
    titleLead: 'Ready platforms tailored to make',
    titleMuted: 'institutional work simpler.',
    subtitle:
      'From flagship AI systems (Mulyankan AI & MIRA Workstation) to configurable E-commerce, LMS, and Point of Sale platforms customized for your business.',
    railLabel: 'Systems',
    railLinks: [
      { label: '01 · Mulyankan AI', scrollTo: 'mulyankan' },
      { label: '02 · MIRA Workstation', scrollTo: 'mira' },
      { label: '03 · Business Platforms', scrollTo: 'platforms' }
    ],
    railRightText: 'Tailored to Go Live Faster'
  },

  mulyankan: {
    id: 'mulyankan',
    badge: 'Live Platform · Student & Faculty Insights',
    icon: SITE.logos.mulyankanIcon,
    name: 'Mulyankan',
    nameAccent: 'AI',
    tagline: 'Live Automated Assessment & Academic Insights Platform',
    description:
      'Live in production at mulyankanai.in for universities, colleges, Controllers of Examination, and coaching academies. Converts handwritten descriptive answer sheets into question-wise student learning insights and faculty cohort analytics—backed by 1 Lakh+ evaluated pages and 5,000+ answer sheets across 120+ subjects.',
    highlights: [
      {
        title: 'Student Learning Insights & Scorecards',
        desc: '100% student insights with question-wise breakdowns, visual performance bars, and actionable concept feedback'
      },
      {
        title: 'Faculty Moderation & Academic Analytics',
        desc: '1-click approvals, manual score overrides, 95.6% grading consistency, and role-based COE & department workflows'
      },
      {
        title: 'Multilingual Script OCR & Zero Training Guarantee',
        desc: '95.0% OCR accuracy across 10+ languages (93.3%) with native Google Drive export—student scripts never train AI models'
      }
    ],
    metrics: [
      { value: '1 Lakh+', label: 'Pages Evaluated · 5,000+ Answer Sheets', cobalt: false },
      { value: '120+', label: 'Subjects · 100% Student Insights', cobalt: true },
      { value: '95.6%', label: 'Consistency · 95.0% OCR Accuracy', cobalt: false }
    ],
    specs: [
      { key: 'Languages & Export', val: '10+ Languages (93.3%) · Google Drive Export' },
      { key: 'Data Privacy', val: 'Role-Based Access · Zero AI Model Training' },
      { key: 'Live Portals', val: 'Universities, Departments, Faculty & Educators' }
    ]
  },

  mira: {
    id: 'mira',
    badge: 'Offline Research Appliance',
    icon: SITE.logos.miraIcon,
    name: 'MIRA',
    nameAccent: 'Workstation',
    tagline: 'Multimodal Institutional Research Appliance',
    description:
      'Self-contained offline workstation built for scientific labs and confidential archives. Indexes papers, engineering drawings, and recorded talks locally so private institutional work never leaves your building.',
    highlights: [
      {
        title: 'Runs 100% Offline',
        desc: 'Zero internet calls, zero external APIs, zero data leaves your network'
      },
      {
        title: 'Fast Local Search',
        desc: 'Embedded FAISS & ChromaDB semantic search with exact citations'
      },
      {
        title: 'Docs, Diagrams & Audio',
        desc: 'Unified search across research PDFs, schematics, and lecture audio'
      }
    ],
    metrics: [
      { value: '100%', label: 'Offline Data Privacy', cobalt: false },
      { value: '< 150 ms', label: 'Local Semantic Retrieval', cobalt: true },
      { value: 'Tri-Modal', label: 'PDF · CAD · Audio Archive', cobalt: false }
    ],
    specs: [
      { key: 'Hosting', val: 'On-Premise Workstation' },
      { key: 'Supported Input', val: 'PDF, DOCX, Schematics, Audio' }
    ]
  },

  configurableIntro: {
    kicker: 'Ready-Made, Made-To-Order',
    titleLead: 'Our',
    titleAccent: 'Products',
    subtitle: 'Configurable platforms we tailor to your business, so you go live faster.'
  },

  configurableProducts: [
    {
      id: 'ecommerce-solution',
      tag: 'B2B & B2C Commerce',
      title: 'E-commerce Solution',
      description:
        'We help businesses grow their reach and revenue with customised e-commerce and m-commerce platforms for both B2B and B2C.',
      features: [
        'Online store presence',
        'B2B and B2C marketplaces',
        'Multi-vendor registration',
        'Tailor-made for every business'
      ],
      image: '/assets/images/products/ecommerce-platform.png',
      imageAlt: 'E-commerce Solution',
      imagePosition: 'right',
      inquiryType: 'ecommerce'
    },
    {
      id: 'lms-solution',
      tag: 'Education & Training',
      title: 'Learning Management System',
      description:
        'A simple, secure, and fully integrated system for educators, administrators, and learners to create personalised learning environments.',
      features: [
        'Resource management',
        'Class management',
        'Attendance management',
        'Quiz management'
      ],
      image: '/assets/images/products/lms-platform.png',
      imageAlt: 'Learning Management System',
      imagePosition: 'left',
      inquiryType: 'lms'
    },
    {
      id: 'pos-solution',
      tag: 'Retail & Billing',
      title: 'Point of Sale',
      description:
        'A paper-free point-of-sale system to manage inventory, sales, and customers in one place, with easy setup for any size of business.',
      features: [
        'Micro, small and medium stores',
        'Retail stores',
        'Department stores',
        'Restaurants'
      ],
      image: '/assets/images/products/pos-platform.png',
      imageAlt: 'Point of Sale',
      imagePosition: 'right',
      inquiryType: 'pos'
    }
  ] as ConfigurableProduct[],

  ctaBand: {
    kicker: 'Get Started',
    titleLead: 'Want a platform tailored to',
    titleAccent: 'your organization?',
    primaryLabel: 'Contact Engineering',
    primaryTo: '/contact?product=mulyankan-pilot',
    secondaryLabel: 'Visit mulyankanai.in',
    secondaryHref: SITE.mulyankanUrl
  }
};
