import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Clock } from 'lucide-react';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import { navItems } from '@/constants/navigation.js';
import { useApp } from '@/context/useApp.js';
import Seo from '@/seo/Seo.jsx';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const { labData } = useApp();
  const post = labData.blogs.find((item) => item.slug === slug) || labData.blogs[0];
  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <article className="section bg-mist">
        <div className="container max-w-4xl">
          <Link to={navItems.blog.path} className="text-sm font-bold text-teal-800">Back to blog</Link>
          <SectionHeader eyebrow="Health guide" title={post.title} description={post.excerpt} />
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold text-muted">
            <span className="inline-flex items-center gap-2"><CalendarDays size={17} />{post.date}</span>
            <span className="inline-flex items-center gap-2"><Clock size={17} />{post.readTime}</span>
          </div>
          <Card className="mt-8 prose max-w-none prose-slate">
            <p className="text-base leading-8 text-muted">Good diagnostics starts before the sample is collected. Patients should confirm fasting requirements, share current medicines, and choose a slot that keeps the sample stable during transport.</p>
            <h2 className="mt-6 text-2xl font-extrabold">What patients should remember</h2>
            <p className="mt-3 text-base leading-8 text-muted">Drink water unless your doctor has restricted fluids. Avoid changing prescribed medication without medical advice. Keep previous reports ready if the test is being repeated for monitoring.</p>
            <h2 className="mt-6 text-2xl font-extrabold">When to speak to the lab</h2>
            <p className="mt-3 text-base leading-8 text-muted">Call the care desk for paediatric collection, senior citizen assistance, pregnancy-related profiles, or urgent fever panels. Preparation clarity reduces repeat sampling and improves report usefulness.</p>
          </Card>
        </div>
      </article>
    </>
  );
}
