import { CheckCircle2 } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import Card from '@/components/common/Card.jsx';
import { navItems } from '@/constants/navigation.js';
import { formatINR } from '@/utils/formatters.js';

export default function PackageCard({ plan, featured = false }) {
  return (
    <Card className={featured ? 'relative overflow-hidden border-teal-700 bg-teal-900 text-white shadow-glow' : 'h-full'}>
      {featured ? <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,165,36,0.18),transparent_42%)]" /> : null}
      <div className="relative">
      <p className={`text-sm font-bold uppercase tracking-[0.14em] ${featured ? 'text-teal-100' : 'text-teal-700'}`}>
        {plan.tests} parameters
      </p>
      <h3 className={`mt-3 text-2xl font-extrabold ${featured ? 'text-white' : 'text-ink'}`}>{plan.name}</h3>
      <p className={`mt-2 text-sm leading-6 ${featured ? 'text-teal-50' : 'text-muted'}`}>{plan.idealFor}</p>
      <p className={`mt-5 font-display text-4xl font-extrabold ${featured ? 'text-white' : 'text-teal-900'}`}>{formatINR(plan.price)}</p>
      <ul className="mt-6 grid gap-3">
        {plan.features.map((feature) => (
          <li key={feature} className={`flex items-center gap-2 text-sm font-semibold ${featured ? 'text-teal-50' : 'text-ink'}`}>
            <CheckCircle2 size={18} className={featured ? 'text-teal-100' : 'text-teal-700'} aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <Button to={navItems.appointment.path} variant={featured ? 'secondary' : 'primary'} className="mt-7 w-full">
        Book Package
      </Button>
      </div>
    </Card>
  );
}
