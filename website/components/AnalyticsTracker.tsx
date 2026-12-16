'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (window.location.pathname.startsWith('/admin')) return;
  window.gtag('event', eventName, params);
}

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    document.documentElement.lang = pathname.startsWith('/ru')
      ? 'ru'
      : pathname.startsWith('/es')
      ? 'es'
      : 'en';
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const pagePath = window.location.pathname;
      if (pagePath.startsWith('/admin')) return;

      const lowerHref = href.toLowerCase();

      if (lowerHref.includes('wa.me') || lowerHref.includes('whatsapp.com')) {
        trackEvent('whatsapp_click', {
          link_url: href,
          link_text: (anchor.textContent || '').trim().slice(0, 80),
          page_path: pagePath,
        });
      } else if (lowerHref.startsWith('tel:')) {
        trackEvent('phone_click', {
          phone_number: href.replace(/^tel:/i, ''),
          page_path: pagePath,
        });
      } else if (lowerHref.startsWith('mailto:')) {
        trackEvent('email_click', {
          page_path: pagePath,
        });
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);

  return null;
}
