import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import ScrollRestoration from '@/components/layout/ScrollRestoration.jsx';
import ScrollToTopButton from '@/components/layout/ScrollToTopButton.jsx';
import PremiumLoader from '@/components/common/PremiumLoader.jsx';
import PageTransition from '@/components/common/PageTransition.jsx';
import { useAppReady } from '@/hooks/useAppReady.js';

export default function RootLayout() {
  const location = useLocation();
  const ready = useAppReady();

  return (
    <div className="min-h-screen bg-pearl text-ink">
      <ScrollRestoration />
      <AnimatePresence mode="wait">
        {!ready ? <PremiumLoader key="loader" isVisible /> : null}
      </AnimatePresence>
      <Header />
      <main id="main-content" className="relative">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
