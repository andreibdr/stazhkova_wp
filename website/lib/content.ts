import fs from 'fs';
import path from 'path';
import { put, get } from '@vercel/blob';

export interface Review {
  id: number;
  author: string;
  date: string;
  rating: number;
  text: string;
  hidden: boolean;
  source: string;
}

export interface Guide {
  id: number;
  slug: string;
  lang: 'ru' | 'en' | 'es';
  title: string;
  excerpt: string;
  content: string;
  image?: string;
  step?: number;
  translationKey?: string;
}

export interface Lead {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  bedrooms: string;
  area: string;
  timeline: string;
  budget: string;
  lang: string;
  status: 'new' | 'contacted' | 'showing' | 'deal' | 'archived';
  notes: string;
}

export interface SiteSettings {
  adminPin: string;
  contactEmail: string;
  contactPhone: string;
  contactWhatsApp: string;
  zillowProfileUrl: string;
  zillowWriteReviewUrl: string;
  notifications: {
    emailEnabled: boolean;
    whatsappEnabled: boolean;
    telegramStubEnabled: boolean;
  };
}

const contentDir = fs.existsSync(path.join(process.cwd(), 'content'))
  ? path.join(process.cwd(), 'content')
  : fs.existsSync(path.join(process.cwd(), 'website', 'content'))
  ? path.join(process.cwd(), 'website', 'content')
  : path.join(process.cwd(), '..', 'content');

let memorySettings: SiteSettings | null = null;
let memoryReviews: Review[] | null = null;
let memoryLeads: Lead[] | null = null;

async function readBlobJson<T>(filename: string): Promise<T | null> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return null;
  try {
    const res = await get(filename, { access: 'private', token });
    if (!res || !res.stream) return null;
    const text = await new Response(res.stream).text();
    return JSON.parse(text) as T;
  } catch (e) {
    return null;
  }
}

async function writeBlobJson(filename: string, data: unknown): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return { ok: false, error: 'NO_BLOB_TOKEN' };
  try {
    await put(filename, JSON.stringify(data, null, 2), {
      access: 'private',
      token,
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return { ok: true };
  } catch (e: any) {
    console.error(`Failed to write blob ${filename}:`, e);
    return { ok: false, error: e?.message || String(e) };
  }
}

export function getSettings(): SiteSettings {
  if (memorySettings) return memorySettings;
  try {
    const file = path.join(contentDir, 'settings.json');
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf-8'));
    }
  } catch (e) {
    console.error('Error reading settings:', e);
  }
  return {
    adminPin: process.env.ADMIN_PIN || 'Marina2014',
    contactEmail: 'elena@stazhkova.com',
    contactPhone: '+1-347-515-4087',
    contactWhatsApp: '+13475154087',
    zillowProfileUrl: 'https://www.zillow.com/profile/ElenaStazhkova',
    zillowWriteReviewUrl: 'https://www.zillow.com/reviews/write/?s=X1-ZU10z7apkel7i89_8i7yn',
    notifications: {
      emailEnabled: true,
      whatsappEnabled: true,
      telegramStubEnabled: false,
    },
  };
}

export async function getSettingsAsync(): Promise<SiteSettings> {
  const blobSettings = await readBlobJson<SiteSettings>('data/settings.json');
  if (blobSettings) {
    memorySettings = blobSettings;
    return blobSettings;
  }
  return getSettings();
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  memorySettings = settings;
  const result = await writeBlobJson('data/settings.json', settings);
  if (!result.ok) {
    try {
      const file = path.join(contentDir, 'settings.json');
      fs.writeFileSync(file, JSON.stringify(settings, null, 2), 'utf-8');
    } catch (e: any) {
      throw new Error(`Blob write failed (${result.error}) and disk write failed (${e?.message})`);
    }
  }
}

export function getAllReviews(includeHidden = false): Review[] {
  if (memoryReviews) {
    return includeHidden ? memoryReviews : memoryReviews.filter((r) => !r.hidden);
  }
  try {
    const file = path.join(contentDir, 'reviews.json');
    if (fs.existsSync(file)) {
      const reviews: Review[] = JSON.parse(fs.readFileSync(file, 'utf-8'));
      if (includeHidden) return reviews;
      return reviews.filter((r) => !r.hidden);
    }
  } catch (e) {
    console.error('Error reading reviews:', e);
  }
  return [];
}

export async function getAllReviewsAsync(includeHidden = false): Promise<Review[]> {
  const blobReviews = await readBlobJson<Review[]>('data/reviews.json');
  if (blobReviews) {
    memoryReviews = blobReviews;
    return includeHidden ? blobReviews : blobReviews.filter((r) => !r.hidden);
  }
  return getAllReviews(includeHidden);
}

export async function saveReviews(reviews: Review[]): Promise<void> {
  memoryReviews = reviews;
  const wroteBlob = await writeBlobJson('data/reviews.json', reviews);
  try {
    const file = path.join(contentDir, 'reviews.json');
    fs.writeFileSync(file, JSON.stringify(reviews, null, 2), 'utf-8');
  } catch (e) {
    if (!wroteBlob) {
      throw e;
    }
  }
}

export function formatGuideContent(content: string): string {
  if (!content) return '';

  // 1. Replace Gutenberg wp:embed blocks with YouTube URL
  let html = content.replace(
    /<!--\s*wp:embed\s*\{[^}]*\"url\"\s*:\s*\"([^\"]+)\"[^}]*\}\s*-->\s*<figure[^>]*>\s*<div[^>]*>[\s\S]*?<\/div>\s*<\/figure>\s*<!--\s*\/wp:embed\s*-->/gi,
    (_, url) => {
      const match = url.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
      if (match) {
        return `<div class="my-8 aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-black"><iframe src="https://www.youtube-nocookie.com/embed/${match[1]}" title="Elena Stazhkova Real Estate Guide Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen class="w-full h-full border-0" loading="lazy"></iframe></div>`;
      }
      return url;
    }
  );

  // 2. Replace any leftover wp-block-embed figure with YouTube
  html = html.replace(
    /<figure[^>]*class=\"[^\"]*wp-block-embed[^\"]*\"[^>]*>[\s\S]*?https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s\"\'<>]+\s*[\s\S]*?<\/figure>/gi,
    (fig) => {
      const match = fig.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
      if (match) {
        return `<div class="my-8 aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-black"><iframe src="https://www.youtube-nocookie.com/embed/${match[1]}" title="Elena Stazhkova Real Estate Guide Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen class="w-full h-full border-0" loading="lazy"></iframe></div>`;
      }
      return fig;
    }
  );

  // 3. Replace standalone paragraphs containing a YouTube link
  html = html.replace(
    /<p>\s*(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s\"\'<>]+)\s*<\/p>/gi,
    (_, url) => {
      const match = url.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
      if (match) {
        return `<div class="my-8 aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-black"><iframe src="https://www.youtube-nocookie.com/embed/${match[1]}" title="Elena Stazhkova Real Estate Guide Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen class="w-full h-full border-0" loading="lazy"></iframe></div>`;
      }
      return `<p>${url}</p>`;
    }
  );

  // 4. Promote bold section lead-ins to semantic <h2> for SEO & GEO chunking
  html = html.replace(
    /<p>\s*<strong>([^<]{3,140})<\/strong>\s*<br\s*\/?>\s*([\s\S]*?)<\/p>/gi,
    '<h2 class="text-xl sm:text-2xl font-bold text-[#31312c] mt-8 mb-3">$1</h2>\n<p>$2</p>'
  );

  // 5. Promote standalone bold heading paragraphs to semantic <h2>
  html = html.replace(
    /<p>\s*<strong>([^<]{3,140})<\/strong>\s*<\/p>/gi,
    '<h2 class="text-xl sm:text-2xl font-bold text-[#31312c] mt-8 mb-3">$1</h2>'
  );

  return html;
}

export function trimMetaDescription(text: string, maxLen = 158): string {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s-]+$/, '') + '…';
}

export function formatGuideSeoTitle(title: string, suffix: string): string {
  const full = `${title} | ${suffix}`;
  if (full.length <= 75) return full;
  return title;
}

export function getGuides(lang?: string): Guide[] {
  try {
    const file = path.join(contentDir, 'guides.json');
    if (fs.existsSync(file)) {
      const guides: Guide[] = JSON.parse(fs.readFileSync(file, 'utf-8'));
      const formatted = guides.map((g) => ({
        ...g,
        content: formatGuideContent(g.content),
      }));
      if (lang) {
        return formatted.filter((g) => g.lang === lang);
      }
      return formatted;
    }
  } catch (e) {
    console.error('Error reading guides:', e);
  }
  return [];
}

export function getGuideBySlug(slug: string, lang?: string): Guide | undefined {
  const guides = getGuides();
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {}
  return guides.find(
    (g) =>
      (g.slug === slug || g.slug === decoded || decodeURIComponent(g.slug) === decoded) &&
      (!lang || g.lang === lang)
  );
}

export function getSiteContent(lang: 'ru' | 'en' | 'es' = 'ru') {
  try {
    const file = path.join(contentDir, 'content.json');
    if (fs.existsSync(file)) {
      const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
      return data[lang] || data['ru'];
    }
  } catch (e) {
    console.error('Error reading content:', e);
  }
  return null;
}

export function getLeads(): Lead[] {
  if (memoryLeads) return memoryLeads;
  try {
    const file = path.join(contentDir, 'leads.json');
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf-8'));
    }
  } catch (e) {
    console.error('Error reading leads:', e);
  }
  return [];
}

export async function getLeadsAsync(): Promise<Lead[]> {
  const blobLeads = await readBlobJson<Lead[]>('data/leads.json');
  if (blobLeads) {
    memoryLeads = blobLeads;
    return blobLeads;
  }
  return getLeads();
}

export async function saveLeads(leads: Lead[]): Promise<void> {
  memoryLeads = leads;
  const wroteBlob = await writeBlobJson('data/leads.json', leads);
  try {
    const file = path.join(contentDir, 'leads.json');
    fs.writeFileSync(file, JSON.stringify(leads, null, 2), 'utf-8');
  } catch (e) {
    if (!wroteBlob) {
      throw e;
    }
  }
}

export async function addLead(newLead: Omit<Lead, 'id' | 'createdAt' | 'status' | 'notes'>): Promise<Lead> {
  const leads = await getLeadsAsync();
  const created: Lead = {
    ...newLead,
    id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'new',
    notes: '',
  };
  leads.unshift(created);
  await saveLeads(leads);
  return created;
}
