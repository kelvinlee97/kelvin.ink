import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { readText, walk } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;

const BANNED = [
  '首页全部文案',
  '需要你填的',
  '投放追踪：记住 utm',
  '旧英文网址',
  "the page's one authored motion moment",
  '主 CTA：有咨询表单走表单',
];

export async function check() {
  const files = [
    ...(await walk(join(ROOT, 'src'))),
    ...(await walk(join(ROOT, 'scripts'))),
    join(ROOT, 'astro.config.mjs'),
  ];
  const hits = [];
  for (const file of files) {
    if (file.endsWith('no-restating-comments.mjs')) continue;
    const text = await readText(file);
    for (const phrase of BANNED) {
      if (text.includes(phrase)) {
        hits.push(`${file.replace(ROOT, '')} still has the restating comment “${phrase}”. Delete it; the related check already encodes the constraint.`);
      }
    }
  }
  if (hits.length) fail(hits.join('\n'));
}
