import SectionHeader from '@/components/common/SectionHeader.jsx';
import Seo from '@/seo/Seo.jsx';

const terms = [
  ['Bookings', 'Appointments are confirmed after care desk verification. Slot availability may vary by location, fasting needs, and collector route planning.'],
  ['Reports', 'Turnaround times are estimates and may vary for repeat checks, sample quality issues, or specialist review. Critical values may be escalated to the registered contact.'],
  ['Payments and packages', 'Package prices and inclusions shown on the website are indicative for frontend demonstration and can be connected to live backend pricing.'],
  ['Medical advice', 'Reports support clinical decisions but do not replace consultation with a qualified doctor.']
];

export default function TermsPage() {
  return (
    <>
      <Seo title="Terms & Conditions" description="Terms for appointments, reports, packages, and website use." />
      <section className="section bg-mist">
        <div className="container max-w-4xl">
          <SectionHeader eyebrow="Terms" title="Terms & Conditions" description="Clear service terms for diagnostic bookings and digital report access." />
          <div className="mt-8 grid gap-5">
            {terms.map(([title, text]) => <section key={title} className="premium-card p-6"><h2 className="text-xl font-extrabold">{title}</h2><p className="mt-3 text-sm leading-7 text-muted">{text}</p></section>)}
          </div>
        </div>
      </section>
    </>
  );
}
