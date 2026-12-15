import { SITE } from '../../data/site';

export interface HomeMetric {
  target?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  staticText?: string;
  label: string;
  accent: 'ink' | 'cobalt';
}

export interface ProductSlideItem {
  id: string;
  kicker: string;
  badgeType: 'link' | 'pill';
  badgeLabel: string;
  badgeHref?: string;
  icon: string;
  iconBg: 'white' | 'black';
  title: string;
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
  id: 'mobile' | 'web' | 'uiux' | 'software' | 'robotics-ai';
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
      'Jaitraya TechnoLabs LLP builds custom software, mobile and web applications, embedded robotics, and AI & EdTech platforms including Mulyankan AI and MIRA Workstation.',
    canonicalPath: '/'
  },

  hero: {
    eyebrow: 'Idea · Intelligence · Impact',
    titleLead: 'Technology that turns ideas into',
    titleMuted: 'real impact.',
    subtitle:
      'Jaitraya TechnoLabs LLP builds custom software, mobile and web applications, embedded robotics, and AI & EdTech solutions for institutions and growing organizations. We work alongside you to shape, build, and refine systems that move your work forward.',
    primaryCta: { label: 'Explore Platforms', scrollTo: 'products-showcase' },
    secondaryCta: { label: 'About Us', to: '/about' },
    railLabel: 'Platforms',
    railLinks: [
      { label: 'Mulyankan AI', scrollTo: 'products-showcase' },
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
      kicker: 'Student & Faculty Insights',
      badgeType: 'link',
      badgeLabel: SITE.mulyankanDisplayHost,
      badgeHref: SITE.mulyankanUrl,
      icon: SITE.logos.mulyankanIcon,
      iconBg: 'white',
      title: 'Mulyankan AI',
      subtitle: 'Descriptive Assessment & Academic Insights Platform',
      description:
        'Turns descriptive answer sheets into clear, actionable insights for students and faculty. Reveals question-level concept gaps, rubric parity, and cohort trends while leaving final academic moderation firmly with educators.',
      metrics: [
        { staticText: '1 Lakh+', label: 'Pages Evaluated', accent: 'ink' },
        { target: 80, decimals: 0, suffix: '+', label: 'Subjects Evaluated', accent: 'cobalt' },
        { target: 100, decimals: 0, suffix: '%', label: 'Student Insights', accent: 'ink' }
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
      id: 'mira',
      kicker: 'Offline Research Appliance',
      badgeType: 'pill',
      badgeLabel: '100% Offline',
      icon: SITE.logos.miraIcon,
      iconBg: 'black',
      title: 'MIRA Workstation',
      subtitle: 'Multimodal Institutional Research Appliance',
      description:
        'Self-contained offline workstation built for research labs and confidential archives. Searches papers, technical schematics, and recorded talks locally so sensitive knowledge never leaves your campus.',
      metrics: [
        { target: 100, decimals: 0, suffix: '%', label: 'Offline Privacy', accent: 'ink' },
        { target: 150, decimals: 0, prefix: '< ', suffix: ' ms', label: 'Local Vector Search', accent: 'cobalt' },
        { staticText: 'Tri-Modal', label: 'Docs · Visuals · Audio', accent: 'ink' }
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
      domainTag: 'Private Research Enclave'
    }
  ] as ProductSlideItem[],

  servicesIntro: {
    kicker: 'What We Do',
    title: 'Our Services & Core Practice',
    description:
      'We build custom software, mobile and web applications, thoughtful UI/UX systems, hardware robotics, and practical LLM & AI platforms tailored cleanly around how your team actually works.',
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
      id: 'robotics-ai',
      title: 'AI, LLMs & Robotics',
      description:
        'Custom LLM assistants, computer vision OCR, embedded robotics, and digital learning tools simple for teams and educators to run.',
      ctaLabel: 'Explore AI & Hardware',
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
          'We bring clean software architecture, modern stacks, embedded hardware, and AI where it genuinely adds speed and accuracy.'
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
