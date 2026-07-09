import { Microscope, ShieldCheck, Users } from 'lucide-react';
import DoctorGrid from '@/components/about/DoctorGrid.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import Seo from '@/seo/Seo.jsx';

const values = [
  { icon: Microscope, title: 'Scientific discipline', text: 'Calibrated analysers, internal controls, and repeat checks for clinically sensitive values.' },
  { icon: Users, title: 'Patient respect', text: 'Clear instructions, privacy-aware sampling, and approachable staff for first-time visitors.' },
  { icon: ShieldCheck, title: 'Report accountability', text: 'Critical values are highlighted and communicated with priority escalation.' }
];

export default function AboutPage() {
  return (
    <>
      <Seo title="About Aarogya Diagnostics" description="Meet the clinical team and quality philosophy behind Aarogya Diagnostics in Pune." />
      <section className="section bg-mist">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeader
            eyebrow="About us"
            title="A diagnostic lab designed around trust, speed, and humane care."
            description="Aarogya Diagnostics serves Pune families, clinicians, and employers with accurate testing and a patient journey that removes uncertainty from routine healthcare."
          />
          <img src="https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?auto=format&fit=crop&w=1300&q=85" alt="Indian diagnostic laboratory reception team" className="rounded-agency shadow-soft" />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <Icon className="text-teal-700" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
            </Card>
          ))}
        </div>
      </section>
      <DoctorGrid />
    </>
  );
}
