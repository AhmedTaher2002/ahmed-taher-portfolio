/* Ahmed Taher — personal portfolio: bilingual content + interactions */

const SITE = 'https://ahmed-taher-full-stack.pages.dev/';

const AI_COPY = {};

const T = {
  ar: {
    team_kicker: 'الفريق', team_title: 'اللي بيبني الأنظمة دي', team_sub: 'كل واحد في الفريق مسؤول عن جزء شغال فعلاً: الكود، الواجهة، الداتا، والنشر.',
    nav_team: 'الفريق', lamp: 'الإضاءة', lamp_hint: 'دوس على اللمبة',
    ai_kicker: 'طريقة الشغل',
    ai_title: 'AI agents في اللوب، والقرار عليّا',
    ai_sub: 'دي الطريقة الحقيقية مش شعار. كل خطوة بتمر عليّا قبل ما تتقبل.',
    ai_step1_t: 'المواصفات قبل الكود',
    ai_step1_d: 'مين بيستخدم النظام، وإيه اللي بيوقف شغله، وإيه الأرقام اللي بيتحاسب عليها. مفيش كود قبل ما ده يبقى واضح.',
    ai_step2_t: 'الـ agents بتقرا وتخطط وتكتب',
    ai_step2_d: 'بتقرا الكود وتقترح الخطة وتكتب جزء كبير من النسخة الأولى والتوثيق والاختبارات، بالتوازي.',
    ai_step3_t: 'أنا براجع كل سطر',
    ai_step3_d: 'المعمارية والصلاحيات وشكل الداتا والحالات الحدّية قراراتي. بشغّل النظام وبكسّره وبصلّح اللي الـ agents غلطت فيه.',
    ai_step4_t: 'اختبار وتوثيق وتسليم',
    ai_step4_d: 'بتاخد كود مقروء، وREADME بيشرحه، ونظام شفته شغال بنفسي. مش ديمو.',
    nav_ai: 'طريقة الشغل مع AI',
    nav_process: 'التنفيذ',
    nav_about: 'نبذة', nav_stack: 'الستاك', nav_projects: 'المشاريع', nav_process: 'التنفيذ', nav_contact: 'تواصل',
    eyebrow: 'القاهرة · أنظمة إدارة عربية',
    hero_index: 'بورتفوليو — 2026', hero_name_ar: 'أحمد طاهر', hero_role: 'مهندس Full-Stack — أنظمة إدارة لمستخدمين عرب', hero_meta: 'React · Flutter · .NET · AI agents',
    h1: 'ببني <span class="hl">أنظمة إدارة عربية</span>: نقاط بيع، صيدليات، وحجوزات',
    lead: 'أنظمة إدارة لمستخدمين عرب: نقاط بيع، صيدلية، حجوزات، وERP. كل نظام في الصفحة دي شغال — افتحه وجرّب الدخول التجريبي.',
    cta1: 'افتح الأنظمة', cta2: 'طريقة شغلي',
    trust1: '.NET · Angular · React · Flutter', trust2: 'عربي وإنجليزي',
    about_kicker: 'نبذة', about_title: 'عني',
    about_p1: 'أنا أحمد طاهر، مطوّر .NET من القاهرة. ببني أنظمة إدارة لمستخدمين عرب من الأول للآخر: الداتابيز، والـAPI، والواجهة. الشغالين دلوقتي: نظام صيدلية، كاشير سوبر ماركت، ERP مقاولات، ومنصة حجوزات — كروت الأنظمة تحت بتفتحهم بدخول تجريبي.',
    about_p2: 'بشتغل مع AI agents بشكل معلن. هما بيقروا الكود، وبيخططوا، وبيكتبوا جزء كبير من النسخة الأولى والتوثيق والاختبارات. القرار المعماري والمراجعة والاختبار عليّا أنا. السرعة من الأدوات، والقرار والمسؤولية عليّا.',
    about_p3: 'البيزنس الأول: مين بيستخدم النظام، وإيه اللي بيوقف شغله، وإيه الأرقام اللي بيتحاسب عليها. وبعدين الكود، عربي وإنجليزي، ويب وموبايل. ومش لكل حد: لو بتدور على أرخص عرض، أو على شغل بيزيد من غير سعر جديد، أنا مش المطوّر اللي بتدور عليه.',
    stack_kicker: 'الستاك', stack_title: 'اللي بشتغل بيه', stack_sub: 'كل حاجة هنا مستخدمة في مشروع شغال، مش قايمة على ورق.',
    projects_kicker: 'المشاريع', projects_title: 'أنظمة بنيتها',
    projects_sub: 'أنظمة شغالة فعلاً. الصور من نسخ حقيقية، والبيانات في بعضها تجريبية.',
    archive_kicker: 'الأرشيف', archive_title: 'مشاريع تانية', archive_sub: 'شغل أصغر أو مشاريع فريق — من غير صور.',
    repo_note: 'باقي المستودعات على <a href="https://github.com/AhmedTaher2002" target="_blank" rel="noopener">GitHub</a>.',
    process_kicker: 'التنفيذ', process_title: 'بشتغل إزاي', process_sub: 'من أول جلسة لحد ما النظام يشتغل عندك، خطوة بخطوة.',
    faq_kicker: 'أسئلة', faq_title: 'أسئلة بتتكرر', faq_sub: 'أربع حاجات بيتسألوا في أول كل شغل.',
    contact_kicker: 'تواصل', contact_title: 'كلّمني', contact_sub: 'ابعتلي رسالة واحدة: النظام المفروض يعمل إيه، وإيه اللي واقف دلوقتي. وأنا برد عليك باللي محتاجه وبياخد كام.',
    c_wa: 'واتساب · الرقم ١', c_phone2: 'تليفون · الرقم ٢', c_company: 'الشركة', c_mail: 'إيميل', c_mail1: 'إيميل ١', c_mail2: 'إيميل ٢',
    f_name: 'الاسم', f_name_ph: 'اسمك', f_kind: 'نوع الشغل', f_msg: 'عايز إيه؟',
    f_msg_ph: 'سطر أو اتنين عن الشغل', f_send: 'ابعت على واتساب',
    f_note: 'الرسالة بتتفتح على واتساب جاهزة، وبتتبعت منك إنت.',
    foot_sec: 'الموقع', foot_follow: 'تابعني', foot_talk: 'كلّمني', foot_wa: 'واتساب', foot_mail: 'إيميل',
    foot_line: 'مطوّر Full-Stack — أنظمة إدارة وERP ونقاط بيع ومنصات حجز، عربي وإنجليزي.',
    foot_city: 'القاهرة، مصر', foot_note: 'Full-Stack Developer',
    live: 'افتح النظام', hint: 'اضغط للتفاصيل',
    demo: 'دخول تجريبي', demo_u: 'المستخدم', demo_p: 'كلمة المرور',
    direct: 'دوسة واحدة تفتح لوحة التحكم على طول، من غير ما تكتب حاجة.',
    demoBtn: 'افتح الديمو ⚡',
    title: 'أحمد طاهر — أنظمة إدارة عربية على .NET',
    desc: 'أحمد طاهر — مطوّر .NET من القاهرة، بيبني أنظمة إدارة لمستخدمين عرب: نقاط بيع، صيدلية، حجوزات، وERP. كل نظام على الموقع شغال، وبدخول تجريبي.'
  },
  en: {
    team_kicker: 'Team', team_title: 'The people who build these systems', team_sub: 'Everyone here owns a part that actually runs: the code, the interface, the data and the deploy.',
    nav_team: 'Team', lamp: 'Lamp', lamp_hint: 'Click the lamp',
    about_p1: 'I am Ahmed Taher, a full-stack engineer in Cairo. React and Flutter are where most of my work happens, with .NET and SQL behind them. I graduated in 2024 and have been building complete systems since: ERP, point of sale, booking platforms and fleet management.',
    ai_kicker: 'How I work',
    ai_title: 'AI agents in the loop, me on the wheel',
    ai_sub: 'This is the actual process, not a slogan. Every step passes through me before it counts.',
    ai_step1_t: 'Spec before code',
    ai_step1_d: 'Who uses the system, what breaks their day, what numbers they are measured on. Nothing gets written until that is clear.',
    ai_step2_t: 'Agents read, plan and draft',
    ai_step2_d: 'The agents map the codebase, propose the plan, and write much of the first pass, the documentation and the tests, in parallel.',
    ai_step3_t: 'I review every line',
    ai_step3_d: 'Architecture, permissions, data shape and edge cases are my calls. I run the system, break it, and fix what the agents got wrong.',
    ai_step4_t: 'Tested, documented, handed over',
    ai_step4_d: 'You get readable code, a README that explains it, and a system I have watched work. Not a demo.',
    nav_ai: 'How I work',
    nav_about: 'About', nav_stack: 'Stack', nav_projects: 'Projects', nav_process: 'Process', nav_contact: 'Contact',
    eyebrow: 'Cairo · Business systems, .NET',
    hero_index: 'Portfolio — 2026', hero_name_ar: 'أحمد طاهر', hero_role: 'Full-stack engineer — Arabic-first business systems', hero_meta: 'React · Flutter · .NET · AI agents',
    h1: 'I build <span class="hl">Arabic-first business systems</span>: POS, pharmacy, bookings',
    lead: 'Business systems for Arabic-speaking users: POS, pharmacy, bookings and ERP. Every one on this page is live — open it and use the demo login.',
    cta1: 'Open the systems', cta2: 'How I work',
    trust1: '.NET · Angular · React · Flutter', trust2: 'Arabic and English',
    about_kicker: 'About', about_title: 'About me',
    about_p1: "I'm Ahmed Taher, a .NET developer in Cairo. I build business systems for Arabic-speaking users end to end: the database, the API and the interface. The ones running now are a pharmacy system, a supermarket POS, a contracting ERP and a booking platform — the system cards below open each of them with a demo login.",
    about_p2: 'I build with AI agents, openly. They read the codebase, draft the plan, and write a large part of the first pass, the docs and the tests. I decide the architecture, review every change and test the system until it behaves. Speed comes from the tools, judgement and responsibility stay with me.',
    about_p3: 'Business first, always: who uses the system, what stops their work, and which numbers they are judged on. Then the code, in Arabic and English, on the web and on mobile. It is not for everyone: if you want the cheapest bid, or a scope that grows without a new price, I am the wrong developer.',
    stack_kicker: 'Stack', stack_title: 'What I work with', stack_sub: 'Everything here is used in a system that is running, not a list on paper.',
    projects_kicker: 'Projects', projects_title: 'Systems I built',
    projects_sub: 'Systems that are actually running. Images come from real builds; some carry demo data.',
    archive_kicker: 'Archive', archive_title: 'More projects', archive_sub: 'Smaller work and team projects, without screenshots.',
    repo_note: 'The rest of the repositories are on <a href="https://github.com/AhmedTaher2002" target="_blank" rel="noopener">GitHub</a>.',
    process_kicker: 'Delivery', process_title: 'How I work', process_sub: 'From the first session until the system is running on your side, step by step.',
    faq_kicker: 'FAQ', faq_title: 'Questions I get', faq_sub: 'Four things that come up at the start of every job.',
    contact_kicker: 'Contact', contact_title: 'Talk to me', contact_sub: 'Send me one message: what the system has to do, and what is stuck today. I answer with what it takes and how long it runs.',
    c_wa: 'WhatsApp · number 1', c_phone2: 'Phone · number 2', c_company: 'Company', c_mail: 'Email', c_mail1: 'Email 1', c_mail2: 'Email 2',
    f_name: 'Name', f_name_ph: 'Your name', f_kind: 'Type of work', f_msg: 'What do you need?',
    f_msg_ph: 'A line or two about the job', f_send: 'Send on WhatsApp',
    f_note: 'The message opens in WhatsApp ready to send, from your own number.',
    foot_sec: 'Site', foot_follow: 'Follow', foot_talk: 'Talk to me', foot_wa: 'WhatsApp', foot_mail: 'Email',
    foot_line: 'Full-stack developer — management systems, ERP, point of sale and booking platforms, Arabic and English.',
    foot_city: 'Cairo, Egypt', foot_note: 'Full-stack developer',
    live: 'Open the system', hint: 'Tap for details',
    demo: 'Demo login', demo_u: 'User', demo_p: 'Password',
    direct: 'One click opens the dashboard, nothing to type.',
    demoBtn: 'Open the demo ⚡',
    title: 'Ahmed Taher — Arabic-first business systems on .NET',
    desc: 'Ahmed Taher builds Arabic-first business systems on .NET: point of sale, pharmacy, bookings and ERP. Every system on the site is live, with a demo login.'
  }
};

const ICONS = {
  web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 13h5"/></svg>',
  app: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/></svg>',
  erp: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>',
  sub: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>'
};

const STACK_CARDS = [
  { ico: 'web',
    ar: { t: 'React وواجهات الويب', d: 'React 19 مع Vite وTypeScript في الأساس، وAngular بـ standalone components وsignals وMaterial وTailwind، وi18n عربي/إنجليزي.' },
    en: { t: 'React and the web', d: 'React 19 with Vite and TypeScript first, plus Angular with standalone components, signals, Material and Tailwind, and Arabic/English i18n.' } },
  { ico: 'app',
    ar: { t: 'موبايل بـ Flutter', d: 'Flutter وDart بتطبيقات offline-first، ومعاها نسخة ويب Angular لنفس المنتج.' },
    en: { t: 'Mobile with Flutter', d: 'Flutter and Dart with offline-first apps, alongside an Angular web build of the same product.' } },
  { ico: 'erp',
    ar: { t: 'باك إند .NET', d: 'ASP.NET Core على .NET 8 و10، EF Core، Clean Architecture، JWT، SignalR، وHangfire للمهام المجدولة، وLaravel/PHP في مشاريع الـ PHP.' },
    en: { t: 'Backend, .NET', d: 'ASP.NET Core on .NET 8 and 10, EF Core, Clean Architecture, JWT, SignalR and Hangfire for scheduled work, plus Laravel/PHP where the project is PHP.' } },
  { ico: 'sub',
    ar: { t: 'داتا وتقارير', d: 'SQL Server وPostgreSQL وMySQL وSQLite، ميجريشنز EF Core، واستعلامات T-SQL للتقارير.' },
    en: { t: 'Data and reporting', d: 'SQL Server, PostgreSQL, MySQL and SQLite, EF Core migrations, and T-SQL for reporting.' } },
  { ico: 'erp',
    ar: { t: 'تشغيل ونشر', d: 'Docker وGitHub Actions، ونشر على Cloudflare Pages وVercel وIIS/MonsterASP.' },
    en: { t: 'Running and shipping', d: 'Docker and GitHub Actions, deployed to Cloudflare Pages, Vercel and IIS/MonsterASP.' } },
  { ico: 'web',
    ar: { t: 'AI في اللوب', d: 'AI agents في التحليل والتخطيط وتوليد الكود وكتابة الاختبارات، والمراجعة والقرار عليّا. مش خيار مخبّي، ده جزء من طريقة الشغل.' },
    en: { t: 'AI in the loop', d: 'AI agents for analysis, planning, code generation and tests, with the review and the decisions mine. Not a hidden trick, part of the process.' } }
];

/* ---------- team ---------- */
/* The fields a developer can own. Add a key here and any card can use it. */
const TEAM_FIELDS = {
  code:   { ar: 'Code \u00b7 \u0628\u0627\u0643 \u0625\u0646\u062f',   en: 'Code \u00b7 Backend' },
  ui:     { ar: 'UI \u00b7 \u0641\u0631\u0648\u0646\u062a \u0625\u0646\u062f',   en: 'UI \u00b7 Frontend' },
  data:   { ar: 'Data \u00b7 \u062f\u0627\u062a\u0627',      en: 'Data \u00b7 Database' },
  mobile: { ar: 'Mobile \u00b7 \u0645\u0648\u0628\u0627\u064a\u0644',  en: 'Mobile \u00b7 Flutter' },
  ops:    { ar: 'Ops \u00b7 \u0646\u0634\u0631',        en: 'Ops \u00b7 Deploy' },
  ai:     { ar: 'AI \u00b7 \u0623\u062f\u0648\u0627\u062a',       en: 'AI \u00b7 Tooling' }
};

/* One entry per developer. Add a teammate by adding one entry to this array:
   { name, role, github, linkedin, fields: [{ k: 'code', work: [{ar,en}, ...] }] } */
const DEVELOPERS = [
  { name: { ar: '\u0623\u062d\u0645\u062f \u0637\u0627\u0647\u0631', en: 'Ahmed Taher' },
    role: { ar: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    github: 'https://github.com/AhmedTaher2002',
    linkedin: 'https://www.linkedin.com/in/ahmed-taher-salah/',
    fields: [
      { k: 'code', work: [
        { ar: 'ERP \u0644\u0644\u062a\u062c\u0627\u0631\u0629 \u0648\u0627\u0644\u062a\u0648\u0632\u064a\u0639 \u2014 ASP.NET Core API', en: 'ERP for trading and distribution \u2014 ASP.NET Core API' },
        { ar: '\u0646\u0638\u0627\u0645 \u0635\u064a\u062f\u0644\u064a\u0629 \u2014 .NET 10 API', en: 'Pharmacy system \u2014 .NET 10 API' },
        { ar: '\u0645\u0646\u0635\u0629 \u062d\u062c\u0632 \u0627\u0644\u062d\u062c\u0627\u0645\u0629 \u2014 Laravel API', en: 'Hijama booking platform \u2014 Laravel API' },
        { ar: '\u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062a \u2014 .NET API', en: 'Supermarket system \u2014 .NET API' }
      ] },
      { k: 'ui', work: [
        { ar: 'ERP \u2014 React 19 \u0648 Vite', en: 'ERP \u2014 React 19 and Vite' },
        { ar: '\u0645\u0646\u0635\u0629 \u0627\u0644\u062d\u062c\u0627\u0645\u0629 \u2014 React \u0648 TypeScript\u060c \u0639\u0631\u0628\u064a RTL', en: 'Hijama booking \u2014 React and TypeScript, Arabic RTL' },
        { ar: '\u0627\u0644\u0635\u064a\u062f\u0644\u064a\u0629 \u0648\u0627\u0644\u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062a \u2014 Angular', en: 'Pharmacy and supermarket \u2014 Angular' }
      ] },
      { k: 'data', work: [
        { ar: 'ERP \u2014 SQL Server\u060c EF Core\u060c \u0642\u064a\u0648\u062f \u0648\u062a\u0642\u0627\u0631\u064a\u0631 \u0645\u0627\u0644\u064a\u0629', en: 'ERP \u2014 SQL Server, EF Core, journal entries and statements' },
        { ar: '\u0627\u0644\u0635\u064a\u062f\u0644\u064a\u0629 \u2014 SQL Server\u060c \u062a\u0634\u063a\u064a\u0644\u0627\u062a \u0648\u0645\u062e\u0632\u0648\u0646 \u0630\u0631\u0651\u064a', en: 'Pharmacy \u2014 SQL Server, batches and an atomic stock guard' },
        { ar: '\u0627\u0644\u062d\u062c\u0627\u0645\u0629 \u2014 MySQL', en: 'Hijama booking \u2014 MySQL' }
      ] },
      { k: 'mobile', work: [
        { ar: 'FlowersApp \u2014 \u062a\u0637\u0628\u064a\u0642 \u0645\u062a\u062c\u0631 \u0648\u0631\u062f \u0628\u0627\u0644\u0640 Flutter', en: 'FlowersApp \u2014 flower store app in Flutter' }
      ] },
      { k: 'ops', work: [
        { ar: '\u0646\u0634\u0631 ERP \u0648\u0627\u0644\u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062a \u2014 Cloudflare Pages\u060c Docker\u060c IIS', en: 'ERP and supermarket deploys \u2014 Cloudflare Pages, Docker, IIS' },
        { ar: '\u0645\u064a\u0643\u0631\u0648\u0633\u0631\u0641\u0633\u0632 \u2014 API gateway \u0648\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062e\u062f\u0645\u0627\u062a', en: 'Microservices \u2014 API gateway and running the services' }
      ] },
      { k: 'ai', work: [
        { ar: '\u0646\u0638\u0627\u0645 \u0627\u0644\u062a\u0633\u0648\u064a\u0642 \u2014 \u0628\u0648\u062f\u0632 AI \u0648\u0628\u0648\u0627\u0628\u0629 \u0645\u0648\u0627\u0641\u0642\u0629', en: 'Marketing system \u2014 AI pods and an approval gate' },
        { ar: 'AI Job Hunter \u2014 \u062a\u062d\u0644\u064a\u0644 \u0648\u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0648\u0638\u0627\u0626\u0641', en: 'AI Job Hunter \u2014 matching and scoring roles' }
      ] }
    ] }
];

AI_COPY.ar = T.ar; AI_COPY.en = T.en;

const AI_STEPS = [1, 2, 3, 4].map((n) => ({
  ar: { t: AI_COPY.ar['ai_step' + n + '_t'], d: AI_COPY.ar['ai_step' + n + '_d'] },
  en: { t: AI_COPY.en['ai_step' + n + '_t'], d: AI_COPY.en['ai_step' + n + '_d'] }
}));

const GRAD_YEAR = 2024;
const yearsValue = () => {
  const y = new Date().getFullYear() - GRAD_YEAR;
  return y < 1 ? '<1' : y + '+';
};

const STATS = [
  { v: yearsValue(), ar: 'سنين خبرة من 2024', en: 'years of experience since 2024' },
  { v: '8+', ar: 'أنظمة كاملة على GitHub', en: 'complete systems on GitHub' },
  { v: 'AR/EN', ar: 'عربي وإنجليزي، RTL و LTR', en: 'Arabic and English, RTL and LTR' }
];

const PROJECTS = [
  {
    img: 'assets/shots/system-erpnext.jpg', live: 'https://erp-next-system.vercel.app/demo.html', direct: true,
    shots: ['assets/shots/erp-dash.jpg', 'assets/shots/system-erpnext.jpg'],
    stack: ['ASP.NET Core', '.NET 10', 'React 19', 'Vite', 'SignalR'],
    ar: { t: 'نظام ERP لشركات التجارة والتوزيع',
      d: 'مبيعات ومشتريات ومخازن وخزائن وبنوك وشركاء وسواقين ومصروفات ومرتبات وشجرة حسابات وقيود وقوائم مالية، بصلاحيات لكل مستخدم، عربي وإنجليزي. الواجهة React 19 + Vite بتتكلم مع API .NET، والتحديث لحظي بـ SignalR.',
      s: 'نسخة تجريبية شغالة.' },
    en: { t: 'ERP for trading and distribution companies',
      d: 'Sales, purchasing, stores, cashboxes and banks, partners and drivers, expenses, payroll, chart of accounts, journal entries and financial statements, with per-user permissions, in Arabic and English. The React 19 + Vite front end talks to a .NET API with live updates over SignalR.',
      s: 'A running demo build.' }
  },
  {
    img: 'assets/shots/system-higama.jpg', live: 'https://higamaplatform.com',
    stack: ['Laravel', 'React', 'TypeScript', 'MySQL'],
    ar: { t: 'منصة حجز لمراكز الحجامة والمساج',
      d: 'منصة واحدة لعدة مراكز: العميل بيختار الخدمة واليوم والميعاد ويحجز، والأدمن بيدير المواعيد والخدمات والأخصائيين والأعمال، والدكتور بيشوف مواعيده ويحدد ساعاته. باك إند Laravel وواجهة React + TypeScript، عربي RTL وموبايل أولاً، ودفع بفودافون كاش مع رفع إثبات التحويل.',
      s: 'الموقع الحالي بيشغّل نسخة المركز الواحد، والنسخة متعددة المراكز على staging.' },
    en: { t: 'Booking platform for hijama and massage centers',
      d: 'One platform for several centers: a client picks the service, day and time and books, the admin runs bookings, services, specialists and gallery, and each doctor sees their own bookings and sets their hours. Laravel backend with a React + TypeScript front end, Arabic RTL and mobile first, with Vodafone Cash payment and proof-of-transfer upload.',
      s: 'The live site runs the single-center version; the multi-center build is on staging.' }
  },
  {
    img: 'assets/shots/system-pharmacy.jpg', live: 'https://pharmacy-ms.runasp.net/demo.html', direct: true,
    shots: ['assets/shots/ph-dash.jpg', 'assets/shots/ph-pos.jpg', 'assets/shots/ph-inv.jpg'],
    demo: { u: 'admin@admin.com', p: 'P@ssword#123' },
    stack: ['.NET 10', 'Angular', 'SQL Server'],
    ar: { t: 'نظام إدارة صيدلية',
      d: 'نقطة بيع بالباركود مع اختيار التشغيلات بالأقدم صلاحية، وحماية مخزون ذرّية، وروشتات ومراجعة صيدلي تاني للأدوية الخاضعة للرقابة، وورديات كاشير وتقفيل يومي، ومخزون بيتابع الصلاحية والتالف.',
      s: 'نسخة حية شغالة، والدخول بحساب تجريبي.' },
    en: { t: 'Pharmacy management system',
      d: 'Barcode point of sale that picks batches first-expiry-first-out, an atomic stock guard, prescriptions with a second-pharmacist review for controlled medicines, cashier shifts with daily closing, and stock that tracks expiry and damage.',
      s: 'The live build is up; sign in with the demo account.' }
  },
  {
    img: 'assets/shots/system-supermarket.jpg', live: 'https://supermarket-ms.runasp.net/demo.html', direct: true,
    shots: ['assets/shots/sm-home.jpg', 'assets/shots/sm-pos.jpg', 'assets/shots/sm-prod.jpg'],
    demo: { u: 'super@admin.com', p: 'P@ssword#123' },
    stack: ['ASP.NET Core', 'Angular', 'Windows POS'],
    ar: { t: 'نظام إدارة سوبر ماركت',
      d: 'كاشير Windows مع داشبورد إدارة Angular، على سيرفر وداتابيز جوّه الفرع، فالبيع مش متوقف على الإنترنت. مخازن متعددة وتيرمينالز كاشير متعددة.',
      s: 'نسخة حية شغالة، والدخول بحساب تجريبي.' },
    en: { t: 'Supermarket management system',
      d: 'A Windows cashier with an Angular management dashboard, running on a server and database inside the store so selling never depends on the internet. Several warehouses and several cashier terminals.',
      s: 'Live build; sign in with the demo account.' }
  },
  {
    img: 'assets/shots/system-fleet.jpg', live: 'https://driver-management.pages.dev/demo', direct: true,
    stack: ['Flutter', 'Dart', 'Angular'],
    ar: { t: 'إدارة السواقين والعربيات',
      d: 'تطبيق Flutter بثلاث أدوار: سوبر أدمن، صاحب عربيات، وسواق. بيسجل الرحلات والتموينات والمصاريف، وكل دور بيشوف اللي يخصه بس — الصلاحيات ماب واحد بيحكم السايدبار والراوتس والداتا. ومعاه نسخة ويب Angular لنفس المنتج.',
      s: 'قيد التطوير.' },
    en: { t: 'Driver and vehicle management',
      d: 'A Flutter app with three roles: super admin, vehicle owner and driver. It records trips, fill-ups and expenses, and each role sees only what is theirs — one permission map drives the sidebar, the routes and the data. An Angular web build of the same product ships with it.',
      s: 'In development.' }
  },
  {
    img: 'assets/shots/system-contracting.jpg', live: 'https://contract-system.runasp.net/demo.html', direct: true,
    shots: ['assets/shots/ct-home.jpg', 'assets/shots/ct-proj.jpg', 'assets/shots/ct-cont.jpg'],
    demo: { u: 'admin@admin.com', p: 'P@ssword#123' },
    stack: ['.NET 10', 'Angular', 'PostgreSQL', 'Docker'],
    ar: { t: 'ERP لشركات المقاولات',
      d: 'نظام لإدارة شركات المقاولات بدل الشيتات والسيستم القديم: 26 موديول في مونوليث مودولار، وClean/Hexagonal جوه كل موديول مع اختبارات معمارية بتمنع الكود يخرج عن التصميم. عربي RTL وإنجليزي، 6 ثيمات ودارك/لايت.',
      s: 'نسخة حية شغالة، والدخول بحساب تجريبي.' },
    en: { t: 'ERP for contracting companies',
      d: 'A system for contracting companies to replace spreadsheets and a legacy accounting package: 26 modules in a modular monolith, Clean/Hexagonal inside each module, with architecture tests that keep the code inside the design. Arabic RTL and English, six themes, light and dark.',
      s: 'Live build; sign in with the demo account.' }
  },
  {
    img: 'assets/shots/system-fitness.jpg', live: null,
    stack: ['.NET 8', 'RabbitMQ', 'Docker', 'EF Core', 'DDD'],
    ar: { t: 'منصة لياقة بميكروسرفسز',
      d: 'ثمانية خدمات وAPI Gateway: دخول وبروفايل وتمارين وتغذية وتقدّم وكوتش ذكي وإشعارات، كل خدمة بداتابيز لوحدها والتواصل بينهم بأحداث على RabbitMQ. .NET 8 مع EF Core وCQRS بـ MediatR وDDD، وكله متشغّل بـ Docker Compose.',
      s: 'مشروع فريق.' },
    en: { t: 'Fitness platform in microservices',
      d: 'Eight services and an API gateway: authentication, profiles, workouts, nutrition, progress, a smart coach and notifications, each with its own database and talking to the others through RabbitMQ events. .NET 8 with EF Core, CQRS through MediatR and DDD, all running on Docker Compose.',
      s: 'A team project.' }
  },
  {
    img: 'assets/shots/system-hotel-api.jpg', live: null,
    stack: ['ASP.NET Core', 'EF Core'],
    ar: { t: 'نظام حجز فنادق',
      d: 'نظام بـ ASP.NET Core مقسّم على طبقات منفصلة (Domain وPersistence وServices وPresentation): إدارة الغرف وتوفرها، والحجوزات وبيانات النزلاء، وشاشات ويب للحجز والمتابعة.',
      s: 'مشروع فريق.' },
    en: { t: 'Hotel reservation system',
      d: 'An ASP.NET Core system split into separate layers (domain, persistence, services, presentation): room inventory and availability, reservations and guest records, with web screens for booking and follow-up.',
      s: 'A team project.' }
  },
  {
    img: 'assets/shots/system-quiz-api.jpg', live: null,
    stack: ['.NET 8', 'MediatR', 'JWT', 'EF Core'],
    ar: { t: 'نظام امتحانات أونلاين',
      d: 'API على .NET 8 بـ Clean Architecture وVertical Slices: دخول بـ ASP.NET Identity وJWT، وإدارة أدوار، ودبلومات، ومحرك امتحانات بيحسب المحاولات والنتائج، ولوحة للطالب. CQRS بـ MediatR وFluentValidation للتحقق.',
      s: 'مشروع فريق.' },
    en: { t: 'Online examination system',
      d: 'A .NET 8 API in Clean Architecture with vertical slices: ASP.NET Identity and JWT sign-in, role management, diplomas, a quiz engine that scores attempts and results, and a student dashboard. CQRS through MediatR and FluentValidation for input rules.',
      s: 'A team project.' }
  }
];

const ARCHIVE = [
  { name: 'AI_Job_Hunter', lang: 'C#', ar: { d: '.NET 10 + Angular: بروفايل مهني متحقق، تحليل سيرة ذاتية، وظايف من مصادر عامة، ودرجات مطابقة قابلة للتفسير — مع 49 اختبار آلي. مفيش تقديم بيتبعت من غير موافقة صريحة.' },
    en: { d: '.NET 10 + Angular: a verified career profile, resume analysis, jobs from public providers and explainable match scores, with 49 automated tests. Nothing is ever sent without explicit approval.' } },
  { name: 'marketing-team', lang: 'HTML', ar: { d: 'نظام تسويق شغال في لوب بالـ AI: سبع بودز وحوالي 36 دور، بوابة موافقة واحدة، ومفيش بوست بينزل غير لما تتم الموافقة عليه.' },
    en: { d: 'An AI marketing loop: seven pods and about 36 roles, one approval gate, and no post goes out without approval.' } },
  { name: 'ERP_SYSTEM', lang: 'C#', ar: { d: 'API على .NET 10 بمعمارية Clean Architecture: نطاق وتطبيقات وبنية تحتية وطبقة API، والاعتماديات كلها لتحت.' },
    en: { d: 'A .NET 10 Web API in Clean Architecture: domain, application, infrastructure and an API host, with dependencies pointing inward.' } },
  { name: 'JSB_Test', lang: 'C#', ar: { d: 'API لمتجر: منتجات وطلبات، EF Core Code-First، تحقق من المخزون وحساب الإجمالي.' },
    en: { d: 'A store API: products and orders, EF Core code-first, stock validation and order totals.' } },
  { name: 'Souq_eCommerce', lang: 'C#', ar: { d: 'متجر إلكتروني بـ ASP.NET Core MVC، بواجهة عربية كاملة.' },
    en: { d: 'An online store on ASP.NET Core MVC with a full Arabic interface.' } },
  { name: 'FlowersApp', lang: 'C#', ar: { d: 'متجر زهور بميكروسرفسز: Auth وCatalog وCart وNotification وAPI Gateway — مشروع فريق.' },
    en: { d: 'A flower store in microservices: auth, catalog, cart, notifications and an API gateway — a team project.' } }
];

const ARCHIVE_KIND = {
  'AI_Job_Hunter': { ar: 'مستودع خاص', en: 'private repo' },
  'marketing-team': { ar: 'مستودع خاص', en: 'private repo' },
  'Souq_eCommerce': { ar: 'مستودع خاص', en: 'private repo' },
  'ERP_SYSTEM': { ar: 'API · DEV-Squad', en: 'API · DEV-Squad' },
  'Online_Quiz_System': { ar: 'مشروع شخصي', en: 'personal project' },
  'JSB_Test': { ar: 'مشروع شخصي', en: 'personal project' },
  'Fitness-App': { ar: 'مشروع فريق', en: 'team project' },
  'FlowersApp': { ar: 'مشروع فريق', en: 'team project' }
};

const STEPS = [
  { ar: { t: 'أفهم البيزنس', d: 'بسأل عن الشغل نفسه: مين بيستخدم النظام، وإيه اللي بيوقف الشغل، وإيه الأرقام اللي بتتحاسب عليها.' },
    en: { t: 'I learn the business', d: 'I ask about the actual work: who uses the system, what slows it down today, and which numbers you are judged on.' } },
  { ar: { t: 'أوثّق وأصمّم', d: 'متطلبات ومعمارية وتصميم داتابيز قبل أول سطر كود، عشان الاتفاق يبقى على ورق مش في الدماغ.' },
    en: { t: 'Document and design', d: 'Requirements, architecture and the database design before the first line of code, so the agreement is on paper, not in someone\u2019s head.' } },
  { ar: { t: 'أبني على مراحل وأختبر', d: 'كل مرحلة بتطلع على لينك تجربه بنفسك، ومعاها اختبارات آلية للمنطق والتكامل.' },
    en: { t: 'Build in stages and test', d: 'Each stage lands on a link you can try yourself, with automated tests for the logic and the integration.' } },
  { ar: { t: 'أسلّم وأكمل', d: 'الكود بيبقى بتاعك بالكامل، وبعد التسليم فيه دعم للتعديلات والتوسعة.' },
    en: { t: 'Hand over and stay on', d: 'The code is fully yours, and after handover I stay on for changes and expansion.' } }
];

const FAQS = [
  { ar: { q: 'بتشتغل على أي نوع مشروع؟',
      a: 'أيوه. أنظمة إدارة وERP ونقاط بيع ومنصات حجز وإدارة أسطول ومواقع وتطبيقات موبايل. ولو الستاك جديد عليّا بتعلمه بسرعة، لأن الأساس واحد: داتا وصلاحيات وشاشات بتتستخدم كل يوم.' },
    en: { q: 'Will you take on any kind of project?',
      a: 'Yes. Management systems, ERP, point of sale, booking platforms, fleet management, websites and mobile apps. If the stack is new to me I pick it up quickly, because the base is the same: data, permissions and screens people use every day.' } },
  { ar: { q: 'بتستخدم AI إزاي؟',
      a: 'بستخدم AI agents في التحليل والتوثيق وتوليد الكود وكتابة الاختبارات، وبيراجعوا شغلي. السرعة بتيجي من هنا، لكن القرار والمراجعة النهائية عليّا أنا، والكود بيتسلّم بعد ما يتجرّب.' },
    en: { q: 'How do you use AI?',
      a: 'I use AI agents for analysis, documentation, code generation and tests, and they review my work. That is where the speed comes from, but the decisions and the final review are mine, and code ships after it has been tested.' } },
  { ar: { q: 'الكود بيبقى بتاع مين؟',
      a: 'بتاعك بالكامل بعد التسليم، وبيتسلّم كامل من غير ارتباط بيا. مش محتاج إذن مني عشان تعدّل فيه أو تنقله.' },
    en: { q: 'Who owns the code?',
      a: 'Fully yours after handover, delivered complete with no tie to me. You do not need my permission to change it or move it.' } },
  { ar: { q: 'بتشتغل عربي وإنجليزي؟',
      a: 'أيوه. كل الأنظمة اللي ببنيها فيها عربي وإنجليزي وRTL وLTR، لأن أغلب الشغل في السوق المصري والسعودي.' },
    en: { q: 'Do you work in Arabic and English?',
      a: 'Yes. Every system I build carries Arabic and English with RTL and LTR, because most of the work is in the Egyptian and Saudi market.' } }
];

const KINDS = [
  { ar: 'اختار نوع الشغل', en: 'Pick a type', v: '' },
  { ar: 'نظام إدارة أو ERP', en: 'a management system or ERP' },
  { ar: 'نقطة بيع أو مخزون', en: 'point of sale or inventory' },
  { ar: 'منصة حجز', en: 'a booking platform' },
  { ar: 'موقع إلكتروني', en: 'a website' },
  { ar: 'تطبيق موبايل', en: 'a mobile app' },
  { ar: 'حاجة تانية', en: 'something else' }
];

const SOCIALS = [
  { cls: 'wa', name: 'WhatsApp', val: '+20 114 378 8004', url: 'https://wa.me/201143788004' },
  { cls: 'wa', name: 'Phone 2', val: '+20 109 631 8125', url: 'tel:+201096318125' },
  { cls: 'mail', name: 'Email 1', val: 'ahmed.taher.salah.1@gmail.com', url: 'mailto:ahmed.taher.salah.1@gmail.com' },
  { cls: 'mail', name: 'Email 2', val: 'ahmedtaheersalah@gmail.com', url: 'mailto:ahmedtaheersalah@gmail.com' },
  { cls: 'li', name: 'LinkedIn', val: 'in/ahmed-taher-salah', url: 'https://www.linkedin.com/in/ahmed-taher-salah/' },
  { cls: 'gh', name: 'GitHub', val: 'AhmedTaher2002', url: 'https://github.com/AhmedTaher2002' }
];

const TICKER = ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'Angular', 'React', 'TypeScript', 'Vite', 'Flutter', 'Laravel', 'SQL Server', 'PostgreSQL', 'SignalR', 'Docker', 'GitHub Actions', 'Cloudflare'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const HERO_STRIP = () => ([
  { v: yearsValue(), ar: 'سنين خبرة من 2024', en: 'years since 2024' },
  { v: '9', ar: 'أنظمة ومشاريع', en: 'systems and projects' },
  { v: 'AR/EN', ar: 'عربي وإنجليزي', en: 'Arabic and English' },
  { v: 'CAI', ar: 'القاهرة، مصر', en: 'Cairo, Egypt' }
]);

function renderHeroStrip(l) {
  const el = document.getElementById('hero-strip');
  if (!el) return;
  el.innerHTML = HERO_STRIP().map((s) => `<div><b>${esc(s.v)}</b><span>${esc(s[l])}</span></div>`).join('');
}

function renderTicker() {
  document.getElementById('ticker').innerHTML = TICKER.concat(TICKER).map((s) => `<b>${esc(s)}</b>`).join('');
}

function renderStack(l) {
  document.getElementById('stack-grid').innerHTML = STACK_CARDS.map((s, i) => `
    <article class="svc reveal" style="--i:${i}">
      <p class="n">0${i + 1}</p>
      <div class="ico">${ICONS[s.ico]}</div>
      <h3>${esc(s[l].t)}</h3>
      <p>${esc(s[l].d)}</p>
    </article>`).join('');
}

function renderProjects(l) {
  document.getElementById('proj-grid').innerHTML = PROJECTS.map((p, i) => {
    const x = p[l];
    const gallery = (p.shots && p.shots.length > 1)
      ? `<img class="pmain" src="${p.shots[0]}" alt="${esc(x.t)}" loading="lazy">
         <div class="pthumbs">${p.shots.map((src, k) => `<button type="button" class="pthumb${k === 0 ? ' on' : ''}" data-src="${src}" aria-label="${esc(x.t)} ${k + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>`
      : (p.img ? `<img src="${p.img}" alt="${esc(x.t)}" loading="lazy">` : `<div class="ph">${esc(x.t)}</div>`);
    const shot = gallery;
    const tags = p.stack.length ? `<div class="ptags">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>` : '';
    const bodyTags = p.stack.length ? `<div class="ptags">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>` : '';
    return `
    <article class="pcard reveal" style="--i:${i % 2}" data-card tabindex="0" aria-label="${esc(x.t)}">
      <div class="ptilt">
        <div class="pshot ${p.contain ? 'contain' : ''}">
          ${shot}
          <div class="pover">
            <p>${esc(x.d)}</p>
            ${tags}
          </div>
        </div>
        <div class="pbody">
          <h3>${esc(x.t)}</h3>
          ${x.s ? `<div class="pstatus">${esc(x.s)}</div>` : ''}
          <div class="pacts">
            ${bodyTags}
            ${p.live ? `<a class="pact live" href="${p.live}" target="_blank" rel="noopener">${esc(p.direct ? T[l].demoBtn : T[l].live)}</a>` : ''}
            <span class="hint">${esc(T[l].hint)}</span>
          </div>
          ${p.direct ? `<div class="pdirect">${esc(T[l].direct)}</div>` : ''}
          ${p.demo ? `<div class="pdemo"><b>${esc(T[l].demo)}</b><span>${esc(T[l].demo_u)} <code>${esc(p.demo.u)}</code></span><span>${esc(T[l].demo_p)} <code>${esc(p.demo.p)}</code></span></div>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');
  initThumbs();
}

function initThumbs() {
  document.querySelectorAll('.pshot .pthumbs').forEach((strip) => {
    strip.addEventListener('click', (e) => {
      const btn = e.target.closest('.pthumb');
      if (!btn) return;
      const img = strip.parentElement.querySelector('.pmain');
      if (img && btn.dataset.src) img.src = btn.dataset.src;
      strip.querySelectorAll('.pthumb').forEach((b) => b.classList.toggle('on', b === btn));
    });
  });
}

function renderArchive(l) {
  document.getElementById('more-grid').innerHTML = ARCHIVE.map((r, i) => `
    <article class="row reveal" style="--i:${i % 4}" data-row tabindex="0">
      <div class="row-top">
        <h3>${esc(r.name)}</h3>
        ${r.lang ? `<span class="lang">${esc(r.lang)}</span>` : ''}
      </div>
      <div class="row-desc">${esc(r[l].d)}</div>
      <div class="row-meta"><span>${esc((ARCHIVE_KIND[r.name] || {})[l] || '')}</span></div>
    </article>`).join('');
}

function renderTeam(l) {
  const grid = document.getElementById('team-grid');
  if (!grid) return;
  grid.dataset.count = String(DEVELOPERS.length);
  grid.innerHTML = DEVELOPERS.map((d, i) => {
    const initials = (d.name[l] || d.name.en).split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('');
    const fields = (d.fields || []).map((f) => {
      const meta = TEAM_FIELDS[f.k] || { ar: f.k, en: f.k };
      const work = (f.work || []).map((w) => `<li>${esc(w[l] || w.en)}</li>`).join('');
      return `<div class="tfield">
        <h4 class="tfield-h">${esc(meta[l] || meta.en)}</h4>
        <ul class="twork">${work}</ul>
      </div>`;
    }).join('');
    const links = [
      d.github ? `<a href="${d.github}" target="_blank" rel="noopener">GitHub</a>` : '',
      d.linkedin ? `<a href="${d.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ''
    ].filter(Boolean).join('');
    return `
    <article class="tcard reveal" style="--i:${i}">
      <div class="ttop">
        <div class="tava" aria-hidden="true">${esc(initials)}</div>
        <div class="tmeta">
          <h3 class="tname">${esc(d.name[l] || d.name.en)}</h3>
          <p class="trole">${esc(d.role[l] || d.role.en)}</p>
        </div>
        ${links ? `<div class="tlinks">${links}</div>` : ''}
      </div>
      <div class="tfields">${fields}</div>
    </article>`;
  }).join('');
}

function renderAi(l) {
  const grid = document.getElementById('ai-steps');
  if (!grid) return;
  grid.innerHTML = AI_STEPS.map((s, i) => `
    <article class="step reveal" style="--i:${i}">
      <p class="n">0${i + 1}</p>
      <h3>${esc(s[l].t)}</h3>
      <p>${esc(s[l].d)}</p>
    </article>`).join('');
}

function renderSteps(l) {
  document.getElementById('steps').innerHTML = STEPS.map((s, i) => `
    <article class="step reveal" style="--i:${i}">
      <p class="n">0${i + 1}</p>
      <h3>${esc(s[l].t)}</h3>
      <p>${esc(s[l].d)}</p>
    </article>`).join('');
}

function renderStats(l) {
  document.getElementById('about-stats').innerHTML = STATS.map((s, i) => `
    <div class="stat reveal" style="--i:${i}">
      <b>${esc(s.v)}</b>
      <span>${esc(s[l])}</span>
    </div>`).join('');
}

function renderFaqs(l) {
  document.getElementById('faqs').innerHTML = FAQS.map((f) => `
    <details class="faq">
      <summary><span class="q">${esc(f[l].q)}</span><i aria-hidden="true"></i></summary>
      <div class="a"><p>${esc(f[l].a)}</p></div>
    </details>`).join('');
}

function renderKinds(l) {
  const sel = document.getElementById('ckind');
  if (!sel) return;
  const keep = sel.selectedIndex;
  sel.innerHTML = KINDS.map((k, i) => `<option value="${esc(k.v === '' ? '' : k[l])}"${i === keep ? ' selected' : ''}>${esc(k[l])}</option>`).join('');
}

function renderSocials(l) {
  document.getElementById('socials').innerHTML = SOCIALS.map((s, i) => `
    <a class="social ${s.cls} reveal" style="--i:${i}" href="${s.url}" target="_blank" rel="noopener">
      <span class="sarrow"><svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7"/></svg></span>
      <span class="sname">${esc(s.name)}</span>
      <span class="sval">${esc(s.val)}</span>
    </a>`).join('');
}

function setMeta(dict, l) {
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val != null) el.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', dict.desc);
  set('meta[property="og:title"]', 'content', dict.title);
  set('meta[property="og:description"]', 'content', dict.desc);
  set('meta[property="og:locale"]', 'content', l === 'ar' ? 'ar_EG' : 'en_US');
  set('meta[property="og:locale:alternate"]', 'content', l === 'ar' ? 'en_US' : 'ar_EG');
  set('meta[name="twitter:title"]', 'content', dict.title);
  set('meta[name="twitter:description"]', 'content', dict.desc);
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute('href', SITE + (l === 'ar' ? '?lang=ar' : ''));
  const alt = { ar: '?lang=ar', en: '' };
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => {
    const k = el.getAttribute('hreflang');
    if (k === 'x-default') el.setAttribute('href', SITE);
    else if (alt[k] != null) el.setAttribute('href', SITE + alt[k]);
  });
  const og = document.querySelector('meta[property="og:url"]');
  if (og) og.setAttribute('content', SITE + (l === 'ar' ? '?lang=ar' : ''));
}

/* contact form: builds the message and opens WhatsApp with it; nothing is sent from the page */
function wireForm() {
  const form = document.getElementById('cform');
  if (!form || form.dataset.wired) return;
  form.dataset.wired = '1';
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = (document.getElementById('cname').value || '').trim();
    const kind = document.getElementById('ckind').value || '';
    const msg = (document.getElementById('cmsg').value || '').trim();
    const l = lang;
    const bits = [l === 'ar' ? 'مرحبًا أحمد،' : 'Hi Ahmed,'];
    if (name) bits.push(l === 'ar' ? 'أنا ' + name + '.' : "I'm " + name + '.');
    if (kind) bits.push((l === 'ar' ? 'محتاج ' : 'I need ') + kind + '.');
    if (msg) bits.push(msg);
    window.open('https://wa.me/201143788004?text=' + encodeURIComponent(bits.join(' ')), '_blank', 'noopener');
  });
}

let lang = 'ar';
function render(l) {
  lang = l;
  const dict = T[l];
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.title;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const v = dict[el.dataset.i18nHtml];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const v = dict[el.dataset.i18nPh];
    if (v != null) el.setAttribute('placeholder', v);
  });
  setMeta(dict, l);
  document.querySelectorAll('.langbtn').forEach((b) => { b.textContent = l === 'ar' ? 'EN' : 'عربي'; });
  renderTicker();
  renderHeroStrip(l);
  renderAi(l);
  renderStack(l);
  renderTeam(l);
  renderProjects(l);
  renderArchive(l);
  renderSteps(l);
  renderStats(l);
  renderFaqs(l);
  renderKinds(l);
  renderSocials(l);
  wire();
  try { localStorage.setItem('at-lang', l); } catch (e) {}
}

/* ---------- interactions ---------- */
let observed;
function wire() {
  if (!observed) observed = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); observed.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach((el) => { el.classList.remove('in'); observed.observe(el); });

  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine) {
    document.querySelectorAll('.svc, .ptilt').forEach((el) => {
      const host = el.classList.contains('ptilt') ? el.parentElement : el;
      const max = el.classList.contains('ptilt') ? 6 : 7;
      host.addEventListener('pointermove', (ev) => {
        const r = host.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (px * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--tz', '10px');
      });
      host.addEventListener('pointerleave', () => {
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--tz', '0px');
      });
    });
  }

  document.querySelectorAll('[data-card]').forEach((card) => {
    card.addEventListener('click', (ev) => {
      if (ev.target.closest('a')) return;
      const open = card.classList.contains('open');
      document.querySelectorAll('[data-card].open').forEach((c) => c.classList.remove('open'));
      card.classList.toggle('open', !open);
    });
    card.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); card.click(); }
    });
  });
  document.querySelectorAll('[data-row]').forEach((row) => {
    row.addEventListener('click', () => row.classList.toggle('open'));
    row.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); row.classList.toggle('open'); }
    });
  });
}

document.querySelectorAll('.langbtn').forEach((b) => b.addEventListener('click', () => render(lang === 'ar' ? 'en' : 'ar')));

let start = 'en';
try { start = localStorage.getItem('at-lang') || 'en'; } catch (e) {}
try {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'ar' || q === 'en') start = q;
} catch (e) {}
wireForm();
render(start);

/* ---------- theme: light or dark, dark by default ---------- */
var lampOn = true; /* declared before anything can read it */
const themeBtns = Array.from(document.querySelectorAll('.theme button'));
const sysLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
const resolveTheme = (mode) => (mode === 'light' ? 'light' : 'dark');
let themeMode = 'dark';
try { themeMode = localStorage.getItem('ds-theme') === 'light' ? 'light' : 'dark'; } catch (e) {}
try {
  const q = new URLSearchParams(location.search).get('theme');
  if (q === 'dark' || q === 'light') themeMode = q;
} catch (e) {}
function applyTheme(mode, save) {
  const r = resolveTheme(mode);
  document.documentElement.dataset.theme = r;
  document.documentElement.dataset.themeMode = mode;
  themeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  syncLampBtn();
  if (save) { try { localStorage.setItem('ds-theme', mode); } catch (e) {} }
  window.dispatchEvent(new CustomEvent('ds-theme', { detail: { light: r === 'light', mode } }));
}
applyTheme(themeMode, false);
themeBtns.forEach((b) => b.addEventListener('click', () => { themeMode = b.dataset.mode; applyTheme(themeMode, true); }));
/* the lamp has its own switch, independent of the theme */
window.__setTheme = (mode) => { if (mode !== 'dark' && mode !== 'light') return; themeMode = mode; applyTheme(mode, true); };
function syncLampBtn() {
  const on = lampOn !== false;
  const hero = document.querySelector('.hero');
  if (hero) hero.classList.toggle('lamp-off', !on);
  const b = document.getElementById('lamp-btn');
  if (!b) return;
  b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', on ? 'Turn the lamp off' : 'Turn the lamp on');
}
function toggleLamp() {
  lampOn = !(lampOn !== false);
  syncLampBtn();
  window.dispatchEvent(new CustomEvent('ds-lamp', { detail: { on: lampOn } }));
}
window.__lampOn = () => lampOn !== false;
window.__setLamp = (on) => {
  lampOn = !!on;
  syncLampBtn();
  window.dispatchEvent(new CustomEvent('ds-lamp', { detail: { on: lampOn } }));
};
function wireLampBtn() {
  const b = document.getElementById('lamp-btn');
  if (!b || b.dataset.wired) return;
  b.dataset.wired = '1';
  b.addEventListener('click', toggleLamp);
}
/* on phones and reduced-motion browsers there is no live scene, only the still:
   tapping the lamp in the still switches it too */
function wireFallbackLamp() {
  const fb = document.querySelector('.hero-fallback');
  if (!fb || fb.dataset.wired) return;
  fb.dataset.wired = '1';
  fb.addEventListener('click', toggleLamp);
}
wireLampBtn();
wireFallbackLamp();
syncLampBtn();

/* ---------- the phone hero: the same scene as a 12 s loop ----------
   Below 760px the 3D scene never runs, so the still banner gets a video of the identical desk:
   same lamp, same amber, one 12 second cycle, small enough to load like an image. It only shows
   while it is actually playing, so the still is always there behind it: reduced motion, the lamp
   switched off, a phone that blocks autoplay or a file that fails all leave the stills in place. */
const fbVideo = document.getElementById('fb-video');
const fbWrap = document.querySelector('.hero-fallback');
const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const fbConn = navigator.connection || navigator.mozConnection || {};
const FB_LOOP = { dark: 'assets/shots/scene-loop-dark.mp4', light: 'assets/shots/scene-loop-light.mp4' };
const FB_POSTER = { dark: 'assets/shots/scene-dark.jpg', light: 'assets/shots/scene-light.jpg' };
function fbTheme() { return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; }
function fbWanted() {
  if (!fbVideo || !fbWrap) return false;
  if (reduceMotion && reduceMotion.matches) return false;
  if (fbConn.saveData) return false;
  if (lampOn === false) return false;
  return window.innerWidth < 760;
}
function syncHeroLoop() {
  if (!fbVideo || !fbWrap) return;
  if (!fbWanted()) {
    fbWrap.classList.remove('fb-loop');
    try { fbVideo.pause(); } catch (e) {}
    return;
  }
  const theme = fbTheme();
  if (fbVideo.dataset.loopTheme !== theme) {
    fbVideo.dataset.loopTheme = theme;
    fbVideo.poster = FB_POSTER[theme];
    fbVideo.src = FB_LOOP[theme];
    try { fbVideo.load(); } catch (e) {}
  }
  const p = fbVideo.play();
  if (p && p.catch) p.catch(() => { fbWrap.classList.remove('fb-loop'); });
}
if (fbVideo && fbWrap) {
  fbVideo.addEventListener('playing', () => { if (fbWanted()) fbWrap.classList.add('fb-loop'); });
  fbVideo.addEventListener('pause', () => fbWrap.classList.remove('fb-loop'));
  fbVideo.addEventListener('error', () => fbWrap.classList.remove('fb-loop'));
  window.addEventListener('ds-lamp', syncHeroLoop);
  window.addEventListener('ds-theme', syncHeroLoop);
  let fbTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(fbTimer); fbTimer = setTimeout(syncHeroLoop, 150); });
  if (reduceMotion && reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncHeroLoop);
  syncHeroLoop();
}

