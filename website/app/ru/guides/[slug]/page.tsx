import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuickBar from '@/components/QuickBar';
import { getGuideBySlug, getGuides, trimMetaDescription, formatGuideSeoTitle } from '@/lib/content';
import { ArrowLeft, MessageCircle, User, ShieldCheck } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = getGuides('ru');
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug, 'ru');
  if (!guide) return { title: 'Статья не найдена' };

  const baseUrl = 'https://stazhkova.com';
  const currentUrl = `${baseUrl}/ru/guides/${encodeURIComponent(guide.slug)}`;

  // Find matching guide translations by translationKey or step
  const allGuides = getGuides();
  const key = guide.translationKey;
  const step = guide.step;
  const matchingEn = allGuides.find((g) => g.lang === 'en' && ((key && g.translationKey === key) || (step && g.step === step)));
  const matchingRu = allGuides.find((g) => g.lang === 'ru' && ((key && g.translationKey === key) || (step && g.step === step)));
  const matchingEs = allGuides.find((g) => g.lang === 'es' && ((key && g.translationKey === key) || (step && g.step === step)));

  const languages: Record<string, string> = {};
  if (matchingEn) {
    languages.en = `${baseUrl}/guides/${matchingEn.slug}`;
    languages['x-default'] = `${baseUrl}/guides/${matchingEn.slug}`;
  }
  if (matchingRu) {
    languages.ru = `${baseUrl}/ru/guides/${encodeURIComponent(matchingRu.slug)}`;
  }
  if (matchingEs) {
    languages.es = `${baseUrl}/es/guides/${encodeURIComponent(matchingEs.slug)}`;
  }

  const imageUrl = guide.image ? (guide.image.startsWith('http') ? guide.image : `${baseUrl}${guide.image}`) : undefined;

  const metaDesc = trimMetaDescription(guide.excerpt);
  const seoTitle = formatGuideSeoTitle(guide.title, 'Елена Стажкова');

  return {
    title: seoTitle,
    description: metaDesc,
    alternates: {
      canonical: currentUrl,
      languages: Object.keys(languages).length > 0 ? languages : undefined,
    },
    openGraph: {
      title: guide.title,
      description: metaDesc,
      type: 'article',
      locale: 'ru_RU',
      url: currentUrl,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: guide.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: metaDesc,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function RussianGuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug, 'ru');
  if (!guide) notFound();

  const baseUrl = 'https://stazhkova.com';
  const currentUrl = `${baseUrl}/ru/guides/${encodeURIComponent(guide.slug)}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.excerpt,
    image: guide.image ? `${baseUrl}${guide.image}` : undefined,
    datePublished: '2026-01-15T00:00:00Z',
    dateModified: '2026-12-16T00:00:00Z',
    author: {
      '@type': 'Person',
      name: 'Елена Стажкова',
      jobTitle: 'Лицензированный риелтор в Майами',
      url: `${baseUrl}/ru`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Big Data Realty',
      url: 'https://bigdatarealty.com',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/logo_dark_transparent.webp`,
      },
    },
    mainEntityOfPage: currentUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Главная',
        item: `${baseUrl}/ru`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'База знаний',
        item: `${baseUrl}/ru/guides`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: currentUrl,
      },
    ],
  };

  const allGuides = getGuides('ru');
  const currentIndex = allGuides.findIndex((g) => g.id === guide.id);
  const nextGuide = currentIndex < allGuides.length - 1 ? allGuides[currentIndex + 1] : null;
  const prevGuide = currentIndex > 0 ? allGuides[currentIndex - 1] : null;

  const allGuidesCatalog = getGuides();
  const key = guide.translationKey;
  const step = guide.step;
  const matchingEn = allGuidesCatalog.find((g) => g.lang === 'en' && ((key && g.translationKey === key) || (step && g.step === step)));
  const matchingRu = allGuidesCatalog.find((g) => g.lang === 'ru' && ((key && g.translationKey === key) || (step && g.step === step)));
  const matchingEs = allGuidesCatalog.find((g) => g.lang === 'es' && ((key && g.translationKey === key) || (step && g.step === step)));

  const alternateUrls = {
    en: matchingEn ? `/guides/${matchingEn.slug}` : '/guides',
    ru: matchingRu ? `/ru/guides/${encodeURIComponent(matchingRu.slug)}` : '/ru/guides',
    es: matchingEs ? `/es/guides/${encodeURIComponent(matchingEs.slug)}` : '/es/guides',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar lang="ru" alternateUrls={alternateUrls} />
      <main className="flex-1 py-16 bg-[#f7fbfc]">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/ru/guides"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Все статьи гайда</span>
          </Link>

          <div className="bg-white rounded-3xl p-6 sm:p-12 shadow-sm border border-gray-100 mb-8 overflow-hidden">
            {guide.image && (
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-8 shadow-sm">
                <Image
                  src={guide.image}
                  alt={guide.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 mb-4">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {guide.step ? `Проверенный гайд • Шаг ${guide.step}` : 'Экспертная статья • Недвижимость во Флориде'}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Елена Стажкова
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#31312c] tracking-tight mb-8">
              {guide.title}
            </h1>

            <div
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: guide.content }}
            />

            <div className="mt-12 p-8 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-bold text-lg text-emerald-950">
                  {guide.step ? 'Остались вопросы по этому шагу?' : 'Остались вопросы по этой теме?'}
                </h3>
                <p className="text-sm text-emerald-800 font-light mt-1">
                  Напишите Елене лично для консультации или индивидуального подбора объектов.
                </p>
              </div>
              <a
                href="https://wa.me/13475154087"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all shrink-0"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Написать в WhatsApp</span>
              </a>
            </div>

            {guide.step ? (
              <div className="flex items-center justify-between pt-10 mt-10 border-t border-gray-100">
                {prevGuide ? (
                  <Link
                    href={`/ru/guides/${encodeURIComponent(prevGuide.slug)}`}
                    className="text-xs sm:text-sm font-semibold text-gray-600 hover:text-[#20c063] transition-colors"
                  >
                    ← Предыдущий шаг
                  </Link>
                ) : (
                  <div />
                )}
                {nextGuide && (
                  <Link
                    href={`/ru/guides/${encodeURIComponent(nextGuide.slug)}`}
                    className="text-xs sm:text-sm font-semibold text-[#20c063] hover:text-[#1aa654] transition-colors"
                  >
                    Следующий шаг →
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center pt-10 mt-10 border-t border-gray-100">
                <Link
                  href="/ru/guides"
                  className="text-xs sm:text-sm font-semibold text-[#20c063] hover:text-[#1aa654] transition-colors"
                >
                  ← Назад ко всем статьям и гайдам
                </Link>
              </div>
            )}
          </div>
        </article>
      </main>
      <QuickBar lang="ru" />
      <Footer lang="ru" />
    </>
  );
}
