import { cardHover } from '@/animations/motion.js';
import { cn } from '@/helpers/classNames.js';

export default function Card({ children, className = '', as: Component = 'article' }) {
  return (
    <Component className={cn('rounded-agency border border-teal-100 bg-white p-6 shadow-card', cardHover, className)}>
      {children}
    </Component>
  );
}
