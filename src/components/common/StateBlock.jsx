import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/common/Button.jsx';

const iconMap = {
  loading: Loader2,
  error: AlertCircle,
  empty: Inbox
};

export default function StateBlock({ type = 'empty', title, message, actionLabel, actionTo }) {
  const Icon = iconMap[type] || Inbox;
  return (
    <motion.div className="rounded-agency border border-dashed border-teal-200 bg-white/80 p-8 text-center shadow-card backdrop-blur" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <Icon className={`mx-auto text-teal-700 ${type === 'loading' ? 'animate-spin' : ''}`} size={34} aria-hidden="true" />
      <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">{message}</p>
      {actionLabel && actionTo ? (
        <Button to={actionTo} className="mt-5" variant="secondary">
          {actionLabel}
        </Button>
      ) : null}
    </motion.div>
  );
}
