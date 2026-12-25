// Bilingual content for Ahmed Adel Abd Elhameed's portfolio.
// Arabic (Egyptian dialect) is the default language.
// Every fact here is CV-verified. Do not add technologies, jobs or
// credentials that are not in the CV.

export const LINKS = {
  github: 'https://github.com/Ahmed-adel23',
  linkedin: 'https://www.linkedin.com/in/ahmed-adel-abd-elhameed-215503283/',
  nafezly: 'https://nafezly.com/u/ahmed_adel23',
  whatsapp: 'https://wa.me/201098414634',
  email: 'AhmedAdelgxhero@gmail.com',
  phone: '+20 109 841 4634',
  phoneHref: 'tel:+201098414634',
  cv: `${import.meta.env.BASE_URL}Ahmed-Adel-CV.pdf`,
};

export const PROJECTS = [
  {
    id: 'kayfa',
    image: `${import.meta.env.BASE_URL}kayfa-academy.jpg`,
    live: 'https://kayfa.io',
    github: null,
    featured: true,
    category: { ar: 'Full-Stack', en: 'Full-Stack' },
    title: { ar: 'موقع Kayfa Academy', en: 'Kayfa Academy Website' },
    desc: {
      ar: 'منصة تعليمية كاملة — موقع، لوحة تحكم، وإدارة مدربين وطلاب.',
      en: 'A complete EdTech platform — website, admin dashboard, and instructor and student management.',
    },
    frontend: { ar: 'React.js، TypeScript', en: 'React.js, TypeScript' },
    backend: { ar: 'Node.js، REST APIs، JWT Auth، MongoDB', en: 'Node.js, REST APIs, JWT Auth, MongoDB' },
  },
  {
    id: 'ngen',
    image: `${import.meta.env.BASE_URL}ngen-academy.jpg`,
    live: 'https://ngenacademy.io',
    github: null,
    featured: true,
    category: { ar: 'Full-Stack', en: 'Full-Stack' },
    title: { ar: 'موقع NGen Academy', en: 'NGen Academy Website' },
    desc: {
      ar: 'موقع أكاديمية برمجة للأطفال، مع تجربة لعب تفاعلية.',
      en: 'A kids’ coding academy website, with an interactive game trial.',
    },
    frontend: { ar: 'Next.js 16، Tailwind CSS', en: 'Next.js 16, Tailwind CSS' },
    backend: { ar: 'NextAuth، MongoDB، REST APIs', en: 'NextAuth, MongoDB, REST APIs' },
  },
  {
    id: 'social',
    image: `${import.meta.env.BASE_URL}social-app.jpg`,
    live: 'https://social-app-bay-one.vercel.app',
    github: 'https://github.com/Ahmed-adel23/Social-App',
    featured: false,
    category: { ar: 'Full-Stack', en: 'Full-Stack' },
    title: { ar: 'Social App', en: 'Social App' },
    desc: {
      ar: 'تطبيق تواصل اجتماعي — منشورات، تفاعل، وتسجيل دخول آمن.',
      en: 'A social app — posts, interaction, and secure login.',
    },
    frontend: { ar: 'React 19، Tailwind CSS', en: 'React 19, Tailwind CSS' },
    backend: { ar: 'REST API، JWT Auth', en: 'REST API, JWT Auth' },
  },
  {
    id: 'adasah',
    image: `${import.meta.env.BASE_URL}adasah.jpg`,
    live: 'https://adasa-rose.vercel.app',
    github: 'https://github.com/Ahmed-adel23/adasa',
    featured: false,
    category: { ar: 'Frontend', en: 'Frontend' },
    title: { ar: 'عدسة — Adasah', en: 'Adasah' },
    desc: {
      ar: 'مدونة تصوير عربية (RTL) — صور وقصص بعدسة.',
      en: 'An Arabic photography blog (RTL) — photos and stories through a lens.',
    },
    frontend: { ar: 'React 19، Tailwind CSS، Framer Motion', en: 'React 19, Tailwind CSS, Framer Motion' },
    backend: { ar: 'موقع ثابت — واجهة فقط', en: 'Static site — client-side only.' },
  },
  {
    id: 'freshcart',
    image: `${import.meta.env.BASE_URL}freshcart.jpg`,
    live: 'https://fresh-cart-website-sooty.vercel.app',
    github: 'https://github.com/Ahmed-adel23/FreshCart-Website',
    featured: false,
    category: { ar: 'Full-Stack', en: 'Full-Stack' },
    title: { ar: 'FreshCart', en: 'FreshCart' },
    desc: {
      ar: 'متجر إلكتروني كامل — منتجات، سلّة، وحسابات مستخدمين.',
      en: 'A full e-commerce store — products, cart, and user accounts.',
    },
    frontend: { ar: 'Next.js 16، TypeScript، Redux Toolkit', en: 'Next.js 16, TypeScript, Redux Toolkit' },
    backend: { ar: 'Next.js API Routes، NextAuth', en: 'Next.js API Routes, NextAuth' },
  },
  {
    id: 'brandaid',
    image: `${import.meta.env.BASE_URL}brand-aid.jpg`,
    live: 'https://brand-aid-eta.vercel.app',
    github: 'https://github.com/Ahmed-adel23/brand_Aid',
    featured: false,
    category: { ar: 'Frontend', en: 'Frontend' },
    title: { ar: 'Brand Aid', en: 'Brand Aid' },
    desc: {
      ar: 'موقع تسجيل لفعالية Brand Aid — مسابقة بلايستيشن، فورم متعدد الخطوات ولوحة متابعة.',
      en: 'An event registration site for Brand Aid — a PlayStation competition with a multi-step form and dashboard.',
    },
    frontend: { ar: 'React 19، Tailwind CSS، Framer Motion', en: 'React 19, Tailwind CSS, Framer Motion' },
    backend: { ar: 'EmailJS', en: 'EmailJS' },
  },
  {
    id: 'planto',
    image: `${import.meta.env.BASE_URL}planto.jpg`,
    live: 'https://ahmed-adel23.github.io/planto_website/',
    github: 'https://github.com/Ahmed-adel23/planto_website',
    featured: false,
    category: { ar: 'Frontend', en: 'Frontend' },
    title: { ar: 'IndorePlants', en: 'IndorePlants' },
    desc: {
      ar: 'صفحة هبوط لمتجر نباتات داخلية.',
      en: 'A landing page for an indoor-plants store.',
    },
    frontend: { ar: 'HTML5، Tailwind CSS، JavaScript', en: 'HTML5, Tailwind CSS, JavaScript' },
    backend: { ar: 'موقع ثابت — واجهة فقط', en: 'Static site — client-side only.' },
  },
];

export const JOURNEY = [
  {
    period: { ar: '2020 – 2024', en: '2020 – 2024' },
    role: { ar: 'بكالوريوس علوم الحاسب', en: 'Bachelor of Computer Science' },
    org: { ar: 'كلية الحاسبات والمعلومات — جامعة الزقازيق', en: 'Faculty of Computers and Information — Zagazig University' },
    note: { ar: 'اتخرجت بتقدير GPA 3.0، وهناك بدأت الرحلة.', en: 'Graduated with a GPA of 3.0. This is where the journey started.' },
  },
  {
    period: { ar: 'يناير – نوفمبر 2024', en: 'Jan – Nov 2024' },
    role: { ar: 'دعم فني (واجهات أمامية)', en: 'Technical Support (Front-End)' },
    org: { ar: 'SEF Academy', en: 'SEF Academy' },
    note: { ar: 'أول شغل. اتعلمت أسمع المستخدم قبل ما أكتب سطر كود.', en: 'My first job. I learned to listen to the user before writing a single line of code.' },
    row: {
      title: { ar: 'البداية', en: 'The beginning' },
      desc: {
        ar: 'أول شغل في SEF Academy: دعم فني وواجهات. هناك اتعلمت أسمع المستخدم قبل ما أكتب سطر كود.',
        en: 'My first job, at SEF Academy: technical support and front-end. There I learned to listen to the user before writing a single line of code.',
      },
    },
  },
  {
    period: { ar: 'يونيو 2025 – يناير 2026', en: 'Jun 2025 – Jan 2026' },
    role: { ar: 'Full-Stack Developer (دوام جزئي)', en: 'Full-Stack Developer (part-time)' },
    org: { ar: 'TechVision', en: 'TechVision' },
    note: { ar: 'اشتغلت على أنظمة تشغيل داخلية، منها نظام إدارة محطات تعبئة (TRACOVA).', en: 'Worked on internal operations systems, including a packhouse management platform (TRACOVA).' },
    row: {
      title: { ar: 'الأنظمة الداخلية', en: 'Internal systems' },
      desc: {
        ar: 'في TechVision اشتغلت على أنظمة تشغيل داخلية — منها نظام إدارة محطات تعبئة (TRACOVA) بيدير شغل شركات كاملة. هناك فهمت إن السيستم الكويس هو اللي بيخلّص شغل الناس من غير ما يحسّوا بيه.',
        en: 'At TechVision I worked on internal operations systems — including a packhouse management platform (TRACOVA) that runs whole companies. There I learned that a good system is one that gets people’s work done without them noticing it.',
      },
    },
  },
  {
    period: { ar: 'أبريل 2026 – دلوقتي', en: 'Apr 2026 – Present' },
    role: { ar: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    org: { ar: 'Kayfa Academy', en: 'Kayfa Academy' },
    note: { ar: 'منصات تعليمية وأنظمة داخلية.', en: 'EdTech platforms and internal systems.' },
    row: {
      title: { ar: 'التعليم', en: 'Education' },
      desc: {
        ar: 'في Kayfa Academy ببني منصات تعليمية وأنظمة داخلية — لوحة تحكم، إدارة مدربين، وتسجيل طلاب.',
        en: 'At Kayfa Academy I build EdTech platforms and internal systems — an admin dashboard, instructor management, and student enrollment.',
      },
    },
  },
];

export const SERVICES = [
  {
    title: { ar: 'تصميم المواقع', en: 'Website design' },
    desc: {
      ar: 'بنرتّب الصفحات وبنحدّد الشكل على أساس اللي زباينك محتاجينه فعلًا، مش على أساس اللي شكله حلو بس.',
      en: 'We lay out the pages and set the look based on what your customers actually need, not just what looks good.',
    },
  },
  {
    title: { ar: 'تطوير المواقع', en: 'Website development' },
    desc: {
      ar: 'مواقع سريعة ومتجاوبة، عربي وإنجليزي، وتجارب تفاعلية بتتحرك مع التمرير — وكمان أنظمة داخلية ولوحات تحكم بتدير شغل شركتك من جوه.',
      en: 'Fast, responsive websites, in Arabic and English, with interactive experiences that move as you scroll — plus internal systems and dashboards that run your company from the inside.',
    },
  },
  {
    title: { ar: 'أنظمة داخلية ولوحات تحكم', en: 'Internal systems & dashboards' },
    desc: {
      ar: 'أنظمة بتدير شغل شركتك من جوه: عملاء، طلبات، مدربين، وتقارير — بدل الشيتات والورق.',
      en: 'Systems that run your company from the inside: clients, orders, instructors, and reports — instead of sheets and paper.',
    },
  },
];

export const TOOLKIT = [
  {
    group: { ar: 'Frontend', en: 'Frontend' },
    items: ['React.js', 'React 19', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    group: { ar: 'Backend', en: 'Backend' },
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'],
  },
  {
    group: { ar: 'قواعد البيانات', en: 'Databases' },
    items: ['MongoDB', 'MySQL', 'SQL', 'Mongoose'],
  },
  {
    group: { ar: 'أدوات', en: 'Tools' },
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vite'],
  },
];

export const MARQUEE = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'Tailwind CSS',
  'Git',
  'Postman',
  'Vite',
  'HTML5',
  'CSS3',
  'REST APIs',
];

export const STRINGS = {
  nav: {
    story: { ar: 'قصتي', en: 'My story' },
    work: { ar: 'مشاريعي', en: 'My work' },
    training: { ar: 'تدريب AI', en: 'AI training' },
    findme: { ar: 'تلاقيني فين', en: 'Find me' },
    contact: { ar: 'كلّمني', en: 'Contact me' },
  },
  hero: {
    kicker: { ar: 'تصميم وتطوير مواقع وأنظمة من مصر', en: 'Designing and building websites and systems from Egypt' },
    name: { ar: 'أحمد عادل عبد الحميد.', en: 'Ahmed Adel Abd Elhameed.' },
    role: { ar: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    intro: {
      ar: 'ببني مواقع وأنظمة داخلية بتشتغل بجد، مش بس شكلها حلو — منصات تعليمية، وأنظمة بتدير شغل شركات كاملة.',
      en: 'I build websites and internal systems that work hard, not just look good — EdTech platforms, and systems that run whole companies.',
    },
    ctaWork: { ar: 'شوف شغلي', en: 'See my work' },
    ctaContact: { ar: 'احكيلي عن مشروعك', en: 'Tell me about your project' },
    scroll: { ar: 'انزل للقصّة', en: 'Scroll to the story' },
    contours: { ar: 'أظهر الخطوط', en: 'Reveal contours' },
    contoursHide: { ar: 'أخفِ الخطوط', en: 'Hide contours' },
    hint: { ar: 'حرّك المؤشر عالصورة', en: 'Move across the portrait' },
    goStory: { ar: 'انتقل للقصّة', en: 'Go to the story' },
    facts: {
      experience: { ar: '+3 سنين خبرة', en: '3+ years of experience' },
      degree: { ar: 'بكالوريوس علوم حاسب', en: 'BSc Computer Science' },
      location: { ar: 'العاشر من رمضان، مصر', en: '10th of Ramadan City, Egypt' },
    },
  },
  window: {
    title: { ar: 'من شباك القاهرة.', en: 'From a Cairo window.' },
    sub: { ar: 'كمّل تمرير، والنهار هيقلب ليل', en: 'Keep scrolling into the night' },
    alt: {
      ar: 'مشهد ثلاثي الأبعاد من شباك في القاهرة: لابتوب وكوباية شاي، وبرا برج القاهرة والمآذن والنيل',
      en: '3D view from a Cairo window: a laptop and a glass of tea, with Cairo Tower, minarets and the Nile outside',
    },
  },
  story: {
    eyebrow: { ar: 'قصتي', en: 'My story' },
    title: { ar: 'القصة بتبدأ من شباك.', en: 'A story begins at a window.' },
    paragraphs: {
      ar: [
        'قصتي بدأت من كلية الحاسبات والمعلومات في جامعة الزقازيق، واتخرجت سنة 2024. أول شغل ليا كان في SEF Academy، دعم فني وواجهات — وهناك اتعلمت أهم حاجة في الشغلانة دي: أسمع المستخدم قبل ما أكتب سطر كود.',
        'بعدها رحت TechVision، واشتغلت على أنظمة تشغيل داخلية — منها نظام إدارة محطات تعبئة (TRACOVA) بيدير شغل شركات كاملة. هناك فهمت إن السيستم الكويس هو اللي بيخلّص شغل الناس من غير ما يحسّوا بيه.',
        'ودلوقتي في Kayfa Academy، ببني منصات تعليمية وأنظمة داخلية — لوحة تحكم، إدارة مدربين، وتسجيل طلاب. اللي اتعلمته في الطريق ده بسيط: الموقع الكويس مش اللي شكله حلو بس، اللي بيخلّص شغل الناس بجد.',
      ],
      en: [
        'My story started at the Faculty of Computers and Information, Zagazig University, where I graduated in 2024. My first job was at SEF Academy, in technical support and front-end — and that is where I learned the most important thing in this craft: listen to the user before writing a single line of code.',
        'Then I moved to TechVision, where I worked on internal operations systems — including a packhouse management platform (TRACOVA) that runs whole companies. There I learned that a good system is one that gets people’s work done without them noticing it.',
        'Now at Kayfa Academy, I build EdTech platforms and internal systems — an admin dashboard, instructor management, and student enrollment. What I learned along the way is simple: a good website is not just one that looks good, it is one that gets people’s work done.',
      ],
    },
  },
  training: {
    title: { ar: 'بدرّب الناس تستخدم الـ AI في شغلها.', en: 'I train people to use AI at work.' },
    text: {
      ar: 'بدرّب الناس على أدوات زي Claude و ChatGPT، وإزاي يدخّلوها في شغلهم اليومي. تدريب عملي على مهام حقيقية، من غير كلام تقني معقّد.',
      en: 'I teach people to use tools like Claude and ChatGPT in their daily work. It is hands-on, built around real tasks, with no technical jargon.',
    },
    topics: [
      { ar: 'تكتب طلب واضح يجيب نتيجة من أول مرة', en: 'Write a clear request that works the first time' },
      { ar: 'تلخّص ملفات وتقارير طويلة', en: 'Summarise long files and reports' },
      { ar: 'تجهّز إيميلات وعروض ومحتوى أسرع', en: 'Draft emails, proposals and content faster' },
      { ar: 'تراجع كلام الـ AI وتحافظ على بيانات شغلك', en: 'Check what AI tells you and protect company data' },
    ],
    cta: { ar: 'اسألني عن التدريب', en: 'Ask me about training' },
    message: { ar: 'أهلًا أحمد، عايز أعرف أكتر عن تدريب أدوات الـ AI.', en: 'Hi Ahmed, I would like to know more about your AI tools training.' },
    demoLabel: { ar: 'مثال قبل وبعد التدريب', en: 'Example before and after training' },
    before: {
      tab: { ar: 'قبل التدريب', en: 'Before training' },
      prompt: [{ text: { ar: 'اكتبلي إيميل لعميل متأخر في الدفع', en: 'Write an email to a client who is late paying' } }],
      reply: {
        ar: 'السيد العميل المحترم،\nنود إحاطة سيادتكم علمًا بوجود مستحقات متأخرة، ونرجو سرعة السداد في أقرب وقت ممكن.\nوتفضلوا بقبول فائق الاحترام.',
        en: 'Dear Valued Client,\nWe wish to inform you that there is an outstanding balance on your account. Kindly arrange payment at your earliest convenience.\nYours sincerely.',
      },
      note: { ar: 'رد عام، هتقعد تعدّل فيه بنفسك.', en: 'A generic reply you still have to rewrite.' },
    },
    after: {
      tab: { ar: 'بعد التدريب', en: 'After training' },
      prompt: [
        { label: { ar: 'الموقف', en: 'Situation' }, text: { ar: 'عميل قديم اسمه كريم، فاتورته متأخرة 10 أيام.', en: 'Karim is a long-time client. His invoice is 10 days late.' } },
        { label: { ar: 'المطلوب', en: 'Task' }, text: { ar: 'إيميل قصير يفكّره، ويعرض عليه مكالمة لو فيه مشكلة.', en: 'Write a short reminder, and offer a call if something is wrong.' } },
        { label: { ar: 'الأسلوب', en: 'Tone and shape' }, text: { ar: 'ودود، 3 سطور، وفي الآخر سؤال واحد واضح.', en: 'Friendly, three lines, ending with one clear question.' } },
      ],
      reply: {
        ar: 'أهلًا كريم، أتمنى تكون بخير.\nالفاتورة الأخيرة عدّى على ميعادها 10 أيام، ولو فيه أي مشكلة نقدر نحلها في مكالمة سريعة.\nتقدر تدفعها الأسبوع ده، ولا تحب نتكلم الأول؟',
        en: 'Hi Karim, hope you are doing well.\nYour last invoice is now 10 days past due. If something is holding it up, we can sort it out on a quick call.\nCan you pay it this week, or would you rather talk first?',
      },
      note: { ar: 'نفس الأداة، بس الطلب أوضح.', en: 'Same tool, clearer request.' },
    },
  },
  process: {
    title: { ar: 'مشروعك هيمشي معايا إزاي؟', en: 'How your project runs with me' },
    steps: [
      { title: { ar: 'بسمعك', en: 'I listen' }, desc: { ar: 'الموقع لمين، والناس هتعمل فيه إيه، وإمتى عايز تطلقه.', en: 'Who the site is for, what people should do on it, and when you want to launch.' } },
      { title: { ar: 'بنتفق على الشكل', en: 'We agree on the design' }, desc: { ar: 'بتشوف الصفحات وترتيبها قبل ما أبدأ أكتب الكود.', en: 'You see the pages and their layout before I start coding.' } },
      { title: { ar: 'ببني وانت متابع', en: 'I build, you follow along' }, desc: { ar: 'لينك تجربة تفتحه من موبايلك وتقولّي رأيك أول بأول.', en: 'You get a test link to open on your phone and comment on as I go.' } },
      { title: { ar: 'بنطلق', en: 'We launch' }, desc: { ar: 'بنجرّب كل حاجة على الموبايل والكمبيوتر، وبعدها الموقع يبقى أونلاين.', en: 'We test everything on phone and desktop, then the site goes live.' } },
    ],
  },
  journey: {
    eyebrow: { ar: 'رحلتي', en: 'Journey' },
    title: { ar: 'إزاي وصلت لهنا؟', en: 'How I got here' },
  },
  services: {
    eyebrow: { ar: 'خدماتي', en: 'Services' },
    title: { ar: 'خلّينا نشتغل سوا.', en: 'Let’s work together.' },
  },
  work: {
    eyebrow: { ar: 'من شغلي', en: 'Selected work' },
    title: { ar: 'مشاريع اشتغلت عليها بجد.', en: 'Projects I built for real.' },
    keepScrolling: { ar: 'كمّل تمرير لتشوف المشاريع', en: 'Keep scrolling to see the projects' },
    prev: { ar: 'المشروع السابق', en: 'Previous project' },
    next: { ar: 'المشروع التالي', en: 'Next project' },
    browseAll: { ar: 'شوف كل المشاريع', en: 'Browse all projects' },
    frontend: { ar: 'الواجهة', en: 'Frontend' },
    backend: { ar: 'الخلفية', en: 'Backend' },
    live: { ar: 'شوف الموقع', en: 'View live' },
    code: { ar: 'الكود', en: 'Source code' },
    featured: { ar: 'مميّز', en: 'Featured' },
  },
  findme: {
    eyebrow: { ar: 'تلاقيني فين', en: 'Find me online' },
    title: { ar: 'تلاقيني فين؟', en: 'Find me online.' },
    rows: [
      { label: { ar: 'GitHub — شغلي وكودي', en: 'GitHub — my work and code' }, href: LINKS.github },
      { label: { ar: 'LinkedIn — بروفايلي المهني', en: 'LinkedIn — my professional profile' }, href: LINKS.linkedin },
      { label: { ar: 'Nafezly — خدماتي كمستقل', en: 'Nafezly — my freelance services' }, href: LINKS.nafezly },
      { label: { ar: 'حمّل السي في', en: 'Download my CV' }, href: LINKS.cv },
    ],
  },
  toolkit: {
    eyebrow: { ar: 'مهاراتي', en: 'Skills' },
    title: { ar: 'التقنيات اللي بستخدمها.', en: 'The tools I use.' },
    pause: { ar: 'أوقف حركة التقنيات', en: 'Pause toolkit motion' },
    resume: { ar: 'شغّل حركة التقنيات', en: 'Resume toolkit motion' },
  },
  contact: {
    eyebrow: { ar: 'تواصل', en: 'Contact' },
    title: { ar: 'عندك فكرة لموقع؟', en: 'Have a site in mind?' },
    text: {
      ar: 'احكيلي الموقع لمين، عايز الناس تعمل فيه إيه، وإمتى عايز تطلقه — وهنبدأ من هناك.',
      en: 'Tell me who the website is for, what you want people to do on it, and when you want to launch — and we will start from there.',
    },
    emailMe: { ar: 'ابعتلي إيميل', en: 'Email me' },
    copyEmail: { ar: 'انسخ الإيميل', en: 'Copy email' },
    copied: { ar: 'تم نسخ الإيميل.', en: 'Email copied.' },
  },
  footer: {
    line: { ar: 'أحمد عادل عبد الحميد — Full-Stack Developer', en: 'Ahmed Adel Abd Elhameed — Full-Stack Developer' },
    built: { ar: 'اتبنى بـ React', en: 'Built with React' },
    location: { ar: 'العاشر من رمضان، مصر', en: '10th of Ramadan City, Egypt' },
  },
};

export function t(obj, lang) {
  return obj[lang] ?? obj.en;
}
