// 首页和 404 页的全部文案。改字就改这里。

// ClaimFlow 流程图里的一步。icon 必须是 src/components/Icon.astro 里已有的图标名。
export type FlowIcon = 'camera' | 'bot' | 'approve' | 'chat';
export interface FlowStep {
  icon: FlowIcon;
  text: string;
}

// 孵化中的产品。demo 是公开演示的链接；不填就只显示候补按钮。
export interface LabItem {
  name: string;
  p: string;
  demo?: string;
}

export const copy = {
  zh: {
    htmlLang: 'zh-CN',
    title: 'Kelvin · 为中小企业打造 AI 自动化 | 马来西亚 · 新加坡',
    description:
      '把重复的客户沟通和后台流程交给 AI：WhatsApp AI 客服、询价自动跟进、单据 AI 识别、内部流程自动化。云与 DevOps 出身，交付能稳定上线的系统。',
    langSwitch: 'EN',
    navLabel: '主导航',
    nav: { services: '服务', work: '案例', process: '流程', faq: '常见问题', cta: '免费咨询' },
    hero: {
      title: ['客户沟通和后台杂事，', '交给 AI。'],
      sub: '我为中小企业搭建接入 WhatsApp、Excel 和现有系统的 AI 助理：询价秒回、单据自动识别、流程自动运行。云和 DevOps 工程师出身，交付的是能稳定跑在生产环境的系统，不是演示。',
      primary: '预约免费咨询',
      secondary: '看真实案例',
      trust: ['服务马来西亚 / 新加坡', '中文 / 英文沟通', '按项目报价'],
      demoLabel: '示意：AI 助理在深夜接住一条询价',
      demo: [
        { who: 'in', text: '你好，冷气 1.5HP 安装多少钱？明天可以来吗？', time: '23:42' },
        { who: 'out', text: '您好！1.5HP 标准安装 RM 180 起，含 3 米铜管。明天上午 10 点和下午 3 点有空档，您想约哪个时段？', time: '23:42' },
        { who: 'in', text: '下午 3 点', time: '23:43' },
        { who: 'out', text: '已为您预约明天下午 3 点 ✅ 师傅出发前会再联系您。', time: '23:43' },
      ],
      demoLog: '→ 已写入客户表 · 已通知老板',
    },
    pains: {
      title: '这些事，是不是每天都在发生？',
      before: '现在',
      after: '交给 AI 之后',
      items: [
        { h: '晚上和周末的询价没人回', p: '客户等不到回复，第二天已经找了别家。', fix: 'AI 24 小时秒回，报价、预约当场搞定' },
        { h: '员工一张张核对单据和收据', p: '又慢又容易出错，旺季根本忙不过来。', fix: 'AI 先读一遍，员工只做最后确认' },
        { h: '同样的问题每天回答几十遍', p: '价格、地址、营业时间，客服天天复制粘贴。', fix: '常见问题自动回答，难题才转给真人' },
        { h: '数据散在 WhatsApp、Excel 和邮箱里', p: '谁跟进了谁，成交多少，老板看不到全貌。', fix: '每条对话自动进表，日报直接推给你' },
      ],
    },
    services: {
      title: '我能帮你做什么',
      sub: '不用换系统，不用请技术团队。我把 AI 接进你已经在用的工具里。',
      items: [
        {
          h: 'WhatsApp AI 客服与询价助理',
          p: '24 小时自动回复常见问题、报价、预约，复杂的转给真人。每条询价自动记录、自动提醒跟进。',
          list: ['接入 WhatsApp Business', '用你的价格表和话术训练', '询价自动进表、到点提醒'],
        },
        {
          h: '单据与收据 AI 识别',
          p: '客户拍照发来，AI 自动识别品牌、金额、日期，员工只需在电脑上一键核对。',
          list: ['收据、发票、表格识别', '人工复核界面', '记录可搜索、可导出'],
        },
        {
          h: '流程自动化与内部工具',
          p: '把每天重复的手工活变成自动流程：数据同步、报表生成、内部知识库问答。',
          list: ['Excel / Google Sheets 自动化', '定时报表推送', '公司资料 AI 问答'],
        },
      ],
    },
    work: {
      title: '真实案例',
      sub: '下面都是我亲手做的系统和产品。',
      featured: {
        name: 'ClaimFlow',
        kind: '马来西亚促销活动 · 收据审核平台',
        problem: '品牌做现金回扣活动时，员工要一张张手工核对消费者的收据，耗时又容易出错。',
        solution: '消费者直接用 WhatsApp 发送收据照片，AI 自动识别品牌和金额，员工在电脑上快速审核，结果自动回复给消费者，所有记录可随时查询。',
        stack: ['WhatsApp Cloud API', 'AI 识别', 'Next.js', 'Supabase'],
        link: 'https://github.com/kelvinlee97/ClaimFlow',
        flow: [
          { icon: 'camera', text: '消费者用 WhatsApp 发收据' },
          { icon: 'bot', text: 'AI 识别品牌与金额' },
          { icon: 'approve', text: '员工一键审核' },
          { icon: 'chat', text: '结果自动回复消费者' },
        ] satisfies readonly FlowStep[],
      },
      items: [
        { name: 'LLM Wiki', kind: '公开知识库', p: '把我读过的 AI 资料整理成可检索的中文知识库，持续更新。', link: 'https://wiki.kelvin.ink' },
        { name: 'Web2MD', kind: 'Chrome 插件', p: '一键把网页文章转成 Markdown，并逐项检查转换有没有遗漏。', link: 'https://github.com/kelvinlee97/web2md' },
        { name: 'Perch', kind: 'macOS 应用', p: '桌面角落的小鸟，几秒记下待办，到点一次只提醒一件事。', link: 'https://github.com/kelvinlee97/Perch' },
      ],
      view: '查看',
    },
    labs: {
      title: '正在孵化的产品',
      sub: '还在早期。加入候补名单，第一批免费试用：报名人数决定我先做哪个。',
      items: [
        { name: '不漏单 · AI 询价助理', p: '替中小商家自动接住每一条询价：即时回复、跟进提醒，不再漏单。' },
        { name: '耳道实时监控', p: '接上可视挖耳勺，用手机实时看清耳道，安全挖耳。', demo: 'https://kelvinlee97.github.io/ear-cam/?lang=zh' },
      ] satisfies readonly LabItem[],
      join: '加入候补',
      openDemo: '打开在线演示',
      subject: (n: string) => `加入候补：${n}`,
    },
    process: {
      title: '合作流程',
      items: [
        { h: '免费咨询', p: '留下联系方式和需求，我会主动联系你，帮你判断哪些环节值得交给 AI。' },
        { h: '方案与报价', p: '给出具体做什么、怎么做、多少钱。范围清楚了再开工。' },
        { h: '原型试用', p: '先做一个能用的版本，用你的真实数据跑，满意了再上线。' },
        { h: '上线与维护', p: '部署、监控、持续优化。出了问题有人负责。' },
      ],
    },
    why: {
      title: '为什么找我',
      items: [
        { h: '能上线，不只是演示', p: '多年云和 DevOps 工程经验：部署、监控、备份都按生产标准做。' },
        { h: '用你熟悉的工具', p: 'WhatsApp、Excel、Google Sheets。员工不用学新系统。' },
        { h: '数据安全可控', p: '可以部署在你自己的云账号里，数据留在你手上。' },
        { h: '直接和工程师沟通', p: '没有销售中间层，中文或英文，需求一次讲清楚。' },
      ],
    },
    faq: {
      title: '常见问题',
      items: [
        { q: '我们没有技术团队，也能用吗？', a: '可以。系统接进你们已经在用的 WhatsApp 和表格，日常不需要写代码，部署和维护由我负责。' },
        { q: '费用怎么算？', a: '按项目报价。先免费聊需求，确定范围后给你一个明确的价格，不按小时计费。' },
        { q: 'AI 回错了怎么办？', a: '可以设定只回答有把握的问题，其他转给真人；重要操作（如报价、退款）可以设成先由员工确认。' },
        { q: '客户数据安全吗？', a: '数据只用于你的业务。可以部署在你自己的云账号，也可以签保密协议。' },
        { q: '需要多久？', a: '看范围。咨询后我会给出明确的时间表，先交付一个能用的原型。' },
      ],
    },
    final: {
      title: '有一个环节每天都在耗你的时间？',
      sub: '留下你的需求，我会主动联系你，一起看看 AI 能不能接手。',
      cta: '预约免费咨询',
      email: '或发邮件',
    },
    footer: { wiki: 'LLM Wiki' },
    notFound: {
      title: '找不到这个页面',
      p: '链接可能已经失效，或者页面已经搬走了。',
      cta: '回到首页',
    },
    contactMessage: '你好 Kelvin，我想了解一下 AI 自动化。',
  },
  en: {
    htmlLang: 'en',
    title: 'Kelvin · AI automation for small businesses | Malaysia · Singapore',
    description:
      'Hand repetitive customer chats and back-office work to AI: WhatsApp AI assistants, inquiry follow-up, receipt and document recognition, workflow automation. Built by a cloud and DevOps engineer, ready for production.',
    langSwitch: '中文',
    navLabel: 'Main',
    nav: { services: 'Services', work: 'Work', process: 'Process', faq: 'FAQ', cta: 'Free consult' },
    hero: {
      title: ['Hand your repetitive customer chats', 'and back-office work to AI.'],
      sub: 'I build AI assistants for small businesses that plug into WhatsApp, Excel and the systems you already use: instant replies to inquiries, automatic receipt recognition, workflows that run themselves. I come from cloud and DevOps engineering, so what I ship runs reliably in production. Not a demo.',
      primary: 'Book a free consult',
      secondary: 'See real work',
      trust: ['Serving Malaysia / Singapore', 'English / Chinese', 'Fixed project quotes'],
      demoLabel: 'Example: the AI assistant catches a late-night inquiry',
      demo: [
        { who: 'in', text: 'Hi, how much to install a 1.5HP aircon? Can you come tomorrow?', time: '23:42' },
        { who: 'out', text: 'Hi! Standard 1.5HP installation starts at RM 180, including 3 m of copper piping. Tomorrow we have 10am or 3pm free. Which works for you?', time: '23:42' },
        { who: 'in', text: '3pm', time: '23:43' },
        { who: 'out', text: "You're booked for 3pm tomorrow ✅ Our technician will call before heading over.", time: '23:43' },
      ],
      demoLog: '→ Saved to leads sheet · Owner notified',
    },
    pains: {
      title: 'Does this happen every day?',
      before: 'Today',
      after: 'With AI',
      items: [
        { h: 'Evening and weekend inquiries go unanswered', p: 'By the next morning the customer has gone elsewhere.', fix: 'AI replies in seconds, 24/7, with quotes and bookings' },
        { h: 'Staff check receipts one by one', p: 'Slow, error-prone, and impossible in peak season.', fix: 'AI reads them first; staff just confirm' },
        { h: 'The same questions, dozens of times a day', p: 'Prices, address, opening hours: copy, paste, repeat.', fix: 'FAQs answered automatically; humans take the hard ones' },
        { h: 'Data scattered across WhatsApp, Excel and email', p: "Who followed up with whom? What closed? Nobody sees the whole picture.", fix: 'Every chat logged to a sheet, daily report in your inbox' },
      ],
    },
    services: {
      title: 'What I can do for you',
      sub: 'No new system, no tech team needed. I plug AI into the tools you already use.',
      items: [
        {
          h: 'WhatsApp AI assistant for inquiries',
          p: 'Answers FAQs, quotes and bookings around the clock, and hands tricky ones to a human. Every inquiry is logged with follow-up reminders.',
          list: ['Connects to WhatsApp Business', 'Trained on your price list and tone', 'Leads saved automatically, reminders on time'],
        },
        {
          h: 'Receipt and document recognition',
          p: 'Customers send a photo; AI reads the brand, amount and date; your staff confirm with one click.',
          list: ['Receipts, invoices, forms', 'Human review screen', 'Searchable, exportable records'],
        },
        {
          h: 'Workflow automation and internal tools',
          p: 'Turn daily manual chores into automatic workflows: data sync, report generation, Q&A over company knowledge.',
          list: ['Excel / Google Sheets automation', 'Scheduled reports', 'AI Q&A over your documents'],
        },
      ],
    },
    work: {
      title: 'Real work',
      sub: 'Systems and products I built myself.',
      featured: {
        name: 'ClaimFlow',
        kind: 'Malaysian promotions · receipt review platform',
        problem: 'When brands run cashback promotions, staff check every consumer receipt by hand. Slow and error-prone.',
        solution: 'Consumers send a receipt photo on WhatsApp, AI identifies the brand and amount, staff review it quickly on screen, and results go back to the consumer automatically. Every record stays searchable.',
        stack: ['WhatsApp Cloud API', 'AI recognition', 'Next.js', 'Supabase'],
        link: 'https://github.com/kelvinlee97/ClaimFlow',
        flow: [
          { icon: 'camera', text: 'Consumer sends a receipt on WhatsApp' },
          { icon: 'bot', text: 'AI reads the brand and amount' },
          { icon: 'approve', text: 'Staff approve in one click' },
          { icon: 'chat', text: 'Result goes back automatically' },
        ] satisfies readonly FlowStep[],
      },
      items: [
        { name: 'LLM Wiki', kind: 'Public knowledge base', p: 'The AI material I read, organised into a searchable knowledge base (in Chinese), updated continuously.', link: 'https://wiki.kelvin.ink' },
        { name: 'Web2MD', kind: 'Chrome extension', p: 'Turns a web article into Markdown in one click, then checks nothing was lost.', link: 'https://github.com/kelvinlee97/web2md' },
        { name: 'Perch', kind: 'macOS app', p: 'A little bird in the corner of your desktop: capture a task in seconds, get one reminder at a time.', link: 'https://github.com/kelvinlee97/Perch' },
      ],
      view: 'View',
    },
    labs: {
      title: 'Products in the lab',
      sub: 'Early stage. Join a waitlist for free early access: signups decide what I build first.',
      items: [
        { name: 'Bulou · AI inquiry assistant', p: 'Catches every inquiry for small businesses: instant replies and follow-up reminders, so no deal slips through.' },
        { name: 'Ear-cam · live ear view', p: 'Pair a camera ear pick with your phone and see your ear canal live, so cleaning is safe.', demo: 'https://kelvinlee97.github.io/ear-cam/' },
      ] satisfies readonly LabItem[],
      join: 'Join waitlist',
      openDemo: 'Open live demo',
      subject: (n: string) => `Waitlist: ${n}`,
    },
    process: {
      title: 'How we work together',
      items: [
        { h: 'Free consult', p: "Leave your details and what you need. I'll get back to you and point out which steps are worth handing to AI." },
        { h: 'Plan and quote', p: 'What gets built, how, and for how much. We start once the scope is clear.' },
        { h: 'Prototype trial', p: 'A working version first, run on your real data. We go live when you are happy.' },
        { h: 'Launch and support', p: 'Deployment, monitoring, ongoing improvements. Someone is accountable when things break.' },
      ],
    },
    why: {
      title: 'Why work with me',
      items: [
        { h: 'Production, not demos', p: 'Years of cloud and DevOps engineering: deployment, monitoring and backups done to production standards.' },
        { h: 'Tools you already know', p: 'WhatsApp, Excel, Google Sheets. Your staff learn nothing new.' },
        { h: 'Your data stays yours', p: 'Can run in your own cloud account, so the data stays in your hands.' },
        { h: 'Talk to the engineer', p: 'No sales layer in between. English or Chinese, requirements explained once.' },
      ],
    },
    faq: {
      title: 'FAQ',
      items: [
        { q: 'We have no tech team. Can we still use this?', a: 'Yes. It plugs into the WhatsApp and spreadsheets you already use, needs no coding day to day, and I handle deployment and maintenance.' },
        { q: 'How is pricing worked out?', a: 'Per project. We talk through your needs for free, then I give you one clear price for the agreed scope. No hourly billing.' },
        { q: 'What if the AI gets something wrong?', a: 'It can be set to answer only what it is sure of and hand the rest to a human. Important actions such as quotes or refunds can require staff approval first.' },
        { q: 'Is customer data safe?', a: 'Data is used only for your business. It can run in your own cloud account, and I can sign an NDA.' },
        { q: 'How long does it take?', a: 'Depends on scope. After the consult you get a clear timeline, starting with a working prototype.' },
      ],
    },
    final: {
      title: 'Is one task eating your time every day?',
      sub: "Tell me what you need and I'll get back to you to see if AI can take it over.",
      cta: 'Book a free consult',
      email: 'or email',
    },
    footer: { wiki: 'LLM Wiki' },
    notFound: {
      title: 'Page not found',
      p: 'The link may be broken, or the page may have moved.',
      cta: 'Back to homepage',
    },
    contactMessage: "Hi Kelvin, I'd like to learn more about AI automation.",
  },
} as const;
