import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/constants/site.js';

export default function Seo({ title, description }) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.defaultSeo.title;
  const pageDescription = description || siteConfig.defaultSeo.description;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
