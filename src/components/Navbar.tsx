import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Terminal, Menu, X, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSecrets, SECRETS_CATALOG } from '../context/SecretsContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { discovered, totalSecrets, toggleTerminal } = useSecrets();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [secretsPopover, setSecretsPopover] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F1EA]/[0.08] bg-[#0B0D10]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Yasandu Kethmika Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#13161C] font-display text-sm font-bold tracking-wider text-[#F4F1EA] transition-all duration-300 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_24px_-6px_rgba(212,175,55,0.65)]">
            YK
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B0D10] bg-[#34D399]"
              title="Available for AI/ML & Systems opportunities"
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-heading text-sm font-semibold tracking-tight text-[#F4F1EA]">
              Yasandu Kethmika
            </p>
            <p className="font-mono text-[11px] text-[#9CA3AF]">
              CSE · UoM · IYMC Ambassador
            </p>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#9CA3AF] hover:text-[#F4F1EA]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-3 -bottom-[1.15rem] h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Controls: Secrets Tracker + Terminal Button ONLY (NO AI Assistant here) */}
        <div className="flex items-center gap-2.5">
          {/* Subtle Secrets Tracker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSecretsPopover((p) => !p)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                discovered.length === totalSecrets
                  ? 'border-[#D4AF37]/60 bg-[#D4AF37]/12 text-[#D4AF37]'
                  : 'border-[#F4F1EA]/10 bg-[#13161C] text-[#9CA3AF] hover:border-[#D4AF37]/35 hover:text-[#F4F1EA]'
              }`}
              aria-label="Hidden secrets progress"
              title="Click for subtle Easter egg clues"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>
                Secrets: {discovered.length}/{totalSecrets}
              </span>
            </button>

            <AnimatePresence>
              {secretsPopover && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="obsidian-card absolute right-0 mt-2 w-72 rounded-xl p-4 shadow-2xl"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#D4AF37]">
                      Hidden Signatures
                    </span>
                    <button
                      type="button"
                      onClick={() => setSecretsPopover(false)}
                      className="text-[#9CA3AF] hover:text-[#F4F1EA] cursor-pointer"
                      aria-label="Close secrets list"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <ul className="space-y-2.5">
                    {SECRETS_CATALOG.map((secret) => {
                      const found = discovered.includes(secret.id);
                      return (
                        <li
                          key={secret.id}
                          className="rounded-lg border border-[#F4F1EA]/[0.06] bg-[#0B0D10]/70 p-2.5"
                        >
                          <div className="flex items-center gap-2">
                            {found ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                            )}
                            <span
                              className={`font-heading text-xs font-semibold ${
                                found ? 'text-[#F4F1EA]' : 'text-[#9CA3AF]'
                              }`}
                            >
                              {found ? secret.title : 'Undiscovered'}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#9CA3AF]">
                            {found ? secret.reward : secret.hint}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Developer Terminal Trigger */}
          <button
            type="button"
            onClick={toggleTerminal}
            className="flex items-center gap-2 rounded-lg border border-[#F4F1EA]/12 bg-[#13161C] px-3 py-1.5 font-mono text-xs text-[#F4F1EA] transition-all hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-pointer"
            title="Open Developer Terminal (Shortcut: `)"
          >
            <Terminal className="h-3.5 w-3.5 text-[#34D399]" />
            <span className="hidden sm:inline">&gt;_ Terminal</span>
            <kbd className="hidden rounded bg-[#0B0D10] px-1.5 py-0.5 text-[10px] text-[#9CA3AF] lg:inline">
              `
            </kbd>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F1EA]/10 bg-[#13161C] text-[#F4F1EA] md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#F4F1EA]/[0.08] bg-[#0B0D10]/95 md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#D4AF37]/12 text-[#D4AF37]'
                        : 'text-[#9CA3AF] hover:bg-[#13161C] hover:text-[#F4F1EA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
