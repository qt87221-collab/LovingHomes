// ============================================
//   LOVING HOMES DOG HOTEL - MAIN JS
// ============================================

// ---- Translations Object ----
const translations = {
  ar: {
    // Navbar
    "nav-home": "الرئيسية",
    "nav-facilities": "مرافقنا",
    "nav-services": "خدماتنا",
    "nav-gallery": "معرض الصور",
    "nav-about": "عنا",
    "nav-reviews": "آراء عملائنا",
    "nav-rating": "تقييم الموقع",
    "nav-book": "احجز الآن 🐶",
    // Settings panel
    "settings-title": "الإعدادات",
    "dark-mode-label": "🌙 الوضع الليلي",
    "lang-label": "اللغة",
    "font-label": "حجم الخط",
    "font-small": "صغير",
    "font-large": "كبير",
    // Home Hero
    "hero-badge": "#1 فندق كلاب في هونج كونج",
    "hero-title": "بيتك الثاني <span>الدافئ والآمن</span> لكلبك المحبوب",
    "hero-desc": "في لوفينغ هومز، نوفر لكلبك إقامة فاخرة مليئة بالمحبة والرعاية الاحترافية. خدمات بيطرية على مدار الساعة، أنشطة ترفيهية متنوعة، وراحة تامة لأصحابهم.",
    "hero-btn1": "📅 احجز الآن",
    "hero-btn2": "✨ تعرف على خدماتنا",
    "stat-label1": "كلب سعيد",
    "stat-label2": "سنوات خبرة",
    "stat-label3": "رعاية متواصلة",
    "hero-float1": "⭐ تقييم 4.9 من العملاء",
    "hero-float2": "🐕 متاح الآن!",
    // Features strip
    "feat1": "🏥 رعاية بيطرية 24/7",
    "feat2": "🛁 صالة حلاقة ومنتجع",
    "feat3": "🌿 مراعي خارجية آمنة",
    "feat4": "📸 تحديثات يومية بالصور",
    "feat5": "🌡️ تدفئة/تبريد تحت الأرضية",
    // About snippet
    "about-badge": "من نحن",
    "about-title": "فندق كلاب بنكهة العائلة الدافئة",
    "about-p1": "منذ تأسيسنا عام 2019، جعلنا من <strong>لوفينغ هومز</strong> ملاذاً حقيقياً للكلاب وأصحابها. لأننا نفهم أن كلبك هو فرد من العائلة، نضمن له إقامة آمنة ومليئة بالحب والنشاط.",
    "about-p2": "فريقنا المتخصص من أطباء البيطرة ومدربي الحيوانات الأليفة يعمل على مدار الساعة لتوفير أعلى مستويات الرعاية في بيئة مريحة تشبه البيت.",
    "about-btn1": "اعرف أكثر عنا",
    "about-btn2": "تواصل معنا",
    // Quick links
    "explore-badge": "استكشف معنا",
    "explore-title": "كل ما تحتاجه في مكان واحد",
    "explore-desc": "اكتشف كل ما نقدمه لكلبك من خدمات ومرافق عالمية المستوى",
    "qc1-title": "مرافقنا",
    "qc1-desc": "غرف مجهزة، صالة حلاقة، مراعي خارجية، وأكثر",
    "qc2-title": "حزمنا وخدماتنا",
    "qc2-desc": "حزمة مميزة، كلاسيكية، أو يومية — خيارات تناسب الجميع",
    "qc3-title": "معرض الصور",
    "qc3-desc": "شاهد كلابنا السعيدة في أنشطتهم اليومية",
    "qc4-title": "الحجز والتواصل",
    "qc4-desc": "احجز مكاناً لكلبك بسهولة أو تواصل مع فريقنا",
    "qc5-title": "عنا",
    "qc5-desc": "تعرف على قصتنا، فريقنا، ورؤيتنا",
    "qc6-title": "احجز الآن",
    "qc6-desc": "أماكن محدودة — احجز مبكراً لضمان مكان كلبك",
    // CTA
    "cta-title": "كلبك يستحق الأفضل! 🐾",
    "cta-desc": "احجز الآن واحصل على استشارة مجانية مع طبيبنا البيطري عند أول حجز",
    "cta-btn1": "احجز الآن",
    "cta-btn2": "خدماتنا",
    // Footer
    "footer-desc": "فندق كلاب فاخر يوفر رعاية متكاملة وحباً حقيقياً لأصدقائك الأوفياء. لأن كلبك يستحق الأفضل دائماً.",
    "footer-pages": "الصفحات",
    "footer-services": "خدماتنا",
    "footer-contact": "تواصل معنا",
    "footer-prem": "الحزمة المميزة",
    "footer-classic": "الحزمة الكلاسيكية",
    "footer-daily": "الحزمة اليومية",
    "footer-fac": "المرافق",
    "footer-copy": "© 2025 لوفينغ هومز — جميع الحقوق محفوظة 🐾",
    "footer-made": "صُنع بـ ❤️ لأصدقائنا ذوي الأربع أرجل",
    // Reviews page
    "reviews-badge": "آراء عملائنا",
    "reviews-title": "ماذا يقول عملاؤنا؟",
    "reviews-desc": "نفخر بثقة مئات العائلات بنا. إليك بعض آراء أصحاب الكلاب الذين اختاروا لوفينغ هومز ملاذاً لأحبائهم.",
    "reviews-count": "بناءً على 180+ تقييم",
    "reviews-grid-title": "تجارب عملائنا",
    "reviews-grid-desc": "كل تقييم يحكي قصة محبة حقيقية بين كلب وفريقنا",
    "r1-name": "أحمد عبد الله",
    "r1-date": "يناير 2025",
    "r1-text": "أفضل فندق للكلاب تعاملت معه! كلبي \"بيسو\" عاد سعيداً ونظيفاً جداً. خدمة التحديثات اليومية بالصور رائعة وتجعلك مطمئناً تماماً وأنت في رحلتك.",
    "r1-tag": "حزمة مميزة",
    "r2-name": "سارة خالد",
    "r2-date": "فبراير 2025",
    "r2-text": "الرعاية الطبية والمرافق ممتازة. أحببت وجود مساحات خارجية كبيرة للركض واللعب. الطاقم الطبي متخصص واهتم بكلبتي \"لولو\" كأنها ابنتهم!",
    "r2-tag": "حزمة كلاسيكية",
    "r3-name": "محمد سعيد",
    "r3-date": "مارس 2025",
    "r3-text": "خدمة احترافية جداً، والكلاب تحظى باهتمام حقيقي وحب. الطاقم ودود للغاية ويجيبون على جميع الاستفسارات بسرعة وصبر.",
    "r3-tag": "حزمة يومية",
    "r4-name": "فاطمة العلي",
    "r4-date": "يناير 2025",
    "r4-text": "أنصح به بشدة! كلبي \"ماكس\" دائماً يكون متحمساً عند الوصول إلى لوفينغ هومز. الغرف نظيفة جداً والطعام المقدم طازج وعالي الجودة.",
    "r4-tag": "حزمة مميزة",
    "r5-name": "خالد الرشيد",
    "r5-date": "فبراير 2025",
    "r5-text": "تجربة رائعة من البداية للنهاية. الحجز سهل، الاستقبال دافئ، والاهتمام بكلبي فاق توقعاتي. سأعود دائماً ولن أبحث عن بديل!",
    "r5-tag": "حزمة كلاسيكية",
    "r6-name": "نورة السالم",
    "r6-date": "مارس 2025",
    "r6-text": "ما أجمله من مكان! الأسعار معقولة مقارنة بجودة الخدمة الاستثنائية. كلبتي \"كوكي\" عادت وهي في أفضل حالاتها وأكثر نشاطاً.",
    "r6-tag": "حزمة مميزة",
    "reviews-cta-title": "أضف تقييمك وساعدنا على التحسين! 🌟",
    "reviews-cta-desc": "تجربتك تهمنا وتساعد الأسر الأخرى في اختيار الأفضل لكلابهم",
    "reviews-cta-btn": "أضف تقييمك الآن",
    // Rating page
    "rating-badge": "تقييم الموقع",
    "rating-title": "شاركنا رأيك 🌟",
    "rating-desc": "رأيك يساعدنا على تحسين خدماتنا لنقدم الأفضل لك ولكلبك الحبيب. نقدر كل تعليق بصدق.",
    "form-name": "الاسم الكامل",
    "form-stars-label": "تقييمك بالنجوم",
    "form-stars-hint": "اختر تقييمك من 1 إلى 5 نجوم",
    "form-category": "الخدمة التي استخدمتها",
    "form-cat-grooming": "خدمة الحلاقة",
    "form-comment": "تعليقك",
    "btn-submit-rating": "🌟 إرسال التقييم",
    "success-title": "شكراً لتقييمك!",
    "success-desc": "تقييمك يساعدنا كثيراً على تحسين خدماتنا. نشكرك على ثقتك بلوفينغ هومز.",
    "success-see-reviews": "اقرأ آراء عملائنا",
    "success-back-home": "الصفحة الرئيسية",
  },

  en: {
    // Navbar
    "nav-home": "Home",
    "nav-facilities": "Facilities",
    "nav-services": "Services",
    "nav-gallery": "Gallery",
    "nav-about": "About",
    "nav-reviews": "Reviews",
    "nav-rating": "Site Rating",
    "nav-book": "Book Now 🐶",
    // Settings panel
    "settings-title": "Settings",
    "dark-mode-label": "🌙 Dark Mode",
    "lang-label": "Language",
    "font-label": "Font Size",
    "font-small": "Small",
    "font-large": "Large",
    // Home Hero
    "hero-badge": "#1 Dog Hotel in Hong Kong",
    "hero-title": "Your Dog's Second Home, <span>Warm &amp; Safe</span>",
    "hero-desc": "At Loving Homes, we provide your dog with a luxurious stay full of love and professional care. 24/7 veterinary services, diverse recreational activities, and complete peace of mind for their owners.",
    "hero-btn1": "📅 Book Now",
    "hero-btn2": "✨ Our Services",
    "stat-label1": "Happy Dogs",
    "stat-label2": "Years Experience",
    "stat-label3": "24/7 Care",
    "hero-float1": "⭐ 4.9 Customer Rating",
    "hero-float2": "🐕 Available Now!",
    // Features strip
    "feat1": "🏥 Veterinary Care 24/7",
    "feat2": "🛁 Grooming &amp; Spa",
    "feat3": "🌿 Safe Outdoor Meadows",
    "feat4": "📸 Daily Photo Updates",
    "feat5": "🌡️ Underfloor Heating/Cooling",
    // About snippet
    "about-badge": "About Us",
    "about-title": "A Dog Hotel with a Family Warmth",
    "about-p1": "Since our founding in 2019, we have made <strong>Loving Homes</strong> a true haven for dogs and their owners. We understand your dog is family, so we ensure a safe, loving, and active stay.",
    "about-p2": "Our specialized team of veterinarians and pet trainers work around the clock to provide the highest level of care in a comfortable, home-like environment.",
    "about-btn1": "Learn More About Us",
    "about-btn2": "Contact Us",
    // Quick links
    "explore-badge": "Explore With Us",
    "explore-title": "Everything You Need in One Place",
    "explore-desc": "Discover all we offer for your dog — world-class services and facilities",
    "qc1-title": "Our Facilities",
    "qc1-desc": "Equipped rooms, grooming salon, outdoor meadows, and more",
    "qc2-title": "Our Packages &amp; Services",
    "qc2-desc": "Premium, Classic, or Daily package — options for everyone",
    "qc3-title": "Photo Gallery",
    "qc3-desc": "See our happy dogs in their daily activities",
    "qc4-title": "Booking &amp; Contact",
    "qc4-desc": "Book a spot for your dog easily or contact our team",
    "qc5-title": "About Us",
    "qc5-desc": "Learn our story, our team, and our vision",
    "qc6-title": "Book Now",
    "qc6-desc": "Limited spots — book early to secure your dog's place",
    // CTA
    "cta-title": "Your Dog Deserves the Best! 🐾",
    "cta-desc": "Book now and get a free consultation with our vet on your first booking",
    "cta-btn1": "Book Now",
    "cta-btn2": "Our Services",
    // Footer
    "footer-desc": "A luxury dog hotel providing comprehensive care and true love for your loyal friends. Because your dog always deserves the best.",
    "footer-pages": "Pages",
    "footer-services": "Our Services",
    "footer-contact": "Contact Us",
    "footer-prem": "Premium Package",
    "footer-classic": "Classic Package",
    "footer-daily": "Daily Package",
    "footer-fac": "Facilities",
    "footer-copy": "© 2025 Loving Homes — All rights reserved 🐾",
    "footer-made": "Made with ❤️ for our four-legged friends",
    // Reviews page
    "reviews-badge": "Customer Reviews",
    "reviews-title": "What Do Our Clients Say?",
    "reviews-desc": "We are proud to have earned the trust of hundreds of families. Here are some reviews from dog owners who chose Loving Homes.",
    "reviews-count": "Based on 180+ reviews",
    "reviews-grid-title": "Our Clients' Experiences",
    "reviews-grid-desc": "Every review tells a story of real love between a dog and our team",
    "r1-name": "Ahmed Abdallah",
    "r1-date": "January 2025",
    "r1-text": "The best dog hotel I have ever used! My dog \"Beso\" came back very happy and clean. The daily photo update service is amazing and gives you complete peace of mind while travelling.",
    "r1-tag": "Premium Package",
    "r2-name": "Sarah Khalid",
    "r2-date": "February 2025",
    "r2-text": "Excellent medical care and facilities. I loved the large outdoor spaces for running and playing. The medical staff was very professional and treated my dog \"Lulu\" like their own.",
    "r2-tag": "Classic Package",
    "r3-name": "Mohammed Saeed",
    "r3-date": "March 2025",
    "r3-text": "Very professional service, and the dogs receive genuine attention and love. The staff is extremely friendly and answers all inquiries quickly and patiently.",
    "r3-tag": "Daily Package",
    "r4-name": "Fatima Al-Ali",
    "r4-date": "January 2025",
    "r4-text": "Highly recommended! My dog \"Max\" is always excited when arriving at Loving Homes. The rooms are very clean and the food provided is fresh and high quality.",
    "r4-tag": "Premium Package",
    "r5-name": "Khalid Al-Rashid",
    "r5-date": "February 2025",
    "r5-text": "An amazing experience from start to finish. Easy booking, warm welcome, and the care given to my dog exceeded my expectations. I will always return!",
    "r5-tag": "Classic Package",
    "r6-name": "Noura Al-Salem",
    "r6-date": "March 2025",
    "r6-text": "What a wonderful place! Prices are reasonable compared to the exceptional quality of service. My dog \"Cookie\" came back in her best condition and more energetic than ever.",
    "r6-tag": "Premium Package",
    "reviews-cta-title": "Add Your Review &amp; Help Us Improve! 🌟",
    "reviews-cta-desc": "Your experience matters to us and helps other families choose the best for their dogs",
    "reviews-cta-btn": "Add Your Review Now",
    // Rating page
    "rating-badge": "Site Rating",
    "rating-title": "Share Your Opinion 🌟",
    "rating-desc": "Your feedback helps us improve our services to provide the best for you and your beloved dog. We genuinely appreciate every comment.",
    "form-name": "Full Name",
    "form-stars-label": "Your Star Rating",
    "form-stars-hint": "Choose your rating from 1 to 5 stars",
    "form-category": "Service You Used",
    "form-cat-grooming": "Grooming Service",
    "form-comment": "Your Comment",
    "btn-submit-rating": "🌟 Submit Rating",
    "success-title": "Thank You for Your Review!",
    "success-desc": "Your feedback greatly helps us improve our services. Thank you for your trust in Loving Homes.",
    "success-see-reviews": "Read Our Client Reviews",
    "success-back-home": "Back to Home",
  }
};
// ---- Apply Language ----
function applyLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Direction & lang attribute
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  // Update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });

  // Update lang buttons active state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Store preference
  localStorage.setItem('lh-lang', lang);
}

// ---- Dark Mode ----
function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) toggle.classList.toggle('on', dark);
  localStorage.setItem('lh-dark', dark ? '1' : '0');
}

// ---- Font Size (10 levels) ----
// Level 1 → scale 0.85, Level 10 → scale 1.35
const FONT_LEVELS = [0.82, 0.88, 0.94, 1.00, 1.07, 1.14, 1.21, 1.28, 1.35, 1.42];
const FONT_LABELS = ['82%', '88%', '94%', '100%', '107%', '114%', '121%', '128%', '135%', '142%'];

function applyFontLevel(level) {
  // level: 1–10
  const idx = Math.max(0, Math.min(9, level - 1));
  const scale = FONT_LEVELS[idx];
  document.documentElement.style.setProperty('--font-scale', scale);

  // update display
  const display = document.getElementById('fontSizeValue');
  if (display) display.textContent = `${FONT_LABELS[idx]}`;

  // update step bars
  document.querySelectorAll('.font-step-btn').forEach((btn, i) => {
    btn.classList.toggle('filled', i < idx + 1);
  });

  localStorage.setItem('lh-font-level', level);
}

// ---- Settings Panel ----
function initSettingsPanel() {
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsClose = document.getElementById('settingsClose');

  if (!settingsBtn || !settingsPanel) return;

  // Toggle open/close
  settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = settingsPanel.classList.toggle('open');
    settingsBtn.classList.toggle('active', open);
    settingsBtn.setAttribute('aria-expanded', open);
  });

  // Close button
  if (settingsClose) {
    settingsClose.addEventListener('click', () => {
      settingsPanel.classList.remove('open');
      settingsBtn.classList.remove('active');
      settingsBtn.setAttribute('aria-expanded', false);
    });
  }

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!settingsBtn.contains(e.target) && !settingsPanel.contains(e.target)) {
      settingsPanel.classList.remove('open');
      settingsBtn.classList.remove('active');
    }
  });

  // Dark Mode toggle
  const darkToggle = document.getElementById('darkModeToggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      applyTheme(!isDark);
    });
  }

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // Font step buttons
  document.querySelectorAll('.font-step-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => applyFontLevel(i + 1));
  });

  // Font minus/plus buttons
  const fontMinus = document.getElementById('fontMinus');
  const fontPlus = document.getElementById('fontPlus');
  if (fontMinus) {
    fontMinus.addEventListener('click', () => {
      const cur = parseInt(localStorage.getItem('lh-font-level') || '4');
      applyFontLevel(Math.max(1, cur - 1));
    });
  }
  if (fontPlus) {
    fontPlus.addEventListener('click', () => {
      const cur = parseInt(localStorage.getItem('lh-font-level') || '4');
      applyFontLevel(Math.min(10, cur + 1));
    });
  }
}

// ---- Load Saved Preferences ----
function loadPreferences() {
  // Theme
  const savedDark = localStorage.getItem('lh-dark');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedDark !== null ? savedDark === '1' : prefersDark);

  // Language
  const savedLang = localStorage.getItem('lh-lang') || 'ar';
  applyLanguage(savedLang);

  // Font level
  const savedFont = parseInt(localStorage.getItem('lh-font-level') || '4');
  applyFontLevel(savedFont);
}

// ============================================
//   MAIN DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {

  // Load preferences first
  loadPreferences();

  // Init settings panel
  initSettingsPanel();

  // ---- Navbar scroll effect ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  // ---- Mobile hamburger menu ----
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      hamburger.querySelectorAll('span')[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
      hamburger.querySelectorAll('span')[1].style.opacity = open ? '0' : '';
      hamburger.querySelectorAll('span')[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
    });
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  // ---- Active nav link ----
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  // ---- Scroll reveal ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  // ---- Back to top ----
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.scrollY > 400);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- Accessibility panel ----
  const accessBtn = document.getElementById('accessBtn');
  const accessPanel = document.getElementById('accessPanel');
  if (accessBtn && accessPanel) {
    accessBtn.addEventListener('click', () => {
      const open = accessPanel.classList.toggle('open');
      accessBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', (e) => {
      if (!accessBtn.contains(e.target) && !accessPanel.contains(e.target)) {
        accessPanel.classList.remove('open');
      }
    });
  }

  // Accessibility controls
  const acBtns = document.querySelectorAll('.access-control-btn');
  acBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'high-contrast') document.body.classList.toggle('high-contrast');
      if (action === 'reduce-motion') document.body.classList.toggle('reduce-motion');
      if (action === 'reset') {
        document.body.classList.remove('high-contrast', 'reduce-motion');
      }
      btn.classList.toggle('active');
    });
  });

  // ---- Toast notification ----
  window.showToast = (msg, type = 'success') => {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'alert');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>${type === 'success' ? '✅' : '⚠️'}</span> ${msg}`;
    toast.style.background = type === 'success' ? 'var(--color-secondary)' : 'var(--color-primary-dark)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  };

  // ---- Counter animation ----
  const counters = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + suffix;
          if (current >= target) clearInterval(interval);
        }, 25);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => countObserver.observe(c));

});
