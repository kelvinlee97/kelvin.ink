export type Lang = 'zh' | 'en';

// ===== 需要你填的 =====
export const EMAIL = 'hi@kelvin.ink';
// Google 表单链接。留空时，按钮会退回到发邮件。
export const FORMS = {
  waitlist: '', // 产品候补名单
  contact: '', // 定制咨询
};
// 投放广告用的追踪 ID。留空就不加载对应脚本。
export const ANALYTICS = {
  ga4: '', // 例如 'G-XXXXXXX'
  metaPixel: '', // 例如 '1234567890'
};
// ======================

export const SITE_URL = 'https://kelvin.ink';
export const WIKI_URL = 'https://wiki.kelvin.ink';
export const GITHUB_URL = 'https://github.com/kelvinlee97';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
export const localePath = (lang: Lang, path = '/') =>
  url(lang === 'en' ? path : `/zh${path === '/' ? '/' : path}`);

export const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

// 主 CTA：有咨询表单走表单，没有就发邮件。不公开私人电话或 WhatsApp。
// 发邮件时，页面脚本会把 utm 来源附在邮件主题末尾，方便知道客户从哪个广告来。
export const contactHref = (message: string) => FORMS.contact || mailto(message);
