import { Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import ScrollRestoration from '@/components/layout/ScrollRestoration.jsx';
import ScrollToTopButton from '@/components/layout/ScrollToTopButton.jsx';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <ScrollRestoration />
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
