import { SITE } from '../../data/site';

export interface HomeMetric {
  target?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  staticText?: string;
  label: string;
  sublabel: string;
  accent: 'ink' | 'cobalt';
}

export interface ProductSlideItem {
  id: string;
  index: string;
  shortName: string;
  statusLabel: string;
  statusTone: 'live' | 'dev' | 'appliance';
  kicker: string;
  badgeType: 'link' | 'pill';
  badgeLabel: string;
  badgeHref?: string;
  icon: string;
  iconBg: 'white' | 'black';
  title: string;
  titleAccent?: string;
  subtitle: string;
  description: string;
  metrics: HomeMetric[];
  primaryCta: {
    label: string;
    href?: string;
    to?: string;
    external?: boolean;
  };
  secondaryCta: {
    label: string;
    to: string;
    scrollTo?: string;
  };
  domainTag: string;
}

export interface HomeServiceItem {
  id: 'mobile' | 'web' | 'uiux' | 'software' | 'applied-ai';
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
  scrollTo?: string;
}

export const HOME_DATA = {
  meta: {
    title: 'Jaitraya TechnoLabs LLP — Technology That Turns Ideas Into Real Impact',
    description:
      'Jaitraya TechnoLabs LLP builds custom software, mobile and web apps, and AI & EdTech platforms like Mulyankan AI, Examveriq, and MIRA Workstation.',
    canonicalPath: '/'
  },

  hero: {
    eyebrow: 'Idea · Intelligence · Impact',
    titleLead: 'Technology that turns ideas into',
    titleMuted: 'real impact.',
    subtitle:
      'Jaitraya TechnoLabs LLP builds custom software, mobile and web applications, and AI & EdTech solutions for institutions and growing organizations. We work alongside you to shape, build, and refine systems that move your work forward.',
    primaryCta: { label: 'Explore Platforms', scrollTo: 'products-showcase' },
    secondaryCta: { label: 'About Us', to: '/about' },
    railLabel: 'Platforms',
    railLinks: [
      { label: 'Mulyankan AI', scrollTo: 'products-showcase' },
      { label: 'Examveriq', to: '/products', scrollTo: 'examveriq' },
      { label: 'MIRA Workstation', to: '/products', scrollTo: 'mira' },
      { label: 'Services', scrollTo: 'core-disciplines' }
    ],
    railRightText: 'Gujarat, India · LLP'
  },

  sectors: [
    'Education',
    'Retail',
    'Healthcare',
    'Finance',
    'Travel',
    'Logistics'
  ],

  showcaseIntro: {
    title: 'Flagship Platforms',
    subtitle:
      'In-house platforms built to simplify evaluation, automate heavy workflows, and keep institutional data completely under your control.'
  },

  slides: [
    {
      id: 'mulyankan',
      index: '01',
      shortName: 'Mulyankan AI',
      statusLabel: 'Live Platform',
      statusTone: 'live',
      kicker: '',
      badgeType: 'link',
      badgeLabel: SITE.mulyankanDisplayHost,
      badgeHref: SITE.mulyankanUrl,
      icon: SITE.logos.mulyankanIcon,
      iconBg: 'black',
      title: 'Mulyankan',
      titleAccent: 'AI',
      subtitle: 'Live Automated Assessment & Academic Insights Platform',
      description:
        'Live in production for universities, colleges, and coaching institutes. Digitize handwritten answer scripts across 10+ languages, deliver question-level insights for students and cohort analytics for faculty, and keep final grading authority in educator hands.',
      metrics: [
        { staticText: '1 Lakh+', label: 'Pages Evaluated', sublabel: '5,000+ answer sheets', accent: 'ink' },
        { target: 120, decimals: 0, suffix: '+', label: 'Subjects Evaluated', sublabel: '100% student insights', accent: 'cobalt' },
        { target: 95.6, decimals: 1, suffix: '%', label: 'Consistency', sublabel: '95.0% OCR accuracy', accent: 'ink' }
      ],
      primaryCta: {
        label: `Launch Portal (${SITE.mulyankanDisplayHost})`,
        href: SITE.mulyankanUrl,
        external: true
      },
      secondaryCta: {
        label: 'Specifications',
        to: '/products',
        scrollTo: 'mulyankan'
      },
      domainTag: 'Higher Education'
    },
    {
      id: 'examveriq',
      index: '02',
      shortName: 'Examveriq',
      statusLabel: 'Partnered Platform',
      statusTone: 'appliance',
      kicker: 'Intelligence in Every Assessment',
      badgeType: 'pill',
      badgeLabel: 'Local AI Lifecycle',
      icon: SITE.logos.examveriqIcon,
      iconBg: 'white',
      title: 'Examveriq',
      subtitle: 'Unified Examination Lifecycle & Local AI Platform',
      description:
        'AI-enabled examination platform covering syllabus-aligned paper generation using local AI, structured exam delivery, objective & descriptive evaluation, and academic reporting—keeping faculty in control from draft to published results.',
      metrics: [
        { target: 6, decimals: 0, suffix: ' Stages', label: 'Prepare to Publish', sublabel: 'Structured exam workflow', accent: 'ink' },
        { staticText: 'Local AI', label: 'Zero External API Keys', sublabel: 'Private institutional execution', accent: 'cobalt' },
        { target: 3, decimals: 0, suffix: '+ Languages', label: 'EN · HI · GU Drafts', sublabel: 'Multilingual paper creation', accent: 'ink' }
      ],
      primaryCta: {
        label: 'Request Examveriq Demo',
        to: '/contact?product=examveriq'
      },
      secondaryCta: {
        label: 'Specifications',
        to: '/products',
        scrollTo: 'examveriq'
      },
      domainTag: 'Institutions & Educators'
    },
    {
      id: 'mira',
      index: '03',
      shortName: 'MIRA Workstation',
      statusLabel: 'Offline Appliance',
      statusTone: 'appliance',
      kicker: 'Offline Research Appliance',
      badgeType: 'pill',
      badgeLabel: '100% Offline',
      icon: SITE.logos.miraIcon,
      iconBg: 'black',
      title: 'MIRA Workstation',
      subtitle: 'Private Institutional Research Appliance',
      description:
        'Self-contained offline workstation built for research institutes, universities, and organizations with confidential archives. Search papers, technical schematics, and recorded talks locally so private knowledge never leaves your premises.',
      metrics: [
        { target: 100, decimals: 0, suffix: '%', label: 'Offline Privacy', sublabel: 'Zero cloud or external API calls', accent: 'ink' },
        { staticText: 'Institutions', label: 'Research & Universities', sublabel: 'Built for labs & academic teams', accent: 'cobalt' },
        { staticText: 'Any Org', label: 'Private Archives', sublabel: 'Confidential internal knowledge', accent: 'ink' }
      ],
      primaryCta: {
        label: 'Request Workstation Pilot',
        to: '/contact?product=mira'
      },
      secondaryCta: {
        label: 'Specifications',
        to: '/products',
        scrollTo: 'mira'
      },
      domainTag: 'Research & Private Archives'
    }
  ] as ProductSlideItem[],

  servicesIntro: {
    kicker: 'What We Do',
    title: 'Our Services & Core Practice',
    description:
      'We build custom software, mobile and web applications, thoughtful UI/UX systems, and practical LLM & AI platforms tailored cleanly around how your team actually works.',
    ctaLabel: 'Explore All Solutions',
    ctaTo: '/solutions'
  },

  services: [
    {
      id: 'mobile',
      title: 'Mobile App Development',
      description:
        'User-centric Android, iOS, and Flutter applications built for smooth performance, field reliability, and high user engagement.',
      ctaLabel: 'View Details',
      to: '/solutions',
      scrollTo: 'software'
    },
    {
      id: 'web',
      title: 'Web Development',
      description:
        'Fast, secure, and responsive websites and web applications—from product portals to scalable enterprise backends.',
      ctaLabel: 'View Details',
      to: '/solutions',
      scrollTo: 'software'
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      description:
        'Clear, consistent interfaces grounded in user research, clickable prototypes before code is written, and cohesive brand identity.',
      ctaLabel: 'View Details',
      to: '/solutions',
      scrollTo: 'software'
    },
    {
      id: 'software',
      title: 'Software Development',
      description:
        'Custom business software, ERPs, APIs, and workflow automation tuned around how your organization actually operates.',
      ctaLabel: 'Explore Software',
      to: '/solutions',
      scrollTo: 'software'
    },
    {
      id: 'applied-ai',
      title: 'Applied AI & EdTech',
      description:
        'Custom LLM assistants, computer vision OCR, document intelligence, and digital learning tools built for teams and educators to run easily.',
      ctaLabel: 'Explore Applied AI',
      to: '/solutions',
      scrollTo: 'applied-ai'
    }
  ] satisfies HomeServiceItem[],

  serviceCtaCard: {
    kicker: 'Direct Consultation',
    title: 'Have an idea?',
    description:
      'Tell us what you want to build and our engineering team will help you shape a clear, practical roadmap.',
    ctaLabel: "Let's talk",
    to: '/contact'
  },

  howWeWork: {
    kicker: 'Why Jaitraya',
    title: 'How We Work',
    summary:
      'Every platform and custom project follows one disciplined progression from concept to lasting, measurable value.',
    steps: [
      {
        num: '01',
        kicker: 'Idea',
        title: 'We start with your idea',
        description:
          'Every engagement begins by understanding your goals, users, and constraints, so we build the right thing before we build it right.'
      },
      {
        num: '02',
        kicker: 'Intelligence',
        title: 'Smart, modern engineering',
        description:
          'We bring clean software architecture, modern stacks, and practical AI where it genuinely adds speed and accuracy.'
      },
      {
        num: '03',
        kicker: 'Impact',
        title: 'Outcomes you can measure',
        description:
          'We stay alongside your team after launch, refining the system with real feedback so it keeps delivering measurable value.'
      }
    ]
  },

  collaboration: {
    kicker: 'Strategic Collaboration',
    meta: 'Gujarat, India · Institutional Alliance',
    title: 'Collaborating with CMXCIX TechnoLabs LLP',
    description:
      'Jaitraya TechnoLabs LLP partners with CMXCIX TechnoLabs LLP across responsible artificial intelligence strategy, applied system engineering, and institutional advisory.',
    ctaLabel: 'Visit CMXCIX TechnoLabs',
    pillars: [
      { title: 'Venture House', subtitle: 'Ecosystem' },
      { title: 'Applied AI', subtitle: 'Research' },
      { title: 'Advisory', subtitle: 'Governance' }
    ]
  }
};
