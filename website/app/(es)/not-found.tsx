import React from 'react';
import type { Metadata } from 'next';
import NotFoundClient from '@/components/NotFoundClient';

export const metadata: Metadata = {
  title: 'Página no encontrada (404) | Elena Stazhkova',
  robots: { index: false, follow: false },
};

export default function EsNotFound() {
  return <NotFoundClient />;
}
