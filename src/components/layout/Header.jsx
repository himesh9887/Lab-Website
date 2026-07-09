import { Link, NavLink } from 'react-router-dom';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import brandMark from '@assets/icons/brand-mark.svg';
import { primaryNav, navItems } from '@/constants/navigation.js';
import { siteConfig } from '@/constants/site.js';
import { useDisclosure } from '@/hooks/useDisclosure.js';
import { useScrollPosition } from '@/hooks/useScrollPosition.js';
import Button from '@/components/common/Button.jsx';
import { cn } from '@/helpers/classNames.js';

export default function Header() {
  const menu = useDisclosure(false);
  const compact = useScrollPosition(20);

  return (
    <motion.header
      className={cn('sticky top-0 z-50 border-b transition duration-300', compact ? 'border-teal-100 bg-white/95 shadow-card backdrop-blur-xl' : 'border-transparent bg-white/82 backdrop-blur-xl')}
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container flex min-h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <img src={brandMark} alt="" className="h-11 w-11 rounded-agency" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold text-ink">{siteConfig.name}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Pune Pathology Lab</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn('rounded-agency px-3 py-2 text-sm font-bold text-muted hover:bg-teal-50 hover:text-teal-900', isActive && 'bg-teal-700 text-white hover:bg-teal-800 hover:text-white')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="inline-flex items-center gap-2 text-sm font-bold text-teal-900" href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}>
            <Phone size={17} aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <Button to={navItems.appointment.path} icon={false}>
            <CalendarCheck size={17} aria-hidden="true" />
            Book Test
          </Button>
        </div>

        <button className="focus-ring rounded-agency p-2 text-teal-900 lg:hidden" onClick={menu.toggle} aria-label="Toggle menu">
          {menu.isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
      {menu.isOpen ? (
        <motion.div
          className="border-t border-teal-100 bg-white/98 shadow-card backdrop-blur-xl lg:hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <nav className="container grid gap-2 py-4" aria-label="Mobile navigation">
            {primaryNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={menu.close}
                className={({ isActive }) =>
                  cn('rounded-agency px-3 py-3 text-sm font-bold text-muted hover:bg-teal-50', isActive && 'bg-teal-50 text-teal-900')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to={navItems.appointment.path} className="mt-2" onClick={menu.close}>
              Book Home Collection
            </Button>
          </nav>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
