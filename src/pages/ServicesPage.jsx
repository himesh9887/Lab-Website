import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import ServicesGrid from '@/components/services/ServicesGrid.jsx';
import { useApp } from '@/context/useApp.js';
import Seo from '@/seo/Seo.jsx';

export default function ServicesPage() {
  const { labData } = useApp();
  return (
    <>
      <Seo title="Diagnostic Services" description="Clinical pathology, home collection, preventive packages, and corporate wellness from Aarogya Diagnostics." />
      <ServicesGrid />
      <section className="section bg-mist">
        <div className="container">
          <SectionHeader eyebrow="How we work" title="Every service follows a controlled diagnostic workflow." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {labData.services.map((service) => (
              <article id={service.id} key={service.id} className="rounded-agency border border-teal-100 bg-white p-6 shadow-card">
                <h3 className="text-2xl font-extrabold">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{service.details}</p>
                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-teal-700">
                  <CheckCircle2 size={18} aria-hidden="true" /> Barcode tracking and care desk support included
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
