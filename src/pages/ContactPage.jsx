import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { siteConfig } from '@/constants/site.js';
import { useApp } from '@/context/useApp.js';
import Seo from '@/seo/Seo.jsx';

export default function ContactPage() {
  const { labData } = useApp();
  return (
    <>
      <Seo title="Contact" description="Contact Aarogya Diagnostics for reports, home collection, branch timings, and corporate wellness." />
      <section className="section bg-mist">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeader eyebrow="Contact" title="Talk to a care desk that knows diagnostics." description="Reach us for bookings, report support, doctor partnerships, or workplace wellness planning." />
            <div className="mt-8 grid gap-4">
              <Card className="flex gap-4">
                <Phone className="text-teal-700" size={24} />
                <div><h3 className="font-extrabold">Call</h3><p className="text-sm text-muted">{siteConfig.phone}</p></div>
              </Card>
              <Card className="flex gap-4">
                <Mail className="text-teal-700" size={24} />
                <div><h3 className="font-extrabold">Email</h3><p className="text-sm text-muted">{siteConfig.email}</p></div>
              </Card>
              <Card className="flex gap-4">
                <MapPin className="text-teal-700" size={24} />
                <div><h3 className="font-extrabold">Main lab</h3><p className="text-sm text-muted">{siteConfig.address}</p></div>
              </Card>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container grid gap-6 md:grid-cols-3">
          {labData.branches.map((branch) => (
            <Card key={branch.name}>
              <h3 className="text-xl font-extrabold">{branch.name}</h3>
              <p className="mt-2 text-sm text-muted">{branch.hours}</p>
              <p className="mt-3 font-bold text-teal-900">{branch.phone}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
