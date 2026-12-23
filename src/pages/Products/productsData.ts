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
    title: 'Products — Jaitraya TechnoLabs LLP | Mulyankan AI, Examveriq, MIRA & Business Platforms',
    description:
      'Flagship AI platforms (Mulyankan AI, Examveriq, and MIRA Workstation) alongside configurable enterprise solutions including E-commerce, Learning Management System (LMS), and Point of Sale (POS).',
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
      { label: '01 · Mulyankan AI', scrollTo: 'mulyankan' },
      { label: '02 · Examveriq', scrollTo: 'examveriq' },
      { label: '03 · MIRA Workstation', scrollTo: 'mira' },
      { label: '04 · Business Platforms', scrollTo: 'platforms' }
    ],
    railRightText: 'Tailored to Go Live Faster'
  },

  mulyankan: {
    id: 'mulyankan',
    badge: 'Live Platform · Student & Faculty Insights',
    icon: SITE.logos.mulyankanIcon,
    name: 'Mulyankan',
    nameAccent: 'AI',
    tagline: 'Automated Assessment & Academic Insights Platform',
    description:
      'Built for universities, colleges, and coaching academies. Turns handwritten descriptive answer sheets into clear insights for students and faculty—backed by 1 Lakh+ evaluated pages and 5,000+ answer sheets across 120+ subjects.',
    highlights: [
      {
        title: 'Student Insights',
        desc: 'Clear question-wise feedback highlighting concept gaps and where each student can improve.'
      },
      {
        title: 'Faculty Moderation',
        desc: '1-click approvals, easy manual score adjustments, and complete educator control in one place.'
      },
      {
        title: 'Cohort Analytics',
        desc: 'Track class performance, topic mastery, and batch-wide evaluation consistency across subjects.'
      },
      {
        title: 'Multilingual OCR',
        desc: '95.0% OCR accuracy across 10+ languages, cursive handwriting, equations, and diagrams.'
      }
    ],
    metrics: [
      { value: '1 Lakh+', label: 'Pages Evaluated · 5,000+ Answer Sheets', cobalt: false },
      { value: '120+', label: 'Subjects · 100% Student Insights', cobalt: true },
      { value: '95.6%', label: 'Consistency · 95.0% OCR Accuracy', cobalt: false }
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
        desc: 'Zero internet calls and zero external APIs so sensitive institutional data never leaves your network.'
      },
      {
        title: 'Fast Local Search',
        desc: 'Sub-150ms local vector retrieval returning exact cited passages directly on campus storage.'
      },
      {
        title: 'Docs, Diagrams & Audio',
        desc: 'Unified search across research PDFs, technical schematics, and recorded lecture or symposium audio.'
      },
      {
        title: 'Campus-Contained Privacy',
        desc: 'Encrypted local knowledge indices and isolated workstation deployment built for confidential R&D labs.'
      }
    ],
    metrics: [
      { value: '100%', label: 'Offline Data Privacy', cobalt: false },
      { value: '< 150 ms', label: 'Local Semantic Retrieval', cobalt: true },
      { value: 'Tri-Modal', label: 'PDF · CAD · Audio Archive', cobalt: false }
    ]
  },

  examveriq: {
    id: 'examveriq',
    badge: 'Unified Exam Lifecycle · Partnered Platform',
    icon: SITE.logos.examveriqIcon,
    name: 'Examveriq',
    nameAccent: '',
    tagline: 'Intelligence in Every Assessment · Exam Generation, Delivery & Evaluation',
    description:
      'A unified AI-enabled assessment platform for students, faculty, and institutions covering question generation, structured exam delivery, evaluation, and academic reporting. Combines local Ollama RAG inference with strict role-based oversight so faculty control approvals, criteria, and final published marks.',
    highlights: [
      {
        title: 'Local AI Paper Generation',
        desc: 'Generates syllabus-aligned question drafts in English, Hindi, and Gujarati using local Ollama inference.'
      },
      {
        title: 'Question Bank & Blueprints',
        desc: 'Organize reusable question banks with configurable marks, difficulty, and subpart patterns.'
      },
      {
        title: '6-Stage Exam Lifecycle',
        desc: 'Prepare, Generate, Validate, Deliver, Evaluate, and Publish with independent academic review.'
      },
      {
        title: 'Role-Scoped Portals & Reports',
        desc: 'Dedicated access for Students, Faculty, Institution Admins, and Super Admins with marks analytics.'
      }
    ],
    metrics: [
      { value: '6 Stages', label: 'Prepare · Generate · Validate · Deliver · Evaluate · Publish', cobalt: false },
      { value: 'Local Ollama', label: 'On-Premise RAG · No External AI Keys', cobalt: true },
      { value: '4 Portals', label: 'Student · Faculty · Institution Admin · Super Admin', cobalt: false }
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
