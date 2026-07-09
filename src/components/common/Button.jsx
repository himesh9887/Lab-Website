import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/helpers/classNames.js';

const variants = {
  primary: 'bg-gradient-to-r from-teal-700 to-teal-800 text-white hover:from-teal-800 hover:to-teal-900 shadow-card',
  secondary: 'bg-white text-teal-900 border border-teal-100 hover:border-teal-200 hover:bg-teal-50',
  coral: 'bg-gradient-to-r from-coral to-[#f05f45] text-white hover:from-[#ef654d] hover:to-[#df5238] shadow-card',
  ghost: 'text-teal-900 hover:bg-teal-50'
};

const MotionLink = motion(Link);

export default function Button({
  children,
  to,
  type = 'button',
  variant = 'primary',
  icon = true,
  className = '',
  ...props
}) {
  const styles = cn(
    'focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-agency px-5 py-3 text-sm font-bold transition duration-200',
    variants[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowRight aria-hidden="true" size={17} /> : null}
    </>
  );

  if (to) {
    return (
      <MotionLink to={to} className={styles} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} {...props}>
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button type={type} className={styles} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} {...props}>
      {content}
    </motion.button>
  );
}
