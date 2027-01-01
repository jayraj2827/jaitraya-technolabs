/**
 * Centralized Site Configuration, Navigation & Feature Flags
 * Single source of truth for brand identity, clean URLs, and toggles.
 */

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface FooterLinkItem {
  label: string;
  to?: string;
  scrollTo?: string;
  href?: string;
  external?: boolean;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  legalName: string;
  tagline: string;
  region: string;
  domain: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  mulyankanUrl: string;
  mulyankanDisplayHost: string;
  cmxcixUrl: string;
  cmxcixDisplayHost: string;
  footerSummary: string;
  copyright: string;
  features: {
    contactComingSoon: boolean;
    showLegalLinks: boolean;
  };
  logos: {
    headerDark: string;
    headerLight: string;
    officialLight: string;
    ogImage: string;
    mulyankanIcon: string;
    miraIcon: string;
    examveriqIcon: string;
    cmxcixFavicon: string;
    cmxcixOfficial: string;
  };
  navLinks: NavLinkItem[];
  ctaLink: NavLinkItem;
  footerPlatforms: FooterLinkItem[];
  footerCompany: NavLinkItem[];
  footerLegal: NavLinkItem[];
}

export const SITE: SiteConfig = {
  brandName: 'JAITRAYA TECHNOLABS LLP',
  shortName: 'Jaitraya TechnoLabs LLP',
  legalName: 'Jaitraya TechnoLabs LLP',
  tagline: 'Idea · Intelligence · Impact',
  region: 'Gujarat, India',
  domain: 'https://jaitrayatech.com',
  email: 'contact@jaitrayatech.com',
  phoneDisplay: '+91 97734 54479',
  phoneHref: 'tel:+919773454479',
  mulyankanUrl: 'https://mulyankanai.in/',
  mulyankanDisplayHost: 'mulyankanai.in',
  cmxcixUrl: 'https://cmxcixtechnolabs.com/',
  cmxcixDisplayHost: 'cmxcixtechnolabs.com',
  footerSummary:
    'Custom software, mobile and web applications, and AI & EdTech platforms built for real-world impact.',
  copyright: 'Copyright © 2026 Jaitraya TechnoLabs LLP. All rights reserved.',

  features: {
    /** Set to true only to temporarily show Coming Soon instead of live inquiry desk */
    contactComingSoon: false,
    /** Set to true to surface Compliance / Privacy / Terms / Cookies links in footer */
    showLegalLinks: false
  },

  logos: {
    headerDark: '/assets/images/logos/jt-mark-dark.png',
    headerLight: '/assets/images/logos/jt-mark-light.png',
    officialLight: 'https://jaitrayatech.com/assets/images/logos/jaitraya-official-light.png',
    ogImage: 'https://jaitrayatech.com/og-image.png',
    mulyankanIcon: '/assets/images/logos/mulyankan-icon.png',
    miraIcon: '/assets/images/logos/mira-icon.svg',
    examveriqIcon: '/assets/images/logos/examveriq-icon.svg',
    cmxcixFavicon: '/assets/images/partners/cmxcix-favicon.png',
    cmxcixOfficial: '/assets/images/partners/cmxcix-technolabs-official.png'
  },

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'About Us', to: '/about' }
  ],

  ctaLink: {
    label: 'Contact Us',
    to: '/contact'
  },

  footerPlatforms: [
    { label: 'Mulyankan AI', to: '/products', scrollTo: 'mulyankan' },
    { label: 'Examveriq', to: '/products', scrollTo: 'examveriq' },
    { label: 'MIRA Workstation', to: '/products', scrollTo: 'mira' }
  ],

  footerCompany: [
    { label: 'Home', to: '/' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' }
  ],

  footerLegal: [
    { label: 'Privacy Policy', to: '/legal/privacy' },
    { label: 'Terms of Service', to: '/legal/terms' },
    { label: 'Cookie Policy', to: '/legal/cookies' },
    { label: 'Regulatory', to: '/legal/compliance' }
  ]
};
