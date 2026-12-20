export type Lang = 'zh' | 'en';

// ===== 需要你填的 =====
// WhatsApp 号码：国家码 + 号码，只写数字，例如 '60123456789'。留空时，WhatsApp 按钮会退回到发邮件。
export const WHATSAPP = '';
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
  url(lang === 'zh' ? path : `/en${path === '/' ? '/' : path}`);

export const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

// 主 CTA：有号码走 WhatsApp，没有就发邮件。页面脚本会把 utm_source 附在消息末尾，方便你知道客户从哪个广告来。
export const contactHref = (message: string) =>
  WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}` : mailto(message);
