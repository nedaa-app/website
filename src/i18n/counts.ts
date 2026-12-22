import type { Locale } from '@/i18n/types';

type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
type Count = 'reciters' | 'audio';

// A whole phrase for each plural form, so the number never lands in a fixed
// sentence. Arabic needs five besides zero.
const FORMS: Record<Locale, Record<Count, Forms>> = {
  en: {
    reciters: { one: '{n} reciter.', other: '{n} reciters.' },
    audio: { other: '{n} GB of recitations.' },
  },
  ar: {
    reciters: {
      one: 'قارئ واحد.',
      two: 'قارئان.',
      few: '{n} قرّاء.',
      many: '{n} قارئًا.',
      other: '{n} قارئ.',
    },
    audio: { other: '{n} غيغابايت من التلاوات.' },
  },
  ms: {
    reciters: { other: '{n} qari.' },
    audio: { other: '{n} GB bacaan.' },
  },
  ur: {
    reciters: { other: '{n} قاری۔' },
    audio: { other: '{n} جی بی تلاوتیں۔' },
  },
};

// Split around the number so the page can set the figure apart. Not for zero.
export const countParts = (lang: Locale, kind: Count, n: number) => {
  const forms = FORMS[lang][kind];
  const form = forms[new Intl.PluralRules(lang).select(n)] ?? forms.other;
  const [before, after = ''] = form.split('{n}');
  return form.includes('{n}')
    ? { before, n: n.toLocaleString('en-US'), after }
    : { before: '', n: '', after: form };
};
