import React from 'react';
import type { Metadata } from 'next';
import NotFoundClient from '@/components/NotFoundClient';

export const metadata: Metadata = {
  title: 'Страница не найдена (404) | Елена Стажкова',
  robots: { index: false, follow: false },
};

export default function RuNotFound() {
  return <NotFoundClient />;
}
