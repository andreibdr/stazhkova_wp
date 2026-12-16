import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import SmartQuiz from '@/components/SmartQuiz';
import WorkWithElena from '@/components/WorkWithElena';
import AboutSection from '@/components/AboutSection';
import WhatNext from '@/components/WhatNext';
import GuidesPreview from '@/components/GuidesPreview';
import QuickBar from '@/components/QuickBar';
import Footer from '@/components/Footer';
import HomeFaqSchema from '@/components/HomeFaqSchema';
import { getSiteContent, getAllReviews, getGuides } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Elena Stazhkova | Licensed Miami Real Estate Agent & Investment Advisory',
  description:
    'Find your dream home or high-yield investment property in South Florida with Elena Stazhkova. Miami, Sunny Isles Beach, Aventura. License #3352133.',
  alternates: {
    canonical: 'https://stazhkova.com',
    languages: {
      en: 'https://stazhkova.com',
      ru: 'https://stazhkova.com/ru',
      es: 'https://stazhkova.com/es',
      'x-default': 'https://stazhkova.com',
    },
  },
  openGraph: {
    title: 'Elena Stazhkova | Licensed Miami Real Estate Agent & Investment Advisory',
    description:
      'Find your dream home or high-yield investment property in South Florida. Expert local guidance in Sunny Isles, Aventura, and Miami.',
    url: 'https://stazhkova.com',
    siteName: 'Elena Stazhkova — Real Estate Agent',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://stazhkova.com/images/elena.webp',
        width: 1200,
        height: 630,
        alt: 'Elena Stazhkova - Real Estate Agent Miami',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elena Stazhkova | Miami Real Estate Agent',
    description:
      'Luxury and investment properties in South Florida. Licensed realtor Elena Stazhkova.',
    images: ['https://stazhkova.com/images/elena.webp'],
  },
};

export default async function HomePage() {
  const lang = 'en';
  const content = getSiteContent(lang);
  const reviews = getAllReviews(false);
  const guides = getGuides(lang);

  return (
    <>
      <Navbar lang={lang} />
      <main className="flex-1">
        <Hero content={content} lang={lang} />
        <ReviewsCarousel reviews={reviews} data={content.reviews_section} />
        <SmartQuiz quizData={content.quiz} transitionData={content.transition} lang={lang} />
        <WorkWithElena data={content.work_with_elena} />
        <AboutSection data={content.about_elena} />
        <WhatNext data={content.what_next} />
        <GuidesPreview guides={guides} lang={lang} />
        <HomeFaqSchema lang={lang} />
      </main>
      <QuickBar lang={lang} />
      <Footer lang={lang} />
    </>
  );
}
