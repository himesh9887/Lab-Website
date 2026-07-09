import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/helpers/classNames.js';

const variants = {
  primary: 'bg-teal-700 text-white hover:bg-teal-900 shadow-card',
  secondary: 'bg-white text-teal-900 border border-teal-100 hover:bg-teal-50',
  coral: 'bg-coral text-white hover:bg-[#e55f48] shadow-card',
  ghost: 'text-teal-900 hover:bg-teal-50'
};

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
      <Link to={to} className={styles} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} {...props}>
      {content}
    </button>
  );
}
