/* ===== Mobile Republic — Universal Multi-Page Engine ===== */
(function () {
  'use strict';

  var TG_USER = 'Mobilerepublic_menager';
  var LS_KEY = 'mr_lang';

  /* ---------- Переводы по умолчанию (для главной страницы Active Sport) ---------- */
  var DEFAULT_I18N = {
    ru: {
      meta_title: 'Смарт-часы Mobile Republic Active Sport — 650 000 сум',
      tg_msg: 'Здравствуйте! Хочу заказать часы Active Sport (650 000 сум)',
      order_short: 'Заказать',
      badge: 'ХИТ ПРОДАЖ • БЕСПЛАТНАЯ ДОСТАВКА',
      h1: 'Смарт-часы Mobile Republic Active Sport',
      sub: 'Яркий дисплей • Звонки с запястья • Уведомления из Telegram и Instagram • До 7 дней без подзарядки • Бонус: 3 сменных ремешка',
      old_price: '735 000 сум',
      new_price: '650 000 сум',
      save: '−85 000 сум',
      cta_hero: 'Заказать в Telegram',
      cta_uzum: 'Купить в рассрочку на Uzum Market',
      cta_note: 'Без предоплаты • Оплата при получении • Бесплатная доставка по всему Узбекистану',

      trust_title: 'Покупаете без риска',
      t1_title: 'Бесплатная доставка по Узбекистану',
      t1_text: 'По Ташкенту — курьером за 2 часа, в регионы — через BTS Express за 1–2 дня.',
      t2_title: 'Оплата при получении',
      t2_text: 'Сначала открываете и проверяете часы при курьере, затем оплачиваете наличными или картой (Click / Payme).',
      t3_title: 'Гарантия 14 дней',
      t3_text: 'Быстрый обмен на новые часы при обнаружении заводского брака.',

      video_title: 'Живой видеообзор',
      video_sub: 'Посмотрите, как часы выглядят на руке',
      sound_on: 'Включить звук',
      sound_off: 'Выключить звук',
      b1_title: 'Чёткий безрамочный экран',
      b1_text: 'Всё отлично видно даже под ярким солнцем.',
      b2_title: 'Звонки и уведомления на руке',
      b2_text: 'Принимайте звонки и читайте Telegram и Instagram, не доставая телефон.',
      b3_title: '5–7 дней без подзарядки',
      b3_text: 'Удобная магнитная зарядка — просто поднесите кабель.',
      b4_title: 'Влагозащита IP67',
      b4_text: 'Надёжный корпус не боится пота, дождя и брызг на тренировке.',

      gallery_title: 'Реальные фото',
      gallery_sub: 'Без фильтров — нажмите, чтобы увеличить',
      kit_title: 'Что в комплекте',
      kit1: 'Часы Active Sport',
      kit2: '3 сменных ремешка — бонус',
      kit3: 'Магнитная зарядка',
      kit4: 'Коробка и инструкция',
      cta_kit: 'Заказать Active Sport за 650 000 сум',

      steps_title: 'Как заказать',
      s1: 'Нажимаете кнопку заказа',
      s1_text: 'Откроется чат с менеджером в Telegram',
      s2: 'Подтверждаете адрес в Telegram',
      s2_text: 'Менеджер ответит за пару минут',
      s3: 'Получаете бесплатно и оплачиваете при проверке',
      s3_text: 'Сначала проверка — потом оплата',

      faq_title: 'Частые вопросы',
      q1: 'Подойдут ли часы к iPhone и Android?',
      a1: 'Да. Часы подключаются по Bluetooth к iPhone и Android через бесплатное приложение — настройка занимает пару минут.',
      q2: 'Точно без предоплаты?',
      a2: 'Да, никакой предоплаты. Вы платите только при получении, после того как проверите часы: наличными, картой или через Click / Payme.',
      q3: 'Доставка правда бесплатная по всему Узбекистану?',
      a3: 'Да, вы платите только за часы. По Ташкенту привезёт курьер за 2 часа, в любой регион — BTS Express за 1–2 дня.',
      q4: 'Есть ли в меню русский и английский язык?',
      a4: 'Да, меню часов доступно на русском и английском — язык переключается в настройках.',
      cta_faq: 'Оформить заказ в Telegram',

      bar_delivery: 'Доставка 0 сум',
      bar_cta: 'Заказать в TG',
      footer: '© 2026 Mobile Republic • Ташкент',
      ph: 'Загрузите <b>{file}</b> в папку сайта'
    },

    uz: {
      meta_title: 'Mobile Republic Active Sport smart-soati — 650 000 so‘m',
      tg_msg: 'Assalomu alaykum! Active Sport soatini buyurtma qilmoqchiman (650 000 so\'m)',
      order_short: 'Buyurtma',
      badge: 'XIT SAVDO • BEPUL YETKAZIB BERISH',
      h1: 'Mobile Republic Active Sport smart-soati',
      sub: 'Yorqin displey • Qo‘ng‘iroqlar • Telegram va Instagram xabarlari • 7 kungacha quvvat • Bonus: 3 ta almashtiriladigan kamar',
      old_price: '735 000 so‘m',
      new_price: '650 000 so‘m',
      save: '−85 000 so‘m',
      cta_hero: 'Telegram orqali buyurtma berish',
      cta_uzum: 'Uzum Market’da bo‘lib to‘lashga olish',
      cta_note: 'Oldindan to‘lovsiz • Qabul qilganda to‘lov • O‘zbekiston bo‘ylab bepul yetkazib berish',

      trust_title: 'Xavfsiz xarid qiling',
      t1_title: 'O‘zbekiston bo‘ylab bepul yetkazib berish',
      t1_text: 'Toshkent bo‘ylab — kuryer orqali 2 soatda, viloyatlarga — BTS Express orqali 1–2 kunda.',
      t2_title: 'Qabul qilganda to‘lov',
      t2_text: 'Avval soatni kuryer oldida ochib tekshirasiz, keyin naqd yoki karta orqali (Click / Payme) to‘laysiz.',
      t3_title: '14 kunlik kafolat',
      t3_text: 'Zavod nuqsoni aniqlansa, tezda yangisiga almashtirib beramiz.',

      video_title: 'Jonli videosharh',
      video_sub: 'Soat qo‘lda qanday ko‘rinishini tomosha qiling',
      sound_on: 'Ovozni yoqish',
      sound_off: 'Ovozni o‘chirish',
      b1_title: 'Ramkasiz yorqin ekran',
      b1_text: 'Hatto yorqin quyosh ostida ham hammasi aniq ko‘rinadi.',
      b2_title: 'Qo‘ng‘iroq va xabarlar qo‘lingizda',
      b2_text: 'Telefonni olmasdan qo‘ng‘iroqlarni qabul qiling, Telegram va Instagram xabarlarini o‘qing.',
      b3_title: '5–7 kungacha quvvat',
      b3_text: 'Qulay magnitli quvvatlagich — kabelni yaqinlashtirsangiz kifoya.',
      b4_title: 'IP67 suvdan himoya',
      b4_text: 'Mustahkam korpus mashg‘ulotdagi ter, yomg‘ir va suv sachrashidan qo‘rqmaydi.',

      gallery_title: 'Haqiqiy suratlar',
      gallery_sub: 'Filtrlarsiz — kattalashtirish uchun bosing',
      kit_title: 'To‘plamda nimalar bor',
      kit1: 'Active Sport soati',
      kit2: '3 ta almashtiriladigan kamar — bonus',
      kit3: 'Magnitli quvvatlagich',
      kit4: 'Quti va yo‘riqnoma',
      cta_kit: 'Active Sport ni 650 000 so‘mga buyurtma qilish',

      steps_title: 'Qanday buyurtma qilinadi',
      s1: 'Buyurtma tugmasini bosasiz',
      s1_text: 'Telegramda menejer bilan chat ochiladi',
      s2: 'Telegramda manzilni tasdiqlaysiz',
      s2_text: 'Menejer bir necha daqiqada javob beradi',
      s3: 'Bepul qabul qilib, tekshirgach to‘laysiz',
      s3_text: 'Avval tekshiruv — keyin to‘lov',

      faq_title: 'Ko‘p beriladigan savollar',
      q1: 'Soat iPhone va Android bilan ishlaydimi?',
      a1: 'Ha. Soat iPhone va Android smartfonlarga bepul ilova orqali Bluetooth bilan ulanadi — sozlash bir necha daqiqa oladi.',
      q2: 'Oldindan to‘lov haqiqatan ham yo‘qmi?',
      a2: 'Ha, hech qanday oldindan to‘lov yo‘q. Faqat qabul qilganda, soatni tekshirib bo‘lgach to‘laysiz: naqd, karta yoki Click / Payme orqali.',
      q3: 'Yetkazib berish rostdan ham butun O‘zbekiston bo‘ylab bepulmi?',
      a3: 'Ha, siz faqat soat uchun to‘laysiz. Toshkent bo‘ylab kuryer 2 soatda yetkazadi, istalgan viloyatga — BTS Express orqali 1–2 kunda.',
      q4: 'Menyuda rus va ingliz tillari bormi?',
      a4: 'Ha, soat menyusi rus va ingliz tillarida mavjud — tilni sozlamalarda almashtirish mumkin.',
      cta_faq: 'Telegramda buyurtma rasmiylashtirish',

      bar_delivery: 'Yetkazib berish 0 so‘m',
      bar_cta: 'TG da buyurtma',
      footer: '© 2026 Mobile Republic • Toshkent',
      ph: '<b>{file}</b> faylini sayt papkasiga yuklang'
    }
  };

  var CFG = window.PAGE_CONFIG || {
    model: 'activesport',
    price: 650000,
    uzumUrl: 'https://uzum.uz',
    hasColorPicker: false,
    i18n: DEFAULT_I18N
  };

  var I18N = CFG.i18n || DEFAULT_I18N;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var lang = 'ru';
  var selectedColor = 'gray';
  try { lang = localStorage.getItem(LS_KEY) || 'ru'; } catch (e) {}
  if (!I18N[lang]) lang = 'ru';

  function t(key) { return (I18N[lang] && I18N[lang][key]) || (I18N.ru && I18N.ru[key]) || ''; }

  /* ---------- Ссылки на Telegram (с учётом языка и цвета для ChatPlace) ---------- */
  function buildTgMessage() {
    if (CFG.hasColorPicker && CFG.colors && CFG.colors[selectedColor]) {
      var colorLabel = CFG.colors[selectedColor][lang] || CFG.colors[selectedColor].ru;
      var tpl = t('tg_msg_tpl') || t('tg_msg');
      return tpl.replace('{color}', colorLabel);
    }
    return t('tg_msg');
  }

  function tgUrl() {
    return 'https://t.me/' + TG_USER + '?text=' + encodeURIComponent(buildTgMessage());
  }

  function updateOrderLinks() {
    var url = tgUrl();
    $$('[data-order]').forEach(function (a) { a.setAttribute('href', url); });
    if (CFG.uzumUrl) {
      $$('[data-uzum]').forEach(function (a) { a.setAttribute('href', CFG.uzumUrl); });
    }
  }

  /* ---------- Выбор цвета (для TitanSport) ---------- */
  function applyColor(nextColor) {
    if (!CFG.hasColorPicker || !CFG.colors || !CFG.colors[nextColor]) return;
    selectedColor = nextColor;
    var info = CFG.colors[selectedColor];

    var btnGray = $('#btnColorGray');
    var btnBlack = $('#btnColorBlack');
    if (btnGray && btnBlack) {
      btnGray.style.borderColor = selectedColor === 'gray' ? '#22c55e' : '#27272a';
      btnGray.style.color = selectedColor === 'gray' ? '#ffffff' : '#a1a1aa';
      btnBlack.style.borderColor = selectedColor === 'black' ? '#22c55e' : '#27272a';
      btnBlack.style.color = selectedColor === 'black' ? '#ffffff' : '#a1a1aa';
    }

    var heroImg = $('#heroWatchImg');
    if (heroImg && info.img) {
      var box = heroImg.closest('.media-box');
      if (box) {
        box.classList.remove('is-missing');
        var oldPh = $('.media-ph', box);
        if (oldPh) oldPh.remove();
      }
      heroImg.setAttribute('data-media', info.img);
      heroImg.src = info.img;
    }

    updateOrderLinks();
  }

  if (CFG.hasColorPicker) {
    var bG = $('#btnColorGray'), bB = $('#btnColorBlack');
    if (bG) bG.addEventListener('click', function () { applyColor('gray'); });
    if (bB) bB.addEventListener('click', function () { applyColor('black'); });
  }

  /* ---------- Применение языка ---------- */
  function applyLang(next) {
    lang = I18N[next] ? next : 'ru';
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}

    document.documentElement.lang = lang === 'uz' ? 'uz-Latn' : 'ru';
    document.title = t('meta_title');

    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    $$('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.media-ph').forEach(function (ph) { ph.querySelector('span').innerHTML = phText(ph.getAttribute('data-file')); });

    updateSoundLabel();
    updateOrderLinks();
    $$('.faq-item.is-open .faq-a').forEach(function (a) { a.style.maxHeight = a.scrollHeight + 'px'; });
  }

  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ---------- Трекинг кликов (Telegram = Lead, Uzum = InitiateCheckout) ---------- */
  document.addEventListener('click', function (e) {
    var tgBtn = e.target.closest && e.target.closest('[data-order]');
    if (tgBtn) {
      tgBtn.setAttribute('href', tgUrl());
      if (typeof fbq === 'function') {
        fbq('track', 'Lead', {
          content_name: CFG.model + (CFG.hasColorPicker ? '_' + selectedColor : '') + '_' + lang,
          value: CFG.price || 650000,
          currency: 'UZS'
        });
      }
      return;
    }

    var uzumBtn = e.target.closest && e.target.closest('[data-uzum]');
    if (uzumBtn && typeof fbq === 'function') {
      fbq('track', 'InitiateCheckout', {
        content_name: CFG.model + '_uzum_' + lang,
        value: CFG.price || 650000,
        currency: 'UZS'
      });
    }
  });

  /* ---------- Плейсхолдеры для отсутствующих медиа ---------- */
  function phText(file) {
    var safe = String(file).replace(/[&<>"]/g, '');
    return t('ph').replace('{file}', safe);
  }
  function showPlaceholder(el) {
    var file = el.getAttribute('data-media');
    if (file === 'logo') { var logo = el.closest('.logo'); if (logo) logo.classList.add('no-img'); return; }
    var box = el.closest('.media-box');
    if (!box || box.classList.contains('is-missing')) return;
    box.classList.add('is-missing');
    var ph = document.createElement('div');
    ph.className = 'media-ph';
    ph.setAttribute('data-file', file);
    ph.innerHTML =
      '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>' +
      '<span>' + phText(file) + '</span>';
    box.appendChild(ph);
  }

  $$('img[data-media]').forEach(function (img) {
    img.addEventListener('error', function () { showPlaceholder(img); });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) showPlaceholder(img);
  });

  /* ---------- Видео + звук ---------- */
  var video = $('#promoVideo');
  var soundBtn = $('#soundBtn');

  function updateSoundLabel() {
    if (!soundBtn || !video) return;
    var on = !video.muted;
    soundBtn.classList.toggle('is-on', on);
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.querySelector('span').textContent = on ? t('sound_off') : t('sound_on');
  }

  if (video) {
    video.addEventListener('error', function () { showPlaceholder(video); });
    if (video.error || video.networkState === 3) showPlaceholder(video);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
          else video.pause();
        });
      }, { threshold: 0.25 }).observe(video);
    }

    soundBtn.addEventListener('click', function () {
      video.muted = !video.muted;
      if (!video.muted) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      updateSoundLabel();
    });
    video.addEventListener('click', function () { soundBtn.click(); });
  }

  /* ---------- Галерея: свайп + точки ---------- */
  var track = $('#galleryTrack');
  var dotsWrap = $('#galleryDots');
  var slides = $$('.slide', track);

  slides.forEach(function (s, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'dot' + (i === 0 ? ' is-active' : '');
    d.setAttribute('aria-label', String(i + 1));
    d.addEventListener('click', function () {
      track.scrollTo({ left: s.offsetLeft - track.offsetLeft - 16, behavior: 'smooth' });
    });
    dotsWrap.appendChild(d);
  });
  var dots = $$('.dot', dotsWrap);

  function activeIndex() {
    var center = track.scrollLeft + track.clientWidth / 2;
    var best = 0, bestDist = Infinity;
    slides.forEach(function (s, i) {
      var c = s.offsetLeft - track.offsetLeft + s.offsetWidth / 2;
      var d = Math.abs(c - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  }
  var raf;
  track.addEventListener('scroll', function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var idx = activeIndex();
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
    });
  }, { passive: true });

  /* ---------- Lightbox ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCounter = $('#lbCounter');
  var lbList = [], lbIndex = 0;

  function availablePhotos() {
    return slides.filter(function (s) { return !s.classList.contains('is-missing'); })
                 .map(function (s) { return s.querySelector('img'); });
  }
  function renderLb() {
    var img = lbList[lbIndex];
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCounter.textContent = (lbIndex + 1) + ' / ' + lbList.length;
  }
  function openLb(img) {
    lbList = availablePhotos();
    lbIndex = Math.max(0, lbList.indexOf(img));
    if (!lbList.length) return;
    lb.classList.toggle('single', lbList.length < 2);
    renderLb();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }
  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }
  function stepLb(dir) {
    if (lbList.length < 2) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    renderLb();
  }

  slides.forEach(function (s) {
    s.addEventListener('click', function () {
      if (s.classList.contains('is-missing')) return;
      openLb(s.querySelector('img'));
    });
  });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function (e) { e.stopPropagation(); stepLb(-1); });
  $('#lbNext').addEventListener('click', function (e) { e.stopPropagation(); stepLb(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'ArrowRight') stepLb(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) stepLb(dx < 0 ? 1 : -1);
    tx = null;
  });

  /* ---------- FAQ аккордеон ---------- */
  $$('.faq-item').forEach(function (item) {
    var q = $('.faq-q', item), a = $('.faq-a', item);
    q.addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      $$('.faq-item.is-open').forEach(function (o) {
        if (o !== item) {
          o.classList.remove('is-open');
          $('.faq-q', o).setAttribute('aria-expanded', 'false');
          $('.faq-a', o).style.maxHeight = '0px';
        }
      });
      item.classList.toggle('is-open', open);
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
    });
  });

  /* ---------- Sticky bottom bar ---------- */
  var bar = $('#bottomBar'), hero = $('#hero');
  var barLink = $('a', bar);
  function setBar(show) {
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
    barLink.setAttribute('tabindex', show ? '0' : '-1');
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      setBar(!entries[0].isIntersecting);
    }, { rootMargin: '-60px 0px 0px 0px' }).observe(hero);
  } else {
    window.addEventListener('scroll', function () {
      setBar(window.scrollY > hero.offsetTop + hero.offsetHeight - 60);
    }, { passive: true });
  }

  /* ---------- Старт ---------- */
  applyLang(lang);
})();
