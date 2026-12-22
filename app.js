/* ==========================================================================
   A STARS — Bilingual Content & UI Interactions (EN / عربي)
   To add a new post/article to the Insights hub, just add an item to `POSTS`.
   ========================================================================== */

const EMAIL_PLACEHOLDER = 'hello@astarslabs.com'; // Replace when you create your brand email
const SITE_URL = 'https://allam4.github.io/astars/';

const I18N = {
  en: {
    'nav.threat': 'The Threat',
    'nav.focus': 'Focus',
    'nav.standards': 'Standards',
    'nav.insights': 'Insights',
    'nav.brandkit': 'Brand Kit',
    'nav.contact': 'Connect',

    'hero.pill': 'POST-QUANTUM SECURITY · CAIRO, EGYPT',
    'hero.title1': 'Security engineered for the ',
    'hero.titleAccent': 'post-quantum',
    'hero.title2': ' era.',
    'hero.lead': 'A STARS builds quantum-safe readiness through post-quantum cryptography research, cryptographic discovery, practical migration planning, and Arabic/English education for teams across Egypt and MENA.',
    'hero.cta1': 'Explore Insights',
    'hero.cta2': 'Brand & Media Kit',
    'hero.meta1k': '01 / FOCUS',
    'hero.meta1v': 'NIST PQC & Crypto Discovery',
    'hero.meta2k': '02 / STANDARDS',
    'hero.meta2v': 'ML-KEM · ML-DSA · SLH-DSA',
    'hero.meta3k': '03 / REGION',
    'hero.meta3v': 'Built in Egypt for MENA',

    'threat.pill': 'WHY NOW · HNDL',
    'threat.title': 'The threat doesn’t wait for Q-Day.',
    'threat.lead': 'Encrypted traffic captured today can be stored and decrypted years later once fault-tolerant quantum computers mature. That risk is already active.',
    'threat.s1n': 'STEP 01 · TODAY',
    'threat.s1t': 'Harvest Now',
    'threat.s1d': 'Adversaries capture and archive long-lived encrypted data protected by RSA or ECC.',
    'threat.s2n': 'STEP 02 · INVENTORY',
    'threat.s2t': 'Crypto Blind Spots',
    'threat.s2d': 'Most organizations cannot list every certificate, key, TLS policy, or legacy library in use.',
    'threat.s3n': 'STEP 03 · Q-DAY',
    'threat.s3t': 'Decrypt Later',
    'threat.s3d': 'Shor’s algorithm breaks RSA & ECC retroactively, exposing sensitive archives and identities.',
    'threat.s4n': 'STEP 04 · DEFENSE',
    'threat.s4t': 'Migrate Early',
    'threat.s4d': 'Inventory cryptography now, adopt crypto-agility, and roll out hybrid post-quantum standards.',
    'threat.egypt': '<strong>Why it matters in Egypt & MENA:</strong> Banking, fintech, telecom, healthcare, and national digital services hold data that must stay confidential for 10–30+ years — long past the expected migration window.',
    'threat.egyptBtn': 'Read the HNDL Brief',

    'focus.pill': 'CORE CAPABILITIES',
    'focus.title': 'Built around practical quantum readiness.',
    'focus.lead': 'We bridge deep cryptographic standards with clear engineering playbooks and accessible technical content.',
    'focus.c1t': 'Post-Quantum Cryptography',
    'focus.c1d': 'Applied research, explainers, and architecture guidance around modern lattice-based and hash-based schemes designed to resist quantum attacks.',
    'focus.c2t': 'Cryptographic Discovery',
    'focus.c2d': 'Mapping certificates, protocols, APIs, and dependencies into a clear Cryptographic Bill of Materials (CBOM) to quantify real exposure.',
    'focus.c3t': 'Phased Migration Strategy',
    'focus.c3d': 'Prioritizing high-risk assets, enabling crypto-agility, and transitioning cleanly using hybrid classical + PQC deployments.',

    'std.pill': 'NIST FIPS STANDARDS · LIGHT BRIEF',
    'std.title': 'The cryptographic foundation replacing RSA & ECC.',
    'std.lead': 'Global migration is already underway around finalized NIST post-quantum algorithms. Knowing what replaces what is step one.',
    'std.s1b': 'KEY ENCAPSULATION',
    'std.s1sub': 'Formerly CRYSTALS-Kyber',
    'std.s1d': 'Primary lattice-based standard for securing general encryption and TLS key exchange against quantum adversaries.',
    'std.s2b': 'DIGITAL SIGNATURES',
    'std.s2sub': 'Formerly CRYSTALS-Dilithium',
    'std.s2d': 'Lattice-based digital signature standard for authentication, code signing, certificates, and software integrity.',
    'std.s3b': 'STATELESS SIGNATURES',
    'std.s3sub': 'Formerly SPHINCS+',
    'std.s3d': 'Hash-based signature backup relying on completely different mathematical assumptions for maximum cryptographic diversity.',
    'std.cmp1t': 'Classical Public-Key Crypto',
    'std.cmp1a': 'Relies on factoring (RSA) and discrete logarithms (ECC / ECDH).',
    'std.cmp1b': 'Vulnerable to Shor’s algorithm on cryptographically relevant quantum computers.',
    'std.cmp1c': 'Data encrypted today can be recorded and broken later (HNDL).',
    'std.cmp1d': 'Hard-coded algorithms make upgrades slow and risky.',
    'std.cmp2t': 'Quantum-Safe (PQC) Approach',
    'std.cmp2a': 'Built on hard lattice and hash problems resistant to known quantum algorithms.',
    'std.cmp2b': 'Standardized by NIST (ML-KEM, ML-DSA, SLH-DSA) for real-world deployment.',
    'std.cmp2c': 'Hybrid TLS combines classical + PQC for safe, gradual protection.',
    'std.cmp2d': 'Driven by CBOM inventory and crypto-agile system architecture.',

    'ins.pill': 'INSIGHTS & EDUCATION',
    'ins.title': 'Content published across web, LinkedIn & IG.',
    'ins.lead': 'One unified knowledge hub. Every concept starts here as a clear brief, then rolls out as carousels and discussions on LinkedIn and Instagram.',
    'ins.fAll': 'All',
    'ins.fEdu': 'Quantum 101',
    'ins.fBiz': 'PQC & Business',
    'ins.fNews': 'Standards',
    'ins.read': 'Read brief',

    'cta.pill': 'CONNECT WITH A STARS',
    'cta.title': 'Ready to explore quantum-safe security?',
    'cta.lead': 'Follow our ongoing research, educational carousels, and startup milestones on Instagram and LinkedIn — or reach out for collaboration and workshops.',
    'cta.copySite': 'Copy website link',

    'footer.copy': '© 2026 A STARS. Quantum-Safe Security · Cairo, Egypt.',
    'footer.kit': 'Brand Kit',
    'toast.copied': 'Link copied to clipboard!',
    'modal.close': 'Close',
    'modal.share': 'Copy site link'
  },

  ar: {
    'nav.threat': 'الخطر',
    'nav.focus': 'مجالاتنا',
    'nav.standards': 'المعايير',
    'nav.insights': 'المحتوى',
    'nav.brandkit': 'دليل الهوية',
    'nav.contact': 'تواصل',

    'hero.pill': 'الأمن ما بعد الكمي · القاهرة، مصر',
    'hero.title1': 'أمن سيبراني مصمَّم لعصر ',
    'hero.titleAccent': 'ما بعد الكوانتم',
    'hero.title2': '.',
    'hero.lead': 'A STARS مبادرة وشركة ناشئة في مجال التشفير المقاوم للكوانتم (Post-Quantum Cryptography)، تركّز على اكتشاف أصول التشفير، خطط التحول العملي، وتبسيط المعرفة التقنية بالعربي والإنجليزي لمصر والمنطقة.',
    'hero.cta1': 'تصفّح المقالات',
    'hero.cta2': 'الهوية وقوالب السوشيال',
    'hero.meta1k': '01 / التركيز',
    'hero.meta1v': 'معايير PQC واكتشاف التشفير',
    'hero.meta2k': '02 / المعايير',
    'hero.meta2v': 'ML-KEM · ML-DSA · SLH-DSA',
    'hero.meta3k': '03 / النطاق',
    'hero.meta3v': 'من مصر للشرق الأوسط',

    'threat.pill': 'ليه دلوقتي؟ · HNDL',
    'threat.title': 'الخطر مش مستني يوم Q-Day.',
    'threat.lead': 'البيانات المشفّرة اللي بتتخزن النهارده ممكن تتفك بعد سنين لما حواسيب الكوانتم القادرة توصل للنضج. عشان كده التهديد شغال فعلياً من دلوقتي.',
    'threat.s1n': 'خطوة 01 · اليوم',
    'threat.s1t': 'التقاط البيانات الآن',
    'threat.s1d': 'المهاجمون يجمعون ويخزنون بيانات مشفرة حساسة محمية بـ RSA أو ECC.',
    'threat.s2n': 'خطوة 02 · الجرد',
    'threat.s2t': 'نقاط عمياء في التشفير',
    'threat.s2d': 'معظم المؤسسات مش عارفة كل الشهادات والمفاتيح والمكتبات القديمة المستخدمة في أنظمتها.',
    'threat.s3n': 'خطوة 03 · Q-Day',
    'threat.s3t': 'فك التشفير لاحقاً',
    'threat.s3d': 'خوارزمية Shor تكسر RSA و ECC بأثر رجعي وتكشف الأرشيفات والهويات الحساسة.',
    'threat.s4n': 'خطوة 04 · الحل',
    'threat.s4t': 'تحوّل مبكر وذكي',
    'threat.s4d': 'حصر أصول التشفير، بناء مرونة تشفيرية (Crypto-Agility)، واعتماد أنظمة هجينة مقاومة للكوانتم.',
    'threat.egypt': '<strong>ليه ده مهم لمصر والمنطقة؟</strong> البنوك، شركات الـ Fintech، الاتصالات، الرعاية الصحية، والخدمات الحكومية بتحتفظ ببيانات لازم تفضل سرية لمدة 10–30 سنة وأكثر.',
    'threat.egyptBtn': 'اقرأ ملخص HNDL',

    'focus.pill': 'مجالات العمل الأساسية',
    'focus.title': 'مبنية على جاهزية كمّية عملية.',
    'focus.lead': 'بنربط معايير التشفير الحديثة بخطط هندسية واضحة ومحتوى تعليمي مبسط وعملي.',
    'focus.c1t': 'التشفير ما بعد الكمي (PQC)',
    'focus.c1d': 'أبحاث وتطبيقات ومحتوى متخصص حول خوارزميات التشفير الشبكية (Lattice-based) والمبنية على الـ Hash المقاومة لهجمات الكوانتم.',
    'focus.c2t': 'اكتشاف أصول التشفير',
    'focus.c2d': 'رصد الشهادات والبروتوكولات والـ APIs والاعتماديات وبناء سجل واضح (CBOM) لفهم مستوى التعرض للمخاطر.',
    'focus.c3t': 'استراتيجية تحول مرحلية',
    'focus.c3d': 'ترتيب الأنظمة حسب الأهمية وتفعيل Crypto-Agility والانتقال الآمن عبر حلول هجينة تجمع التشفير الكلاسيكي و PQC.',

    'std.pill': 'معايير NIST FIPS · ملخص سريع',
    'std.title': 'الجيل الجديد من التشفير اللي هيحل محل RSA و ECC.',
    'std.lead': 'التحوّل العالمي بدأ بالفعل حول خوارزميات NIST المعتمدة لما بعد الكوانتم. معرفة كل معيار وبديله هي الخطوة الأولى.',
    'std.s1b': 'تبادل المفاتيح',
    'std.s1sub': 'سابقاً CRYSTALS-Kyber',
    'std.s1d': 'المعيار الأساسي المبني على الشبكات (Lattice-based) لحماية التشفير العام وتبادل المفاتيح في TLS ضد الكوانتم.',
    'std.s2b': 'التوقيع الرقمي',
    'std.s2sub': 'سابقاً CRYSTALS-Dilithium',
    'std.s2d': 'معيار التوقيع الرقمي للمصادقة وتوقيع الكود والشهادات الرقمية وضمان سلامة البرمجيات.',
    'std.s3b': 'توقيعات بديلة (Hash)',
    'std.s3sub': 'سابقاً SPHINCS+',
    'std.s3d': 'معيار احتياطي مبني على دوال الـ Hash بأُسس رياضية مختلفة تماماً لضمان تنوّع وأمان إضافي.',
    'std.cmp1t': 'التشفير الكلاسيكي (المفاتيح العامة)',
    'std.cmp1a': 'يعتمد على تحليل الأعداد (RSA) واللوغاريتم المتقطع (ECC / ECDH).',
    'std.cmp1b': 'عرضة للكسر عبر خوارزمية Shor على حواسيب الكوانتم القوية.',
    'std.cmp1c': 'البيانات المشفرة اليوم يمكن تخزينها وفكها لاحقاً (HNDL).',
    'std.cmp1d': 'الخوارزميات الثابتة في الكود بتخلّي التحديث بطيء ومكلف.',
    'std.cmp2t': 'منهج التشفير المقاوم للكوانتم (PQC)',
    'std.cmp2a': 'مبني على مسائل شبكية و Hash صعبة مقاومة لخوارزميات الكوانتم المعروفة.',
    'std.cmp2b': 'معتمد رسمياً من NIST (ML-KEM, ML-DSA, SLH-DSA) وجاهز للتخطيط والتطبيق.',
    'std.cmp2c': 'التشفير الهجين يجمع الكلاسيكي + PQC لحماية تدريجية آمنة.',
    'std.cmp2d': 'يعتمد على جرد CBOM وهندسة مرنة (Crypto-Agile).',

    'ins.pill': 'المحتوى والمقالات',
    'ins.title': 'محتوى موحّد بين الموقع و LinkedIn و Instagram.',
    'ins.lead': 'كل فكرة بتبدأ هنا كملخص مرتب وواضح، وبعدين تتنشر كـ Carousel وبوستات على LinkedIn و Instagram بنفس الهوية.',
    'ins.fAll': 'الكل',
    'ins.fEdu': 'Quantum 101',
    'ins.fBiz': 'بيزنس و PQC',
    'ins.fNews': 'معايير',
    'ins.read': 'اقرأ الملخص',

    'cta.pill': 'تواصل مع A STARS',
    'cta.title': 'جاهز تبني مستقبل تشفير آمن؟',
    'cta.lead': 'تابع المحتوى التعليمي والتقني وأخبار المبادرة على Instagram و LinkedIn — أو تواصل معنا للتعاون أو ورش العمل.',
    'cta.copySite': 'نسخ رابط الموقع',

    'footer.copy': '© 2026 A STARS. الأمن السيبراني المقاوم للكوانتم · القاهرة، مصر.',
    'footer.kit': 'دليل الهوية',
    'toast.copied': 'تم نسخ الرابط!',
    'modal.close': 'إغلاق',
    'modal.share': 'نسخ رابط الموقع'
  }
};

const POSTS = [
  {
    id: 'hndl',
    category: 'biz',
    style: 'dark',
    pillEn: 'PQC & BUSINESS',
    pillAr: 'بيزنس و PQC',
    pillClass: 'pill--violet',
    date: 'DEC 2026',
    titleEn: 'Harvest Now, Decrypt Later: Why banks can’t wait for Q-Day.',
    titleAr: 'اجمع الآن وفك التشفير لاحقاً: ليه البنوك مش تقدر تستنى Q-Day؟',
    summaryEn: 'A practical breakdown of HNDL risk, shelf-life of sensitive data, and the first 3 steps every Egyptian security team should take.',
    summaryAr: 'شرح عملي لخطر HNDL وعمر البيانات الحساسة، وأول 3 خطوات لازم يبدأ بيها أي فريق أمن معلومات في مصر.',
    bodyEn: [
      'Even before a fault-tolerant quantum computer exists, attackers can record encrypted traffic today and store it cheaply until decryption becomes feasible.',
      'This is called Harvest Now, Decrypt Later (HNDL). If your data needs to stay confidential for 10+ years — such as banking records, telecom infrastructure, medical files, or government secrets — the risk window has already started.',
      'First 3 practical actions:'
    ],
    bulletsEn: [
      'Run Crypto Discovery: map every TLS endpoint, certificate, VPN, and signing key into a CBOM.',
      'Classify by shelf life: prioritize systems whose data must remain secret for 7–30 years.',
      'Plan crypto-agility & hybrid tests: start experimenting with hybrid TLS using ML-KEM alongside classical ECDHE.'
    ],
    bodyAr: [
      'حتى قبل وجود حاسوب كوانتم قادر على كسر التشفير، المهاجمون يقدروا يسجلوا البيانات المشفرة اليوم ويحتفظوا بيها لحد ما فكها يبقى متاح.',
      'ده اسمه Harvest Now, Decrypt Later (HNDL). لو بياناتك لازم تفضل سرية لـ 10 سنين أو أكثر — زي بيانات البنوك، الاتصالات، الصحة، أو الأنظمة الحكومية — فخطر التسريب بدأ فعلياً.',
      'أول 3 خطوات عملية:'
    ],
    bulletsAr: [
      'ابدأ بـ Crypto Discovery: اعمل حصر كامل للـ TLS والشهادات والـ VPNs والمفاتيح في سجل CBOM.',
      'صنّف حسب عمر البيانات: ركّز أولاً على البيانات اللي لازم تفضل سرية من 7 لـ 30 سنة.',
      'جهّز Crypto-Agility واختبر الهجين: جرّب حلول Hybrid TLS اللي بتجمع بين ML-KEM و ECDHE.'
    ]
  },
  {
    id: 'nist-intro',
    category: 'news',
    style: 'frost',
    pillEn: 'STANDARDS · FIPS',
    pillAr: 'معايير · FIPS',
    pillClass: 'pill--frost',
    date: 'DEC 2026',
    titleEn: 'NIST PQC in 60 seconds: ML-KEM, ML-DSA & SLH-DSA.',
    titleAr: 'معايير NIST لما بعد الكوانتم في دقيقة: ML-KEM و ML-DSA و SLH-DSA.',
    summaryEn: 'What each finalized post-quantum standard actually replaces in real production systems — without drowning in heavy math.',
    summaryAr: 'كل معيار من معايير NIST الجديدة بيحل محل إيه بالظبط في الأنظمة الحقيقية من غير تعقيد رياضي.',
    bodyEn: [
      'NIST finalized the first set of post-quantum cryptographic standards so teams no longer need to guess which algorithms to adopt.',
      'Instead of memorizing papers, remember this practical mapping:'
    ],
    bulletsEn: [
      'FIPS 203 — ML-KEM (ex-Kyber): replaces classical key exchange (like RSA key transport & ECDH).',
      'FIPS 204 — ML-DSA (ex-Dilithium): primary replacement for RSA/ECDSA digital signatures.',
      'FIPS 205 — SLH-DSA (ex-SPHINCS+): hash-based backup signature scheme for conservative diversity.'
    ],
    bodyAr: [
      'أصدرت NIST أول مجموعة معتمدة من معايير التشفير المقاوم للكوانتم عشان الشركات تبدأ تخطط على أساس واضح وثابت.',
      'بدل ما تتوه في التفاصيل، احفظ الخريطة البسيطة دي:'
    ],
    bulletsAr: [
      'FIPS 203 — ML-KEM (سابقاً Kyber): بديل لتبادل المفاتيح الكلاسيكي زي ECDH و RSA.',
      'FIPS 204 — ML-DSA (سابقاً Dilithium): البديل الأساسي للتوقيعات الرقمية RSA / ECDSA.',
      'FIPS 205 — SLH-DSA (سابقاً SPHINCS+): معيار توقيع احتياطي مبني على الـ Hash للتنوّع الأمني.'
    ]
  },
  {
    id: 'quantum-101',
    category: 'edu',
    style: 'dark',
    pillEn: 'QUANTUM 101',
    pillAr: 'QUANTUM 101',
    pillClass: '',
    date: 'DEC 2026',
    titleEn: 'PQC vs QKD: What is the difference — and which do companies need?',
    titleAr: 'إيه الفرق بين PQC و QKD — والشركات محتاجة أنهي واحد؟',
    summaryEn: 'Software-based math vs quantum physics hardware: a clear comparison for engineers, founders, and CISOs.',
    summaryAr: 'رياضيات تعمل على الأنظمة الحالية ولا أجهزة فيزياء كمية؟ مقارنة واضحة للمهندسين وصنّاع القرار.',
    bodyEn: [
      'People often confuse Post-Quantum Cryptography (PQC) with Quantum Key Distribution (QKD). Both aim for quantum-era security, but they work completely differently.',
      'For most software products, clouds, banks, and mobile apps, PQC is the practical path forward because it runs on existing hardware.'
    ],
    bulletsEn: [
      'PQC: new mathematical algorithms that run in software on today’s servers, browsers, and phones.',
      'QKD: uses physical photons over dedicated fiber/satellite links to exchange symmetric keys.',
      'Bottom line: PQC scales globally over the internet; QKD fits specialized, high-budget point-to-point links.'
    ],
    bodyAr: [
      'كتير بيخلطوا بين التشفير ما بعد الكمي (PQC) وتوزيع المفاتيح الكمّي (QKD). الاتنين هدفهم الحماية في عصر الكوانتم لكن طريقتهم مختلفة تماماً.',
      'بالنسبة لأغلب التطبيقات، السيرفرات، البنوك، والموبايل، PQC هو المسار العملي لأنه بيشتغل على البنية التحتية الحالية.'
    ],
    bulletsAr: [
      'PQC: خوارزميات رياضية جديدة بتشتغل كـ Software على السيرفرات والمتصفحات والموبايلات العادية.',
      'QKD: يعتمد على إرسال فوتونات ضوئية عبر كابلات ألياف خاصة أو أقمار صناعية لتبادل المفاتيح.',
      'الخلاصة: PQC مناسب لكل الإنترنت والأنظمة الحالية، بينما QKD مناسب لوصلات خاصة ومحددة جداً.'
    ]
  }
];

const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = (urlLang === 'ar' || urlLang === 'en') ? urlLang : (localStorage.getItem('astars_lang') || 'en');
let currentFilter = 'all';

function setLang(lang) {
  currentLang = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('astars_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === currentLang);
  });

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  renderPosts();
}

function renderPosts() {
  const grid = document.getElementById('insights-grid');
  if (!grid) return;
  const list = POSTS.filter(p => currentFilter === 'all' || p.category === currentFilter);
  const readLabel = I18N[currentLang]['ins.read'];
  const arrow = currentLang === 'ar' ? '←' : '→';

  grid.innerHTML = list.map(p => {
    const isFrost = p.style === 'frost';
    const title = currentLang === 'ar' ? p.titleAr : p.titleEn;
    const summary = currentLang === 'ar' ? p.summaryAr : p.summaryEn;
    const pill = currentLang === 'ar' ? p.pillAr : p.pillEn;
    return `
      <article class="insight-card ${isFrost ? 'insight-card--frost' : ''}" data-category="${p.category}">
        <div><span class="pill ${p.pillClass}"><span class="pill-dot"></span>${pill}</span></div>
        <h3>${title}</h3>
        <p>${summary}</p>
        <div class="insight-meta">
          <span class="mono">${p.date}</span>
          <button type="button" class="insight-link" style="background:none;border:0;padding:0;" data-open-post="${p.id}">
            ${readLabel} <span>${arrow}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-post]').forEach(btn => {
    btn.addEventListener('click', () => openPostModal(btn.dataset.openPost));
  });
}

function openPostModal(id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;
  const modal = document.getElementById('post-modal');
  const pill = currentLang === 'ar' ? post.pillAr : post.pillEn;
  const title = currentLang === 'ar' ? post.titleAr : post.titleEn;
  const body = currentLang === 'ar' ? post.bodyAr : post.bodyEn;
  const bullets = currentLang === 'ar' ? post.bulletsAr : post.bulletsEn;

  document.getElementById('modal-pill').textContent = pill;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML =
    body.map(t => `<p>${t}</p>`).join('') +
    `<ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePostModal() {
  const modal = document.getElementById('post-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(I18N[currentLang]['toast.copied']));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(I18N[currentLang]['toast.copied']);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Language toggle buttons
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
  });

  // Filters
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderPosts();
    });
  });

  // HNDL brief CTA
  const hndlBtn = document.getElementById('open-hndl-btn');
  if (hndlBtn) hndlBtn.addEventListener('click', () => openPostModal('hndl'));

  // Copy link button
  document.querySelectorAll('[data-copy-site]').forEach(btn => {
    btn.addEventListener('click', () => copyText(SITE_URL));
  });

  // Modal close handlers
  document.getElementById('modal-close')?.addEventListener('click', closePostModal);
  document.getElementById('post-modal')?.addEventListener('click', e => {
    if (e.target.id === 'post-modal') closePostModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePostModal();
  });

  // Mobile nav
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn?.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // Scroll reveal (progressive enhancement: content stays visible if observer hasn't fired yet)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) el.classList.add('reveal-init');
      io.observe(el);
    });
  }

  setLang(currentLang);
});
