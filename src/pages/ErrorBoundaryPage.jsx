import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import StateBlock from '@/components/common/StateBlock.jsx';

export default function ErrorBoundaryPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'A temporary issue interrupted this page. Please return home and try again.';

  return (
    <main className="min-h-screen bg-mist py-20">
      <div className="container">
        <StateBlock type="error" title="Something needs attention" message={message} actionLabel="Return Home" actionTo="/" />
      </div>
    </main>
  );
}
