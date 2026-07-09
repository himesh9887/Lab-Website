import { motion } from 'framer-motion';
import { cardHover } from '@/animations/motion.js';
import { cn } from '@/helpers/classNames.js';

export default function Card({ children, className = '', as: Component = 'article' }) {
  const MotionComponent = typeof Component === 'string' ? motion[Component] : motion(Component);
  return (
    <MotionComponent
      className={cn('premium-card p-6', cardHover, className)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
