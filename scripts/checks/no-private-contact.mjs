import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText, walk } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;

const BANNED = [
  { re: /\bwa\.me\b/i, fix: 'Remove wa.me links. Consult CTAs go through contactHref() in src/config.ts (form or mailto).' },
  { re: /api\.whatsapp\.com/i, fix: 'Remove WhatsApp API links. Consult CTAs go through contactHref() in src/config.ts (form or mailto).' },
  { re: /whatsapp\.com\/send/i, fix: 'Remove WhatsApp send links. Consult CTAs go through contactHref() in src/config.ts (form or mailto).' },
  { re: /\bWHATSAPP\b/, fix: 'Delete the WHATSAPP constant. Do not put a private phone or WhatsApp number in this public repo.' },
  { re: /\btel:/i, fix: 'Remove tel: links. Clients leave details first; do not publish a phone number.' },
];

const TEXT_EXT = /\.(astro|ts|js|mjs|css|html|md|txt|xml|svg|json|yml|yaml)$/i;

export async function check() {
  const roots = ['src', 'public', 'scripts', 'dist'].map((d) => join(ROOT, d));
  const extra = ['astro.config.mjs', 'CLAUDE.md', 'package.json'].map((f) => join(ROOT, f));
  const files = [];
  for (const root of roots) files.push(...(await walk(root)));
  for (const file of extra) if (await exists(file)) files.push(file);

  const hits = [];
  for (const file of files) {
    if (!TEXT_EXT.test(file) && !file.endsWith('CNAME')) continue;
    if (file.includes('/scripts/checks/no-private-contact.mjs')) continue;
    const text = await readText(file);
    for (const { re, fix } of BANNED) {
      if (re.test(text)) hits.push(`${file.replace(ROOT, '')}: ${fix}`);
    }
  }
  if (hits.length) fail(hits.join('\n'));
}
