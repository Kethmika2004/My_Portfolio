import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { PhotoSlideDeck } from '../components/PhotoSlideDeck';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : undefined;

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37]">
          404 // Project Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F4F1EA]">
          We couldn’t locate that project.
        </h1>
        <p className="mt-3 text-sm text-[#9CA3AF]">
          Explore all {PROJECTS.length} engineering builds in the portfolio archive.
        </p>
        <Link
          to="/projects"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-heading text-sm font-semibold text-[#0B0D10]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Back Breadcrumb */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#D4AF37]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to All Projects
      </Link>

      {/* Project Header */}
      <div className="mt-6 flex flex-col justify-between gap-6 border-b border-[#F4F1EA]/[0.08] pb-8 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 font-mono text-xs text-[#D4AF37]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#9CA3AF]">{project.year}</span>
            <span className="h-1 w-1 rounded-full bg-[#F4F1EA]/25" />
            <span className="font-mono text-xs text-[#34D399]">{project.role}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F4F1EA] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-heading text-lg text-[#D4AF37]/90">{project.subtitle}</p>
        </div>

        {/* Action Buttons: GitHub + Live Demo */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#F4F1EA]/15 bg-[#13161C] px-5 py-3 font-heading text-sm font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-heading text-sm font-semibold text-[#0B0D10] transition-all hover:bg-[#E6C86E]"
            >
              Live Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      {/* Interactive Photo Slide Deck */}
      <div className="mt-10">
        <PhotoSlideDeck slides={project.slides} projectTitle={project.title} />
      </div>

      {/* Key Metrics Bar */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="obsidian-card rounded-2xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
              {metric.label}
            </p>
            <p className="mt-1 font-display text-xl font-bold text-[#F4F1EA]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Overview, Engineering Highlights & Tech Stack */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="obsidian-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#F4F1EA]">
              Project Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
              {project.overview}
            </p>
          </section>

          <section className="obsidian-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#F4F1EA]">
              Key Engineering Highlights
            </h2>
            <ul className="mt-5 space-y-3.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" />
                  <span className="text-sm leading-relaxed text-[#F4F1EA]/90 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Sticky Tech Stack Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="obsidian-card rounded-2xl p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Tech Stack
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#F4F1EA]/12 bg-[#0B0D10] px-3 py-1.5 font-mono text-xs text-[#F4F1EA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="obsidian-card rounded-2xl p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Resources
            </h3>
            <div className="mt-4 space-y-2.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#F4F1EA]/10 bg-[#0B0D10] px-4 py-3 text-sm text-[#F4F1EA] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  Source Repository
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-3 text-sm font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/20"
                >
                  <span>Production Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div className="rounded-xl border border-[#F4F1EA]/[0.06] bg-[#0B0D10]/60 px-4 py-3 text-xs text-[#9CA3AF]">
                  Full architecture, setup guide &amp; documentation available in the GitHub repo.
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Next / Previous Project Navigation */}
      <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#F4F1EA]/[0.08] pt-8 sm:grid-cols-2">
        <Link
          to={`/projects/${prevProject.slug}`}
          className="obsidian-card obsidian-card-hover group rounded-2xl p-5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9CA3AF]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous Project
          </span>
          <p className="mt-2 font-heading text-lg font-semibold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
            {prevProject.title}
          </p>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="obsidian-card obsidian-card-hover group rounded-2xl p-5 sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9CA3AF] sm:justify-end">
            Next Project
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <p className="mt-2 font-heading text-lg font-semibold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
            {nextProject.title}
          </p>
        </Link>
      </div>
    </motion.article>
  );
};
