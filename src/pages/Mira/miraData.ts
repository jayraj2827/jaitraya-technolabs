export type MiraSampleKey = 'perovskite' | 'quantum' | 'battery';

export interface MiraQuerySample {
  key: MiraSampleKey;
  chipLabel: string;
  query: string;
  docCitation: string;
  docSnippet: string;
  docScore: string;
  imgCitation: string;
  imgSnippet: string;
  imgScore: string;
  audioCitation: string;
  audioSnippet: string;
  audioTimestamp: string;
}

export const MIRA_SAMPLES: Record<MiraSampleKey, MiraQuerySample> = {
  perovskite: {
    key: 'perovskite',
    chipLabel: 'Perovskite Thermal Stress',
    query: 'Perovskite solar cell degradation mechanisms under thermal stress',
    docCitation: 'Solar_Energy_Materials_2026.pdf (Page 14, ¶3)',
    docSnippet:
      'Section 4.2 indicates that lattice strain at 85°C induces iodide phase segregation, reducing power conversion efficiency from 22.4% to 17.1% over 500 hours.',
    docScore: '99.1% Vector Match',
    imgCitation: 'Fig_3B_PhaseShift_TEM.png (x=140, y=320)',
    imgSnippet:
      'Figure 3B: In-situ XRD peak shift at 2θ = 14.1° confirming cubic-to-tetragonal phase transition under thermal bias.',
    imgScore: '96.4% Visual Alignment',
    audioCitation: 'Symposium_Keynote_DrGupta.wav (18:42 - 19:15)',
    audioSnippet:
      '“...notice how the passivation layer prevents ion migration until temperatures cross roughly 358 Kelvin...”',
    audioTimestamp: '18:42 / 45:10'
  },
  quantum: {
    key: 'quantum',
    chipLabel: 'Quantum Dot Bandgap',
    query: 'Quantum dot bandgap calculation and photoluminescence peak shift',
    docCitation: 'Nano_Optics_Quarterly_v12.pdf (Page 29, Eq 14)',
    docSnippet:
      'Effective mass approximation yields Eg(r) = Eg(bulk) + (ℏ²π²)/(2mr²). At 4.2nm diameter, blue shift exceeds 340 meV compared to bulk lead-sulfide.',
    docScore: '98.7% Vector Match',
    imgCitation: 'PL_Spectra_Graph_Run09.png (Region [0.12, 0.44])',
    imgSnippet:
      'Absorption & emission spectra overlay demonstrating Stokes shift of 42 meV with sharp excitonic absorption peak.',
    imgScore: '95.2% Visual Alignment',
    audioCitation: 'Lab_Discussion_ColloidalQuantumDots.mp3 (06:14 - 06:50)',
    audioSnippet:
      '“...if we synthesize the shell with zinc sulfide, the quantum yield jumps immediately above eighty-five percent...”',
    audioTimestamp: '06:14 / 32:20'
  },
  battery: {
    key: 'battery',
    chipLabel: 'Solid-State Lithium Dendrite',
    query: 'Solid-state electrolyte lithium dendrite suppression techniques',
    docCitation: 'Solid_State_Ionics_Review.pdf (Page 8, §2.1)',
    docSnippet:
      'Application of a 15nm amorphous carbon interlayer reduced interfacial resistance from 120 Ω·cm² to 14 Ω·cm², suppressing dendrite nucleation up to 8 mA/cm².',
    docScore: '99.4% Vector Match',
    imgCitation: 'FIB_SEM_Interface_1000Cycles.png (2048x1536)',
    imgSnippet:
      'Cross-sectional FIB-SEM showing clean electrolyte-electrode interface after 1,000 deep charge-discharge cycles without void formation.',
    imgScore: '97.1% Visual Alignment',
    audioCitation: 'Battery_Tech_Symposium_Panel.wav (42:10 - 42:55)',
    audioSnippet:
      '“...the mechanical pressure must be maintained at precisely five megapascals during initial formation cycles...”',
    audioTimestamp: '42:10 / 58:05'
  }
};

export const MIRA_DATA = {
  meta: {
    title: 'MIRA Workstation — Offline Research Intelligence | Jaitraya TechnoLabs LLP',
    description:
      'MIRA (Multimodal Intelligent Retrieval & Autonomous Assistant) lets research laboratories search papers, schematics, and symposium audio completely offline.',
    canonicalPath: '/mira'
  },

  hero: {
    eyebrow: 'Offline Research Appliance · Zero Cloud Calls',
    titleLead: 'MIRA Workstation for private,',
    titleMuted: 'offline research discovery.',
    subtitle:
      'Indexes research papers, engineering diagrams, and recorded symposiums right on your local workstation—giving research teams instant cited answers with zero external network exposure.',
    railLabel: 'Architecture',
    railLinks: [
      { label: 'Interactive Simulator', scrollTo: 'mira-simulator' },
      { label: 'System Architecture', scrollTo: 'architecture' }
    ],
    railRightText: '100% Air-Gapped Ready'
  },

  challenges: [
    {
      title: 'Keyword Search Limits',
      desc: 'Conventional file search only matches exact text strings, missing synonyms, visual schematics, and spoken lecture insights.'
    },
    {
      title: 'Cloud Privacy Risks',
      desc: 'Uploading unpublished manuscripts or patent drafts to public cloud AI exposes intellectual property outside your lab.'
    },
    {
      title: 'Disconnected Media Archives',
      desc: 'Research insights span PDFs, lab micrographs, and seminar recordings—costing teams hours when searched separately.'
    }
  ],

  phases: {
    ingestion: [
      { num: 'Step 1.1', title: 'Multimodal Upload', desc: 'Deposit PDFs, DOCX papers, schematic PNG/JPGs, and seminar audio into your local repository.' },
      { num: 'Step 1.2', title: 'Content Extraction', desc: 'Parsers index prose, vision models read diagram labels, and local speech models transcribe talks.' },
      { num: 'Step 1.3', title: 'Vector Conversion', desc: 'Local embedding models map text, images, and audio semantics into a unified search space.' },
      { num: 'Step 1.4', title: 'Offline Indexing', desc: 'Indices stay encrypted inside local ChromaDB / FAISS storage with SQLite metadata.' }
    ],
    query: [
      { num: 'Step 2.1', title: 'Query Vectorization', desc: 'Enter a natural-language question inside MIRA’s desktop interface powered by FastAPI locally.' },
      { num: 'Step 2.2', title: 'ChromaDB / FAISS Search', desc: 'Retrieves relevant matches across text, diagrams, and audio transcripts in under 150ms.' },
      { num: 'Step 2.3', title: 'Local LLM RAG', desc: 'Retrieved context is synthesized by an open-weight model running locally via Ollama.' },
      { num: 'Step 2.4', title: 'Exact Source Citations', desc: 'Every answer links directly back to exact PDF pages, diagram regions, or audio timestamps.' }
    ]
  },

  capabilities: [
    { title: '100% Offline Execution', desc: 'No internet sockets, telemetry, or external APIs. Everything stays inside your institution.', tag: 'Zero Cloud Exposure' },
    { title: 'Unified Tri-Modal Search', desc: 'Search across documents, engineering schematics, and spoken audio from one bar.', tag: 'PDF · Visuals · Audio' },
    { title: 'Fast Local Retrieval', desc: 'Embedded ChromaDB and FAISS indices deliver sub-150ms local similarity search.', tag: 'ChromaDB · FAISS' },
    { title: 'Local Ollama Integration', desc: 'Runs Llama 3, Mistral, or Gemma cleanly on your local workstation GPU.', tag: 'Ollama Local Runtime' },
    { title: 'Exact Source Citations', desc: 'Maps every claim to file names, page numbers, bounding regions, or timestamps.', tag: 'Verified Auditing' },
    { title: 'Native Desktop App', desc: 'Electron.js workstation interface backed cleanly by asynchronous Python FastAPI.', tag: 'Electron + FastAPI' }
  ],

  specsTable: [
    ['Desktop Interface', 'Electron.js with OS hardware acceleration (Windows, macOS, Linux)'],
    ['Backend Service', 'FastAPI (Python 3.11+) asynchronous local REST & WebSocket service'],
    ['Vector Databases', 'ChromaDB (persistent local store) & FAISS high-density index'],
    ['Local AI Engine', 'Ollama local runtime (Llama-3, Mistral, Gemma)'],
    ['Supported Files', 'Documents (PDF, DOCX, PPT, TXT), Visuals (PNG, JPG, TIFF), Audio (WAV, MP3)'],
    ['Privacy Boundary', '100% Air-Gapped — zero outbound calls or telemetry']
  ]
};
