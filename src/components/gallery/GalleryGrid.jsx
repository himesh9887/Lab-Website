import SectionHeader from '@/components/common/SectionHeader.jsx';
import { useApp } from '@/context/useApp.js';

export default function GalleryGrid() {
  const { labData } = useApp();
  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHeader
          eyebrow="Inside the lab"
          title="A calm, transparent diagnostic environment."
          description="Explore the spaces that support reliable reports: automated bays, patient lounges, and trained field teams."
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {labData.gallery.map((item) => (
            <figure key={item.title} className="group overflow-hidden rounded-agency border border-teal-100 bg-white shadow-card">
              <img src={item.image} alt={item.title} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <figcaption className="flex items-center justify-between gap-3 p-5">
                <span className="font-bold">{item.title}</span>
                <span className="rounded-agency bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
