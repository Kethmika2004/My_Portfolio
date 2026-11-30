export interface ProjectSlide {
  src: string;
  caption: string;
  tag?: string;
}

export type ProjectCategory = 'AI & ML' | 'AI / ML Models' | 'Full-Stack' | 'Systems & Hardware';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  summary: string;
  overview: string;
  techStack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  coverImage: string;
  slides: ProjectSlide[];
  githubUrl: string;
  liveDemoUrl?: string;
  role: string;
}

export const PROFILE = {
  name: 'Yasandu Kethmika',
  shortName: 'Yasandu',
  handle: 'Kethmika2004',
  title: 'AI/ML & Full-Stack Systems Engineer',
  headline: 'Engineering intelligent systems with mathematical precision & classical harmony.',
  university: 'University of Moratuwa',
  degree: 'B.Sc. (Hons) in Computer Science & Engineering',
  gpa: '3.60 / 4.00',
  school: 'Ananda College, Colombo 10',
  location: 'Moratuwa, Sri Lanka',
  coordinates: '6.7951° N, 79.9009° E',
  email: 'kethmikakadyasandu@gmail.com',
  github: 'https://github.com/Kethmika2004',
  linkedin: 'https://www.linkedin.com/in/yasandu-kethmika-88a428337/',
  cvUrl: '/Yasandu_Kethmika_CV.pdf',
  heroPortrait: '/pic/hero-portrait.png',
  focusAreas: [
    'AI Engineering',
    'Full Stack Systems',
    'ML & MLOps',
    'Quantum Computing / QML',
    'OS & Systems',
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: 'kandypack',
    title: 'KandyPack',
    subtitle: 'Rail & Road Supply Chain Distribution Platform',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    role: 'Lead Database & Full-Stack Architect',
    summary:
      'Enterprise rail & road supply chain distribution system engineered with ACID-compliant MySQL row-locking, stored procedures, and 7 automated database triggers.',
    overview:
      'KandyPack orchestrates end-to-end multimodal logistics across rail freight corridors and last-mile road fleets. Built around strict transactional guarantees, the platform prevents double-allocation under concurrent dispatch operations using MySQL 8 pessimistic row-level locking, stored procedures, and seven domain triggers, paired with a FastAPI analytics layer and a fluid GSAP-animated Next.js control plane.',
    techStack: ['Next.js', 'TypeScript', 'MySQL 8', 'FastAPI', 'GSAP'],
    highlights: [
      'ACID-compliant inventory and fleet allocation using MySQL 8 SELECT ... FOR UPDATE row-locking.',
      '7 production database triggers automating audit logging, stock reconciliation, and shipment state transitions.',
      'Encapsulated complex multimodal scheduling logic inside optimized MySQL stored procedures.',
      'High-responsiveness Next.js + GSAP operational dashboard backed by FastAPI microservices.',
    ],
    metrics: [
      { label: 'DB Triggers', value: '7 Active' },
      { label: 'Consistency', value: 'ACID Strict' },
      { label: 'Transport Modes', value: 'Rail + Road' },
    ],
    coverImage: '/pic/kandypack/kandypack-cover.png',
    slides: [
      {
        src: '/pic/kandypack/kandypack-cover.png',
        caption: 'KandyPack flagship interface — rail & road supply chain distribution platform.',
        tag: 'Main Preview',
      },
      {
        src: '/pic/kandypack/kandypack-1.png',
        caption: 'KandyPack command center — unified multimodal rail & road supply chain overview.',
        tag: 'Overview',
      },
      {
        src: '/pic/kandypack/kandypack-2.png',
        caption: 'Shipment scheduling & train capacity allocation backed by row-locked MySQL transactions.',
        tag: 'Scheduling',
      },
      {
        src: '/pic/kandypack/kandypack-3.png',
        caption: 'Warehouse stock management with trigger-driven inventory validation and ledger tracking.',
        tag: 'Inventory',
      },
      {
        src: '/pic/kandypack/kandypack-4.png',
        caption: 'Last-mile road truck routing and driver roster coordination across distribution hubs.',
        tag: 'Fleet Ops',
      },
      {
        src: '/pic/kandypack/kandypack-5.png',
        caption: 'Order lifecycle pipeline and real-time dispatch telemetry across regional stores.',
        tag: 'Dispatch',
      },
      {
        src: '/pic/kandypack/kandypack-6.png',
        caption: 'Operational analytics and executive logistics reporting powered by stored procedures.',
        tag: 'Analytics',
      },
    ],
    githubUrl: 'https://github.com/KandyPackGroup20',
  },
  {
    slug: 'chronomed',
    title: 'ChronoMed 2.1.1',
    subtitle: 'AI-Powered Medical Channeling Ecosystem',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    role: 'Full-Stack & ML Engineer',
    summary:
      'Full-stack medical channeling platform unifying patient, doctor, and hospital portals with real-time AI queue wait-time prediction.',
    overview:
      'ChronoMed 2.1.1 modernizes clinical appointment booking and hospital queue management. Engineered with a resilient Spring Boot 3 / Java 21 core API, Supabase authentication and storage, a React multi-role interface, and a dedicated FastAPI ML microservice that forecasts dynamic consultation wait times so patients and clinics operate on synchronized schedules.',
    techStack: ['React', 'Spring Boot 3', 'Java 21', 'Supabase', 'FastAPI'],
    highlights: [
      'Three distinct role-based portals tailored for Patients, Doctors, and Hospital Administrators.',
      'Dedicated FastAPI machine-learning service predicting consultation wait times from live queue dynamics.',
      'Java 21 + Spring Boot 3 backend with strict JWT/RBAC security and clean layered domain architecture.',
      'Real-time appointment slot updates and clinical status telemetry backed by Supabase.',
    ],
    metrics: [
      { label: 'Portals', value: '3 Roles' },
      { label: 'Core Runtime', value: 'Java 21' },
      { label: 'ML Service', value: 'Wait-Time AI' },
    ],
    coverImage: '/pic/chronomed/chronomed-intro.jpeg',
    slides: [
      {
        src: '/pic/chronomed/chronomed-intro.jpeg',
        caption: 'ChronoMed 2.1.1 platform introduction — connecting patients, physicians, and hospitals.',
        tag: 'Platform Intro',
      },
      {
        src: '/pic/chronomed/chronomed-1.jpeg',
        caption: 'Patient channeling workflow with doctor discovery and AI-predicted wait-time indicators.',
        tag: 'Patient Portal',
      },
      {
        src: '/pic/chronomed/chronomed-2.jpeg',
        caption: 'Doctor & hospital management console for live queue pacing and schedule orchestration.',
        tag: 'Clinical Console',
      },
      {
        src: '/pic/chronomed/chronomed-3.jpeg',
        caption: 'Synchronized appointment telemetry and hospital capacity tracking across departments.',
        tag: 'Queue Telemetry',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/ChronoMed_2.1.1',
  },
  {
    slug: 'kemiai',
    title: 'KemiAI',
    subtitle: 'Multimodal AI SaaS Platform & Credit Engine',
    category: 'AI & ML',
    year: '2026',
    featured: true,
    role: 'Creator & Lead AI Engineer',
    summary:
      'Production-ready AI SaaS kit featuring token-streaming chat, PDF & image analysis, a conversational voice agent, and a credit billing ledger.',
    overview:
      'KemiAI is an end-to-end multimodal AI SaaS architecture built for rapid deployment of intelligent workspaces. It combines Anthropic Claude streaming responses, multimodal PDF and image inspection pipelines, interactive voice sessions, and a Supabase-enforced credit metering and usage system wrapped in a high-craft React + Vite + TypeScript interface.',
    techStack: ['React', 'Vite', 'TypeScript', 'Supabase', 'Claude API'],
    highlights: [
      'Low-latency token-by-token streaming chat powered by Claude API with structured context retention.',
      'Multimodal document and vision pipeline supporting PDF parsing and image inspection.',
      'Integrated real-time voice agent mode for hands-free conversational workflows.',
      'Metered credit system with Supabase Row-Level Security, transaction history, and plan quotas.',
    ],
    metrics: [
      { label: 'Modalities', value: 'Text · PDF · Vision · Voice' },
      { label: 'Billing', value: 'Credit Ledger' },
      { label: 'Inference', value: 'Streaming SSE' },
    ],
    coverImage: '/pic/kemiai/kemiai-1.png',
    slides: [
      {
        src: '/pic/kemiai/kemiai-1.png',
        caption: 'KemiAI workspace homepage — modular multimodal AI SaaS experience.',
        tag: 'Workspace',
      },
      {
        src: '/pic/kemiai/kemiai-2.png',
        caption: 'Streaming Claude chat interface with markdown rendering and session history.',
        tag: 'Streaming Chat',
      },
      {
        src: '/pic/kemiai/kemiai-3.png',
        caption: 'PDF & document intelligence studio for rapid extraction and Q&A synthesis.',
        tag: 'PDF Analyzer',
      },
      {
        src: '/pic/kemiai/kemiai-4.png',
        caption: 'Multimodal image analysis pipeline extracting structured visual insights.',
        tag: 'Vision AI',
      },
      {
        src: '/pic/kemiai/kemiai-5.png',
        caption: 'Interactive voice agent session with low-latency conversational turn handling.',
        tag: 'Voice Agent',
      },
      {
        src: '/pic/kemiai/kemiai-6.png',
        caption: 'Credit accounting dashboard tracking real-time token consumption and quotas.',
        tag: 'Credit System',
      },
      {
        src: '/pic/kemiai/kemiai-7.png',
        caption: 'User workspace settings, API presets, and Supabase-authenticated account controls.',
        tag: 'Account Controls',
      },
      {
        src: '/pic/kemiai/kemiai-8.png',
        caption: 'Unified tool suite overview built for extensible AI SaaS productization.',
        tag: 'SaaS Architecture',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Kemi-AI',
  },
  {
    slug: 'symptom-triage-bot',
    title: 'Symptom Triage Bot',
    subtitle: 'Safety-First Hybrid Clinical Triage AI',
    category: 'AI & ML',
    year: '2026',
    featured: true,
    role: 'ML & NLP Systems Engineer',
    summary:
      'Hybrid medical triage architecture cleanly decoupling a deterministic Random Forest + red-flag safety layer from conversational LLM synthesis.',
    overview:
      'Pure LLMs can hallucinate urgency assessments in clinical settings. Symptom Triage Bot solves this with a defense-in-depth hybrid architecture: an NLP symptom extractor feeds a calibrated Scikit-Learn Random Forest classifier and a deterministic red-flag escalation engine, strictly governing triage severity before the Claude API formats empathetic, plain-language guidance.',
    techStack: ['Python', 'Scikit-Learn', 'Claude API', 'NLP'],
    highlights: [
      'Strict architectural separation between deterministic risk classification and generative dialogue.',
      'Hard-coded clinical red-flag safety guardrails that immediately escalate emergency indicators.',
      'Trained Scikit-Learn Random Forest pipeline with structured symptom feature extraction.',
      'Claude API conversational layer constrained by verified triage output to prevent hallucinated advice.',
    ],
    metrics: [
      { label: 'Architecture', value: 'Hybrid ML + LLM' },
      { label: 'Safety Layer', value: 'Deterministic Red-Flag' },
      { label: 'Classifier', value: 'Random Forest' },
    ],
    coverImage: '/pic/symptom-triage/triage-1.png',
    slides: [
      {
        src: '/pic/symptom-triage/triage-1.png',
        caption: 'Interactive symptom intake interface capturing patient descriptions in natural language.',
        tag: 'Clinical Intake',
      },
      {
        src: '/pic/symptom-triage/triage-2.png',
        caption: 'Hybrid Random Forest urgency scoring and deterministic red-flag guardrail evaluation.',
        tag: 'Safety Engine',
      },
      {
        src: '/pic/symptom-triage/triage-3.png',
        caption: 'Structured triage recommendation and next-step guidance generated within safety bounds.',
        tag: 'Triage Output',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Symptom-Triage-bot',
  },
  {
    slug: 'slymc-26',
    title: "SLYMC'26 — Official Competition Website",
    subtitle: 'Sri Lanka Youth Mathematics Challenge 2026',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    role: 'Co-Chair & Web Platform Engineer',
    summary:
      'Official national web platform for the inaugural Sri Lanka Youth Mathematics Challenge 2026, organized with the Mathematics Society, University of Moratuwa.',
    overview:
      'Engineered to power the first-ever national-level Sri Lanka Youth Mathematics Challenge (SLYMC\'26), this modern web platform serves students, educators, and sponsors island-wide. It delivers competition guidelines, round structures, key timelines, registration flows, and institutional branding for the Mathematics Society of the University of Moratuwa.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Modern Web', 'Vercel'],
    highlights: [
      'Official digital headquarters for Sri Lanka’s inaugural national youth mathematics competition.',
      'Architected for high island-wide traffic during registration surges and competition round announcements.',
      'Clear presentation of multi-round competition formats, syllabi, eligibility, and national outreach.',
      'Built alongside my role as President of the UoM Mathematics Society & Co-Chair of SLYMC’26.',
    ],
    metrics: [
      { label: 'Scope', value: 'National (Sri Lanka)' },
      { label: 'Organizer', value: 'UoM Math Society' },
      { label: 'Deployment', value: 'Live Production' },
    ],
    coverImage: '/pic/slymc/slymc-web.png',
    slides: [
      {
        src: '/pic/slymc/slymc-web.png',
        caption: "Official SLYMC'26 web platform — powering national outreach and competition logistics.",
        tag: 'Live Platform',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/SLYMC-website',
    liveDemoUrl: 'https://slymc-website.vercel.app',
  },
  {
    slug: 'pintos-userprog',
    title: 'PintOS User Programs (OS Kernel)',
    subtitle: 'x86 Operating System Kernel Implementation',
    category: 'Systems & Hardware',
    year: '2025',
    featured: true,
    role: 'OS Kernel Systems Developer',
    summary:
      'Operating system kernel enabling user program execution, stack argument passing, safe user-memory validation, system calls, and process synchronization.',
    overview:
      'Deep systems engineering inside the PintOS x86 operating system kernel. Implemented full user-mode execution support including ELF stack argument parsing and 4-byte alignment, fault-tolerant virtual address validation across page boundaries, core POSIX-style system calls (`exec`, `wait`, `exit`, file I/O), executable write-denial, and race-free parent-child semaphore synchronization verified under QEMU and GDB.',
    techStack: ['C', 'x86 Assembly', 'QEMU', 'GDB', 'OS Kernel'],
    highlights: [
      'Constructed x86 user stack frames with tokenized argument passing, alignment padding, and sentinel pointers.',
      'Implemented strict user-pointer and buffer validation preventing kernel panics from malicious user addresses.',
      'Engineered system calls (halt, exit, exec, wait, create, remove, open, filesize, read, write, seek, tell, close).',
      'Synchronized parent-child lifecycles with load_sema and exit_sema while enforcing executable write protection.',
    ],
    metrics: [
      { label: 'Architecture', value: 'x86-i386' },
      { label: 'Syscalls', value: '13 Implemented' },
      { label: 'Runtime', value: 'QEMU + GDB' },
    ],
    coverImage: '/pic/generated/pintos-1.svg',
    slides: [
      {
        src: '/pic/generated/pintos-1.svg',
        caption: 'x86 virtual memory stack layout, argument passing, and INT 0x30 syscall dispatcher.',
        tag: 'Kernel Blueprint',
      },
      {
        src: '/pic/generated/pintos-2.svg',
        caption: 'Zombie-free parent-child process synchronization using load_sema and exit_sema.',
        tag: 'Process Sync',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/PintOS-UserProg',
  },
  {
    slug: 'quantum-computing-lab',
    title: 'Quantum Computing Lab',
    subtitle: 'Quantum Circuits & QML on IBM Quantum Hardware',
    category: 'AI & ML',
    year: '2026',
    featured: false,
    role: 'Quantum & QML Researcher',
    summary:
      'Quantum computing and Quantum Machine Learning experiments executed on real IBM Quantum superconducting backends (ibm_fez, ibm_marrakesh, ibm_kingston).',
    overview:
      'A curated research laboratory exploring quantum circuit synthesis, entanglement tomography, variational quantum algorithms, and Quantum Machine Learning (QML) classifiers. Rather than stopping at ideal statevector simulators, experiments are transpiled and executed directly on real IBM Quantum QPUs (`ibm_fez`, `ibm_marrakesh`, `ibm_kingston`) to analyze gate fidelity, decoherence, and noise mitigation.',
    techStack: ['Python', 'Qiskit', 'IBM Quantum', 'QML', 'Jupyter'],
    highlights: [
      'Real QPU job execution across IBM Quantum Heron/Eagle backends: ibm_fez, ibm_marrakesh, and ibm_kingston.',
      'Hardware-aware circuit transpilation comparing ideal simulation distributions against noisy QPU shot histograms.',
      'Parameterized quantum circuits (PQCs) and quantum feature maps for QML classification experiments.',
      'Reproducible notebook documentation analyzing entanglement states and measurement error mitigation.',
    ],
    metrics: [
      { label: 'QPUs Used', value: '3 IBM Backends' },
      { label: 'Framework', value: 'Qiskit Runtime' },
      { label: 'Domain', value: 'Quantum + QML' },
    ],
    coverImage: '/pic/quantum/quantum-lab-notebook.png',
    slides: [
      {
        src: '/pic/quantum/quantum-lab-notebook.png',
        caption: 'Quantum Computing Lab notebook — circuit transpilation and IBM Quantum QPU execution results.',
        tag: 'IBM Quantum Lab',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Quantum-Computing-Lab',
  },
  {
    slug: '4-bit-nanoprocessor',
    title: '4-Bit Nanoprocessor',
    subtitle: 'Custom 4-ISA Harvard Microprocessor on Artix-7 FPGA',
    category: 'Systems & Hardware',
    year: '2025',
    featured: false,
    role: 'Digital Logic & RTL Designer',
    summary:
      'Custom 4-ISA Harvard-architecture microprocessor designed in VHDL with 8 general-purpose registers and synthesized on a Xilinx Artix-7 FPGA.',
    overview:
      'Designed from first principles at the gate and register-transfer level in VHDL, this 4-bit Harvard-architecture nanoprocessor separates instruction ROM from its 8-register bank. Featuring a custom 4-instruction ISA (`ADD`, `NEG`, `MOVI`, `JZR`), 4-bit ripple-carry add/subtract unit, instruction decoder, program counter with jump multiplexer, and seven-segment display driver, it was simulated in Vivado and verified on Basys 3 Artix-7 hardware.',
    techStack: ['VHDL', 'FPGA Artix-7', 'Xilinx Vivado', 'Digital Design'],
    highlights: [
      'Clean Harvard architecture with dedicated 12-bit instruction ROM and 8× 4-bit general-purpose registers (R0–R7).',
      'Custom 4-ISA control decoder supporting arithmetic addition, two’s complement negation, immediate loads, and conditional jumps.',
      'Modular RTL components: slow clock divider, 3-bit PC, 8-way 4-bit multiplexers, and 7-segment LUT decoder.',
      'Fully verified via behavioral testbenches and synthesized onto a Xilinx Basys 3 Artix-7 FPGA board.',
    ],
    metrics: [
      { label: 'Registers', value: '8 × 4-bit' },
      { label: 'ISA', value: '4 Instructions' },
      { label: 'Target', value: 'Artix-7 FPGA' },
    ],
    coverImage: '/pic/generated/nanoprocessor-1.svg',
    slides: [
      {
        src: '/pic/generated/nanoprocessor-1.svg',
        caption: 'Harvard-architecture 4-bit nanoprocessor datapath, 8-register bank, and 4-ISA decoder schematic.',
        tag: 'RTL Schematic',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Nano-Processor-Design',
  },
  {
    slug: 'cyber-neon-desktop',
    title: 'Cyber Neon Desktop',
    subtitle: 'Version-Controlled Hyprland Linux Environment',
    category: 'Systems & Hardware',
    year: '2025',
    featured: false,
    role: 'Linux Systems Customizer',
    summary:
      'Custom version-controlled cyberpunk Linux desktop engineered with Hyprland, Waybar, Neovim, and automated Bash bootstrap scripts.',
    overview:
      'A high-velocity keyboard-driven Linux development environment built on the Hyprland Wayland compositor. Everything—from dynamic tiling layouts, shader blur rules, and custom Waybar system telemetry to a Lua-configured Neovim LSP setup—is declaratively version-controlled and deployable via idempotent Bash scripts.',
    techStack: ['Linux', 'Hyprland', 'Waybar', 'Neovim', 'Bash'],
    highlights: [
      'Hardware-accelerated Hyprland Wayland compositor with tuned bezier window animations and tiling workflows.',
      'Bespoke Waybar JSONC modules and CSS styling surfacing live CPU, memory, audio, and workspace telemetry.',
      'Modular Neovim IDE configuration with Treesitter, Telescope, and LSP bindings for C, Java, Python, and TypeScript.',
      'One-command reproducible dotfiles bootstrapper written in Bash.',
    ],
    metrics: [
      { label: 'Compositor', value: 'Hyprland Wayland' },
      { label: 'Editor', value: 'Neovim Lua' },
      { label: 'Setup', value: '100% Dotfiles' },
    ],
    coverImage: '/pic/generated/cyber-neon-1.svg',
    slides: [
      {
        src: '/pic/generated/cyber-neon-1.svg',
        caption: 'Hyprland tiling workspace layout with Waybar telemetry, Neovim config, and dotfiles structure.',
        tag: 'Desktop Config',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Cyber-Neon-Desktop',
  },
  {
    slug: 'integral-math-hub',
    title: 'Integral Math Hub',
    subtitle: 'Gamified A/L Combined Mathematics Platform',
    category: 'AI & ML',
    year: '2025',
    featured: false,
    role: 'Founder & Full-Stack Developer',
    summary:
      'Gamified Sri Lankan A/L Combined Mathematics learning platform featuring syllabus mastery trees and personalized AI study plans.',
    overview:
      'Born directly from tutoring A/L Combined Mathematics students to a 70% A-pass rate, Integral Math Hub turns rigorous Pure and Applied Mathematics revision into an engaging, structured experience. Built with React, TypeScript, and Supabase, it pairs mastery progression, timed problem drills, and AI-personalized study roadmaps.',
    techStack: ['React', 'Supabase', 'TypeScript', 'Tailwind CSS', 'AI Planning'],
    highlights: [
      'Structured syllabus mastery tree spanning Calculus, Complex Numbers, Differential Equations, and Mechanics.',
      'Personalized AI study planner adapting weekly problem sets to individual student weak spots.',
      'Gamified XP, daily streaks, and timed past-paper sprint modes that sustain student momentum.',
      'Backed by Supabase Auth and PostgreSQL for real-time progress persistence.',
    ],
    metrics: [
      { label: 'Pedagogy', value: '70% A-Pass Proven' },
      { label: 'Domain', value: 'A/L Combined Maths' },
      { label: 'Backend', value: 'Supabase' },
    ],
    coverImage: '/pic/generated/integral-math-1.svg',
    slides: [
      {
        src: '/pic/generated/integral-math-1.svg',
        caption: 'Integral Math Hub mastery tree, harmonic integral visualizer, and AI study roadmap.',
        tag: 'EdTech Platform',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/integral-math-hub',
  },
  {
    slug: 'sms-spam-classifier',
    title: 'Neural Network SMS Spam Classifier',
    subtitle: '1D CNN Natural Language Processing Model',
    category: 'AI / ML Models',
    year: '2026',
    featured: false,
    role: 'Deep Learning & NLP Engineer',
    summary:
      'CNN based NLP model classifying SMS messages as spam or legitimate, evaluated with precision, recall, and confusion matrices.',
    overview:
      'An end-to-end deep learning text classification pipeline built in TensorFlow and Keras to detect spam SMS traffic with high reliability. Messages are preprocessed with learned token vectorization and dense word embeddings before passing through 1D convolutional n-gram filters and global max-pooling layers, rigorously validated via precision, recall, F1 score, and confusion matrix analysis.',
    techStack: ['Python', 'TensorFlow', 'Keras', 'Scikit Learn', 'NLP'],
    highlights: [
      '1D Convolutional Neural Network architecture capturing local spam phrase patterns and n-gram semantics.',
      'End-to-end Keras TextVectorization and trainable embedding layer for clean raw-text inference.',
      'Comprehensive Scikit-Learn evaluation pipeline tracking precision, recall, F1 score, and confusion matrices.',
      'Regularized dense classification head preventing overfitting on imbalanced SMS ham/spam distributions.',
    ],
    metrics: [
      { label: 'Architecture', value: '1D CNN NLP' },
      { label: 'Framework', value: 'TensorFlow / Keras' },
      { label: 'Evaluation', value: 'Precision · Recall · CM' },
    ],
    coverImage: '/pic/generated/sms-spam-1.svg',
    slides: [
      {
        src: '/pic/generated/sms-spam-1.svg',
        caption: '1D CNN SMS Spam Classifier pipeline, confusion matrix metrics, and live inference diagnostics.',
        tag: 'NLP Architecture',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Neural-Network-SMS-Spam-Classifier',
  },
  {
    slug: 'healthcare-cost-prediction',
    title: 'Healthcare Cost Prediction using Deep Learning',
    subtitle: 'Neural Regression Model for Medical Expense Forecasting',
    category: 'AI / ML Models',
    year: '2025',
    featured: false,
    role: 'Machine Learning Engineer',
    summary:
      'Deep learning regression model predicting healthcare costs, achieving an MAE of $1,351.94 versus a $3,500 requirement.',
    overview:
      'A multi-layer neural network regression pipeline engineered in TensorFlow and Keras to forecast individual annual healthcare expenses from demographic and health risk features. Through careful feature encoding, Keras normalization layers, and hyperparameter tuning, the model achieves a test Mean Absolute Error (MAE) of $1,351.94—outperforming the $3,500 benchmark by more than 61%.',
    techStack: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy'],
    highlights: [
      'Achieved a test Mean Absolute Error (MAE) of $1,351.94 against a $3,500 target threshold.',
      'Clean Pandas & NumPy preprocessing with categorical encoding and Keras Normalization layers.',
      'Tuned multi-layer dense neural network with Adam optimization and validation loss monitoring.',
      'Visual residual diagnostics verifying low prediction variance across smoker and BMI cost brackets.',
    ],
    metrics: [
      { label: 'Test MAE', value: '$1,351.94' },
      { label: 'Requirement', value: '< $3,500' },
      { label: 'Margin Beat', value: '61.4% Better' },
    ],
    coverImage: '/pic/generated/healthcare-cost-1.svg',
    slides: [
      {
        src: '/pic/generated/healthcare-cost-1.svg',
        caption: 'Healthcare Cost Prediction neural regression architecture and $1,351.94 MAE convergence benchmark.',
        tag: 'Regression Benchmark',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Healthcare-Cost-Prediction-using-Deep-Learning',
  },
  {
    slug: 'book-recommendation-knn',
    title: 'Book Recommendation Engine using KNN',
    subtitle: 'Cosine Similarity Collaborative Filtering at Scale',
    category: 'AI / ML Models',
    year: '2025',
    featured: false,
    role: 'ML & Recommender Systems Developer',
    summary:
      'KNN based book recommendation engine using cosine similarity, trained on 1.1M ratings from the Book Crossings dataset.',
    overview:
      'An item-based collaborative filtering recommendation system built with Scikit-Learn K-Nearest Neighbors over the 1.1 million-rating Book-Crossings corpus. By filtering statistical sparsity outliers and pivoting reader preferences into a memory-efficient sparse matrix, the engine computes cosine distances to surface highly relevant title recommendations in milliseconds.',
    techStack: ['Python', 'Scikit Learn', 'Pandas', 'KNN'],
    highlights: [
      'Trained on 1.1M user ratings from the Book-Crossings dataset with statistical significance filtering.',
      'Compressed sparse matrix representation enabling fast memory-efficient KNN neighbor lookups.',
      'Cosine similarity distance metric identifying closely aligned reading profiles across genres.',
      'Clean query API returning top-K nearest book recommendations ranked by similarity distance.',
    ],
    metrics: [
      { label: 'Dataset Scale', value: '1.1M Ratings' },
      { label: 'Algorithm', value: 'Cosine KNN' },
      { label: 'Corpus', value: 'Book Crossings' },
    ],
    coverImage: '/pic/generated/book-knn-1.svg',
    slides: [
      {
        src: '/pic/generated/book-knn-1.svg',
        caption: 'Cosine similarity KNN neighborhood space trained on 1.1M Book-Crossings ratings.',
        tag: 'Recommender Model',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Book-Recommendation-Engine',
  },
  {
    slug: 'tom-jerry-frame-prediction',
    title: 'Tom & Jerry Image / Frame Prediction Model',
    subtitle: 'Deep Learning Computer Vision Frame Classifier',
    category: 'AI / ML Models',
    year: '2025/2026',
    featured: false,
    role: 'Computer Vision Engineer',
    summary:
      'Deep learning computer vision model trained to detect and predict Tom and Jerry characters and scenes from cartoon frames.',
    overview:
      'A convolutional neural network computer vision pipeline built with TensorFlow and Keras to identify character appearances (Tom, Jerry, both, or background scenes) across extracted animation frames. Designed with spatial augmentation, stacked Conv2D/BatchNorm feature extractors, and dropout regularization to handle rapid cartoon motion blur and varied lighting.',
    techStack: ['Python', 'TensorFlow', 'Keras', 'Computer Vision', 'CNN'],
    highlights: [
      'Deep Conv2D + MaxPooling architecture learning character silhouettes, color palettes, and scene cues.',
      'Image augmentation pipeline improving robustness against motion blur, occlusion, and frame crops.',
      'Multi-class frame classifier distinguishing Tom, Jerry, dual-character interactions, and scene-only frames.',
      'End-to-end training, validation accuracy tracking, and single-frame inference pipeline in Keras.',
    ],
    metrics: [
      { label: 'Task', value: 'Frame Prediction' },
      { label: 'Backbone', value: 'Deep CNN' },
      { label: 'Domain', value: 'Computer Vision' },
    ],
    coverImage: '/pic/generated/tom-jerry-cnn-1.svg',
    slides: [
      {
        src: '/pic/generated/tom-jerry-cnn-1.svg',
        caption: 'Deep CNN cartoon frame detection pipeline predicting Tom, Jerry, and multi-character scenes.',
        tag: 'Computer Vision',
      },
    ],
    githubUrl: 'https://github.com/Kethmika2004/Tom-Jerry_Image_Classification',
  },
];

export const EDUCATION = [
  {
    institution: 'University of Moratuwa',
    program: 'B.Sc. (Hons) in Computer Science & Engineering',
    period: '2024 — Present',
    metric: 'GPA 3.60 / 4.00',
    details:
      'Specializing in Artificial Intelligence, Machine Learning, Operating Systems, Database Systems, and Full-Stack Software Architecture. Active student leader driving national mathematics initiatives.',
  },
  {
    institution: 'Ananda College, Colombo 10',
    program: 'G.C.E. Advanced Level — Physical Science Stream',
    period: 'Secondary Education',
    metric: 'Combined Maths · Physics · Chemistry',
    details:
      'Forged a strong foundation in analytical problem-solving, mathematics olympiads, leadership, and national-level Eastern Classical Music performance.',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'IYMC Ambassador — Sri Lanka',
    organization: 'International Youth Math Challenge',
    badge: 'Global Leadership',
    highlight: true,
    description:
      'Representing Sri Lanka as Official National Ambassador for the International Youth Math Challenge, mentoring students and expanding national participation in global mathematical problem-solving.',
  },
  {
    title: "National Award + Gold Honour (IYMC '25)",
    organization: 'International Youth Math Challenge 2025',
    badge: 'Gold Honour',
    highlight: true,
    description:
      'Earned the highest national distinction alongside Gold Honour for exceptional performance in rigorous international proof-based mathematics.',
  },
  {
    title: 'President, Mathematics Society — University of Moratuwa',
    organization: "Co-Chair of SLYMC'26 & IUMC'26",
    badge: 'Executive Leadership',
    highlight: true,
    description:
      'Leading the UoM Mathematics Society and co-chairing both the inaugural Sri Lanka Youth Mathematics Challenge (SLYMC’26) and the Inter-University Mathematics Competition (IUMC’26).',
  },
  {
    title: 'Combined Mathematics Tutor',
    organization: 'G.C.E. A/L Physical Science Mentorship',
    badge: '70% A-Pass Rate',
    highlight: false,
    description:
      'Mentoring Advanced Level Combined Mathematics students with deep first-principles clarity, achieving an outstanding 70% A-pass rate.',
  },
  {
    title: 'MoraExtreme Finalist',
    organization: 'IEEE Student Branch — University of Moratuwa',
    badge: 'Competitive Programming',
    highlight: false,
    description:
      'Competed among top algorithmic problem solvers in the 12-hour MoraExtreme algorithmic programming marathon.',
  },
  {
    title: 'Visharad in Eastern Classical Music',
    organization: '1st Place — National Music Competition',
    badge: 'Classical Mastery',
    highlight: false,
    description:
      'Conferred the Visharad title in Eastern Classical Music and awarded 1st Place nationally—bringing the discipline of raga structure, rhythm, and acoustic harmony into software craftsmanship.',
  },
];

export const SKILLS = [
  {
    group: 'AI, ML & Quantum',
    items: [
      'Python',
      'PyTorch / Scikit-Learn',
      'Claude API & LLM Systems',
      'NLP & Hybrid Triage',
      'MLOps & FastAPI',
      'Qiskit & IBM Quantum',
    ],
  },
  {
    group: 'Full-Stack & Databases',
    items: [
      'TypeScript & React',
      'Next.js & Vite',
      'Spring Boot 3 (Java 21)',
      'MySQL 8 (ACID / Triggers)',
      'Supabase & PostgreSQL',
      'Tailwind CSS & Framer Motion',
    ],
  },
  {
    group: 'Systems, OS & Hardware',
    items: [
      'C & x86 Assembly',
      'PintOS Kernel Dev',
      'QEMU & GDB Debugging',
      'VHDL & Artix-7 FPGA',
      'Linux / Hyprland',
      'Git & Docker',
    ],
  },
];
