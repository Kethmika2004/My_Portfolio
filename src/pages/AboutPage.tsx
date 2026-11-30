import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  GraduationCap,
  Music,
  Sparkles,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, PROFILE, SKILLS } from '../data/portfolioData';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Intro Banner */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
            About &amp; Credentials
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F4F1EA] sm:text-5xl">
            Engineer, Mathematician &amp; Classical Musician
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            I’m <span className="font-medium text-[#F4F1EA]">{PROFILE.name}</span>, a Computer
            Science &amp; Engineering undergraduate at the{' '}
            <span className="font-medium text-[#F4F1EA]">University of Moratuwa</span>. My work sits
            at the intersection of <span className="text-[#D4AF37]">AI/ML engineering</span>,
            <span className="text-[#F4F1EA]"> full-stack distributed software</span>, and{' '}
            <span className="text-[#F4F1EA]">systems-level computing</span>—guided by the same
            rigor that drives competitive mathematics and Eastern Classical Music.
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="obsidian-card gold-rim rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#34D399]">
              <Sparkles className="h-3.5 w-3.5" />
              NATIONAL AMBASSADORSHIP
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#F4F1EA]">
              IYMC Ambassador — Sri Lanka
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              Championing mathematical curiosity nationwide as Official Sri Lanka Ambassador for the
              International Youth Math Challenge &amp; National Award + Gold Honour laureate (IYMC &apos;25).
            </p>
          </div>
        </div>
      </motion.section>

      {/* EDUCATION */}
      <section className="mt-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Academic Foundation
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F4F1EA] sm:text-3xl">
              Education
            </h2>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div key={edu.institution} className="obsidian-card obsidian-card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#9CA3AF]">{edu.period}</span>
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1 font-mono text-xs font-medium text-[#D4AF37]">
                  {edu.metric}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#F4F1EA]">
                {edu.institution}
              </h3>
              <p className="mt-1 font-heading text-sm font-medium text-[#34D399]">
                {edu.program}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">{edu.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP, AWARDS & HONOURS */}
      <section className="mt-20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Distinctions &amp; Community Impact
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F4F1EA] sm:text-3xl">
              Leadership &amp; Achievements
            </h2>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => {
            const isMusic = item.title.includes('Visharad');
            const isTutor = item.title.includes('Tutor');
            const Icon = isMusic ? Music : isTutor ? BookOpen : Award;
            return (
              <div
                key={item.title}
                className={`obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                  item.highlight ? 'border-[#D4AF37]/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        item.highlight
                          ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#D4AF37]'
                          : 'border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#D4AF37]/90">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TECHNICAL CAPABILITIES */}
      <section className="mt-20">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
          Technical Stack
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA] sm:text-3xl">
          Core Engineering Capabilities
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILLS.map((group) => (
            <div key={group.group} className="obsidian-card rounded-2xl p-6">
              <h3 className="font-heading text-base font-semibold text-[#D4AF37]">
                {group.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-[#F4F1EA]/10 bg-[#0B0D10] px-3 py-1.5 font-mono text-xs text-[#F4F1EA]/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <div className="obsidian-card mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl p-7 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#F4F1EA]">
            Inspect the engineering behind these credentials.
          </h3>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Browse all 14 projects including KandyPack, ChronoMed 2.1.1, KemiAI, PintOS Kernel, and
            Deep Learning models.
          </p>
        </div>
        <Link
          to="/projects"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-heading text-sm font-semibold text-[#0B0D10] hover:bg-[#E6C86E] transition-colors"
        >
          View Projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
