import { getCollection } from 'astro:content';
import type { Lang } from '../config';

// 文章放在 src/content/blog/<lang>/<slug>.md，两种语言用同一个 slug
export async function getPosts(lang: Lang) {
  const all = await getCollection('blog', (p) => p.id.startsWith(`${lang}/`) && !p.data.draft);
  return all
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
