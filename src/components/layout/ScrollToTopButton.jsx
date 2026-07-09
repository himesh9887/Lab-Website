import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition.js';

export default function ScrollToTopButton() {
  const visible = useScrollPosition(480);

  if (!visible) return null;

  return (
    <button
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-agency bg-teal-700 text-white shadow-soft transition hover:bg-teal-900"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
