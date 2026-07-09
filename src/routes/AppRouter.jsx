import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout.jsx';
import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ServicesPage from '@/pages/ServicesPage.jsx';
import TestsPage from '@/pages/TestsPage.jsx';
import PackagesPage from '@/pages/PackagesPage.jsx';
import AppointmentPage from '@/pages/AppointmentPage.jsx';
import GalleryPage from '@/pages/GalleryPage.jsx';
import BlogPage from '@/pages/BlogPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import ErrorBoundaryPage from '@/pages/ErrorBoundaryPage.jsx';
import { navItems } from '@/constants/navigation.js';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorBoundaryPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: navItems.about.path.slice(1), element: <AboutPage /> },
      { path: navItems.services.path.slice(1), element: <ServicesPage /> },
      { path: navItems.tests.path.slice(1), element: <TestsPage /> },
      { path: navItems.packages.path.slice(1), element: <PackagesPage /> },
      { path: navItems.appointment.path.slice(1), element: <AppointmentPage /> },
      { path: navItems.gallery.path.slice(1), element: <GalleryPage /> },
      { path: navItems.blog.path.slice(1), element: <BlogPage /> },
      { path: navItems.contact.path.slice(1), element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);
