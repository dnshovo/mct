export type Lang = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export function t(obj: LocalizedText, lang: Lang): string {
  return obj[lang];
}

/**
 * Format an ISO date string (YYYY-MM-DD) in Asia/Dhaka timezone.
 */
export function formatDateDhaka(isoDate: string, lang: Lang): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d, 6, 0, 0));
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Dhaka'
  }).format(utcDate);
}

/**
 * Get today's YYYY-MM-DD string in Asia/Dhaka.
 */
export function getTodayDhakaISO(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

export function isUpcomingEvent(isoDate: string): boolean {
  return isoDate >= getTodayDhakaISO();
}

/**
 * Build localized route path, preserving route suffix when switching languages.
 */
export function localePath(lang: Lang, suffix: string = '/'): string {
  const clean = suffix.startsWith('/') ? suffix : `/${suffix}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return sitePath(`/${lang}${withTrailing}`);
}

export function sitePath(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}
