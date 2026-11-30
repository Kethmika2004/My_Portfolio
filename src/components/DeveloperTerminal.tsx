import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { useSecrets } from '../context/SecretsContext';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'output' | 'accent' | 'emerald' | 'error';
  text: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'cv', 'iymc', 'uname -a', 'projects', 'secret'];

export const DeveloperTerminal: React.FC = () => {
  const { isTerminalOpen, setTerminalOpen, discoverSecret } = useSecrets();
  const navigate = useNavigate();

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'emerald',
      text: 'Harmonic Obsidian Shell v2.6 — Connected to kethmika@uom-cse',
    },
    {
      id: 2,
      type: 'output',
      text: 'Type "help" to list commands, or try "whoami", "iymc", "uname -a", "projects", or "secret".',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isTerminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isTerminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => {
      const startId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;
      return [...prev, ...newLines.map((l, idx) => ({ ...l, id: startId + idx }))];
    });
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const lower = trimmed.toLowerCase();

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [{ type: 'cmd', text: `kethmika@uom:~$ ${trimmed}` }];

    if (lower === 'help') {
      out.push(
        { type: 'accent', text: 'Available Commands:' },
        { type: 'output', text: '  help           List all supported commands' },
        { type: 'output', text: '  whoami         Profile, education & core focus' },
        { type: 'output', text: '  skills         AI/ML, Full-Stack & Systems capabilities' },
        { type: 'output', text: `  projects       Browse all ${PROJECTS.length} projects (use: open <slug>)` },
        { type: 'output', text: '  iymc           IYMC Sri Lanka Ambassadorship & MathSoc leadership' },
        { type: 'output', text: '  uname -a       Print custom PintOS x86 kernel telemetry' },
        { type: 'output', text: '  contact        Display GitHub, LinkedIn & Email' },
        { type: 'output', text: '  cv             Open Yasandu’s updated CV PDF in a new tab' },
        { type: 'output', text: '  secret         Run classified harmonic override' },
        { type: 'output', text: '  clear          Clear terminal buffer' }
      );
    } else if (lower === 'whoami') {
      out.push(
        { type: 'accent', text: `${PROFILE.name} — ${PROFILE.title}` },
        { type: 'output', text: `Education : ${PROFILE.degree}, ${PROFILE.university} (GPA ${PROFILE.gpa})` },
        { type: 'output', text: `School    : ${PROFILE.school}` },
        { type: 'output', text: 'Focus     : AI Engineering, Full-Stack Systems, ML/MLOps, OS Kernels' },
        { type: 'emerald', text: 'Honours   : IYMC Sri Lanka Ambassador · MathSoc President · Visharad Musician' }
      );
    } else if (lower === 'skills') {
      out.push({ type: 'accent', text: 'Technical Capabilities:' });
      for (const group of SKILLS) {
        out.push({ type: 'output', text: `  [${group.group}] -> ${group.items.join(', ')}` });
      }
    } else if (lower === 'projects') {
      out.push({ type: 'accent', text: `Projects (${PROJECTS.length}) — type "open <slug>" to jump directly:` });
      for (const p of PROJECTS) {
        out.push({
          type: 'output',
          text: `  • ${p.slug.padEnd(22, ' ')} | ${p.title} (${p.techStack.slice(0, 3).join(', ')})`,
        });
      }
    } else if (lower.startsWith('open ')) {
      const targetSlug = lower.replace(/^open\s+/, '').trim();
      const matched = PROJECTS.find(
        (p) => p.slug === targetSlug || p.title.toLowerCase().includes(targetSlug)
      );
      if (matched) {
        out.push({ type: 'emerald', text: `Navigating to /projects/${matched.slug} (${matched.title})...` });
        appendLines(out);
        window.setTimeout(() => {
          navigate(`/projects/${matched.slug}`);
          setTerminalOpen(false);
        }, 420);
        return;
      } else {
        out.push({
          type: 'error',
          text: `Project "${targetSlug}" not found. Type "projects" to see valid slugs.`,
        });
      }
    } else if (lower === 'iymc') {
      out.push(
        { type: 'accent', text: 'International Youth Math Challenge (IYMC) & Leadership' },
        { type: 'emerald', text: '★ Official IYMC Ambassador — Sri Lanka' },
        { type: 'output', text: "★ National Award + Gold Honour — IYMC '25" },
        { type: 'output', text: "★ President, Mathematics Society — University of Moratuwa" },
        { type: 'output', text: "★ Co-Chair — SLYMC'26 (Sri Lanka Youth Math Challenge) & IUMC'26" },
        { type: 'output', text: '★ Combined Mathematics Tutor — 70% A-Pass Rate' }
      );
    } else if (lower === 'uname -a' || lower === 'uname') {
      out.push(
        {
          type: 'emerald',
          text: 'PintOS kethmika-x86 1.0.4-userprog #26 SMP PREEMPT i386 GNU/PintOS',
        },
        {
          type: 'output',
          text: 'Kernel Modules: stack_arg_pass | safe_uaddr_validate | 13_posix_syscalls | sema_sync',
        },
        {
          type: 'output',
          text: 'Verified on: QEMU i386 + GDB · Repo: github.com/Kethmika2004/PintOS-UserProg',
        }
      );
    } else if (lower === 'cv' || lower === 'resume') {
      out.push(
        { type: 'accent', text: 'Curriculum Vitae — Yasandu Kethmika' },
        { type: 'emerald', text: `Opening ${PROFILE.cvUrl} in a new browser tab...` }
      );
      window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer');
    } else if (lower === 'contact') {
      out.push(
        { type: 'accent', text: 'Direct Channels:' },
        { type: 'output', text: `  Email    : ${PROFILE.email}` },
        { type: 'output', text: `  GitHub   : ${PROFILE.github}` },
        { type: 'output', text: `  LinkedIn : ${PROFILE.linkedin}` },
        { type: 'output', text: `  Location : ${PROFILE.location} (${PROFILE.coordinates})` }
      );
    } else if (lower === 'secret') {
      discoverSecret('terminal-secret');
      out.push(
        { type: 'accent', text: '═══ CLASSIFIED HARMONIC FREQUENCY UNLOCKED ═══' },
        { type: 'emerald', text: '♪ Raga Gaud Sarang × Fourier Transform × PintOS Ring-0 = Harmonic Obsidian' },
        {
          type: 'output',
          text: 'Fun fact: Whether balancing an x86 kernel semaphore or improvising a classical alaap,',
        },
        {
          type: 'output',
          text: 'precision and timing govern everything. Secret #2 registered in tracker!',
        }
      );
    } else {
      out.push({
        type: 'error',
        text: `zsh: command not found: ${trimmed}. Type "help" for available commands.`,
      });
    }

    appendLines(out);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <AnimatePresence>
      {isTerminalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/80 p-4 backdrop-blur-md"
          onClick={() => setTerminalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[540px] max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0D1015] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)]"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b border-[#F4F1EA]/[0.08] bg-[#13161C] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EA]/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#F4F1EA]">
                  <TerminalIcon className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>kethmika@uom-cse — interactive shell</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                aria-label="Close terminal"
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#0B0D10] hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output Area */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto px-5 py-4 font-mono text-xs leading-relaxed sm:text-[13px]"
            >
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={`whitespace-pre-wrap break-words py-0.5 ${
                    line.type === 'cmd'
                      ? 'mt-2 font-semibold text-[#F4F1EA]'
                      : line.type === 'accent'
                      ? 'text-[#D4AF37]'
                      : line.type === 'emerald'
                      ? 'text-[#34D399]'
                      : line.type === 'error'
                      ? 'text-rose-400'
                      : 'text-[#9CA3AF]'
                  }`}
                >
                  {line.text}
                </div>
              ))}
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F4F1EA]/[0.06] bg-[#101319] px-4 py-2">
              <span className="mr-1 font-mono text-[10px] text-[#9CA3AF]">Quick run:</span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-[#F4F1EA]/10 bg-[#13161C] px-2 py-0.5 font-mono text-[11px] text-[#F4F1EA]/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#F4F1EA]/[0.08] bg-[#0B0D10] px-4 py-3 font-mono text-xs sm:text-sm"
            >
              <span className="shrink-0 text-[#34D399]">kethmika@uom:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (e.g. help, uname -a, secret)..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[#F4F1EA] placeholder:text-[#9CA3AF]/50 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
