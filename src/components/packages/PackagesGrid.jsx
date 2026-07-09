import SectionHeader from '@/components/common/SectionHeader.jsx';
import PackageCard from '@/components/packages/PackageCard.jsx';
import { useApp } from '@/context/useApp.js';
import AnimatedSection from '@/components/common/AnimatedSection.jsx';

export default function PackagesGrid() {
  const { labData } = useApp();
  return (
    <section className="section section-surface">
      <div className="container">
        <SectionHeader
          eyebrow="Health packages"
          title="Preventive panels priced for real family decisions."
          description="Curated by pathologists for common Indian health risks: diabetes, thyroid imbalance, cardiac risk, vitamin deficiencies, and senior care."
          align="center"
        />
        <AnimatedSection className="mt-10 grid gap-6 lg:grid-cols-3" delay={1}>
          {labData.packages.map((plan, index) => (
            <PackageCard key={plan.name} plan={plan} featured={index === 1} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
