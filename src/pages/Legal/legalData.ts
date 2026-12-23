export type LegalSlug = 'privacy' | 'terms' | 'cookies' | 'compliance';

export interface LegalSectionItem {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface LegalDocument {
  slug: LegalSlug;
  kicker: string;
  title: string;
  effectiveLabel: string;
  metaTitle: string;
  metaDescription: string;
  sections: LegalSectionItem[];
}

export const LEGAL_DOCUMENTS: Record<LegalSlug, LegalDocument> = {
  privacy: {
    slug: 'privacy',
    kicker: 'Data Governance',
    title: 'Privacy Policy',
    effectiveLabel: 'Effective Date: November 2026',
    metaTitle: 'Privacy Policy — Jaitraya TechnoLabs LLP',
    metaDescription:
      'Institutional commitment to privacy, student exam protection on Mulyankan AI, and zero unauthorized data sharing.',
    sections: [
      {
        heading: '1. Institutional Commitment to Privacy',
        body: 'Jaitraya TechnoLabs LLP engineers technology products that handle institutional and educational records under strict data minimization, access control, and zero unauthorized third-party sharing.'
      },
      {
        heading: '2. Examination & Student Data Protection',
        body: 'When universities and examination boards deploy Mulyankan AI:',
        bullets: [
          'Student roll codes and identities remain isolated and are never combined into public AI training corpora.',
          'Scanned booklets are processed strictly inside secured tenant environments.',
          'Institutional records are never sold, leased, or used for third-party advertising.'
        ]
      },
      {
        heading: '3. Web Inquiries & Correspondence',
        body: 'Contact details submitted via jaitrayatech.com are used strictly to respond to your inquiry, arrange product demonstrations, or evaluate collaboration requests.'
      }
    ]
  },

  terms: {
    slug: 'terms',
    kicker: 'Service Terms',
    title: 'Terms of Service',
    effectiveLabel: 'Effective Date: November 2026',
    metaTitle: 'Terms of Service — Jaitraya TechnoLabs LLP',
    metaDescription: 'Terms of service, intellectual property, and governing law for Jaitraya TechnoLabs LLP.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing the Jaitraya TechnoLabs LLP website, you agree to these terms. Institutions deploying Mulyankan AI, Examveriq, or MIRA Workstation are governed by their signed Master Services Agreements (MSAs).'
      },
      {
        heading: '2. Intellectual Property Rights',
        body: 'All custom software architectures, brand marks (including the JT monogram, Jaitraya TechnoLabs LLP, Mulyankan AI, and MIRA Workstation), designs, and materials remain the intellectual property of Jaitraya TechnoLabs LLP.'
      },
      {
        heading: '3. Governing Law',
        body: 'These terms are governed by the laws of India under the jurisdiction of competent courts in Gujarat, India.'
      }
    ]
  },

  cookies: {
    slug: 'cookies',
    kicker: 'Tracking Disclosure',
    title: 'Cookie Policy',
    effectiveLabel: 'Transparent Privacy · November 2026',
    metaTitle: 'Cookie Policy — Jaitraya TechnoLabs LLP',
    metaDescription: 'Jaitraya TechnoLabs LLP uses zero third-party advertising pixels or cross-site tracking cookies.',
    sections: [
      {
        heading: '1. Zero Third-Party Behavioral Tracking',
        body: 'Jaitraya TechnoLabs LLP does not deploy third-party advertising pixels, cross-site behavioral trackers, or marketing cookies on this website.'
      },
      {
        heading: '2. Strictly Necessary Technical Storage',
        body: 'Lightweight local browser state may be used solely for seamless navigation or form state inside your active session.'
      }
    ]
  },

  compliance: {
    slug: 'compliance',
    kicker: 'Corporate Notice',
    title: 'Corporate Information & Governance',
    effectiveLabel: 'Operational Profile · Jurisdiction: India / Global',
    metaTitle: 'Regulatory & Corporate Info — Jaitraya TechnoLabs LLP',
    metaDescription: 'Corporate identity and operational scope of Jaitraya TechnoLabs LLP.',
    sections: [
      {
        heading: '1. Corporate Identity',
        body: 'Jaitraya TechnoLabs LLP is a multidisciplinary software, EdTech, and applied AI company registered in Gujarat, India.'
      },
      {
        heading: '2. Operational & Commercial Scope',
        body: 'Research, engineering, and institutional deployments for Mulyankan AI (https://mulyankanai.in/), Examveriq, MIRA Workstation, and custom architecture projects are maintained or partnered by Jaitraya TechnoLabs LLP.'
      }
    ]
  }
};
