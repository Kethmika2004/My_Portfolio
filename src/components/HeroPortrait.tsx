import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ScanEye, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useSecrets } from '../context/SecretsContext';

export const HeroPortrait: React.FC = () => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { discoverSecret, discovered } = useSecrets();

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [cursor, setCursor] = useState({ x: 50, y: 45 });
  const [isHovered, setIsHovered] = useState(false);
  const [xrayLocked, setXrayLocked] = useState(false);

  const hoverTimerRef = useRef<number | null>(null);
  const secretFound = discovered.includes('portrait-xray');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    setCursor({ x: px, y: py });
    setTilt({
      rotateX: ((50 - py) / 50) * 7,
      rotateY: ((px - 50) / 50) * 9,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      discoverSecret('portrait-xray');
    }, 650);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleToggleXray = () => {
    setXrayLocked((prev) => {
      const next = !prev;
      if (next) discoverSecret('portrait-xray');
      return next;
    });
  };

  const xrayActive = isHovered || xrayLocked;

  return (
    <div className="relative mx-auto w-full max-w-[430px]" style={{ perspective: '1100px' }}>
      {/* Outer subtle ambient champagne-gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-radial from-[#D4AF37]/16 via-[#D4AF37]/4 to-transparent blur-2xl"
      />

      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleToggleXray}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.6 }}
        className="obsidian-card group relative aspect-[4/4.55] w-full cursor-pointer overflow-hidden rounded-[1.75rem] border border-[#F4F1EA]/12 select-none"
        style={{ transformStyle: 'preserve-3d' }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleXray();
          }
        }}
        aria-label="Interactive hero portrait — hover or activate for X-Ray mathematical blueprint reveal"
      >
        {/* Studio Obsidian Backplate with Golden Architectural Rings */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(212,175,55,0.19)_0%,rgba(19,22,28,0.92)_52%,rgba(11,13,16,0.99)_100%)]"
        />

        {/* Delicate static geometric arcs behind portrait */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 460"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <circle cx="200" cy="195" r="136" stroke="#D4AF37" strokeOpacity="0.22" strokeWidth="0.8" fill="none" />
          <circle
            cx="200"
            cy="195"
            r="168"
            stroke="#F4F1EA"
            strokeOpacity="0.08"
            strokeWidth="0.7"
            strokeDasharray="4 6"
            fill="none"
          />
          <line x1="24" y1="195" x2="376" y2="195" stroke="#F4F1EA" strokeOpacity="0.05" strokeWidth="0.7" />
          <line x1="200" y1="24" x2="200" y2="436" stroke="#F4F1EA" strokeOpacity="0.05" strokeWidth="0.7" />
        </svg>

        {/* Yasandu's Real Portrait Photo (cutout PNG anchored cleanly at bottom) */}
        <img
          src={PROFILE.heroPortrait}
          alt="Yasandu Kethmika — Computer Science & Engineering Undergraduate and IYMC Sri Lanka Ambassador"
          className="relative z-10 h-full w-full object-contain object-bottom pt-6 transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          style={{
            filter: xrayActive
              ? 'contrast(1.06) brightness(0.95) drop-shadow(0 14px 28px rgba(0,0,0,0.7))'
              : 'drop-shadow(0 18px 34px rgba(0,0,0,0.75))',
          }}
        />

        {/* Creative X-Ray / Mathematical Blueprint Overlay revealed under cursor or lock */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: xrayActive ? 1 : 0,
            clipPath: xrayLocked
              ? 'circle(120% at 50% 50%)'
              : `circle(128px at ${cursor.x}% ${cursor.y}%)`,
            background:
              'radial-gradient(circle at center, rgba(11,13,16,0.72) 0%, rgba(11,13,16,0.88) 100%)',
          }}
        >
          {/* Blueprint engineering grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(212,175,55,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Mathematical curves, wireframe & kernel code overlay */}
          <svg viewBox="0 0 400 460" className="absolute inset-0 h-full w-full">
            {/* Golden ratio spiral / harmonic curves */}
            <path
              d="M 20 260 Q 110 130, 200 230 T 380 210"
              stroke="#D4AF37"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M 20 295 Q 110 190, 200 265 T 380 245"
              stroke="#34D399"
              strokeWidth="1.1"
              strokeDasharray="5 4"
              fill="none"
            />
            {/* Wireframe geometry around head/shoulders */}
            <polygon
              points="200,56 266,112 246,192 154,192 134,112"
              stroke="#D4AF37"
              strokeOpacity="0.65"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="200" cy="128" r="56" stroke="#34D399" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="3 4" fill="none" />
            <line x1="134" y1="112" x2="266" y2="112" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.8" />
            <line x1="200" y1="56" x2="200" y2="395" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="0.8" strokeDasharray="3 5" />

            {/* Mathematical & kernel telemetry text */}
            <text x="26" y="72" fill="#D4AF37" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
              F(ω) = ∫ f(t)·e^(-iωt) dt
            </text>
            <text x="26" y="92" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              PHI = 1.6180339887
            </text>
            <text x="234" y="72" fill="#F4F1EA" fillOpacity="0.82" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              UOM // CSE-24
            </text>
            <text x="26" y="346" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              sys_exec("ai_ml_stack");
            </text>
            <text x="26" y="366" fill="#D4AF37" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              esp: 0xBFFFFF00 | RING-0
            </text>
            <text x="220" y="346" fill="#F4F1EA" fillOpacity="0.75" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              RAGA: YAMAN 440Hz
            </text>
            <text x="220" y="366" fill="#D4AF37" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              IYMC-LK :: AMBASSADOR
            </text>
          </svg>

          {/* Subtle golden lens ring tracking cursor when not locked */}
          {!xrayLocked && (
            <div
              className="absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/60 shadow-[0_0_28px_rgba(212,175,55,0.35)]"
              style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
            />
          )}
        </div>

        {/* Bottom Obsidian Vignette so cutout integrates like a luxury editorial frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/70 to-transparent"
        />

        {/* Corner Engineering Reticles */}
        <span className="pointer-events-none absolute left-4 top-4 z-30 h-3.5 w-3.5 border-l border-t border-[#D4AF37]/60" />
        <span className="pointer-events-none absolute right-4 top-4 z-30 h-3.5 w-3.5 border-r border-t border-[#D4AF37]/60" />

        {/* Top Floating Status Pill */}
        <div className="absolute left-4 right-4 top-4 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full border border-[#F4F1EA]/12 bg-[#0B0D10]/75 px-3 py-1 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#34D399] animate-pulse" />
            <span className="font-mono text-[10px] tracking-wider text-[#F4F1EA]">
              X-RAY BLUEPRINT
            </span>
          </div>
          <span
            className={`flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] backdrop-blur-md transition-colors ${
              secretFound
                ? 'border-[#D4AF37]/55 bg-[#D4AF37]/15 text-[#D4AF37]'
                : 'border-[#F4F1EA]/10 bg-[#0B0D10]/70 text-[#9CA3AF]'
            }`}
          >
            {secretFound ? <Sparkles className="h-3 w-3" /> : <ScanEye className="h-3 w-3" />}
            {xrayLocked ? 'LOCKED' : 'HOVER / CLICK'}
          </span>
        </div>

        {/* Bottom Identity Bar */}
        <div className="absolute inset-x-4 bottom-4 z-30 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
              IYMC Ambassador · Sri Lanka
            </p>
            <p className="font-heading text-base font-semibold text-[#F4F1EA]">
              Yasandu Kethmika
            </p>
          </div>
          <div className="text-right font-mono text-[10px] text-[#9CA3AF]">
            <p>GPA 3.60 / 4.00</p>
            <p className="text-[#34D399]">UoM CSE</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
