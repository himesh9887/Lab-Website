import { Award, Clock, FlaskConical, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/common/Button.jsx';
import { navItems } from '@/constants/navigation.js';
import { useApp } from '@/context/useApp.js';
import { fadeInUp } from '@/animations/motion.js';

export default function HeroSection() {
  const { labData } = useApp();
  const heroImage = 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1800&q=88';

  return (
    <section className="relative overflow-hidden bg-mist">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Modern diagnostic laboratory with pathology equipment" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(251,254,253,0.98)_0%,rgba(251,254,253,0.92)_42%,rgba(251,254,253,0.42)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
      </div>
      <div className="container relative grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[1.04fr_0.96fr]">
        <motion.div className="max-w-3xl" {...fadeInUp()}>
          <p className="eyebrow">
            <FlaskConical size={17} /> NABL-ready diagnostics in Pune
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.04] md:text-6xl xl:text-7xl">
            Accurate reports, gentle collection, and care that feels personal.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Aarogya Diagnostics combines automated pathology systems, Indian clinical expertise, and reliable home sample collection for families, doctors, and workplaces.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to={navItems.appointment.path}>Book Home Collection</Button>
            <Button to={navItems.packages.path} variant="secondary">
              View Health Packages
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              [Clock, 'Same-day reports'],
              [Award, 'Quality-reviewed'],
              [MapPin, 'Pune-wide collection']
            ].map(([Icon, text]) => (
              <motion.div key={text} className="glass-panel rounded-agency px-4 py-3 text-sm font-bold text-teal-900" whileHover={{ y: -4 }}>
                <Icon className="mb-2" size={19} aria-hidden="true" />
                {text}
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div className="hidden lg:block" {...fadeInUp(1)}>
          <motion.div className="glass-panel ml-auto max-w-md rounded-agency p-5" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">Today’s operations</p>
            <div className="mt-4 grid gap-3">
              {labData.stats.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between rounded-agency bg-white p-4">
                  <span className="text-sm text-muted">{stat.label}</span>
                  <strong className="font-display text-2xl text-teal-900">{stat.value}</strong>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
