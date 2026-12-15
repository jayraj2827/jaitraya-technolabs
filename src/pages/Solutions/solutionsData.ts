export interface SolutionItem {
  title: string;
  description: string;
}

export interface SolutionTrack {
  id: string;
  surface: 'paper' | 'slate';
  kicker?: string;
  title: string;
  description: string;
  items: SolutionItem[];
  primaryAction?: {
    label: string;
    to: string;
  };
  secondaryLinks?: Array<{
    label: string;
    to: string;
    scrollTo?: string;
  }>;
}

export const SOLUTIONS_DATA = {
  meta: {
    title: 'Solutions — Jaitraya TechnoLabs LLP | Software, Hardware & Applied AI',
    description:
      'Custom software, mobile and web apps, UI/UX design, robotics hardware, and LLM & Applied AI platforms tailored cleanly around how your team actually works.',
    canonicalPath: '/solutions'
  },

  hero: {
    eyebrow: 'Custom Software · Hardware · Applied AI',
    titleLead: 'From the first idea to software built',
    titleMuted: 'around how you work.',
    subtitle:
      'We build mobile apps, web platforms, intuitive UI/UX design, custom business software, robotics, and practical LLM & AI tools—crafted around your team and built to scale cleanly.',
    railLabel: 'Verticals',
    railLinks: [
      { label: 'Software', scrollTo: 'software' },
      { label: 'Hardware', scrollTo: 'hardware' },
      { label: 'Applied AI', scrollTo: 'applied-ai' }
    ],
    railRightText: 'End-to-End Delivery'
  },

  tracks: [
    {
      id: 'software',
      surface: 'paper',
      kicker: 'Digital Engineering',
      title: 'Software, Web & Mobile Systems',
      description:
        'Full-stack engineering spanning Android & iOS mobile apps, fast responsive web platforms, research-led UI/UX design, and custom internal software tuned to your workflow.',
      primaryAction: {
        label: 'Discuss Software Architecture',
        to: '/contact?inquiryType=custom_software'
      },
      items: [
        {
          title: 'Mobile App Development (Android · iOS · Flutter)',
          description:
            'User-centric native and cross-platform Flutter apps built for speed, smooth engagement, and transparent updates at every stage.'
        },
        {
          title: 'Web Development & API Infrastructure',
          description:
            'Fast, secure, responsive websites and web applications built across modern React, Node.js, and Python stacks to grow with your team.'
        },
        {
          title: 'UI/UX Design & Unified Design Systems',
          description:
            'Clear, consistent interfaces grounded in user research, clickable prototypes before any code is written, and cohesive brand identity.'
        },
        {
          title: 'Custom Business Software & Modernization',
          description:
            'Internal ERPs, automated workflows, and third-party integrations designed around how your organization actually operates.'
        }
      ]
    },
    {
      id: 'hardware',
      surface: 'slate',
      kicker: 'Embedded & Physical Systems',
      title: 'Hardware & Robotics',
      description:
        'Real-time embedded firmware, multi-axis kinematics, and rugged field hardware engineered for dependable physical operation.',
      primaryAction: {
        label: 'Discuss Robotics Engineering',
        to: '/contact?inquiryType=robotics'
      },
      items: [
        {
          title: 'Real-Time Embedded Control',
          description:
            'Microcontroller control loops and single-board computer nodes running cleanly under strict real-time timing budgets.'
        },
        {
          title: 'Multi-Axis Manipulator Kinematics',
          description:
            'Inverse kinematics solvers, torque-feedback actuation, and smooth collision-aware trajectory planning.'
        },
        {
          title: 'Sensor Fusion & Field Validation',
          description:
            'Tight IMU, optical, and spatial tracking verified inside hardware-in-the-loop test harnesses before deployment.'
        }
      ]
    },
    {
      id: 'applied-ai',
      surface: 'paper',
      kicker: 'EdTech & Applied AI',
      title: 'Applied AI, LLMs & EdTech Systems',
      description:
        'Custom LLM-powered products, document search, and EdTech platforms that make work and learning faster—running reliably in the cloud or privately on your own hardware.',
      secondaryLinks: [
        { label: 'Mulyankan AI', to: '/products', scrollTo: 'mulyankan' },
        { label: 'MIRA Workstation', to: '/products', scrollTo: 'mira' },
        { label: 'Engineering Stack', to: '/technology' }
      ],
      items: [
        {
          title: 'EdTech & Assessment Vision OCR',
          description:
            'Handwritten answer-sheet reading, rubric alignment, interactive classrooms, and academic tools designed around real educators.'
        },
        {
          title: 'Custom & Private LLM Systems',
          description:
            'Domain-tuned LLM assistants, document Q&A (RAG), and local open-weight model inference operating privately under your team’s control.'
        },
        {
          title: 'Human-in-the-Loop Moderation',
          description:
            'Clear scoring breakdowns and direct educator review before any automated result is ever finalized.'
        }
      ]
    }
  ] satisfies SolutionTrack[],

  ctaBand: {
    kicker: 'Work With Us',
    title: 'Accelerate your work with Jaitraya TechnoLabs LLP.',
    subtitle: 'From the first idea to a system that makes a lasting impact, we build it with you.',
    buttonLabel: 'Start a Conversation',
    buttonTo: '/contact'
  }
};
