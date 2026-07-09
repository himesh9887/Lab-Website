import { ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition.js';

export default function ScrollToTopButton() {
  const visible = useScrollPosition(480);

  if (!visible) return null;

  return (
    <motion.button
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-agency bg-teal-700 text-white shadow-soft transition hover:bg-teal-900"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </motion.button>
  );
}
