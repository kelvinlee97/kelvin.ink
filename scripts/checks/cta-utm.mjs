import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;

export async function check() {
  const base = await readText(join(ROOT, 'src/layouts/Base.astro'));
  if (base.includes("protocol === 'mailto:' ? 'subject' : 'text'") || /:\s*'text'/.test(base)) {
    fail("Stop appending utm tags to a WhatsApp-style text parameter. Only mailto: subjects get the utm tag.");
  }
  if (!base.includes("a.protocol === 'mailto:'") || !base.includes("searchParams.has('subject')")) {
    fail('Keep the tracking script appending utm_source / utm_campaign to mailto: subjects only.');
  }

  const config = await readText(join(ROOT, 'src/config.ts'));
  const ga4Empty = /ga4:\s*''/.test(config) || /ga4:\s*""/.test(config);
  const pixelEmpty = /metaPixel:\s*''/.test(config) || /metaPixel:\s*""/.test(config);

  const dist = join(ROOT, 'dist');
  if (!(await exists(dist))) fail('Run npm run build before npm run check so dist/ can be inspected.');

  for (const page of ['index.html', 'zh/index.html']) {
    const html = await readText(join(dist, page));
    if (html.includes("? 'subject' : 'text'") || html.includes('? "subject" : "text"')) {
      fail(`${page} still has the WhatsApp text-parameter utm workaround. Append utm tags to mailto subjects only.`);
    }
    const ctas = [...html.matchAll(/<a\b[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>/g)].map((m) => m[0]);
    for (const tag of ctas) {
      if (tag.includes('btn-ghost') && tag.includes('href="#work"')) continue;
      if (!tag.includes('data-cta=')) {
        fail(`${page} has a consult/waitlist button without data-cta. Add data-cta so clicks report generate_lead / Contact.`);
      }
    }
    if (!html.includes('data-cta="hero"') || !html.includes('data-cta="sticky"')) {
      fail(`${page} is missing the hero or sticky consult button data-cta.`);
    }
    if (ga4Empty && html.includes('googletagmanager.com')) {
      fail('GA4 ID is empty, so the built page must not load gtag. Leave ANALYTICS.ga4 blank or set a real ID.');
    }
    if (pixelEmpty && html.includes('fbevents.js')) {
      fail('Meta Pixel ID is empty, so the built page must not load fbq. Leave ANALYTICS.metaPixel blank or set a real ID.');
    }
    if (/href="mailto:[^"]+"/.test(html) === false) {
      fail(`${page} has no mailto consult fallback. Empty FORMS.contact must fall back to email.`);
    }
  }
}
