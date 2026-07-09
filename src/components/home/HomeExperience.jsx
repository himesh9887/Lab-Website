import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { CalendarCheck, CheckCircle2, Download, FlaskConical, ShieldCheck, Star, Truck } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import AnimatedSection from '@/components/common/AnimatedSection.jsx';
import Button from '@/components/common/Button.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { navItems } from '@/constants/navigation.js';
import { useApp } from '@/context/useApp.js';

const workflow = [
  { icon: CalendarCheck, title: 'Book a slot', text: 'Choose home collection or a lab visit. Our care desk confirms fasting instructions.' },
  { icon: Truck, title: 'Sample pickup', text: 'Identity-verified phlebotomists collect, barcode, and move samples in cold-chain bags.' },
  { icon: FlaskConical, title: 'Automated analysis', text: 'Samples are processed on calibrated systems with internal quality controls.' },
  { icon: Download, title: 'Secure reports', text: 'Reports arrive by SMS and email, with critical values escalated to clinicians.' }
];

const partners = ['Ruby Hall Clinic', 'Sahyadri Network', 'MedPlus Clinics', 'Pune Corporate Health', 'Senior Care Plus'];

function numberFrom(value) {
  return Number.parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;
}

export default function HomeExperience() {
  const { labData } = useApp();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

  return (
    <>
      <section className="section bg-white">
        <div className="container">
          <p className="eyebrow">Trusted by clinicians</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {partners.map((partner) => (
              <div key={partner} className="rounded-agency border border-teal-100 bg-mist px-4 py-4 text-center text-sm font-extrabold text-teal-900 shadow-sm">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="section section-surface">
        <div className="container grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <SectionHeader
            eyebrow="Why choose us"
            title="A patient journey built around clinical confidence."
            description="Every touchpoint, from appointment reminders to report formatting, is designed to help Indian families and doctors make faster decisions."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ['NABL-aligned quality desk', 'Daily controls, audit trails, and pathologist review for sensitive results.'],
              ['Transparent pricing', 'Clear package inclusions, sample needs, and turnaround times before booking.'],
              ['Dedicated home care team', 'Uniformed collectors trained in paediatric, senior, and fasting sample handling.'],
              ['Doctor-friendly reports', 'Readable ranges, trend notes, and secure digital delivery for follow-ups.']
            ].map(([title, text]) => (
              <Card key={title}>
                <CheckCircle2 className="text-teal-700" size={26} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="section bg-white">
        <div className="container">
          <SectionHeader eyebrow="Popular tests" title="Frequently booked blood diagnostics." description="Fast access to common tests with samples, turnaround times, and patient-friendly pricing." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {labData.tests.slice(0, 8).map((test) => (
              <motion.article key={test.name} className="premium-card p-5" whileHover={{ y: -6 }}>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{test.category}</p>
                <h3 className="mt-3 text-lg font-extrabold">{test.name}</h3>
                <p className="mt-3 text-sm text-muted">Sample: {test.sample}</p>
                <div className="mt-4 flex items-center justify-between text-sm font-bold">
                  <span>{test.tat}</span>
                  <span className="text-teal-900">Rs. {test.price}</span>
                </div>
              </motion.article>
            ))}
          </div>
          <Button to={navItems.tests.path} className="mt-8">Explore All Tests</Button>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <SectionHeader eyebrow="How it works" title="From booking to report in four clean steps." />
          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {workflow.map(({ icon: Icon, title, text }, index) => (
              <Card key={title} className="relative">
                <span className="absolute right-5 top-5 font-display text-4xl font-extrabold text-teal-100">0{index + 1}</span>
                <Icon className="text-teal-700" size={30} aria-hidden="true" />
                <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section ref={ref} className="section bg-teal-900 text-white">
        <div className="container grid gap-6 md:grid-cols-4">
          {labData.stats.map((stat) => (
            <div key={stat.label} className="rounded-agency border border-white/10 bg-white/8 p-6 shadow-card">
              <p className="font-display text-4xl font-extrabold text-white">
                {inView ? <CountUp end={numberFrom(stat.value)} duration={2.2} decimals={String(stat.value).includes('.') ? 1 : 0} /> : 0}
                {String(stat.value).replace(/[0-9.]/g, '')}
              </p>
              <p className="mt-2 text-sm font-semibold text-teal-50">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeader eyebrow="Patient voices" title="Families trust the calm, precise experience." description="Realistic feedback from patients, caregivers, and corporate teams using our Pune collection network." />
          <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3600, disableOnInteraction: false }} pagination={{ clickable: true }} spaceBetween={18} slidesPerView={1} className="w-full pb-10">
            {labData.testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <Card className="min-h-64">
                  <div className="flex gap-1 text-warning">
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={18} fill="currentColor" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mt-5 text-xl font-semibold leading-8 text-ink">“{item.quote}”</blockquote>
                  <p className="mt-6 text-sm font-bold text-teal-900">{item.name}</p>
                  <p className="text-sm text-muted">{item.location}</p>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-center">
              <div>
                <p className="eyebrow">Home collection</p>
                <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">Lab-grade collection at your doorstep.</h2>
                <p className="mt-4 text-muted">Ideal for fasting profiles, senior citizens, busy professionals, and family packages.</p>
                <Button to={navItems.homeCollection.path} className="mt-6">Plan Home Visit</Button>
              </div>
              <img src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=900&q=85" alt="Healthcare professional preparing sample collection" className="aspect-[4/3] rounded-agency object-cover" />
            </div>
          </Card>
          <Card>
            <ShieldCheck className="text-teal-700" size={34} aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-extrabold">Need reports?</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Use UHID, mobile number, and OTP-ready details to request a secure digital report link.</p>
            <Button to={navItems.reports.path} variant="secondary" className="mt-6">Download Reports</Button>
          </Card>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <SectionHeader eyebrow="FAQ" title="Clear answers before you book." />
          <div className="grid gap-3">
            {labData.faqs.map((faq) => (
              <details key={faq.question} className="rounded-agency border border-teal-100 bg-white p-5 shadow-sm open:bg-mist">
                <summary className="cursor-pointer text-base font-extrabold text-ink">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-teal-900 text-white">
        <div className="container grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-100">Aarogya care desk</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-extrabold md:text-5xl">Book preventive diagnostics without waiting at a clinic.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to={navItems.appointment.path} variant="secondary">Book Appointment</Button>
            <Button to={navItems.contact.path} variant="ghost" className="text-white hover:bg-white/10">Talk To Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
