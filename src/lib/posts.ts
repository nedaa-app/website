import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n/types';

const DIR = './src/content/posts';

export type Post = CollectionEntry<'posts'>;

/** The glob loader names entries by path: `<locale>/<slug>`. */
export const postMeta = (post: Post): { locale: Locale; slug: string } => {
  const [locale, ...rest] = post.id.split('/');
  return { locale: locale as Locale, slug: rest.join('/') };
};

// A draft shows on the dev server only, so it can be read before it goes out.
const visible = (post: Post) => post.data.published || import.meta.env.DEV;

// Answered from the files: Astro warns on every read of an empty collection,
// and this one stays empty until its first post goes out.
export const hasPosts = (locale: Locale): boolean => {
  const dir = `${DIR}/${locale}`;
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some(
    (file) =>
      file.endsWith('.md') &&
      (import.meta.env.DEV || /^published:\s*true$/m.test(readFileSync(`${dir}/${file}`, 'utf8'))),
  );
};

export const getPosts = async (locale: Locale): Promise<Post[]> => {
  if (!hasPosts(locale)) return [];
  return (await getCollection('posts', visible))
    .filter((post) => postMeta(post).locale === locale)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
};

export type PostsProps = { posts: Post[] } | { entry: Post };

// With no post to show, the section builds no page at all, not an empty list.
export const postPaths = async (locale: Locale) => {
  const posts = await getPosts(locale);
  if (!posts.length) return [];
  return [
    { params: { slug: undefined }, props: { posts } satisfies PostsProps },
    ...posts.map((entry) => ({
      params: { slug: postMeta(entry).slug },
      props: { entry } satisfies PostsProps,
    })),
  ];
};
