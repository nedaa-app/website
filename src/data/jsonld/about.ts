import type { Locale } from '@/i18n/types';
import { isoDay } from '@/lib/format';
import { ORG_ID, SITE, appIdentity, appRef, organization } from './app';

export type AboutQuestion = {
  id: string;
  q: string;
  a: string[];
  list?: string[];
  links?: { href: string; label: string }[];
};

type Page = { url: string; title: string; description: string; updated: Date; questions: AboutQuestion[] };

// The page prints these same strings, so the two cannot drift apart.
export const aboutJsonLd = (lang: Locale, page: Page) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    appIdentity,
    {
      '@type': 'AboutPage',
      '@id': `${page.url}#webpage`,
      url: page.url,
      name: page.title,
      description: page.description,
      inLanguage: lang,
      dateModified: isoDay(page.updated),
      isPartOf: { '@id': `${SITE}/#website` },
      about: appRef,
      mainEntity: appRef,
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: page.questions.map(({ q, a, list = [] }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: [...a, ...list].join(' ') },
      })),
    },
  ],
});
