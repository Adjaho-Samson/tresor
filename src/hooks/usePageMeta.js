import { useEffect } from 'react';

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const cleanPath = path === '/' ? '/' : path;
      canonical.setAttribute('href', `https://samsonadjaho.vercel.app${cleanPath}`);
    }
  }, [title, description, path]);
}
