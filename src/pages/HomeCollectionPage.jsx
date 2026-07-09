import { CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { navItems } from '@/constants/navigation.js';
import Seo from '@/seo/Seo.jsx';

export default function HomeCollectionPage() {
  const zones = ['Baner', 'Aundh', 'Kothrud', 'Hinjewadi', 'Wakad', 'Pashan', 'Kalyani Nagar', 'Viman Nagar'];
  return (
    <>
      <Seo title="Home Sample Collection" description="Book hygienic doorstep blood sample collection across Pune." />
      <section className="section bg-mist">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeader eyebrow="Home collection" title="Doorstep blood collection with lab-grade discipline." description="Trained phlebotomists arrive with sterile kits, barcode labels, cold-chain transport, and clear patient instructions." />
          <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1300&q=85" alt="Doctor preparing home blood sample collection" className="aspect-[4/3] rounded-agency object-cover shadow-soft" />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container grid gap-5 md:grid-cols-3">
          {[['Early slots', '6:30 AM onward for fasting profiles.', Clock], ['Sterile process', 'Single-use needles and sealed vacutainers.', ShieldCheck], ['Pune coverage', 'Reliable service across key neighbourhoods.', MapPin]].map(([title, text, Icon]) => (
            <Card key={title}><Icon className="text-teal-700" size={30} /><h3 className="mt-4 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></Card>
          ))}
        </div>
      </section>
      <section className="section section-surface">
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="eyebrow">Service zones</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {zones.map((zone) => <span key={zone} className="rounded-agency border border-teal-100 bg-white px-4 py-2 text-sm font-bold text-teal-900">{zone}</span>)}
            </div>
          </div>
          <Card>
            <CheckCircle2 className="text-teal-700" size={32} />
            <h2 className="mt-4 text-2xl font-extrabold">Ready to book?</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Share patient details once and we will confirm collector assignment, fasting requirements, and report delivery.</p>
            <Button to={navItems.appointment.path} className="mt-6 w-full">Book Home Collection</Button>
          </Card>
        </div>
      </section>
    </>
  );
}
