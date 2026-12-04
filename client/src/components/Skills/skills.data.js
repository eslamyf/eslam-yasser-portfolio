/**
 * @typedef {'frontend' | 'backend' | 'tools'} SkillGroup
 *
 * @typedef {Object} SkillItem
 * @property {string} name
 * @property {string} icon
 * @property {boolean} [core]
 *
 * @typedef {Object} SkillShop
 * @property {string} id
 * @property {SkillGroup} group
 * @property {string} ar
 * @property {string} en
 * @property {string} wall
 * @property {string} wallD
 * @property {string} sign
 * @property {string} aw
 * @property {number} uh
 * @property {string} graf
 * @property {boolean} [cat]
 * @property {SkillItem[]} items
 */

export const deviconUrl = (slug) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}.svg`;

/** @type {SkillShop[]} */
export const SHOPS = [
  {
    id: 'frontend',
    group: 'frontend',
    ar: 'واجهات إسلام',
    en: 'Frontend & Co.',
    wall: '#2fbfa9',
    wallD: '#1f9a8a',
    sign: '#5fe0d0',
    aw: '#ff5d7a',
    uh: 120,
    graf: 'مقفول… دوس Frontend',
    items: [
      { name: 'Angular', icon: 'dev:angular/angular-original', core: true },
      { name: 'TypeScript', icon: 'dev:typescript/typescript-original', core: true },
      { name: 'JavaScript', icon: 'dev:javascript/javascript-original' },
      { name: 'HTML5', icon: 'dev:html5/html5-original' },
      { name: 'CSS3', icon: 'dev:css3/css3-original' },
      { name: 'Bootstrap', icon: 'dev:bootstrap/bootstrap-original' },
      { name: 'Responsive UI', icon: 'i:responsive' },
    ],
  },
  {
    id: 'backend',
    group: 'backend',
    ar: 'ورشة الباك إند',
    en: 'Backend Workshop',
    wall: '#ff7b6b',
    wallD: '#e0584f',
    sign: '#ffd45e',
    aw: '#2ba6b4',
    uh: 170,
    cat: true,
    graf: 'الورشة بتسخّن…',
    items: [
      { name: 'Node.js', icon: 'dev:nodejs/nodejs-original', core: true },
      { name: 'Express.js', icon: 'dev:express/express-original', core: true },
      { name: 'MongoDB', icon: 'dev:mongodb/mongodb-original', core: true },
      { name: 'REST APIs', icon: 'i:api' },
      { name: 'JWT Auth', icon: 'i:lock' },
      { name: 'RBAC', icon: 'i:shield' },
    ],
  },
  {
    id: 'cs',
    group: 'tools',
    ar: 'مكتبة الأساسيات',
    en: 'CS Library',
    wall: '#ffc857',
    wallD: '#e5a73a',
    sign: '#ff8fb1',
    aw: '#a874a8',
    uh: 90,
    graf: 'راجع بعد المذاكرة',
    items: [
      { name: 'Data Structures', icon: 'i:tree' },
      { name: 'OOP', icon: 'i:hex' },
      { name: 'C++', icon: 'dev:cplusplus/cplusplus-original' },
      { name: 'Python', icon: 'dev:python/python-original' },
    ],
  },
  {
    id: 'workflow',
    group: 'tools',
    ar: 'عِدّة الشغل',
    en: 'The Toolbox',
    wall: '#ff8fb1',
    wallD: '#e86a92',
    sign: '#8fe0ea',
    aw: '#ffd45e',
    uh: 140,
    graf: 'العدّة جوّه',
    items: [
      { name: 'Git & GitHub', icon: 'dev:github/github-original' },
      { name: 'Postman', icon: 'dev:postman/postman-original' },
      { name: 'Cloudinary', icon: 'i:cloud' },
    ],
  },
];

/** Dynamically computed skill counts per filter station */
export const SKILL_COUNTS = SHOPS.reduce(
  (acc, shop) => {
    const count = shop.items.length;
    acc.all += count;
    acc[shop.group] = (acc[shop.group] || 0) + count;
    return acc;
  },
  { all: 0, frontend: 0, backend: 0, tools: 0 }
);

export const STATIONS = [
  { id: 'all', label: 'All Stack', count: SKILL_COUNTS.all },
  { id: 'frontend', label: 'Frontend', count: SKILL_COUNTS.frontend },
  { id: 'backend', label: 'Backend', count: SKILL_COUNTS.backend },
  { id: 'tools', label: 'Tools & CS', count: SKILL_COUNTS.tools },
];

// 25 authentic Egyptian street (shaabi) phrases
export const SHAABI_PHRASES = [
  'وسّع يا باشا… الأسطى وصل! 🛺',
  'توكلنا على الله… اركب يا كبير! 🛺',
  'التكييف رباني والجو نار! ❄️',
  'على مهلك يا نجم، الطريق طريقنا! 😎',
  'صلي على النبي واتفرج على الجمال! ✨',
  'يا عم اركب، التوصيلة ببلاش! 🛺',
  'حاسب يا باشا، الأسطى إسلام معدي! 🚀',
  'شغل فاخر من الآخر يا كبير! 👑',
  'مسا مسا على أحلى زبون في الحتة! 👋',
  'اتفضل يا هندسة، المحل محلك! 🏠',
  'اللي جاي أحلى يا صاحبي! 🌟',
  'يا مسهّل الحال يا رب! 🙌',
  'عين الحسود فيها عود! 😂',
  'ماشيين بنور الله ومكملين! 💫',
  'اضرب كلاكس لو الشارع عجبك! 🎺',
  'خدلك لفة في الحارة، كله متظبط! 🎯',
  'صباح الفل والياسمين يا باشا! ☀️',
  'كله تحت السيطرة يا زعيم! 💪',
  'الرزق على الله والباقي علينا! ✨',
  'مش أي حد يسوق التوكتوك ده! 😎',
  'عاش يا بطل، نورت الشارع كله! 🔥',
  'واحدة واحدة عشان المطبات يا عم! 🛣️',
  'إحنا بتوع الشغل التقيل يا باشا! 💼',
  'ممنوع الاقتراب… التوكتوك سريع! ⚡',
  'اربط الحزام يا هندسة، طالعين! 🎢',
];

// General Egyptian developer & programming humor phrases
export const DEV_PHRASES = [
  'عين الحسود فيها Bug! 🐛',
  'المكنة دايرة والـ Build أخضر! 💚',
  'كله تمام والـ Console صفر أخطاء! ✅',
  'الرزق على الله والـ Deploy على السيرفر! ☁️',
  'شغال على جهازي والله يا باشا! 😂',
  'كوباية شاي وكود Clean من الآخر! ☕',
  'مفيش Push يوم الخميس يا هندسة! 🚫',
  'الـ Dark Mode ده لعبتنا يا عم! 🌙',
  'الكود نضيف يلمع زي التوكتوك! ✨',
  'حليت الـ Bug قبل ما القهوة تبرد! ☕',
  'سيرفراتنا شغالة ٢٤ ساعة بدون Crash! ⚡',
  'من أول Compile وشغّال زي الفل! 💻',
];

// Shop-specific programming phrases (combined total: 56 unique phrases!)
export const SHOP_PHRASES = {
  frontend: [
    'أحلى واجهات Angular في مصر! 🅰️',
    'TypeScript مظبوط بالمليمتر يا باشا! 📐',
    'شاشات Responsive على كل موبايل! 📱',
    'الـ UI هنا يفتح النفس يا هندسة! 🎨',
    'HTML و CSS و JS على أصوله! ✨',
    'واجهات سريعة تسبق التوكتوك! ⚡',
  ],
  backend: [
    'ورشة Node و Express نار يا عم! 🔥',
    'الـ APIs متأمنة بـ JWT و RBAC! 🔐',
    'MongoDB شايلة الداتا زي الحديد! 🍃',
    'السيرفر هنا عمره ما يقع يا باشا! 💪',
    'REST APIs نضيفة من أول Request! ⚙️',
  ],
  cs: [
    'أساسيات C++ و OOP من الآخر! 🧠',
    'Data Structures بأقل Complexity! ⚡',
    'بايثون وسي بلس بلس في جيبك! 🐍',
    'اللي أساسه قوي، كوده يعيش! 📚',
  ],
  workflow: [
    'Git & GitHub… ولا كوميت يضيع! 🐙',
    'Postman جاهز يختبر كل Endpoint! 📮',
    'Cloudinary شايل الصور زي البرق! ☁️',
    'عِدّة الشغل كاملة والـ Workflow مظبوط! 🧰',
  ],
};

// Combined general pool (37 shaabi + general dev phrases)
export const ARRIVAL_PHRASES = [...SHAABI_PHRASES, ...DEV_PHRASES];

export const HONK_LINES = [
  {
    text: 'وسّع للأسطى إسلام! 🛺',
    spoken: 'وسع يا باشا، الأسطى إسلام وصل',
  },
  {
    text: 'التكييف رباني يا هندسة! 😎',
    spoken: 'اركب يا هندسة، التكييف رباني',
  },
  {
    text: 'بيب بيب يا باشا! 🔥',
    spoken: 'بيب بيب، على مهلك يا نجم',
  },
  {
    text: 'صلي على النبي! ✨',
    spoken: 'صلي على النبي واختار أي محل',
  },
  {
    text: 'الورشة شغالة يا عم! 🚀',
    spoken: 'الورشة شغالة يا عم',
  },
  {
    text: 'عين الحسود فيها Bug! 🐛',
    spoken: 'عين الحسود فيها بج',
  },
  {
    text: 'شغل فاخر من الآخر يا كبير! 👑',
    spoken: 'شغل فاخر من الآخر يا كبير',
  },
  {
    text: 'اركب يا نجم التوصيلة ببلاش! 🛺',
    spoken: 'اركب يا نجم التوصيلة ببلاش',
  },
  {
    text: 'شغال على جهازي والله يا باشا! 😂',
    spoken: 'شغال على جهازي والله يا باشا',
  },
  {
    text: 'المكنة دايرة والـ Build أخضر! 💚',
    spoken: 'المكنة دايرة والبيلد أخضر',
  },
];

export const CAT_STARTLE_PHRASES = [
  'مياااو! سيبني أنام يا عم! 😾',
  'إيه الإزعاج ده؟ رايح سطح تاني! 🐾',
  'يا ساتر! مفيش نوم في الشارع ده! 😠',
  'مياو! كنت بحلم بالتونة! 🐟',
  'صحتني ليه يا هندسة؟! 🙀',
  'بلاش دوشة، أنا شغال Night Shift! 🌙',
  'مياااو! رايح أنام عند الجيران! 🐈',
  'أوف! الواحد مش عارف ياخد غفوة! 😤',
  'سيبني في حالي يا باشا، مياو! 😾',
  'هو كل شوية حد يصحيني؟! 🐾',
  'يا عم روح دوس على التوكتوك! 🛺',
  'مياو! هسيبلك السطح ده خالص! 💨',
  'طيب أنا ماشي… سلام يا كود! 🐱',
  'مياااو! حتى القطط مش مرتاحة! 😿',
];

export const CAT_SETTLE_PHRASES = [
  'أخيراً… هدوء 😴',
  'السطح ده أهدى… 💤',
  'تصبح على خير… 🌙',
  'هنا أحلى نومة… 🐱',
  'محدش يصحيني بقى! 😴',
];
