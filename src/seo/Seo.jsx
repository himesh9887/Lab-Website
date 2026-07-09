import { useEffect } from 'react';
import { siteConfig } from '@/constants/site.js';

export default function Seo({ title, description }) {
  useEffect(() => {
    const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.defaultSeo.title;
    const pageDescription = description || siteConfig.defaultSeo.description;
    document.title = pageTitle;
    setMeta('description', pageDescription);
    setMeta('og:title', pageTitle, 'property');
    setMeta('og:description', pageDescription, 'property');
  }, [description, title]);

  return null;
}

function setMeta(name, content, attribute = 'name') {
  let tag = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}
