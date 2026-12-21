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
    title: 'Mulyankan AI — Live Automated Assessment & Academic Insights | Jaitraya TechnoLabs LLP',
    description:
      'Live at mulyankanai.in: Mulyankan AI digitizes handwritten exam scripts across 10+ languages, generates student and faculty insights, and keeps final grading control in educator hands.',
    canonicalPath: '/mulyankan-ai'
  },

  hero: {
    eyebrow: 'Flagship Platform · Live at mulyankanai.in',
    titleLead: 'Mulyankan AI for fair,',
    titleMuted: 'teacher-led descriptive grading & insights.',
    subtitle:
      'Live in production for universities, colleges, examination controllers, and coaching institutes. Digitize handwritten scripts across 10+ languages, deliver personalized student insights and faculty analytics, and leave final moderation firmly with educators.',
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
      title: 'Exam Blueprint & Dashboard',
      desc: 'Track active exam batches and credits, upload master question papers, and configure blueprints, marks, and durations.'
    },
    {
      num: 'Stage 02',
      title: 'Answer Key & Rubric Strategy',
      desc: 'Choose AI-generated answer keys, course material grounding, or custom key uploads paired with editable marking rubrics.'
    },
    {
      num: 'Stage 03',
      title: 'Multilingual OCR & Grading',
      desc: 'Process handwritten scripts across 10+ languages (95.0% OCR accuracy) with inline canvas annotations and step-by-step scoring.'
    },
    {
      num: 'Stage 04',
      title: 'Faculty Moderation & Insights',
      desc: '1-click score approval or override, detailed student scorecards and faculty cohort analytics, and direct Google Drive / Excel export.'
    }
  ],

  features: [
    { num: '01 / Workspace', title: 'Centralized Exam & Evaluation Dashboard', desc: 'Real-time visibility into active exam sessions, course configurations, evaluated script counts, and credit tracking.' },
    { num: '02 / Blueprints', title: 'Question Paper & Blueprint Management', desc: 'Organize papers across streams and semesters with automatic marks, duration, and multi-part question parsing.' },
    { num: '03 / Grounding', title: 'Answer Key & Rubric Flexibility', desc: 'Supports AI-generated answer keys, reference course material grounding, and custom rubric upload.' },
    { num: '04 / Multilingual OCR', title: 'Handwritten Script & Diagram Recognition', desc: 'Extracts cursive handwriting, equations, and diagrams across 10+ languages with 95.0% OCR accuracy.' },
    { num: '05 / Calibration', title: 'Strict, Balanced & Lenient Checking Modes', desc: 'Adjusts grading strictness per subject for formative quizzes, semester exams, or competitive tests.' },
    { num: '06 / Moderation', title: '1-Click Faculty Moderation & Audit Trail', desc: 'Authorized faculty approve or adjust inline annotated scores while every action stays permanently auditable.' },
    { num: '07 / Student Insights', title: 'Question-Wise Scorecards & Concept Gaps', desc: 'Delivers clear student insights with question-level feedback, visual performance bars, and improvement cues.' },
    { num: '08 / Faculty Insights', title: 'Class & Cohort Academic Analytics', desc: 'Surfaces topic mastery trends, question difficulty distribution, and batch-wide evaluation consistency (95.6%).' },
    { num: '09 / Governance', title: 'Role-Based Institutional Portals', desc: 'Dedicated workflows for Universities, COE, Departments (HOD), Faculty, Moderators, and Coaching Educators.' },
    { num: '10 / Privacy & Export', title: 'Zero AI Training & Google Drive Export', desc: 'AI models never train on student scripts; export verified marksheets and reports directly to Google Drive or Excel.' }
  ],

  segments: [
    { title: 'State & Central Universities', desc: 'Evaluate tens of thousands of semester answer booklets in days rather than months, cutting down revaluation backlogs.' },
    { title: 'Autonomous Engineering Colleges', desc: 'Step-wise grading for derivations, coding logic, and drawn diagrams with complete faculty moderation.' },
    { title: 'Examination Boards', desc: 'Consistent marking moderation across external examiners, reducing bias and scoring discrepancies.' },
    { title: 'Coaching Academies', desc: 'Deliver rapid formative test feedback to thousands of competitive exam students within 24 hours.' }
  ]
};
