import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers, Search } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/portfolioData';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI & ML',
  'AI / ML Models',
  'Full-Stack',
  'Systems & Hardware',
];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const catMatch = selectedCategory === 'All' || project.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl"
      >
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
          Engineering Portfolio · {PROJECTS.length} Builds
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F4F1EA] sm:text-5xl">
          Projects &amp; Technical Case Studies
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
          Click any project to inspect its dedicated case study, interactive screenshot slide deck,
          engineering architecture, and source links.
        </p>
      </motion.div>

      {/* Filter & Search Bar */}
      <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl border px-4 py-2 font-mono text-xs transition-all cursor-pointer ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'border-[#F4F1EA]/10 bg-[#13161C] text-[#9CA3AF] hover:border-[#F4F1EA]/25 hover:text-[#F4F1EA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or name..."
            className="w-full rounded-xl border border-[#F4F1EA]/12 bg-[#13161C] py-2.5 pl-10 pr-4 text-sm text-[#F4F1EA] placeholder:text-[#9CA3AF]/70 focus:border-[#D4AF37]/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <div className="obsidian-card mt-12 rounded-2xl p-12 text-center">
          <p className="font-heading text-lg text-[#F4F1EA]">No matching projects found.</p>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Try clearing your filter or searching for technologies like React, Python, MySQL, or C.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 font-mono text-xs text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="obsidian-card obsidian-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <Link to={`/projects/${project.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#090B0E]">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-transparent to-transparent" />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full border border-[#D4AF37]/35 bg-[#0B0D10]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#D4AF37] backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#F4F1EA]/90 backdrop-blur-md">
                    <Layers className="h-3 w-3 text-[#34D399]" />
                    {project.slides.length} {project.slides.length === 1 ? 'Slide' : 'Slides'}
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/projects/${project.slug}`} className="block">
                      <p className="font-mono text-[11px] text-[#D4AF37]/90">{project.year}</p>
                      <h2 className="mt-0.5 font-heading text-xl font-bold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                        {project.title}
                      </h2>
                    </Link>
                    <Link
                      to={`/projects/${project.slug}`}
                      aria-label={`Open ${project.title} case study`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10] text-[#9CA3AF] transition-all group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 space-y-4 border-t border-[#F4F1EA]/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#F4F1EA]/[0.08] bg-[#0B0D10] px-2 py-0.5 font-mono text-[10px] text-[#F4F1EA]/85"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-[#9CA3AF]">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="font-mono text-xs text-[#D4AF37] hover:underline"
                    >
                      View Case Study →
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#F4F1EA]/12 bg-[#0B0D10] px-2.5 py-1 font-mono text-[11px] text-[#F4F1EA]/90 transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
