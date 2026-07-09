import StateBlock from '@/components/common/StateBlock.jsx';
import Seo from '@/seo/Seo.jsx';

export default function NotFoundPage() {
  return (
    <section className="section bg-mist">
      <Seo title="Page Not Found" />
      <div className="container">
        <StateBlock
          type="empty"
          title="This page is not available"
          message="The link may have moved, but appointments, test information, and contact support are still one click away."
          actionLabel="Return Home"
          actionTo="/"
        />
      </div>
    </section>
  );
}
