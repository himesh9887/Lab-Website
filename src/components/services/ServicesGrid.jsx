import SectionHeader from '@/components/common/SectionHeader.jsx';
import ServiceCard from '@/components/services/ServiceCard.jsx';
import { useApp } from '@/context/useApp.js';
import AnimatedSection from '@/components/common/AnimatedSection.jsx';

export default function ServicesGrid({ compact = false }) {
  const { labData } = useApp();
  const services = compact ? labData.services.slice(0, 3) : labData.services;

  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHeader
          eyebrow="Diagnostic services"
          title="Everything a modern Indian family expects from a pathology partner."
          description="From single tests to corporate camps, every workflow is designed around hygiene, turnaround time, and dependable communication."
          align={compact ? 'center' : 'left'}
        />
        <AnimatedSection className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3" delay={1}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
