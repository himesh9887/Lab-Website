import Calendar from 'lucide-react/dist/esm/icons/calendar.js';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { useApp } from '@/context/useApp.js';
import { formatDate } from '@/utils/formatters.js';

export default function BlogPreviewGrid() {
  const { labData } = useApp();
  return (
    <section className="section bg-mist">
      <div className="container">
        <SectionHeader
          eyebrow="Health notes"
          title="Practical diagnostic guidance for everyday decisions."
          description="Short reads written for patients preparing for tests, families tracking chronic health, and teams planning wellness camps."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {labData.blogs.map((post) => (
            <Card key={post.slug}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-teal-700">
                <Calendar size={15} aria-hidden="true" />
                {formatDate(post.date)} · {post.readTime}
              </div>
              <h3 className="mt-4 text-xl font-extrabold leading-tight">{post.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
