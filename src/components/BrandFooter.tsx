import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

export function BrandFooter() {
  return (
    <footer className="mt-8 pb-2 flex flex-col items-center gap-1.5">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-sm font-medium tracking-wide brand-glow"
      >
        Created by <span className="brand-gradient">TOXIC UMAR</span>
      </motion.p>
      <motion.a
        href="https://instagram.com/hidd3n_phase"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.12, y: -1 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
      >
        <motion.span
          whileHover={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 text-white shadow-md"
        >
          <Instagram className="w-3.5 h-3.5" />
        </motion.span>
        <span className="font-medium">@hidd3n_phase</span>
      </motion.a>
    </footer>
  );
}
