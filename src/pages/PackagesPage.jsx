import PackagesGrid from '@/components/packages/PackagesGrid.jsx';
import Seo from '@/seo/Seo.jsx';

export default function PackagesPage() {
  return (
    <>
      <Seo title="Health Packages" description="Book preventive health packages for diabetes, cardiac risk, senior wellness, and family screening." />
      <PackagesGrid />
    </>
  );
}
