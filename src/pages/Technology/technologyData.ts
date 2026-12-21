export const TECHNOLOGY_DATA = {
  meta: {
    title: 'Technology & Engineering Capabilities | Jaitraya TechnoLabs LLP',
    description:
      'Core technical capabilities across computer vision OCR, rubric alignment, offline vector search, and zero-egress institutional systems.',
    canonicalPath: '/technology'
  },

  hero: {
    eyebrow: 'Engineering Stack & Capabilities',
    titleLead: 'Choosing the right technology',
    titleMuted: 'for lasting, dependable results.',
    subtitle:
      'Our team matches every system with proven, practical architecture—combining computer vision, local AI retrieval, modern web & mobile frameworks, and cloud-grade security.',
    railLabel: 'Disciplines',
    railLinks: [
      { label: 'Computer Vision', scrollTo: 'disciplines' },
      { label: 'Offline RAG', scrollTo: 'disciplines' },
      { label: 'R&D Tracks', scrollTo: 'rnd-tracks' }
    ],
    railRightText: 'Production Verified'
  },

  pillars: [
    {
      id: 'computer-vision',
      badge: 'Mulyankan AI Core',
      title: 'Computer Vision & Document Intelligence',
      desc: 'Handles uneven mobile captures, scan shadows, skew angles, bleed-through ink, and varied cursive handwriting cleanly.',
      bullets: [
        'Adaptive Deskewing: Sub-degree rotation and perspective cleanup.',
        'Layout Analysis: Segments question numbers, sub-parts, and diagrams.',
        'Handwriting Parsing: Tuned for cursive student scripts and STEM equations.'
      ]
    },
    {
      id: 'applied-ai',
      badge: 'Mulyankan AI Core',
      title: 'Semantic Rubric Alignment',
      desc: 'Instead of unconstrained scoring drift, model outputs are anchored strictly to educator-defined marking schemes and step rules.',
      bullets: [
        'Rubric Anchoring: Scores stay aligned to master marking schemes.',
        'Step-Scoring Logic: Evaluates multi-step derivations fairly.',
        'Mode Calibration: Balanced, Lenient, and Strict evaluation profiles.'
      ]
    },
    {
      id: 'vector-rag',
      badge: 'MIRA Core',
      title: 'Offline Vector Search & Local RAG',
      desc: 'Lets research teams cross-reference technical PDFs, lab figures, and spoken symposium recordings without sending queries to external servers.',
      bullets: [
        'Tri-Modal Embeddings: Unified vector space across text, images, and audio.',
        'Embedded ChromaDB / FAISS: Local nearest-neighbor lookup under 150ms.',
        'Ollama Local LLMs: Runs Llama-3, Mistral, or Gemma cleanly on site.'
      ]
    },
    {
      id: 'air-gapped',
      badge: '100% Offline',
      title: 'Zero-Egress Institutional Architecture',
      desc: 'Designed for confidential laboratories and examination authorities where keeping institutional data completely inside local walls is non-negotiable.',
      bullets: [
        'Native Desktop Shell: Electron.js interface with local hardware acceleration.',
        'Local Microservices: Python FastAPI services communicating over local IPC.',
        'Protected Local Storage: Encrypted indices stored directly on campus drives.'
      ]
    }
  ],

  rndTracks: [
    {
      tag: 'R&D Track 01',
      title: 'Spatial Document Graph Networks',
      desc: 'Modeling scanned exam pages as structured graphs connecting text explanations, equations, and drawn diagrams.'
    },
    {
      tag: 'R&D Track 02',
      title: 'Formula & Step Constraint Verification',
      desc: 'Combining language comprehension with symbolic verification so mathematical proofs are checked reliably against rubrics.'
    },
    {
      tag: 'R&D Track 03',
      title: 'Low-Latency On-Device Transcription',
      desc: 'Optimizing local speech and visual indexing pipelines to run smoothly on standard workstation GPUs.'
    }
  ]
};
