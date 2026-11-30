import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('AI/ML or Full-Stack Engineering Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API unavailable
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio] ${topic} — from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-2xl"
      >
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
          Connect
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F4F1EA] sm:text-5xl">
          Let’s Build Something Remarkable
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
          Whether you’re hiring for AI/ML, MLOps, or full-stack engineering internships, inviting
          speakers for mathematics initiatives (IYMC / SLYMC), or collaborating on systems research—reach
          out directly.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="obsidian-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#34D399]">
              <span className="h-2 w-2 rounded-full bg-[#34D399] animate-pulse" />
              DIRECT EMAIL
            </div>
            <p className="mt-3 break-all font-mono text-sm text-[#F4F1EA]">{PROFILE.email}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 font-heading text-xs font-semibold text-[#0B0D10] hover:bg-[#E6C86E] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Mail Client
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F4F1EA]/12 bg-[#0B0D10] px-3.5 py-2 font-mono text-xs text-[#F4F1EA] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#34D399]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="obsidian-card obsidian-card-hover flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F4F1EA]/10 bg-[#0B0D10] text-[#F4F1EA]">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-sm font-semibold text-[#F4F1EA]">GitHub</p>
                <p className="font-mono text-xs text-[#9CA3AF]">github.com/Kethmika2004</p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#D4AF37]">Visit →</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="obsidian-card obsidian-card-hover flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F4F1EA]/10 bg-[#0B0D10] text-[#F4F1EA]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-sm font-semibold text-[#F4F1EA]">LinkedIn</p>
                <p className="font-mono text-xs text-[#9CA3AF]">yasandu-kethmika-88a428337</p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#D4AF37]">Connect →</span>
          </a>

          <div className="obsidian-card rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              <div>
                <p className="text-sm font-medium text-[#F4F1EA]">
                  University of Moratuwa, Sri Lanka
                </p>
                <p className="font-mono text-xs text-[#9CA3AF]">{PROFILE.coordinates} · UTC+05:30</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Inquiry Form */}
        <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#34D399]/40 bg-[#34D399]/12 text-[#34D399]">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#F4F1EA]">
                Message Draft Ready
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                Thank you, <span className="text-[#F4F1EA]">{name}</span>! Your note has been
                formatted cleanly. Launch your mail app below to deliver it directly to Yasandu’s
                inbox.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-heading text-sm font-semibold text-[#0B0D10] hover:bg-[#E6C86E]"
                >
                  <Send className="h-4 w-4" />
                  Send via Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="rounded-xl border border-[#F4F1EA]/12 bg-[#0B0D10] px-5 py-3 font-mono text-xs text-[#9CA3AF] hover:text-[#F4F1EA] cursor-pointer"
                >
                  Compose Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F4F1EA]">
                  Send a Note
                </h2>
                <p className="mt-1 text-xs text-[#9CA3AF]">
                  Responses typically within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-[#9CA3AF]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Perera"
                    className="mt-1.5 w-full rounded-xl border border-[#F4F1EA]/12 bg-[#0B0D10] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#9CA3AF]/50 focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-[#9CA3AF]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#F4F1EA]/12 bg-[#0B0D10] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#9CA3AF]/50 focus:border-[#D4AF37]/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block font-mono text-xs text-[#9CA3AF]">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#F4F1EA]/12 bg-[#0B0D10] px-4 py-3 text-sm text-[#F4F1EA] focus:border-[#D4AF37]/60 focus:outline-none"
                >
                  <option>AI/ML or Full-Stack Engineering Role</option>
                  <option>Research / Quantum / Systems Collaboration</option>
                  <option>IYMC Sri Lanka / SLYMC&apos;26 Mathematics Outreach</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs text-[#9CA3AF]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team, project, or opportunity..."
                  className="mt-1.5 w-full rounded-xl border border-[#F4F1EA]/12 bg-[#0B0D10] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#9CA3AF]/50 focus:border-[#D4AF37]/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 font-heading text-sm font-semibold text-[#0B0D10] transition-all hover:bg-[#E6C86E] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Prepare Direct Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
