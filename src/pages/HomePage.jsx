import DoctorGrid from '@/components/about/DoctorGrid.jsx';
import BlogPreviewGrid from '@/components/blog/BlogPreviewGrid.jsx';
import HeroSection from '@/components/home/HeroSection.jsx';
import HomeExperience from '@/components/home/HomeExperience.jsx';
import TrustBar from '@/components/home/TrustBar.jsx';
import PackagesGrid from '@/components/packages/PackagesGrid.jsx';
import ServicesGrid from '@/components/services/ServicesGrid.jsx';
import Seo from '@/seo/Seo.jsx';

export default function HomePage() {
  return (
    <>
      <Seo title="Premium Pathology Lab in Pune" />
      <HeroSection />
      <TrustBar />
      <HomeExperience />
      <ServicesGrid compact />
      <PackagesGrid />
      <DoctorGrid />
      <BlogPreviewGrid />
    </>
  );
}
