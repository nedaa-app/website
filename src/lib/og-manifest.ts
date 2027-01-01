// One list drives og-render, gen-og.ts and the og:image lookup in Layout.astro.

import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import en from '@/i18n/en';
import ar from '@/i18n/ar';
import ms from '@/i18n/ms';
import ur from '@/i18n/ur';

export type OgTheme = 'light' | 'dark';
export type OgLocale = 'en' | 'ar' | 'ms' | 'ur';

export type OgEntry = {
  // Also the output path: public/og/<slug>.png.
  slug: string;
  locale: OgLocale;
  theme: OgTheme;
  section?: string;
  title: string;
  subtitle?: string;
};

type Key = keyof typeof en;
const STRINGS: Record<OgLocale, Record<string, string>> = { en, ar, ms, ur };
const LOCALES: OgLocale[] = ['en', 'ar', 'ms', 'ur'];

type PageDef = { slug: string; theme: OgTheme; section?: Key; title: Key; subtitle?: Key };

// Pages every locale has. Keys are the page's own h1, so the image matches it.
const PAGES: PageDef[] = [
  { slug: 'index', theme: 'dark', title: 'home.hero.line1', subtitle: 'home.hero.line2' },
  { slug: 'download', theme: 'light', section: 'nav.download', title: 'dl.title', subtitle: 'dl.title2' },
  { slug: 'open', theme: 'dark', section: 'nav.open', title: 'stub.open.title' },
  { slug: 'privacy-stance', theme: 'dark', section: 'nav.stance', title: 'pp.title', subtitle: 'pp.title2' },
];

// These two pages keep their h1 in the page, not in i18n.
const PRIVACY: Partial<Record<OgLocale, string>> = { en: 'Privacy Policy', ar: 'سياسة الخصوصية' };
const ABOUT: Partial<Record<OgLocale, string>> = { en: 'About Nedaa', ar: 'عن نِداء' };

// gen-og.ts runs outside Astro, so the titles of docs and posts come from the files.
const CONTENT_DIR = resolve(process.cwd(), 'src/content');
const SECTIONS: { dir: string; label: Key }[] = [
  { dir: 'docs', label: 'nav.docs' },
  { dir: 'posts', label: 'nav.posts' },
];
const frontmatter = (file: string, field: string): string | undefined => {
  const head = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  const raw = head.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'))?.[1]?.trim();
  return raw?.replace(/^(["'])(.*)\1$/, '$2');
};
const written = (locale: OgLocale): OgEntry[] =>
  SECTIONS.flatMap(({ dir, label }) => {
    let files: string[];
    try {
      files = readdirSync(resolve(CONTENT_DIR, dir, locale)).filter((f) => f.endsWith('.md'));
    } catch {
      return [];
    }
    return files.flatMap((f) => {
      const file = resolve(CONTENT_DIR, dir, locale, f);
      const title = frontmatter(file, 'title');
      if (!title || frontmatter(file, 'published') !== 'true') return [];
      return [{
        slug: `${locale}/${dir}/${f.replace(/\.md$/, '')}`,
        locale,
        theme: 'light' as const,
        section: STRINGS[locale][label],
        title,
      }];
    });
  });

const buildEntries = (): OgEntry[] =>
  LOCALES.flatMap((locale) => {
    const t = STRINGS[locale];
    const pages: OgEntry[] = PAGES.map((p) => ({
      slug: `${locale}/${p.slug}`,
      locale,
      theme: p.theme,
      section: p.section && t[p.section],
      title: t[p.title],
      subtitle: p.subtitle && t[p.subtitle],
    }));
    const privacy = PRIVACY[locale];
    if (privacy) pages.push({ slug: `${locale}/privacy`, locale, theme: 'light', title: privacy });
    const about = ABOUT[locale];
    if (about) pages.push({ slug: `${locale}/about`, locale, theme: 'light', title: about });
    return [...pages, ...written(locale)];
  });

export const OG_MANIFEST: OgEntry[] = buildEntries();
const SLUGS = new Set(OG_MANIFEST.map((e) => e.slug));

// The public OG path for a site path, falling back to the locale's home image.
export const ogPathFor = (sitePath: string, locale: OgLocale): string => {
  const cleaned = sitePath.replace(/^\/(ar|ms|ur)\//, '/').replace(/\/$/, '').replace(/^\//, '');
  const key = `${locale}/${cleaned === '' ? 'index' : cleaned}`;
  return `/og/${SLUGS.has(key) ? key : `${locale}/index`}.png`;
};
