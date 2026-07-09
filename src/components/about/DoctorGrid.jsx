import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { useApp } from '@/context/useApp.js';

export default function DoctorGrid() {
  const { labData } = useApp();
  return (
    <section className="section bg-mist">
      <div className="container">
        <SectionHeader
          eyebrow="Clinical leadership"
          title="Reports reviewed by people who understand Indian patient journeys."
          description="Our medical and operations team keeps quality, empathy, and practical doctor communication at the centre of the lab."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {labData.doctors.map((doctor) => (
            <Card key={doctor.name} className="p-0">
              <img src={doctor.image} alt={doctor.name} className="aspect-[4/3] w-full rounded-t-agency object-cover" loading="lazy" />
              <div className="p-6">
                <h3 className="text-xl font-extrabold">{doctor.name}</h3>
                <p className="mt-1 text-sm font-bold text-teal-700">{doctor.role} · {doctor.experience}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{doctor.focus}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
