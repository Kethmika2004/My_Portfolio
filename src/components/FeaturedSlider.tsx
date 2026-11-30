import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';

interface FeaturedSliderProps {
  projects: Project[];
}

export const FeaturedSlider: React.FC<FeaturedSliderProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const count = projects.length;
  const current = projects[activeIndex];
  const nextProject = projects[(activeIndex + 1) % count];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <div className="relative">
      {/* Header row with sleek L/R controls */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
            Featured Systems &amp; AI Showcase
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA] sm:text-4xl">
            Selected Engineering Works
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#9CA3AF]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/12 bg-[#13161C] text-[#F4F1EA] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1EA]/12 bg-[#13161C] text-[#F4F1EA] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Slider Grid: Spotlight Card + Next Preview Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.slug}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="obsidian-card obsidian-card-hover group overflow-hidden rounded-2xl"
            >
              <Link to={`/projects/${current.slug}`} className="block">
                <div className="relative aspect-[16/9.5] overflow-hidden bg-[#0B0D10]">
                  <img
                    src={current.coverImage}
                    alt={`${current.title} — ${current.subtitle}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D10]/80 px-3 py-1 font-mono text-[11px] text-[#D4AF37] backdrop-blur-md">
                      {current.category}
                    </span>
                    <span className="flex items-center gap-1 rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10]/80 px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF] backdrop-blur-md">
                      <Layers className="h-3 w-3 text-[#34D399]" />
                      {current.slides.length} {current.slides.length === 1 ? 'slide' : 'slides'}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#D4AF37]">{current.subtitle}</p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                        {current.title}
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10] text-[#F4F1EA] transition-all group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0B0D10]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {current.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {current.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#F4F1EA]/10 bg-[#0B0D10] px-2.5 py-1 font-mono text-[11px] text-[#F4F1EA]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
              <div className="flex items-center justify-between border-t border-[#F4F1EA]/[0.06] bg-[#0E1116]/70 px-6 py-3 sm:px-7">
                <Link
                  to={`/projects/${current.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D4AF37] hover:underline"
                >
                  Open Case Study &amp; Slide Deck →
                </Link>
                <a
                  href={current.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/12 bg-[#13161C] px-3 py-1.5 font-mono text-xs text-[#F4F1EA] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: Up-Next Peek Card + Quick Selector */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div className="obsidian-card obsidian-card-hover flex-1 overflow-hidden rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                Up Next
              </span>
              <Link to={`/projects/${nextProject.slug}`} className="group mt-3 block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#F4F1EA]/[0.08] bg-[#0B0D10]">
                  <img
                    src={nextProject.coverImage}
                    alt={nextProject.title}
                    className="h-full w-full object-cover object-top opacity-85 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <h4 className="mt-4 font-heading text-lg font-semibold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                  {nextProject.title}
                </h4>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                  {nextProject.summary}
                </p>
              </Link>
            </div>

            <div className="mt-6 border-t border-[#F4F1EA]/[0.08] pt-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  {projects.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => {
                        setDirection(idx > activeIndex ? 1 : -1);
                        setActiveIndex(idx);
                      }}
                      aria-label={`Jump to ${p.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#D4AF37]'
                          : 'w-2 bg-[#F4F1EA]/20 hover:bg-[#F4F1EA]/45'
                      }`}
                    />
                  ))}
                </div>
                <Link
                  to="/projects"
                  className="font-mono text-xs text-[#D4AF37] hover:underline"
                >
                  All {PROJECTS.length} Projects →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
