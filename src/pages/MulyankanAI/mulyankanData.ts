import { SITE } from '../../data/site';

export type RigorMode = 'balanced' | 'strict' | 'lenient';

export interface PlaygroundOutput {
  scoreText: string;
  modeLabel: string;
  step1: string;
  step2: string;
  step3: string;
  auditText: string;
  isWarning: boolean;
}

export function evaluatePlaygroundState(
  mode: RigorMode,
  tolerance: number,
  overrideActive: boolean
): PlaygroundOutput {
  const step1 = '3.0 / 3.0 Marks';
  let step2 = '';
  let step3 = '';
  let modeName = '';
  let auditText = '';
  let isWarning = false;
  let finalScore = 0;

  if (mode === 'balanced') {
    modeName = 'Balanced Academic Rigor';
    step2 = '3.5 / 4.0 Marks';
    if (overrideActive) {
      step3 = '2.5 / 3.0 Marks (Faculty Override: +0.5)';
      finalScore = 9.0;
    } else {
      step3 = '2.0 / 3.0 Marks';
      finalScore = 8.5;
    }
    auditText = overrideActive
      ? 'Verified by Dr. Verma (Manual Override)'
      : 'Certified Instant Pass (98.4% Confidence)';
  } else if (mode === 'strict') {
    modeName = 'Strict STEM & Proof Rigor';
    if (tolerance > 90) {
      step2 = '2.0 / 4.0 Marks (Strict AST: Incomplete induction)';
      if (overrideActive) {
        step3 = '1.5 / 3.0 Marks (Faculty Override: +0.5)';
        finalScore = 6.5;
      } else {
        step3 = '1.0 / 3.0 Marks (Deduction: Missing constant)';
        finalScore = 6.0;
      }
    } else {
      step2 = '2.5 / 4.0 Marks (Deduction: Incomplete induction)';
      if (overrideActive) {
        step3 = '1.5 / 3.0 Marks (Faculty Override: +0.5)';
        finalScore = 7.0;
      } else {
        step3 = '1.0 / 3.0 Marks (Deduction: Missing constant)';
        finalScore = 6.5;
      }
    }
    auditText = overrideActive
      ? 'Verified by Dr. Verma (Manual Override)'
      : 'Escalated for Faculty Audit Review';
    isWarning = !overrideActive;
  } else {
    modeName = 'Formative Assessment (Lenient)';
    step2 = '4.0 / 4.0 Marks (Full Step Credit)';
    if (overrideActive || tolerance < 80) {
      step3 = overrideActive
        ? '3.0 / 3.0 Marks (Faculty Override: Full Credit)'
        : '3.0 / 3.0 Marks (Full Step Credit)';
      finalScore = 10.0;
    } else {
      step3 = '2.5 / 3.0 Marks (Conceptual Attempt Credit)';
      finalScore = 9.5;
    }
    auditText = overrideActive
      ? 'Verified by Dr. Verma (Manual Override)'
      : 'Direct Release with Formative Notes';
  }

  return {
    scoreText: `${finalScore.toFixed(1)} / 10`,
    modeLabel: overrideActive ? `${modeName} · Moderation Overridden (+0.5)` : modeName,
    step1,
    step2,
    step3,
    auditText,
    isWarning
  };
}

export const MULYANKAN_DATA = {
  meta: {
    title: 'Mulyankan AI — Intelligent Descriptive Assessment | Jaitraya TechnoLabs LLP',
    description:
      'Mulyankan AI reads handwritten exam booklets, maps answers to your institutional rubric, and puts final grading control in faculty hands.',
    canonicalPath: '/mulyankan-ai'
  },

  hero: {
    eyebrow: 'Flagship Platform · Version 2.4 Live Beta',
    titleLead: 'Mulyankan AI for fair,',
    titleMuted: 'teacher-led descriptive grading.',
    subtitle:
      'Built for universities, colleges, and examination boards. Automates answer-sheet scanning, question segmentation, and rubric-based evaluation while leaving final moderation firmly with educators.',
    railLabel: 'Portal',
    railLinks: [
      { label: SITE.mulyankanDisplayHost, scrollTo: 'showcase' },
      { label: 'Interactive Sandbox', scrollTo: 'evaluation-playground' }
    ],
    railRightText: 'EdTech & Assessment Platform'
  },

  bottlenecks: [
    {
      title: 'Grader Fatigue',
      desc: 'Faculty spend hundreds of hours manually grading paper scripts, leading to exhaustion, uneven scoring late in a batch, and weeks of result delays.'
    },
    {
      title: 'Subjective Variance',
      desc: 'Different evaluators can apply inconsistent marking across the same subject, increasing revaluation requests and administrative disputes.'
    },
    {
      title: 'Physical Logistics',
      desc: 'Transporting, storing, and manually entering paper booklet scores creates unnecessary overhead, security risk, and administrative cost.'
    }
  ],

  workflowStages: [
    {
      num: 'Stage 01',
      title: 'Exam Blueprint Setup',
      desc: 'Upload the question paper, configure course codes, set maximum marks per question, and define your master scoring rubric.'
    },
    {
      num: 'Stage 02',
      title: 'Vision OCR & Segmentation',
      desc: 'Scanned booklets go through automatic deskewing, noise cleanup, and handwriting extraction mapped question by question.'
    },
    {
      num: 'Stage 03',
      title: 'Rubric & Step Scoring',
      desc: 'Answers are scored step-by-step against marking rules under Balanced, Lenient, or Strict institutional profiles.'
    },
    {
      num: 'Stage 04',
      title: 'Faculty Moderation',
      desc: 'Professors review annotated scripts in one workspace with instant approvals, manual score adjustments, and clean Excel export.'
    }
  ],

  features: [
    { num: '01 / Ingestion', title: 'Answer-Sheet Upload & Batch Processing', desc: 'Fast ingestion of multi-page scanned booklets in PDF, TIFF, or JPEG formats.' },
    { num: '02 / Vision', title: 'Document Preprocessing & Text Extraction', desc: 'Automatic contrast normalization, skew cleanup, and handwriting reading across diverse pen inks.' },
    { num: '03 / Segmentation', title: 'Automated Question-Answer Segmentation', desc: 'Bounding-box detection identifying question labels, sub-parts, and multi-page answers.' },
    { num: '04 / Reasoning', title: 'Rubric-Based AI Evaluation', desc: 'Matches student concepts directly against your official marking criteria.' },
    { num: '05 / Answer-Keys', title: 'Answer-Key Verification', desc: 'Step-by-step verification against model derivations and STEM numerical outputs.' },
    { num: '06 / Creation', title: 'Automated Rubric Generation', desc: 'Generates structured grading rubrics directly from question papers and model answers.' },
    { num: '07 / Calibration', title: 'Balanced, Lenient & Strict Modes', desc: 'Adjusts grading strictness for formative quizzes, semester exams, or competitive certifications.' },
    { num: '08 / Moderation', title: 'Professor Moderation & Marks Review', desc: 'Educators keep 100% final approval authority with one-click verification and overrides.' },
    { num: '09 / Reporting', title: 'Structured Evaluation Reports', desc: 'Detailed criterion-wise student feedback sheets with annotated booklet views.' },
    { num: '10 / Analytics', title: 'Excel Assessment Analytics', desc: 'Cohort score distributions, question difficulty tracking, and one-click Excel export.' }
  ],

  segments: [
    { title: 'State & Central Universities', desc: 'Evaluate tens of thousands of semester answer booklets in days rather than months, cutting down revaluation backlogs.' },
    { title: 'Autonomous Engineering Colleges', desc: 'Step-wise grading for derivations, coding logic, and drawn diagrams with complete faculty moderation.' },
    { title: 'Examination Boards', desc: 'Consistent marking moderation across external examiners, reducing bias and scoring discrepancies.' },
    { title: 'Coaching Academies', desc: 'Deliver rapid formative test feedback to thousands of competitive exam students within 24 hours.' }
  ]
};
