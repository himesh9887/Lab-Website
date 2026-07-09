import BlogPreviewGrid from '@/components/blog/BlogPreviewGrid.jsx';
import Seo from '@/seo/Seo.jsx';

export default function BlogPage() {
  return (
    <>
      <Seo title="Health Blog" description="Read practical diagnostic guidance from Aarogya Diagnostics for Indian families and workplaces." />
      <BlogPreviewGrid />
    </>
  );
}
