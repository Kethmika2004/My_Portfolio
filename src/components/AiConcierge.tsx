import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface ChatAction {
  label: string;
  to: string;
  external?: boolean;
}

interface ChatMessage {
  id: number;
  sender: 'assistant' | 'user';
  text: string;
  actions?: ChatAction[];
}

const STARTER_QUESTIONS = [
  'Why hire Yasandu for AI/ML?',
  'Show his OS & systems work',
  'Open KandyPack',
  'Tell me about IYMC & leadership',
];

function buildConciergeReply(query: string): {
  text: string;
  actions?: ChatAction[];
  autoNavigateTo?: string;
  autoOpenExternal?: string;
} {
  const q = query.toLowerCase();

  if (
    q === 'cv' ||
    q.includes(' cv') ||
    q.includes('cv ') ||
    q.includes('resume') ||
    q.includes('curriculum vitae') ||
    q.includes('pdf')
  ) {
    return {
      text: 'Opening **Yasandu Kethmika’s updated Academic CV (PDF)** in a new tab. You can also click the button below anytime to view or download it directly.',
      actions: [
        { label: 'View CV (PDF)', to: PROFILE.cvUrl, external: true },
        { label: 'About & Credentials', to: '/about' },
      ],
      autoOpenExternal: PROFILE.cvUrl,
    };
  }

  // Direct project opening commands
  if (q.includes('kandypack')) {
    return {
      text: 'Opening **KandyPack** — Yasandu’s rail & road supply chain distribution system featuring ACID-compliant MySQL 8 row-locking, stored procedures, 7 database triggers, FastAPI, and Next.js + GSAP.',
      actions: [{ label: 'View KandyPack Case Study', to: '/projects/kandypack' }],
      autoNavigateTo: '/projects/kandypack',
    };
  }

  if (q.includes('chronomed')) {
    return {
      text: 'Opening **ChronoMed 2.1.1** — a multi-portal medical channeling ecosystem built with React, Spring Boot 3, Java 21, Supabase, and a FastAPI AI wait-time predictor.',
      actions: [{ label: 'Open ChronoMed 2.1.1', to: '/projects/chronomed' }],
      autoNavigateTo: '/projects/chronomed',
    };
  }

  if (q.includes('kemiai') || q.includes('saas')) {
    return {
      text: '**KemiAI** is Yasandu’s multimodal AI SaaS kit with streaming Claude chat, PDF/image inspection, voice agent workflows, and a Supabase credit system.',
      actions: [{ label: 'Open KemiAI', to: '/projects/kemiai' }],
      autoNavigateTo: q.includes('open') ? '/projects/kemiai' : undefined,
    };
  }

  if (q.includes('triage') || q.includes('symptom')) {
    return {
      text: '**Symptom Triage Bot** separates a deterministic Scikit-Learn Random Forest + clinical red-flag safety layer from the Claude API conversational interface to prevent dangerous medical hallucinations.',
      actions: [{ label: 'Open Symptom Triage Bot', to: '/projects/symptom-triage-bot' }],
      autoNavigateTo: q.includes('open') ? '/projects/symptom-triage-bot' : undefined,
    };
  }

  if (q.includes('slymc')) {
    return {
      text: '**SLYMC\'26** is the official national web platform for the inaugural Sri Lanka Youth Mathematics Challenge 2026, co-chaired and engineered by Yasandu with the UoM Mathematics Society.',
      actions: [{ label: "Open SLYMC'26", to: '/projects/slymc-26' }],
      autoNavigateTo: q.includes('open') ? '/projects/slymc-26' : undefined,
    };
  }

  if (q.includes('spam') || q.includes('sms')) {
    return {
      text: '**Neural Network SMS Spam Classifier** (2026) is a TensorFlow/Keras 1D CNN NLP pipeline classifying SMS messages as spam or legitimate, evaluated with precision, recall, and confusion matrices.',
      actions: [{ label: 'Open SMS Spam Classifier', to: '/projects/sms-spam-classifier' }],
      autoNavigateTo: q.includes('open') ? '/projects/sms-spam-classifier' : undefined,
    };
  }

  if (q.includes('healthcare') || q.includes('cost') || q.includes('mae') || q.includes('regression')) {
    return {
      text: '**Healthcare Cost Prediction using Deep Learning** (2025) is a TensorFlow/Keras neural regression model achieving a test MAE of **$1,351.94** against a $3,500 target requirement.',
      actions: [{ label: 'Open Healthcare Cost Model', to: '/projects/healthcare-cost-prediction' }],
      autoNavigateTo: q.includes('open') ? '/projects/healthcare-cost-prediction' : undefined,
    };
  }

  if (q.includes('book') || q.includes('knn') || q.includes('recommend')) {
    return {
      text: '**Book Recommendation Engine using KNN** (2025) uses Scikit-Learn cosine similarity over **1.1M ratings** from the Book Crossings dataset.',
      actions: [{ label: 'Open Book Recommender', to: '/projects/book-recommendation-knn' }],
      autoNavigateTo: q.includes('open') ? '/projects/book-recommendation-knn' : undefined,
    };
  }

  if (q.includes('tom') || q.includes('jerry') || q.includes('cartoon') || q.includes('vision') || q.includes('frame')) {
    return {
      text: '**Tom & Jerry Image / Frame Prediction Model** (2025/2026) is a TensorFlow/Keras CNN computer vision model trained to detect and predict Tom and Jerry characters and scenes from cartoon frames.',
      actions: [{ label: 'Open Tom & Jerry CNN', to: '/projects/tom-jerry-frame-prediction' }],
      autoNavigateTo: q.includes('open') ? '/projects/tom-jerry-frame-prediction' : undefined,
    };
  }

  if (q.includes('quantum') || q.includes('qiskit') || q.includes('ibm') || q.includes('qml')) {
    return {
      text: 'In **Quantum Computing Lab**, Yasandu runs real Qiskit & QML experiments on live IBM Quantum superconducting backends (`ibm_fez`, `ibm_marrakesh`, `ibm_kingston`).',
      actions: [{ label: 'Open Quantum Lab', to: '/projects/quantum-computing-lab' }],
      autoNavigateTo: q.includes('open') ? '/projects/quantum-computing-lab' : undefined,
    };
  }

  if (q.includes('os') || q.includes('system') || q.includes('pintos') || q.includes('kernel') || q.includes('fpga') || q.includes('nano')) {
    return {
      text: 'Yasandu’s low-level systems work spans **PintOS User Programs** (x86 OS kernel with stack argument passing, safe user-memory checks, 13 syscalls & semaphore sync), a **4-Bit Nanoprocessor** in VHDL on Artix-7 FPGA, and his reproducible **Cyber Neon Desktop** (Hyprland/Neovim).',
      actions: [
        { label: 'PintOS OS Kernel', to: '/projects/pintos-userprog' },
        { label: '4-Bit Nanoprocessor', to: '/projects/4-bit-nanoprocessor' },
      ],
    };
  }

  if (q.includes('hire') || q.includes('ai') || q.includes('ml') || q.includes('deep learning') || q.includes('why')) {
    return {
      text: 'Yasandu pairs strong mathematical foundations (UoM CSE 3.60 GPA, IYMC ’25 National Award & Gold Honour) with deep AI/ML breadth: **KemiAI** (multimodal Claude SaaS), **Symptom Triage Bot** (Random Forest + LLM safety layer), **Quantum Computing Lab** (IBM QPUs), plus dedicated ML/DL models including **Healthcare Cost Prediction** ($1,351.94 MAE), **SMS Spam CNN**, **1.1M-rating Book KNN**, and **Tom & Jerry Vision CNN**.',
      actions: [
        { label: 'Explore KemiAI', to: '/projects/kemiai' },
        { label: 'Healthcare DL ($1,351 MAE)', to: '/projects/healthcare-cost-prediction' },
        { label: 'All Projects', to: '/projects' },
      ],
    };
  }

  if (q.includes('iymc') || q.includes('leader') || q.includes('math') || q.includes('music') || q.includes('about')) {
    return {
      text: 'Yasandu is the **Official IYMC Ambassador for Sri Lanka**, **IYMC \'25 National Award + Gold Honour** winner, **President of the UoM Mathematics Society** (Co-Chair of SLYMC\'26 & IUMC\'26), a Combined Maths tutor (70% A-pass rate), MoraExtreme Finalist, and a **Visharad in Eastern Classical Music** (1st Place National).',
      actions: [
        { label: 'View About & Achievements', to: '/about' },
        { label: "See SLYMC'26 Website", to: '/projects/slymc-26' },
      ],
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('linkedin')) {
    return {
      text: `You can reach Yasandu directly at **${PROFILE.email}**, or connect on GitHub (@${PROFILE.handle}) and LinkedIn.`,
      actions: [{ label: 'Go to Contact Page', to: '/contact' }],
    };
  }

  if (q.includes('project') || q.includes('all')) {
    return {
      text: `Yasandu has ${PROJECTS.length} engineering builds across AI/ML, AI / ML Models, Full-Stack Systems, and OS/FPGA Hardware—each with its own dedicated case study, interactive slide deck, and direct GitHub repo link.`,
      actions: [{ label: `Browse All ${PROJECTS.length} Projects`, to: '/projects' }],
    };
  }

  return {
    text: 'I’m Yasandu’s Portfolio Concierge! Ask me about his **AI/ML projects** (KemiAI, Symptom Triage Bot, Quantum Lab), **full-stack systems** (KandyPack, ChronoMed 2.1.1, SLYMC\'26), **OS kernel & FPGA work** (PintOS, 4-Bit Nanoprocessor), or **IYMC & leadership credentials**.',
    actions: [
      { label: 'All Projects', to: '/projects' },
      { label: 'About Yasandu', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  };
}

/**
 * Floating AI Portfolio Concierge strictly anchored at the bottom-right corner.
 * Never rendered inside the navbar or header.
 */
export const AiConcierge: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'assistant',
      text: 'Hello! I’m Yasandu’s AI Portfolio Concierge. Ask about his AI/ML projects, PintOS kernel work, IYMC leadership, or jump straight to a project.',
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = buildConciergeReply(trimmed);
    setMessages((prev) => {
      const nextId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;
      return [
        ...prev,
        { id: nextId, sender: 'user', text: trimmed },
        { id: nextId + 1, sender: 'assistant', text: reply.text, actions: reply.actions },
      ];
    });

    if (reply.autoOpenExternal) {
      window.open(reply.autoOpenExternal, '_blank', 'noopener,noreferrer');
    } else if (reply.autoNavigateTo) {
      navigate(reply.autoNavigateTo);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Compact Bottom-Right Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[460px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-[375px] flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#11141A]/98 shadow-[0_28px_80px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#F4F1EA]/[0.08] bg-[#151921] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#D4AF37]">
                  <Bot className="h-4 w-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#151921] bg-[#34D399]" />
                </div>
                <div>
                  <p className="font-heading text-xs font-semibold text-[#F4F1EA]">
                    Portfolio Concierge
                  </p>
                  <p className="font-mono text-[10px] text-[#34D399]">
                    CV &amp; Project Knowledge Base
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Concierge"
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#0B0D10] hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 ${
                      msg.sender === 'user'
                        ? 'bg-[#D4AF37] font-medium text-[#0B0D10]'
                        : 'border border-[#F4F1EA]/[0.08] bg-[#181C24] text-[#F4F1EA]/90'
                    }`}
                  >
                    {msg.text.split('**').map((chunk, i) =>
                      i % 2 === 1 ? (
                        <strong
                          key={i}
                          className={
                            msg.sender === 'user' ? 'font-bold' : 'font-semibold text-[#E6C86E]'
                          }
                        >
                          {chunk}
                        </strong>
                      ) : (
                        <span key={i}>{chunk}</span>
                      )
                    )}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) =>
                        action.external ? (
                          <a
                            key={action.to + action.label}
                            href={action.to}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-[11px] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0D10]"
                          >
                            {action.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <button
                            key={action.to + action.label}
                            type="button"
                            onClick={() => {
                              navigate(action.to);
                              setIsOpen(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-[11px] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0D10] cursor-pointer"
                          >
                            {action.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Clickable Starter Questions */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#F4F1EA]/[0.06] bg-[#0E1116] px-3.5 py-2.5">
              {STARTER_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuery(q)}
                  className="rounded-full border border-[#F4F1EA]/12 bg-[#13161C] px-2.5 py-1 text-[11px] text-[#9CA3AF] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F4F1EA] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#F4F1EA]/[0.08] bg-[#0B0D10] px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Yasandu's work..."
                className="flex-1 bg-transparent px-1 text-xs text-[#F4F1EA] placeholder:text-[#9CA3AF]/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0B0D10] transition-colors hover:bg-[#E6C86E] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Trigger Dock */}
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Close AI Portfolio Concierge' : 'Open AI Portfolio Concierge'}
        className="group flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#13161C]/95 px-4 py-3 text-xs font-medium text-[#F4F1EA] shadow-[0_14px_40px_-8px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(212,175,55,0.45)] backdrop-blur-xl transition-all hover:border-[#D4AF37] hover:bg-[#181C24] cursor-pointer"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
          {isOpen ? <X className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
          {!isOpen && (
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#34D399]" />
          )}
        </span>
        <span className="font-heading text-xs font-semibold tracking-wide">
          {isOpen ? 'Close Concierge' : 'Ask AI Concierge'}
        </span>
      </button>
    </div>
  );
};
