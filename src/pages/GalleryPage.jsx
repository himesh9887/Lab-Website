import GalleryGrid from '@/components/gallery/GalleryGrid.jsx';
import Seo from '@/seo/Seo.jsx';

export default function GalleryPage() {
  return (
    <>
      <Seo title="Lab Gallery" description="View Aarogya Diagnostics laboratory interiors, sample processing spaces, and patient support areas." />
      <GalleryGrid />
    </>
  );
}
