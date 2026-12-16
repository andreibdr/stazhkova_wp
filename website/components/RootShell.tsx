import React from 'react';
import Script from 'next/script';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import '@/app/globals.css';

interface RootShellProps {
  lang: 'en' | 'ru' | 'es';
  children: React.ReactNode;
}

const GA_MEASUREMENT_ID = 'G-N6P5WS49CY';

export default function RootShell({ lang, children }: RootShellProps) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-white">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
