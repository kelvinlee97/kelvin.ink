export type Lang = 'zh' | 'en';

export const EMAIL = 'hi@kelvin.ink';
export const WIKI_URL = 'https://wiki.kelvin.ink';
export const GITHUB_URL = 'https://github.com/kelvinlee97';

// Google 表单链接。留空时，按钮会退回到发邮件。
export const FORMS = {
  waitlist: '', // 产品候补名单
  contact: '', // 定制咨询
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
export const localePath = (lang: Lang, path = '/') =>
  url(lang === 'zh' ? path : `/en${path === '/' ? '/' : path}`);

export const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const products = [
  {
    id: 'bulou',
    cmd: 'bulou',
    status: { zh: '构思中', en: 'concept' },
    name: { zh: '不漏单 · AI 询价助理', en: 'Bulou · AI inquiry assistant' },
    pitch: {
      zh: '替中小商家自动接住每一条询价：即时回复、跟进提醒，不再漏单。',
      en: 'Catches every customer inquiry for small businesses: instant replies and follow-up reminders, so no deal slips through.',
    },
  },
  {
    id: 'earcam',
    cmd: 'ear-cam',
    status: { zh: '构思中', en: 'concept' },
    name: { zh: '耳道实时监控', en: 'Ear-cam · live ear view' },
    pitch: {
      zh: '接上可视挖耳勺，用手机实时看清耳道，安全挖耳。',
      en: 'Pair a camera ear pick with your phone and see your ear canal live, so cleaning is safe.',
    },
  },
] as const;

export const t = {
  zh: {
    htmlLang: 'zh-CN',
    title: 'Kelvin · AI 产品工作室',
    description: '我在做小而有用的 AI 产品，也为中小企业定制 AI 工具。',
    nav: { home: '首页', blog: '博客', wiki: 'Wiki' },
    whoami: 'Kelvin，AI 工程师。我做小而有用的 AI 产品，也帮中小企业把 AI 用进日常工作。',
    productsTitle: '在做的产品',
    productsNote: '都还在早期。想第一时间试用，就加入候补名单：报名人数决定我先做哪个。',
    join: '加入候补',
    customTitle: 'AI 工具定制',
    customBody: '为中小企业定制 AI 助理和自动化工具：客服回复、询价跟进、文档整理、内部流程。按需报价，先聊需求。',
    customCta: '聊聊你的需求',
    blogTitle: '最近的文章',
    allPosts: '全部文章',
    noPosts: '还没有文章。',
    wikiTitle: '我的 LLM Wiki',
    wikiBody: '我读过的 AI 资料，整理成一个公开的中文知识库。',
    contactTitle: '联系',
    form: '填表单',
    email: '发邮件',
    langSwitch: 'EN',
    back: '返回博客',
    waitlistSubject: (name: string) => `加入候补：${name}`,
    customSubject: 'AI 工具定制咨询',
  },
  en: {
    htmlLang: 'en',
    title: 'Kelvin · AI product studio',
    description: 'I build small, useful AI products and custom AI tools for small businesses.',
    nav: { home: 'Home', blog: 'Blog', wiki: 'Wiki' },
    whoami: "Kelvin, AI engineer. I build small, useful AI products and help small businesses put AI to work.",
    productsTitle: 'Products in progress',
    productsNote: "All early stage. Join a waitlist to try one first: signups decide what I build next.",
    join: 'Join waitlist',
    customTitle: 'Custom AI tools',
    customBody: 'Custom AI assistants and automations for small businesses: customer replies, inquiry follow-up, document handling, internal workflows. Quoted per project; we start with your needs.',
    customCta: 'Tell me what you need',
    blogTitle: 'Recent posts',
    allPosts: 'All posts',
    noPosts: 'No posts yet.',
    wikiTitle: 'My LLM Wiki',
    wikiBody: 'The AI material I read, organised into a public knowledge base (in Chinese).',
    contactTitle: 'Contact',
    form: 'Fill the form',
    email: 'Email me',
    langSwitch: '中文',
    back: 'Back to blog',
    waitlistSubject: (name: string) => `Waitlist: ${name}`,
    customSubject: 'Custom AI tool inquiry',
  },
} as const;
