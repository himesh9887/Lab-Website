import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout.jsx';
import PremiumLoader from '@/components/common/PremiumLoader.jsx';
import ErrorBoundaryPage from '@/pages/ErrorBoundaryPage.jsx';
import { navItems } from '@/constants/navigation.js';

const HomePage = lazy(() => import('@/pages/HomePage.jsx'));
const AboutPage = lazy(() => import('@/pages/AboutPage.jsx'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage.jsx'));
const TestsPage = lazy(() => import('@/pages/TestsPage.jsx'));
const TestDetailsPage = lazy(() => import('@/pages/TestDetailsPage.jsx'));
const PackagesPage = lazy(() => import('@/pages/PackagesPage.jsx'));
const HomeCollectionPage = lazy(() => import('@/pages/HomeCollectionPage.jsx'));
const AppointmentPage = lazy(() => import('@/pages/AppointmentPage.jsx'));
const ReportDownloadPage = lazy(() => import('@/pages/ReportDownloadPage.jsx'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage.jsx'));
const BlogPage = lazy(() => import('@/pages/BlogPage.jsx'));
const BlogDetailsPage = lazy(() => import('@/pages/BlogDetailsPage.jsx'));
const ContactPage = lazy(() => import('@/pages/ContactPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage.jsx'));
const TermsPage = lazy(() => import('@/pages/TermsPage.jsx'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage.jsx'));

function routeElement(Component) {
  return (
    <Suspense fallback={<PremiumLoader isVisible />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorBoundaryPage />,
    children: [
      { index: true, element: routeElement(HomePage) },
      { path: navItems.about.path.slice(1), element: routeElement(AboutPage) },
      { path: navItems.services.path.slice(1), element: routeElement(ServicesPage) },
      { path: navItems.tests.path.slice(1), element: routeElement(TestsPage) },
      { path: 'tests/:slug', element: routeElement(TestDetailsPage) },
      { path: navItems.packages.path.slice(1), element: routeElement(PackagesPage) },
      { path: navItems.homeCollection.path.slice(1), element: routeElement(HomeCollectionPage) },
      { path: navItems.appointment.path.slice(1), element: routeElement(AppointmentPage) },
      { path: navItems.reports.path.slice(1), element: routeElement(ReportDownloadPage) },
      { path: navItems.gallery.path.slice(1), element: routeElement(GalleryPage) },
      { path: navItems.blog.path.slice(1), element: routeElement(BlogPage) },
      { path: 'blog/:slug', element: routeElement(BlogDetailsPage) },
      { path: navItems.contact.path.slice(1), element: routeElement(ContactPage) },
      { path: navItems.privacy.path.slice(1), element: routeElement(PrivacyPolicyPage) },
      { path: navItems.terms.path.slice(1), element: routeElement(TermsPage) },
      { path: '*', element: routeElement(NotFoundPage) }
    ]
  }
]);
