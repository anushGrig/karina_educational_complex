(function () {
  'use strict';

  var LANGS = [
    { code: 'hy', name: 'Հայերեն' }, { code: 'en', name: 'English' }, { code: 'ru', name: 'Русский' },
    { code: 'fr', name: 'Français' }, { code: 'de', name: 'Deutsch' }, { code: 'es', name: 'Español' },
    { code: 'it', name: 'Italiano' }, { code: 'pt', name: 'Português' }, { code: 'nl', name: 'Nederlands' },
    { code: 'pl', name: 'Polski' }, { code: 'uk', name: 'Українська' }, { code: 'tr', name: 'Türkçe' },
    { code: 'ar', name: 'العربية' }, { code: 'fa', name: 'فارسی' }, { code: 'he', name: 'עברית' },
    { code: 'hi', name: 'हिन्दी' }, { code: 'bn', name: 'বাংলা' }, { code: 'ur', name: 'اردو' },
    { code: 'zh-CN', name: '中文 (简体)' }, { code: 'zh-TW', name: '中文 (繁體)' }, { code: 'ja', name: '日本語' },
    { code: 'ko', name: '한국어' }, { code: 'vi', name: 'Tiếng Việt' }, { code: 'th', name: 'ไทย' },
    { code: 'id', name: 'Bahasa Indonesia' }, { code: 'ms', name: 'Bahasa Melayu' }, { code: 'el', name: 'Ελληνικά' },
    { code: 'cs', name: 'Čeština' }, { code: 'sk', name: 'Slovenčina' }, { code: 'ro', name: 'Română' },
    { code: 'hu', name: 'Magyar' }, { code: 'sv', name: 'Svenska' }, { code: 'da', name: 'Dansk' },
    { code: 'fi', name: 'Suomi' }, { code: 'no', name: 'Norsk' }, { code: 'bg', name: 'Български' },
    { code: 'sr', name: 'Српски' }, { code: 'hr', name: 'Hrvatski' }, { code: 'sl', name: 'Slovenščina' },
    { code: 'lt', name: 'Lietuvių' }, { code: 'lv', name: 'Latviešu' }, { code: 'et', name: 'Eesti' },
    { code: 'ka', name: 'ქართული' }, { code: 'az', name: 'Azərbaycan' }, { code: 'kk', name: 'Қазақша' },
    { code: 'uz', name: 'Oʻzbekcha' }, { code: 'ky', name: 'Кыргызча' }, { code: 'sq', name: 'Shqip' },
    { code: 'mk', name: 'Македонски' }, { code: 'bs', name: 'Bosanski' }, { code: 'is', name: 'Íslenska' },
    { code: 'ga', name: 'Gaeilge' }, { code: 'cy', name: 'Cymraeg' }, { code: 'mt', name: 'Malti' },
    { code: 'sw', name: 'Kiswahili' }, { code: 'am', name: 'አማርኛ' }, { code: 'ne', name: 'नेपाली' },
    { code: 'si', name: 'සිංහල' }, { code: 'ta', name: 'தமிழ்' }, { code: 'te', name: 'తెలుగు' },
    { code: 'ml', name: 'മലയാളം' }, { code: 'kn', name: 'ಕನ್ನಡ' }, { code: 'mr', name: 'मराठी' },
    { code: 'gu', name: 'ગુજરાતી' }, { code: 'pa', name: 'ਪੰਜਾਬੀ' }, { code: 'km', name: 'ខ្មែរ' },
    { code: 'lo', name: 'ລາວ' }, { code: 'my', name: 'မြန်မာ' }, { code: 'mn', name: 'Монгол' },
    { code: 'af', name: 'Afrikaans' }, { code: 'zu', name: 'isiZulu' }, { code: 'yo', name: 'Yorùbá' },
    { code: 'ig', name: 'Igbo' }, { code: 'ha', name: 'Hausa' }, { code: 'so', name: 'Soomaali' },
    { code: 'tl', name: 'Filipino' }, { code: 'eu', name: 'Euskara' }, { code: 'gl', name: 'Galego' },
    { code: 'ca', name: 'Català' }, { code: 'be', name: 'Беларуская' }, { code: 'tg', name: 'Тоҷикӣ' }
  ];

  var COURSE_LABELS = {
    web: 'Վեբ ծրագրավորում',
    ats: 'ԱԹՍ (դրոն) օպերատորություն',
    office: 'MS Office',
    cyber: 'Կիբերանվտանգություն'
  };

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Smooth scroll nav ---------- */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-target]');
    if (target) {
      e.preventDefault();
      scrollToId(target.dataset.target);
      closeMobileMenu();
    }
    var top = e.target.closest('[data-scroll-top]');
    if (top) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* ---------- Mobile menu ---------- */
  var menuToggle = $('menuToggle');
  var mobileMenu = $('mobileMenu');
  var iconBurger = $('iconBurger');
  var iconClose = $('iconClose');

  function closeMobileMenu() {
    mobileMenu.hidden = true;
    iconBurger.hidden = false;
    iconClose.hidden = true;
  }
  function openMobileMenu() {
    mobileMenu.hidden = false;
    iconBurger.hidden = true;
    iconClose.hidden = false;
  }
  menuToggle.addEventListener('click', function () {
    if (mobileMenu.hidden) openMobileMenu();
    else closeMobileMenu();
  });
  window.matchMedia('(max-width: 768px)').addEventListener('change', function (e) {
    if (!e.matches) closeMobileMenu();
  });

  /* ---------- Theme toggle ---------- */
  var themeToggle = $('themeToggle');
  var iconMoon = $('iconMoon');
  var iconSun = $('iconSun');
  themeToggle.addEventListener('click', function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      iconMoon.hidden = false;
      iconSun.hidden = true;
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      iconMoon.hidden = true;
      iconSun.hidden = false;
    }
  });

  /* ---------- Language switcher (Google Translate) ---------- */
  var langBox = $('langBox');
  var langToggle = $('langToggle');
  var langPanel = $('langPanel');
  var langLabel = $('langLabel');
  var langSearch = $('langSearch');
  var langList = $('langList');
  var googLoaded = false;

  function renderLangList(query) {
    var q = (query || '').trim().toLowerCase();
    var list = q
      ? LANGS.filter(function (l) { return l.name.toLowerCase().indexOf(q) !== -1 || l.code.toLowerCase().indexOf(q) !== -1; })
      : LANGS;
    langList.innerHTML = '';
    list.forEach(function (l) {
      var btn = document.createElement('button');
      btn.className = 'lang__item';
      btn.dataset.code = l.code;
      var name = document.createElement('span');
      name.textContent = l.name;
      var code = document.createElement('span');
      code.className = 'lang__item-code';
      code.textContent = l.code.split('-')[0];
      btn.appendChild(name);
      btn.appendChild(code);
      btn.addEventListener('click', function () { pickLang(l.code); });
      langList.appendChild(btn);
    });
  }

  function ensureGoogleTranslate() {
    if (googLoaded) return;
    googLoaded = true;
    window.googleTranslateElementInit = function () {
      try {
        new google.translate.TranslateElement({ pageLanguage: 'hy', autoDisplay: false }, 'google_translate_element');
      } catch (e) {}
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }

  function setGoogLang(code) {
    var apply = function () {
      var sel = document.querySelector('.goog-te-combo');
      if (!sel) return false;
      sel.value = code;
      sel.dispatchEvent(new Event('change'));
      return true;
    };
    if (!apply()) {
      var n = 0;
      var iv = setInterval(function () { if (apply() || ++n > 60) clearInterval(iv); }, 150);
    }
  }

  function pickLang(code) {
    langLabel.textContent = (code.split('-')[0] || 'hy').toUpperCase();
    langPanel.hidden = true;
    langSearch.value = '';
    renderLangList('');
    if (code === 'hy') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      setGoogLang('');
      return;
    }
    document.cookie = 'googtrans=/hy/' + code + ';path=/';
    ensureGoogleTranslate();
    setGoogLang(code);
  }

  langToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    langPanel.hidden = !langPanel.hidden;
    if (!langPanel.hidden) langSearch.focus();
  });
  langSearch.addEventListener('input', function () { renderLangList(langSearch.value); });
  document.addEventListener('click', function (e) {
    if (!langPanel.hidden && !e.target.closest('[data-lang-box], #langBox')) langPanel.hidden = true;
  });
  langBox.setAttribute('data-lang-box', '');
  renderLangList('');

  /* ---------- Enroll -> scroll + preselect course ---------- */
  var courseSelect = $('fCourse');
  document.addEventListener('click', function (e) {
    var enrollBtn = e.target.closest('[data-enroll]');
    if (!enrollBtn) return;
    courseSelect.value = enrollBtn.dataset.enroll;
    errEl('errCourse').textContent = '';
    scrollToId('register');
  });

  /* ---------- Carousel ---------- */
  var track = $('carouselTrack');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.carousel__dot'));
  var slideCount = document.querySelectorAll('.carousel__slide').length;
  var slide = 0;
  var carouselTimer;

  function renderSlide() {
    track.style.transform = 'translateX(-' + (slide * 100) + '%)';
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === slide); });
  }
  function goto(i) { slide = ((i % slideCount) + slideCount) % slideCount; renderSlide(); }
  $('carouselPrev').addEventListener('click', function () { goto(slide - 1); });
  $('carouselNext').addEventListener('click', function () { goto(slide + 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { goto(i); }); });
  function startCarousel() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(function () { goto(slide + 1); }, 5000);
  }
  startCarousel();

  /* ---------- Register form ---------- */
  var form = $('registerForm');
  var success = $('registerSuccess');
  function errEl(id) { return $(id); }

  function validate() {
    var name = $('fName').value.trim();
    var phone = $('fPhone').value.trim();
    var email = $('fEmail').value.trim();
    var course = $('fCourse').value;
    var errors = {};
    if (!name) errors.name = 'Մուտքագրեք ձեր անունը';
    if (!phone) errors.phone = 'Մուտքագրեք հեռախոսահամարը';
    else if (phone.replace(/\D/g, '').length < 6) errors.phone = 'Սխալ հեռախոսահամար';
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Սխալ էլ. փոստ';
    if (!course) errors.course = 'Ընտրեք դասընթաց';
    return { errors: errors, name: name, course: course };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ['errName', 'errPhone', 'errEmail', 'errCourse'].forEach(function (id) { errEl(id).textContent = ''; });
    var result = validate();
    var keys = Object.keys(result.errors);
    if (keys.length) {
      if (result.errors.name) errEl('errName').textContent = result.errors.name;
      if (result.errors.phone) errEl('errPhone').textContent = result.errors.phone;
      if (result.errors.email) errEl('errEmail').textContent = result.errors.email;
      if (result.errors.course) errEl('errCourse').textContent = result.errors.course;
      return;
    }
    $('successName').textContent = result.name;
    $('successCourse').textContent = COURSE_LABELS[result.course] || result.course;
    form.hidden = true;
    success.hidden = false;
    scrollToId('register');
  });

  $('resetForm').addEventListener('click', function () {
    form.reset();
    form.hidden = false;
    success.hidden = true;
  });

})();
