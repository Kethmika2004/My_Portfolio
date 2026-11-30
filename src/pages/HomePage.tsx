import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Cpu,
  FileText,
  Music,
  Sigma,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HarmonicWaveCanvas } from '../components/HarmonicWaveCanvas';
import { HeroPortrait } from '../components/HeroPortrait';
import { FeaturedSlider } from '../components/FeaturedSlider';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { useSecrets } from '../context/SecretsContext';

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const HomePage: React.FC = () => {
  const { toggleTerminal } = useSecrets();

  return (
    <div className="relative">
      {/* HERO SECTION WITH SUBTLE HARMONIC SINE WAVE CANVAS */}
      <section className="relative overflow-hidden border-b border-[#F4F1EA]/[0.07]">
        <HarmonicWaveCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Dynamic Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Prominent IYMC Sri Lanka Ambassador Highlight Badge */}
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 backdrop-blur-md">
                <Award className="h-4 w-4 text-[#D4AF37]" />
                <span className="font-mono text-xs font-medium tracking-wide text-[#E6C86E]">
                  IYMC Ambassador, Sri Lanka
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-[#D4AF37]/60 sm:inline-block" />
                <span className="hidden font-mono text-xs text-[#9CA3AF] sm:inline">
                  President, UoM Mathematics Society
                </span>
              </div>

              <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#F4F1EA] sm:text-5xl lg:text-6xl">
                Yasandu Kethmika
                <span className="mt-2 block text-2xl font-bold sm:text-3xl lg:text-[2.15rem] gold-text-gradient">
                  AI Engineering, Full Stack Systems, ML/MLOps &amp; Quantum Computing / QML.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
                Computer Science &amp; Engineering undergraduate at the{' '}
                <span className="text-[#F4F1EA] font-medium">University of Moratuwa</span>{' '}
                (GPA 3.60/4.00), <span className="text-[#D4AF37] font-medium">IYMC Sri Lanka Ambassador</span>,
                and <span className="text-[#F4F1EA] font-medium">Visharad in Eastern Classical Music</span>.
                I architect production AI pipelines, ACID hardened full stack platforms, quantum computing
                workflows, and x86 OS kernels with mathematical clarity.
              </p>

              {/* Focus Area Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[#F4F1EA]/10 bg-[#13161C]/90 px-3 py-1.5 font-mono text-xs text-[#F4F1EA]/90"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 font-heading text-sm font-semibold text-[#0B0D10] transition-all hover:bg-[#E6C86E] hover:shadow-[0_12px_32px_-8px_rgba(212,175,55,0.65)]"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F4F1EA]/15 bg-[#13161C] px-6 py-3.5 font-heading text-sm font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                >
                  About &amp; Achievements
                </Link>

                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F4F1EA]/15 bg-[#13161C] px-5 py-3.5 font-heading text-sm font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                >
                  <FileText className="h-4 w-4 text-[#D4AF37]" />
                  <span>View CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={toggleTerminal}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#34D399]/25 bg-[#34D399]/[0.07] px-4 py-3.5 font-mono text-xs text-[#34D399] transition-all hover:border-[#34D399]/60 hover:bg-[#34D399]/12 cursor-pointer"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Run Terminal
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Hero Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <HeroPortrait />
            </motion.div>
          </div>

          {/* Crisp Credential Ribbon */}
          <div className="mt-16 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {[
              { label: 'University of Moratuwa', value: 'CSE · GPA 3.60', sub: 'B.Sc. (Hons) Undergraduate' },
              { label: 'International Youth Math Challenge', value: "IYMC '25 Gold", sub: 'National Award & SL Ambassador' },
              { label: 'Leadership & Impact', value: 'MathSoc President', sub: "Co Chair SLYMC'26 & IUMC'26" },
              { label: 'Artistry & Discipline', value: 'Visharad Music', sub: '1st Place National Classical' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="obsidian-card rounded-2xl p-4 sm:p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#F4F1EA] sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[#D4AF37]/90">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS HORIZONTAL SLIDER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <FeaturedSlider projects={FEATURED_PROJECTS} />
      </section>

      {/* HARMONIC PHILOSOPHY SECTION */}
      <section className="border-t border-[#F4F1EA]/[0.07] bg-[#0D1015]/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
              Engineering Signature
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA] sm:text-4xl">
              Where First-Principles Math Meets Production Systems
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Sigma,
                title: 'Mathematical Precision',
                desc: 'From IYMC Gold Honour proof-writing and quantum circuits on IBM QPUs to mentoring A/L Combined Maths students to a 70% A-pass rate.',
              },
              {
                icon: Cpu,
                title: 'Full-Stack & Kernel Depth',
                desc: 'Equally at home building multimodal Claude SaaS platforms and ACID MySQL distribution engines as debugging x86 PintOS syscalls in GDB.',
              },
              {
                icon: Music,
                title: 'Classical Harmony',
                desc: 'Trained to Visharad mastery in Eastern Classical Music—shaping clean software rhythm, balanced architecture, and calm execution under pressure.',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="obsidian-card obsidian-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-[#F4F1EA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Subtle Invitation Strip */}
          <div className="obsidian-card mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#34D399]">
                <Sparkles className="h-3.5 w-3.5" />
                OPEN FOR AI/ML &amp; FULL-STACK ENGINEERING ROLES
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA]">
                Want to collaborate on ambitious software or research?
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/12 px-5 py-3 font-heading text-sm font-semibold text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-[#0B0D10]"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
