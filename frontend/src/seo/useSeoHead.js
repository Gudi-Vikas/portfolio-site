import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildStructuredData, getRouteMeta, SITE_NAME } from './seoConfig';

function upsertMetaTag(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLinkTag(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function useSeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;

    upsertMetaTag('meta[name="description"]', {
      name: 'description',
      content: meta.description,
    });
    upsertMetaTag('meta[name="keywords"]', {
      name: 'keywords',
      content: meta.keywords,
    });
    upsertMetaTag('meta[name="robots"]', {
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });

    upsertLinkTag('canonical', meta.canonical);

    upsertMetaTag('meta[property="og:type"]', {
      property: 'og:type',
      content: meta.ogType,
    });
    upsertMetaTag('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: SITE_NAME,
    });
    upsertMetaTag('meta[property="og:title"]', {
      property: 'og:title',
      content: meta.title,
    });
    upsertMetaTag('meta[property="og:description"]', {
      property: 'og:description',
      content: meta.description,
    });
    upsertMetaTag('meta[property="og:url"]', {
      property: 'og:url',
      content: meta.canonical,
    });
    upsertMetaTag('meta[property="og:image"]', {
      property: 'og:image',
      content: meta.image,
    });

    upsertMetaTag('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMetaTag('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: meta.title,
    });
    upsertMetaTag('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: meta.description,
    });
    upsertMetaTag('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: meta.image,
    });

    const scriptId = 'seo-structured-data';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildStructuredData(pathname));
  }, [pathname]);
}
