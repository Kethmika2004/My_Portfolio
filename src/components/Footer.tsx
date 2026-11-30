import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useSecrets } from '../context/SecretsContext';

export const Footer: React.FC = () => {
  const { discoverSecret, discovered } = useSecrets();
  const [beaconPulse, setBeaconPulse] = useState(false);

  const coordUnlocked = discovered.includes('footer-coordinates');

  const handleCoordinateClick = () => {
    discoverSecret('footer-coordinates');
    setBeaconPulse(true);
    window.setTimeout(() => setBeaconPulse(false), 2400);
  };

  return (
    <footer className="relative border-t border-[#F4F1EA]/[0.08] bg-[#0B0D10]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-bold tracking-tight text-[#F4F1EA]">
                Yasandu Kethmika
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span className="font-mono text-xs text-[#9CA3AF]">Harmonic Obsidian</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-[#9CA3AF]">
              Computer Science &amp; Engineering · University of Moratuwa. Building AI/ML systems,
              resilient full-stack architectures, and low-level kernels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-[#F4F1EA]/10 bg-[#13161C] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37]/45 hover:text-[#D4AF37]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-[#F4F1EA]/10 bg-[#13161C] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37]/45 hover:text-[#D4AF37]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 rounded-lg border border-[#F4F1EA]/10 bg-[#13161C] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-all hover:border-[#D4AF37]/45 hover:text-[#D4AF37]"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#F4F1EA]/[0.06] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9CA3AF]">
            <span>© {new Date().getFullYear()} {PROFILE.name}. Crafted in Sri Lanka.</span>
            <Link to="/projects" className="hover:text-[#D4AF37] transition-colors">
              Archive
            </Link>
            <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
              Credentials
            </Link>
            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
              Contact
            </Link>
          </div>

          {/* Subtle Coordinate Badge — Hidden Easter Egg #3 */}
          <button
            type="button"
            onClick={handleCoordinateClick}
            className={`group flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
              coordUnlocked || beaconPulse
                ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37]'
                : 'border-[#F4F1EA]/10 bg-[#13161C] text-[#9CA3AF] hover:border-[#D4AF37]/40 hover:text-[#F4F1EA]'
            }`}
            title="University of Moratuwa, Sri Lanka — Origin Coordinates"
          >
            <MapPin className="h-3 w-3 text-[#34D399]" />
            <span>{PROFILE.coordinates}</span>
            {(coordUnlocked || beaconPulse) && (
              <span className="flex items-center gap-1 text-[10px] text-[#34D399]">
                <Sparkles className="h-3 w-3" />
                UoM Beacon
              </span>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};
