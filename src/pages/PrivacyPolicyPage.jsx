import SectionHeader from '@/components/common/SectionHeader.jsx';
import Seo from '@/seo/Seo.jsx';

const sections = [
  ['Information we collect', 'Patient identity, contact details, booking preferences, sample metadata, payment references, and report delivery information required to provide diagnostics.'],
  ['How we use data', 'We use information to schedule visits, process samples, release reports, support clinicians, improve operations, and meet applicable legal or quality obligations.'],
  ['Data protection', 'Access is role-based and designed for future secure backend integration with audit logs, encrypted report links, and OTP verification.'],
  ['Patient rights', 'Patients may request corrections to demographic information and support for report access through the care desk.']
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Seo title="Privacy Policy" description="Privacy practices for Aarogya Diagnostics patients and website visitors." />
      <section className="section bg-white">
        <div className="container max-w-4xl">
          <SectionHeader eyebrow="Privacy" title="Privacy Policy" description="A practical privacy framework for diagnostic bookings, home collection, and digital report delivery." />
          <div className="mt-8 grid gap-5">
            {sections.map(([title, text]) => <section key={title} className="premium-card p-6"><h2 className="text-xl font-extrabold">{title}</h2><p className="mt-3 text-sm leading-7 text-muted">{text}</p></section>)}
          </div>
        </div>
      </section>
    </>
  );
}
