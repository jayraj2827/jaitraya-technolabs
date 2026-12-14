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
    title: 'Products — Jaitraya TechnoLabs | Mulyankan AI, MIRA & Business Platforms',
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
      { label: '01 · Mulyankan AI', href: '#mulyankan-deep-dive' },
      { label: '02 · MIRA Workstation', href: '#mira-deep-dive' },
      { label: '03 · Business Platforms', href: '#configurable-platforms' }
    ],
    railRightText: 'Tailored to Go Live Faster'
  },

  mulyankan: {
    id: 'mulyankan-deep-dive',
    badge: 'Academic Assessment',
    icon: SITE.logos.mulyankanIcon,
    name: 'Mulyankan',
    nameAccent: 'AI',
    tagline: 'Descriptive Examination Evaluation Platform',
    description:
      'Built for universities, colleges, and examination boards. Mulyankan AI reads handwritten scripts, maps student answers to your marking rubric, and lets professors review and finalize scores in one place.',
    highlights: [
      {
        title: 'Handwriting & Diagram OCR',
        desc: 'Reads cursive answer scripts, equations, and drawn diagrams clearly'
      },
      {
        title: 'Rubric Step-Scoring',
        desc: 'Matches answers fairly against your institutional marking scheme'
      },
      {
        title: 'Faculty Moderation',
        desc: 'Professors stay in full control with easy review and override logs'
      }
    ],
    metrics: [
      { value: '94.8%', label: 'Rubric Parity with Faculty', cobalt: false },
      { value: '4.2×', label: 'Grading Turnaround Speed', cobalt: true },
      { value: '100%', label: 'Campus Data Isolation', cobalt: false }
    ],
    specs: [
      { key: 'Hosting', val: 'Private Institutional Environment' },
      { key: 'Supported Input', val: 'Scripts, Equations, Diagrams' }
    ]
  },

  mira: {
    id: 'mira-deep-dive',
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
      inquiryType: 'custom_software'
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
      inquiryType: 'edtech'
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
      inquiryType: 'custom_software'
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
