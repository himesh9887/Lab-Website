import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/motion.js';

export default function AnimatedSection({ children, className = '', delay = 0, as = 'div' }) {
  const Component = motion[as] || motion.div;
  return (
    <Component className={className} {...fadeInUp(delay)}>
      {children}
    </Component>
  );
}
