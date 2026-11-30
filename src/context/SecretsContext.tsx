import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type SecretId = 'portrait-xray' | 'terminal-secret' | 'footer-coordinates';

export interface SecretMeta {
  id: SecretId;
  title: string;
  hint: string;
  reward: string;
}

export const SECRETS_CATALOG: SecretMeta[] = [
  {
    id: 'portrait-xray',
    title: 'Blueprint Vision',
    hint: 'Hover closely over Yasandu’s hero portrait to reveal the hidden mathematical blueprint.',
    reward: 'X-Ray Harmonic Blueprint unlocked!',
  },
  {
    id: 'terminal-secret',
    title: 'Root Override',
    hint: 'Open the interactive developer terminal (`) and run the hidden command.',
    reward: 'Classified PintOS harmonic frequency unlocked!',
  },
  {
    id: 'footer-coordinates',
    title: 'Origin Telemetry',
    hint: 'Inspect the Moratuwa coordinates embedded in the footer.',
    reward: 'University of Moratuwa origin beacon locked!',
  },
];

interface ToastNotification {
  id: number;
  title: string;
  description: string;
  allFound?: boolean;
}

interface SecretsContextValue {
  discovered: SecretId[];
  discoverSecret: (id: SecretId) => void;
  totalSecrets: number;
  isTerminalOpen: boolean;
  setTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTerminal: () => void;
  toast: ToastNotification | null;
  dismissToast: () => void;
}

const STORAGE_KEY = 'yk_harmonic_secrets_v1';

const SecretsContext = createContext<SecretsContextValue | null>(null);

export const SecretsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [discovered, setDiscovered] = useState<SecretId[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as SecretId[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isTerminalOpen, setTerminalOpen] = useState(false);
  const [toast, setToast] = useState<ToastNotification | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(discovered));
    } catch {
      // Ignore storage quota errors
    }
  }, [discovered]);

  const dismissToast = useCallback(() => setToast(null), []);

  const discoverSecret = useCallback((id: SecretId) => {
    setDiscovered((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      const meta = SECRETS_CATALOG.find((s) => s.id === id);
      const allFound = next.length === SECRETS_CATALOG.length;
      setToast({
        id: Date.now(),
        title: allFound
          ? `All 3/3 Secrets Discovered — Harmonic Master!`
          : `Secret Discovered (${next.length}/${SECRETS_CATALOG.length}): ${meta?.title ?? id}`,
        description: allFound
          ? 'You uncovered every hidden harmonic signature across the portfolio.'
          : meta?.reward ?? 'Hidden Easter egg unlocked.',
        allFound,
      });
      return next;
    });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleTerminal = useCallback(() => {
    setTerminalOpen((prev) => !prev);
  }, []);

  // Global backtick (`) shortcut to toggle terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditable =
        tag === 'input' ||
        tag === 'textarea' ||
        target?.isContentEditable;

      if (e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (isEditable) {
          // If already inside terminal input, allow closing with Escape, not backtick
          return;
        }
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isTerminalOpen) {
        setTerminalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTerminalOpen]);

  return (
    <SecretsContext.Provider
      value={{
        discovered,
        discoverSecret,
        totalSecrets: SECRETS_CATALOG.length,
        isTerminalOpen,
        setTerminalOpen,
        toggleTerminal,
        toast,
        dismissToast,
      }}
    >
      {children}
    </SecretsContext.Provider>
  );
};

export function useSecrets() {
  const ctx = useContext(SecretsContext);
  if (!ctx) {
    throw new Error('useSecrets must be used inside SecretsProvider');
  }
  return ctx;
}
