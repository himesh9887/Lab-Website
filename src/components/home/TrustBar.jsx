import { ShieldCheck, Stethoscope, Truck, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const items = [
  { icon: ShieldCheck, label: 'Two-step report validation' },
  { icon: Truck, label: 'Temperature-controlled logistics' },
  { icon: Stethoscope, label: 'Doctor-friendly summaries' },
  { icon: Users, label: 'Family and corporate programs' }
];

export default function TrustBar() {
  return (
    <section className="border-y border-teal-100 bg-white py-6">
      <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <motion.div key={label} className="flex items-center gap-3 rounded-agency bg-white p-4 shadow-card" whileHover={{ y: -4 }}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-agency bg-white text-teal-700 shadow-card">
              <Icon size={20} aria-hidden="true" />
            </span>
            <p className="text-sm font-bold text-ink">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
