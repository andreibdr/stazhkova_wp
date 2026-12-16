import React from 'react';
import RootShell from '@/components/RootShell';
import { sharedMetadata, sharedViewport } from '@/lib/metadata';

export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function EsRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
