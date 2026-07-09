import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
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
              <h3 className="mt-4 text-xl font-extrabold leading-tight"><Link to={`/blog/${post.slug}`} className="hover:text-teal-800">{post.title}</Link></h3>
              <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="mt-5 inline-flex text-sm font-extrabold text-teal-800 hover:text-teal-950">Read guide</Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
