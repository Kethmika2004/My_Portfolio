import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useSecrets } from '../context/SecretsContext';

export const SecretToast: React.FC = () => {
  const { toast, dismissToast } = useSecrets();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.24 }}
          className="fixed bottom-5 left-5 z-50 max-w-sm rounded-2xl border border-[#D4AF37]/50 bg-[#13161C]/95 p-4 shadow-[0_20px_60px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#D4AF37]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="font-heading text-xs font-semibold text-[#D4AF37]">{toast.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#F4F1EA]/90">{toast.description}</p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-[#9CA3AF] hover:text-[#F4F1EA] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
