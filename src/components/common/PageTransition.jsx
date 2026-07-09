import { motion } from 'framer-motion';
import { pageTransition } from '@/animations/motion.js';

export default function PageTransition({ children }) {
  return (
    <motion.div {...pageTransition} className="min-h-[60vh]">
      {children}
    </motion.div>
  );
}
