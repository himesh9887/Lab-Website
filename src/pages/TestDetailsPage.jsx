import { Link, useParams } from 'react-router-dom';
import { CalendarCheck, Clock, Droplet, IndianRupee, TestTube2 } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { navItems } from '@/constants/navigation.js';
import { useApp } from '@/context/useApp.js';
import Seo from '@/seo/Seo.jsx';
import { formatINR } from '@/utils/formatters.js';

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function TestDetailsPage() {
  const { slug } = useParams();
  const { labData } = useApp();
  const test = labData.tests.find((item) => slugify(item.name) === slug) || labData.tests[0];

  return (
    <>
      <Seo title={test.name} description={`Book ${test.name} with sample type, turnaround time, and price details.`} />
      <section className="section bg-mist">
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            <Link to={navItems.tests.path} className="text-sm font-bold text-teal-800">Back to test directory</Link>
            <SectionHeader eyebrow={test.category} title={test.name} description="A clinically reviewed blood diagnostic test with clear preparation guidance and secure digital reporting." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[{ icon: Droplet, label: 'Sample', value: test.sample }, { icon: Clock, label: 'Report TAT', value: test.tat }, { icon: IndianRupee, label: 'Price', value: formatINR(test.price) }, { icon: TestTube2, label: 'Method', value: 'Automated analyser' }].map(({ icon: Icon, label, value }) => (
                <Card key={label}>
                  <Icon className="text-teal-700" size={26} aria-hidden="true" />
                  <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
                  <p className="mt-1 text-xl font-extrabold text-ink">{value}</p>
                </Card>
              ))}
            </div>
          </div>
          <Card>
            <CalendarCheck className="text-teal-700" size={34} aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-extrabold">Book this test</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Our care desk confirms fasting needs, sample timing, and home collection availability before the visit.</p>
            <Button to={navItems.appointment.path} className="mt-6 w-full">Schedule Collection</Button>
          </Card>
        </div>
      </section>
    </>
  );
}
