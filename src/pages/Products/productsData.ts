import { SITE } from '../../data/site';

export type FeatureIconKey =
  | 'insights'
  | 'moderation'
  | 'analytics'
  | 'ocr'
  | 'document'
  | 'bank'
  | 'clipboard'
  | 'users'
  | 'offline'
  | 'search'
  | 'layers'
  | 'shield';

export type ProductStatusTone = 'live' | 'dev' | 'appliance';

export interface ProductHighlight {
  icon: FeatureIconKey;
  title: string;
  desc: string;
}

export interface ProductLedgerItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface FlagshipProductData {
  id: string;
  index: string;
  statusLabel: string;
  statusTone: ProductStatusTone;
  category: string;
  icon: string;
  iconSurface: 'dark-squircle' | 'light-tile';
  name: string;
  nameAccent: string;
  tagline: string;
  description: string;
  notice?: string;
  ledger: ProductLedgerItem[];
  highlights: ProductHighlight[];
  specs: ProductSpecRow[];
  primaryCta: {
    label: string;
    href?: string;
    to?: string;
    external?: boolean;
  };
  secondaryCta?: {
    label: string;
    to: string;
  };
}

export interface ConfigurableProduct {
  id: string;
  index: string;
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
    title: 'Products — Jaitraya TechnoLabs LLP | Mulyankan AI, Examveriq, MIRA & Business Platforms',
    description:
      'Explore Mulyankan AI, Examveriq, and MIRA Workstation alongside configurable E-commerce, Learning Management System (LMS), and Point of Sale platforms.',
    canonicalPath: '/products'
  },

  hero: {
    eyebrow: 'Ready-Made, Made-To-Order · Our Platforms',
    titleLead: 'Ready platforms tailored to make',
    titleMuted: 'institutional work simpler.',
    subtitle:
      'From flagship AI systems (Mulyankan AI, Examveriq & MIRA Workstation) to configurable E-commerce, LMS, and Point of Sale platforms customized for your business.',
    railLabel: 'Systems',
    railLinks: [
      { label: 'Mulyankan AI', scrollTo: 'mulyankan' },
      { label: 'Examveriq', scrollTo: 'examveriq' },
      { label: 'MIRA Workstation', scrollTo: 'mira' },
      { label: 'Business Platforms', scrollTo: 'platforms' }
    ],
    railRightText: 'Tailored to Go Live Faster'
  },

  indexBar: [
    { index: '01', name: 'Mulyankan AI', meta: 'Live Platform', tone: 'live' as const, href: '#mulyankan' },
    { index: '02', name: 'Examveriq', meta: 'Partnered Platform', tone: 'appliance' as const, href: '#examveriq' },
    { index: '03', name: 'MIRA Workstation', meta: 'Offline Appliance', tone: 'appliance' as const, href: '#mira' },
    { index: '04', name: 'Business Platforms', meta: 'E-commerce · LMS · POS', tone: 'neutral' as const, href: '#platforms' }
  ],

  flagships: [
    {
      id: 'mulyankan',
      index: '01',
      statusLabel: 'Live in Production',
      statusTone: 'live',
      category: 'Assessment & Insights',
      icon: SITE.logos.mulyankanIcon,
      iconSurface: 'dark-squircle',
      name: 'Mulyankan',
      nameAccent: 'AI',
      tagline: 'Automated Assessment & Academic Insights Platform',
      description:
        'Built for universities, colleges, and coaching academies. Converts handwritten descriptive answer sheets into clear insights for students and faculty while keeping grading authority with educators.',
      ledger: [
        { value: '1 Lakh+', label: 'Pages Evaluated', sublabel: '5,000+ answer sheets' },
        { value: '120+', label: 'Subjects Covered', sublabel: '100% student insights' },
        { value: '95.6%', label: 'Consistency', sublabel: '95.0% OCR accuracy' }
      ],
      highlights: [
        {
          icon: 'insights',
          title: 'Student Insights',
          desc: 'Clear question-wise feedback highlighting concept gaps and where each student can improve.'
        },
        {
          icon: 'moderation',
          title: 'Faculty Moderation',
          desc: 'One-click approvals, manual score adjustments, and complete educator control in one workspace.'
        },
        {
          icon: 'analytics',
          title: 'Cohort Analytics',
          desc: 'Track class performance, topic mastery, and batch-wide evaluation consistency across subjects.'
        },
        {
          icon: 'ocr',
          title: 'Multilingual OCR',
          desc: '95.0% OCR accuracy across 10+ languages, cursive handwriting, equations, and diagrams.'
        }
      ],
      specs: [
        { label: 'Languages', value: '10+ supported' },
        { label: 'Grading Authority', value: 'Educator-led moderation' },
        { label: 'Portal', value: SITE.mulyankanDisplayHost, href: SITE.mulyankanUrl, external: true }
      ],
      primaryCta: {
        label: `Launch Portal`,
        href: SITE.mulyankanUrl,
        external: true
      },
      secondaryCta: {
        label: 'View Platform Details',
        to: '/mulyankan-ai'
      }
    },
    {
      id: 'examveriq',
      index: '02',
      statusLabel: 'Partnered Platform',
      statusTone: 'appliance',
      category: 'Assessment Platform',
      icon: SITE.logos.examveriqIcon,
      iconSurface: 'light-tile',
      name: 'Examveriq',
      nameAccent: '',
      tagline: 'Intelligence in Every Assessment',
      description:
        'A unified assessment platform designed for students, faculty, and institutions to create question papers, conduct exams, evaluate answers, and share results in one place—keeping faculty in full control of reviews and final marks.',
      ledger: [
        { value: '6 Stages', label: 'Prepare to Publish', sublabel: 'Structured exam workflow' },
        { value: 'Local AI', label: 'Zero External API Keys', sublabel: 'Private institutional execution' },
        { value: '3+ Languages', label: 'EN · HI · GU Drafts', sublabel: 'Multilingual paper creation' }
      ],
      highlights: [
        {
          icon: 'document',
          title: 'Smart Paper Creation',
          desc: 'Draft syllabus-aligned question papers in English, Hindi, and Gujarati for faculty review.'
        },
        {
          icon: 'bank',
          title: 'Question Bank',
          desc: 'Organize reusable questions with configurable marks, difficulty levels, and structured patterns.'
        },
        {
          icon: 'clipboard',
          title: 'Exams & Evaluation',
          desc: 'Run exams and review answers smoothly in one place, keeping final approvals with educators.'
        },
        {
          icon: 'users',
          title: 'Dedicated Access & Reports',
          desc: 'Separate views for students, faculty, and administrators with clear marks and progress reports.'
        }
      ],
      specs: [
        { label: 'Workflow', value: '6 stages (prepare to publish)' },
        { label: 'AI Mode', value: 'Local AI · zero external API keys' },
        { label: 'Languages', value: '3+ (EN · HI · GU drafts)' }
      ],
      primaryCta: {
        label: 'Request Early Walkthrough',
        to: '/contact?product=examveriq'
      }
    },
    {
      id: 'mira',
      index: '03',
      statusLabel: 'Offline Appliance',
      statusTone: 'appliance',
      category: 'Private Research',
      icon: SITE.logos.miraIcon,
      iconSurface: 'dark-squircle',
      name: 'MIRA',
      nameAccent: 'Workstation',
      tagline: 'Private Institutional Research Appliance',
      description:
        'Self-contained offline workstation built for research institutes, universities, and organizations with confidential archives. Search papers, technical schematics, and recorded talks locally so private knowledge never leaves your premises.',
      ledger: [
        { value: '100%', label: 'Offline Privacy', sublabel: 'Zero cloud or external API calls' },
        { value: 'Institutions', label: 'Research & Universities', sublabel: 'Built for labs & academic teams' },
        { value: 'Any Org', label: 'Private Archives', sublabel: 'Confidential internal knowledge' }
      ],
      highlights: [
        {
          icon: 'offline',
          title: 'Runs 100% Offline',
          desc: 'Zero internet calls and zero external APIs so sensitive institutional data never leaves your network.'
        },
        {
          icon: 'search',
          title: 'Fast Local Search',
          desc: 'Quickly search across your local archive and retrieve exact cited passages on campus storage.'
        },
        {
          icon: 'layers',
          title: 'Docs, Diagrams & Audio',
          desc: 'Unified search across research PDFs, technical schematics, and recorded lecture or symposium audio.'
        },
        {
          icon: 'shield',
          title: 'Campus-Contained Privacy',
          desc: 'Keeps private research and confidential archives isolated inside your own local workstation.'
        }
      ],
      specs: [
        { label: 'Deployment', value: 'Standalone local workstation' },
        { label: 'Privacy', value: '100% offline' },
        { label: 'Built For', value: 'Research institutes, universities & orgs' }
      ],
      primaryCta: {
        label: 'Request Workstation Pilot',
        to: '/contact?product=mira'
      },
      secondaryCta: {
        label: 'Explore MIRA Overview',
        to: '/mira'
      }
    }
  ] as FlagshipProductData[],

  configurableIntro: {
    index: '04',
    kicker: 'Ready-Made, Made-To-Order',
    titleLead: 'Configurable Business',
    titleAccent: 'Platforms',
    subtitle: 'Proven software foundations tailored to your brand and workflows, so your organization goes live faster.'
  },

  configurableProducts: [
    {
      id: 'ecommerce-solution',
      index: '01',
      tag: 'B2B & B2C Commerce',
      title: 'E-commerce Solution',
      description:
        'Grow your reach and revenue with customized e-commerce and m-commerce platforms engineered for both B2B and B2C operations.',
      features: [
        'Online store presence',
        'B2B and B2C marketplaces',
        'Multi-vendor registration',
        'Tailor-made for every business'
      ],
      image: '/assets/images/products/ecommerce-platform.png',
      imageAlt: 'E-commerce Solution interface preview',
      imagePosition: 'right',
      inquiryType: 'ecommerce'
    },
    {
      id: 'lms-solution',
      index: '02',
      tag: 'Education & Training',
      title: 'Learning Management System',
      description:
        'A simple, secure, and fully integrated environment for educators, administrators, and learners to run modern digital courses.',
      features: [
        'Resource management',
        'Class management',
        'Attendance management',
        'Quiz management'
      ],
      image: '/assets/images/products/lms-platform.png',
      imageAlt: 'Learning Management System interface preview',
      imagePosition: 'left',
      inquiryType: 'lms'
    },
    {
      id: 'pos-solution',
      index: '03',
      tag: 'Retail & Billing',
      title: 'Point of Sale',
      description:
        'A paper-free point-of-sale system to manage inventory, billing, and customers in one place, built for fast setup across store formats.',
      features: [
        'Micro, small and medium stores',
        'Retail stores',
        'Department stores',
        'Restaurants'
      ],
      image: '/assets/images/products/pos-platform.png',
      imageAlt: 'Point of Sale interface preview',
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
