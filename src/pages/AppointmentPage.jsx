import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import AppointmentForm from '@/components/appointment/AppointmentForm.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import Seo from '@/seo/Seo.jsx';

const points = [
  { icon: Clock, title: 'Fast confirmation', text: 'Most booking requests are confirmed within 20 minutes during working hours.' },
  { icon: ShieldCheck, title: 'Hygienic collection', text: 'Single-use needles, labelled vacutainers, and identity-verified collectors.' },
  { icon: MapPin, title: 'Pune-wide coverage', text: 'Baner, Aundh, Kothrud, Hinjewadi, Wakad, Pashan, and nearby areas.' }
];

export default function AppointmentPage() {
  return (
    <>
      <Seo title="Book Home Sample Collection" description="Schedule a home sample collection or lab visit with Aarogya Diagnostics." />
      <section className="section bg-mist">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Book appointment"
              title="Choose a slot. We will handle the preparation details."
              description="Share patient details and our care desk will confirm fasting requirements, collector assignment, and report delivery."
            />
            <div className="mt-8 grid gap-4">
              {points.map(({ icon: Icon, title, text }) => (
                <Card key={title} className="flex gap-4">
                  <Icon className="shrink-0 text-teal-700" size={26} aria-hidden="true" />
                  <div>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
