import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Each written section, and the front-matter fields that date its pages, the latest first.
const SECTIONS = [
  { route: 'docs', dated: ['last_updated'] },
  { route: 'posts', dated: ['last_updated', 'date'] },
];

const field = (text: string, name: string) => text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();

// The sitemap runs outside Astro's content layer, so it reads each published
// page's date straight from the front matter.
export const docDates = (): Map<string, string> => {
  const dates = new Map<string, string>();
  for (const { route, dated } of SECTIONS) {
    const root = `./src/content/${route}`;
    if (!existsSync(root)) continue;
    const locales = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory());
    for (const { name: locale } of locales) {
      for (const file of readdirSync(join(root, locale)).filter((f) => f.endsWith('.md'))) {
        const text = readFileSync(join(root, locale, file), 'utf8');
        const date = dated.map((name) => field(text, name)).find(Boolean);
        if (field(text, 'published') !== 'true' || !date) continue;
        const prefix = locale === 'en' ? '' : `/${locale}`;
        dates.set(`${prefix}/${route}/${file.replace(/\.md$/, '')}/`, new Date(date).toISOString());
      }
    }
  }
  return dates;
};
