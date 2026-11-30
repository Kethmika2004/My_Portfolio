import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ProjectSlide } from '../data/portfolioData';

interface PhotoSlideDeckProps {
  slides: ProjectSlide[];
  projectTitle: string;
}

export const PhotoSlideDeck: React.FC<PhotoSlideDeckProps> = ({ slides, projectTitle }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLightbox, setIsLightbox] = useState(false);

  // Reset slide index if user navigates directly from one project to another
  useEffect(() => {
    setIndex(0);
  }, [projectTitle]);

  const total = slides.length;
  const activeSlide = slides[index] ?? slides[0];

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard ArrowLeft / ArrowRight navigation + Escape for lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Escape' && isLightbox) {
        setIsLightbox(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, isLightbox]);

  return (
    <div className="space-y-4">
      {/* Main Media Viewer */}
      <div className="obsidian-card relative overflow-hidden rounded-2xl">
        <div className="relative aspect-[16/10] w-full bg-[#090B0E]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={activeSlide.src}
              src={activeSlide.src}
              alt={`${projectTitle} — ${activeSlide.caption}`}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-contain"
            />
          </AnimatePresence>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={goPrev}
            disabled={total <= 1}
            aria-label="Previous screenshot"
            className={`absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#0B0D10]/85 text-[#F4F1EA] backdrop-blur-md transition-all sm:left-5 ${
              total <= 1
                ? 'cursor-not-allowed opacity-35'
                : 'cursor-pointer hover:border-[#D4AF37] hover:bg-[#13161C] hover:text-[#D4AF37]'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={total <= 1}
            aria-label="Next screenshot"
            className={`absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#0B0D10]/85 text-[#F4F1EA] backdrop-blur-md transition-all sm:right-5 ${
              total <= 1
                ? 'cursor-not-allowed opacity-35'
                : 'cursor-pointer hover:border-[#D4AF37] hover:bg-[#13161C] hover:text-[#D4AF37]'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Top Bar: Slide Tag & Zoom */}
          <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {activeSlide.tag && (
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D10]/85 px-3 py-1 font-mono text-[11px] text-[#D4AF37] backdrop-blur-md">
                  {activeSlide.tag}
                </span>
              )}
              <span className="rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10]/85 px-3 py-1 font-mono text-[11px] text-[#F4F1EA] backdrop-blur-md">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightbox(true)}
              aria-label="Inspect slide fullscreen"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#0B0D10]/85 text-[#F4F1EA] backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Caption & Keyboard Hint Strip */}
        <div className="flex flex-col justify-between gap-2 border-t border-[#F4F1EA]/[0.08] bg-[#13161C] px-5 py-3.5 sm:flex-row sm:items-center">
          <p className="text-sm text-[#F4F1EA]/90">{activeSlide.caption}</p>
          <span className="shrink-0 font-mono text-[11px] text-[#9CA3AF]">
            Use ← / → keys to navigate
          </span>
        </div>
      </div>

      {/* Thumbnail Filmstrip for Multi-Slide Projects */}
      {total > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {slides.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => {
                setDirection(idx > index ? 1 : -1);
                setIndex(idx);
              }}
              className={`group relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl border transition-all cursor-pointer sm:w-32 ${
                idx === index
                  ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40'
                  : 'border-[#F4F1EA]/10 opacity-60 hover:opacity-100'
              }`}
              aria-label={`View slide ${idx + 1}: ${slide.tag ?? slide.caption}`}
            >
              <img
                src={slide.src}
                alt={slide.caption}
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-1 right-1 rounded bg-[#0B0D10]/80 px-1.5 py-0.5 font-mono text-[9px] text-[#F4F1EA]">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/95 p-4 backdrop-blur-xl sm:p-8"
            onClick={() => setIsLightbox(false)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsLightbox(false)}
                aria-label="Close fullscreen preview"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/15 bg-[#13161C] text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeSlide.src}
                alt={activeSlide.caption}
                className="max-h-[80vh] w-auto rounded-xl border border-[#F4F1EA]/12 object-contain"
              />
              <p className="mt-4 text-center text-sm text-[#F4F1EA]/90">{activeSlide.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
