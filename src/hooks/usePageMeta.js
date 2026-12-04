import { useEffect } from 'react';
import { siteConfig } from '../data/portfolio';

const BASE = siteConfig.url;

function setMeta(selector, attr, value) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) el.setAttribute(match[1], match[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

// Métadonnées par page : titre, description, canonical, Open Graph, Twitter.
export function usePageMeta({ title, description, path = '/', image = '/samson-adjaho.jpeg', type = 'website' }) {
  useEffect(() => {
    const url = `${BASE}${path === '/' ? '/' : path}`;
    const fullImage = image.startsWith('http') ? image : `${BASE}${image}`;
    document.title = title;

    setMeta('meta[name="description"]', 'content', description);
    setLink('canonical', url);

    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:type"]', 'content', type);
    setMeta('meta[property="og:image"]', 'content', fullImage);

    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', fullImage);
  }, [title, description, path, image, type]);
}

// Injecte un bloc JSON-LD Schema.org propre à la page (nettoyé au démontage).
export function useStructuredData(id, data) {
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = `ld-${id}`;
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [id, JSON.stringify(data)]);
}
