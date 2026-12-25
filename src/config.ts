export type Lang = 'zh' | 'en';

export const EMAIL = 'hi@kelvin.ink';
export const FORMS = {
  waitlist: '',
  contact: '',
};
export const ANALYTICS = {
  ga4: '', // e.g. 'G-XXXXXXX'
  metaPixel: '', // e.g. '1234567890'
};

export const SITE_URL = 'https://kelvin.ink';
export const WIKI_URL = 'https://wiki.kelvin.ink';
export const GITHUB_URL = 'https://github.com/kelvinlee97';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
export const localePath = (lang: Lang, path = '/') =>
  url(lang === 'en' ? path : `/zh${path === '/' ? '/' : path}`);

export const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const contactHref = (message: string) => FORMS.contact || mailto(message);
