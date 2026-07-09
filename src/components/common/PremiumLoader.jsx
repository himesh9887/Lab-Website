import { motion } from 'framer-motion';
import brandMark from '@assets/icons/brand-mark.svg';

export default function PremiumLoader({ isVisible }) {
  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-teal-900"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      aria-live="polite"
      aria-label="Loading Aarogya Diagnostics"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(209,250,239,0.24),transparent_34%),linear-gradient(135deg,rgba(6,47,44,1),rgba(11,95,89,0.92))]" />
      <motion.div
        className="relative w-[min(88vw,360px)] rounded-agency border border-white/20 bg-white/10 p-8 text-center shadow-glow backdrop-blur-xl"
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative mx-auto grid h-24 w-24 place-items-center">
          <motion.span
            className="absolute inset-0 rounded-full border border-teal-100/35"
            animate={{ scale: [1, 1.18, 1], opacity: [0.7, 0.2, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="absolute h-20 w-20 rounded-full border-2 border-teal-100 border-t-saffron"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
          <img src={brandMark} alt="" className="h-14 w-14 rounded-agency shadow-card" />
        </div>
        <p className="mt-6 font-display text-xl font-extrabold text-white">Aarogya Diagnostics</p>
        <p className="mt-2 text-sm font-medium text-teal-50">Preparing a precise healthcare experience</p>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/18">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-teal-100 via-white to-saffron"
            initial={{ x: '-100%' }}
            animate={{ x: ['-100%', '0%', '100%'] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <div className="mt-5 flex items-end justify-center gap-1.5" aria-hidden="true">
          {[18, 30, 22, 36, 26].map((height, index) => (
            <motion.span
              key={height}
              className="w-2 rounded-full bg-teal-100/80"
              style={{ height }}
              animate={{ scaleY: [0.55, 1, 0.55] }}
              transition={{ duration: 0.9, delay: index * 0.08, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
