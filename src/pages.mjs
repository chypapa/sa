import { photoGrades } from './photo-grade.mjs';
// Шаблоны страниц
import {
  site, docs, heroSlides, facts, pillars, categories, products, featuredProducts,
  services, articles, partner,
} from './data.mjs';
import {
  esc, typo, pad, fmtDate, fmtDateLong, icon, sprite, helix, roll, lm, media, localMedia,
  header, footer, productBadge, productCard, serviceRow, articlePhoto, articleCard, contactSection, crumbs, pageHead,
  preloader,
} from './components.mjs';

// Версия ресурсов: браузер не будет показывать устаревшие CSS/JS после пересборки
const V = Date.now().toString(36);

const plural = (n, one, few, many) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
};

export function layout({ title, description = site.description, headerMode = 'solid', active = '', body }) {
  return `<!doctype html>
<html lang="ru" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>AGENE Laboratories</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="AGENE Laboratories">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.url}assets/img/lab-microscope-1280.jpg">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/css/style-v5.css?v=${V}">
<link rel="stylesheet" href="assets/css/design-system-v5.css?v=${V}">
<script>document.documentElement.className='js';</script>
</head>
<body data-header="${headerMode}">
<span id="top"></span>
${sprite(photoGrades(body))}
<a class="skip-link" href="#main">Перейти к содержанию</a>
${preloader()}
${header(active)}
<main id="main">
${body}
</main>
${footer(docs)}
<script src="assets/js/main-v5.js?v=${V}" defer></script>
</body>
</html>
`;
}

const sectionHead = ({ eyebrow, title, lead, leadBelow = false, link, titleTag = 'h2' }) => `<header class="section-head">
  <div class="section-head__title">
    <${titleTag} class="h2" data-reveal style="--d:60ms">${typo(title)}</${titleTag}>
    ${lead && leadBelow ? `<p class="section-head__text" data-reveal style="--d:120ms">${typo(lead)}</p>` : ''}
  </div>
  <div class="section-head__aside">
    ${lead && !leadBelow ? `<p class="section-head__text" data-reveal style="--d:120ms">${typo(lead)}</p>` : ''}
    ${link ? `<a class="link-arrow${['service_catalog.html', 'catalog_products.html'].includes(link.href) ? ' btn-ghost' : ''}" href="${link.href}" data-reveal style="--d:180ms">${roll(link.label)}${icon('arrow-right')}</a>` : ''}
  </div>
</header>`;

// Слайдер-«шторка»: шаги с прогрессом и кнопка паузы
function sliderNav(captions, { label }) {
  const steps = captions
    .map(
      (c, i) => `<li><button class="hero__step" type="button" data-goto="${i}" aria-label="${esc(label)} ${i + 1} из ${captions.length}: ${esc(c)}"${i === 0 ? ' aria-current="true"' : ''}>
        <span class="hero__step-text"><span class="hero__step-num">${pad(i + 1)}</span>${typo(c)}</span>
        <span class="hero__bar"><i></i></span>
      </button></li>`,
    )
    .join('');
  return `<div class="hero__nav">
    <div class="container">
      <p class="hero__caption" aria-hidden="true"><span class="mono" data-caption-num>01</span><span data-caption-text>${typo(captions[0])}</span></p>
      <div class="hero__steps">
        <ol style="--n:${captions.length}">${steps}</ol>
        <button class="hero__pause" type="button" aria-pressed="false" aria-label="Остановить автоматическую смену" data-pause>${icon('pause', 'icon-pause')}${icon('play', 'icon-play')}</button>
      </div>
    </div>
  </div>`;
}

// ---------------------------------------------------------------------------
// Главная
// ---------------------------------------------------------------------------
export function indexPage({ manifest }) {
  const slides = heroSlides
    .map(
      (s, i) => `<figure class="hero__slide${i === 0 ? ' is-active' : ''}" data-slide data-caption="${esc(s.caption)}">
        ${localMedia(manifest, s.img, { alt: s.alt, pos: s.pos, eager: i === 0, lazy: false, portraitMobile: s.portrait, dark: true })}
      </figure>`,
    )
    .join('');

  const hero = `<section class="hero">
  <div class="hero__frame" data-wipe-slider data-hold="4200">
    <div class="hero__slides">${slides}</div>
    <div class="hero__tint" aria-hidden="true"></div>
    <div class="hero__shade" aria-hidden="true"></div>
    <div class="hero__content container">
      <p class="hero__brand" data-reveal>Эйджин</p>
      <h1 class="h1 hero__title" data-reveal style="--d:80ms">Реагенты и оборудование <span class="hero__purpose">для молекулярной диагностики</span></h1>
      <p class="hero__subtitle" data-reveal style="--d:160ms">${typo('Производим тест-системы и амплификаторы. Секвенируем ДНК и анализируем данные.')}</p>
      <div class="hero__actions" data-reveal style="--d:240ms">
        <a class="link-arrow link-arrow--light hero__link button-white" href="catalog_products.html">${roll('В каталог изделий')}${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</section>`;

  const factsHtml = `<section class="facts" aria-label="Коротко о компании">
  <div class="container facts__grid">${facts
    .map((f, i) => `<div class="fact" data-reveal style="--d:${i * 80}ms"><span class="fact__key">${f.key}</span><p class="fact__text">${typo(f.text)}</p></div>`)
    .join('')}</div>
</section>`;

  // Six shared cards; former SVG animation is archived in docs/lines-animation.md.
  const about = `<section class="section about" id="about">
  <div class="container">
    <div class="about-layout">
      <header class="about-heading">
        <h2 class="h2">Помогаем вам стать<br class="about-break"> лидерами в вашей области</h2>
        <p class="about-heading__lead">Создаём и производим решения для молекулярной диагностики и геномных исследований в России — от эталонных образцов ДНК и реагентов до полного сопровождения проектов.</p>
      </header>
      <ol class="about-cards">
        <li class="about-card"><h3 class="h3">Партнёрство с передовым научным институтом</h3><p>Исследования и разработки ведутся совместно с РНИМУ им. Н. И. Пирогова — одним из старейших медицинских вузов Москвы.</p></li>
        <li class="about-card"><h3 class="h3">Собственные стандарты</h3><p>Мы разработали первые российские стандартные образцы генома человека и фрагмента митохондриальной ДНК — ГСО 12688-2024 и ГСО 12977-2025.</p></li>
        <li class="about-card"><h3 class="h3">Контроль качества</h3><p>Производство ведётся под надзором собственной лаборатории контроля качества.</p></li>
        <li class="about-card"><h3 class="h3">Индивидуальная работа</h3><p>Мы проанализируем ваш запрос и предложим оптимальную модель сотрудничества, гибко помогая каждому клиенту.</p></li>
      </ol>
    </div>
  </div>
</section>`;

  const featured = featuredProducts.slice(0, 3).map((slug) => products.find((p) => p.slug === slug));
  const productsHtml = `<section class="section" id="products">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Каталог изделий',
      title: 'Материалы для работы с ДНК',
      link: { href: 'catalog_products.html', label: 'Весь каталог' },
    })}
    <div class="product-grid home-rail">${featured.map((p, i) => productCard(p, { delay: i * 80 })).join('')}</div>
  </div>
</section>`;

  const support = `<section class="section--tight support">
  <div class="container">
    <div class="support__panel" data-reveal>
      <div class="support__media">${localMedia(manifest, 'support-specialist', { alt: 'Специалист лаборатории работает с пипеткой', sizes: '(max-width: 1100px) 92vw, 48vw' })}</div>
      <div class="support__text">
        <h2 class="h2">${typo('Оперативная поддержка квалифицированных специалистов')}</h2>
        <p class="lead">${typo('Быстрое решение любых задач без потери качества. Свяжитесь с нами — мы поможем подобрать решения для ваших задач и ответим на интересующие вас вопросы.')}</p>
        ${lm({ href: '#contacts', label: 'Написать нам', variant: 'light', iconName: 'arrow-right' })}
        <div class="support__footer">
          <p class="support__alt">Или свяжитесь с нами другими способами:</p>
          <ul class="support__contacts">
            <li><a href="${site.phoneHref}">${icon('phone')}${roll(site.phone)}</a></li>
            <li><a href="mailto:${site.email}">${icon('mail')}${roll(site.email)}</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;

  const servicesHtml = `<section class="section" id="services">
  <div class="container">
    <div class="services-banner" data-reveal>
      <img class="services-banner__bg" src="assets/img/svc-equipment-1280.jpg" alt="" loading="lazy" decoding="async">
      <div class="services-banner__content">
        <h2 class="h2">${typo('Полный цикл генетических исследований')}</h2>
        <p class="lead">${typo('Проводим генетические исследования от получения образца до интерпретации результатов. Для анализа генома используем секвенирование нового поколения (NGS).')}</p>
        <a class="lm services-banner__cta button-white" href="service_catalog.html"><span class="lm__metal" aria-hidden="true"></span><span class="lm__face" aria-hidden="true"></span><span class="lm__label">${roll('Перейти в каталог услуг')}${icon('arrow-right')}</span></a>
      </div>
    </div>
  </div>
</section>`;

  const articlesHtml = `<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: 'Научная деятельность',
      title: 'Публикации и исследования',
      link: { href: 'articles.html', label: 'Все публикации' },
    })}
    <div class="article-grid home-rail">${articles.slice(0, 3).map(articleCard).join('')}</div>
  </div>
</section>`;

  return layout({
    title: 'Эйджин — реагенты, ПЦР-оборудование и секвенирование ДНК',
    description: 'Эйджин (AGENE Laboratories) разрабатывает и производит реагенты, тест-системы и амплификаторы для молекулярной диагностики. Секвенирование генома и экзома, биоинформатический анализ.',
    headerMode: 'overlay',
    body: [hero, about, productsHtml, support, servicesHtml, articlesHtml, contactSection()].join('\n'),
  });
}

// ---------------------------------------------------------------------------
// Каталог изделий
// ---------------------------------------------------------------------------
export function catalogPage() {
  const count = (key) => products.filter((p) => p.cat === key).length;
  const filters = `<div class="filters" role="group" aria-label="Категории изделий" data-filters>
    <button class="filter" type="button" data-filter="all" aria-pressed="true">Все <span class="filter__count">${products.length}</span></button>
    ${categories
      .map((c) => `<button class="filter" type="button" data-filter="${c.key}" aria-pressed="false">${c.label} <span class="filter__count">${count(c.key)}</span></button>`)
      .join('')}
  </div>`;

  const body = `${pageHead({
    items: [{ href: 'index.html', label: 'Главная' }, { label: 'Каталог изделий' }],
    products: true,
    title: 'Материалы для работы с ДНК',
    lead: 'В каталоге собраны амплификаторы для ПЦР, тест-системы, наборы реагентов и стандартные образцы ДНК. В карточках указаны назначение и характеристики каждого изделия.',
  })}
<section class="section--tight" style="padding-top:0">
  <div class="container">
    ${filters}
    <p class="sr-only" role="status" aria-live="polite" data-filter-status></p>
    <div class="product-grid" data-product-grid>${products.map((p, i) => productCard(p, { withText: true, delay: (i % 3) * 80 })).join('')}</div>
  </div>
</section>
${contactSection()}`;

  return layout({
    title: 'Каталог изделий — AGENE Laboratories',
    description: 'Портативные амплификаторы РОСТ, тест-системы, наборы реагентов для выявления мутаций и подготовки библиотек ДНК, стандартные образцы ДНК человека (ГСО).',
    active: 'products',
    body,
  });
}

// ---------------------------------------------------------------------------
// Каталог услуг
// ---------------------------------------------------------------------------
export function servicesPage() {
  const body = `<section class="page-head page-head--services">
  <div class="container">
    <div class="page-head__grid">
      <div class="page-head__title">
        <h1 class="h1">${typo('Мы выполняем полный цикл генетических исследований')}</h1>
      </div>
      <div class="section-head__aside">
        <p class="lead">${typo('Секвенируем геномы и экзомы человека, а также геномы микроорганизмов на платформе MGI. Передаём данные и отчёт о качестве. По запросу проводим биоинформатический анализ.')}</p>
      </div>
    </div>
  </div>
</section>
<section class="section" id="process">
  <div class="container">
    <div class="about-layout">
      <header class="about-heading">
        <h2 class="h2">Как мы работаем</h2>
        <p class="about-heading__lead">${typo('Ведём проект от приёма образца до передачи готовых данных и отчёта контроля качества — на платформе MGI, в сроки от 20 рабочих дней.')}</p>
      </header>
      <ol class="about-cards" aria-label="Этапы работы">
        <li class="about-card"><h3 class="h3">Приём образца</h3><p>${typo('Принимаем биоматериал или выделенную ДНК, проверяем концентрацию и чистоту перед стартом.')}</p></li>
        <li class="about-card"><h3 class="h3">Подготовка библиотек</h3><p>${typo('Формируем библиотеки ДНК с пошаговым контролем качества на каждом этапе пробоподготовки.')}</p></li>
        <li class="about-card"><h3 class="h3">Секвенирование NGS</h3><p>${typo('Выполняем прочтения на платформе MGI с заданными метриками глубины и полноты покрытия.')}</p></li>
        <li class="about-card"><h3 class="h3">Биоинформатика и отчёт</h3><p>${typo('Передаём файлы FASTQ, VCF и QC-отчёт; выравнивание и аннотацию вариантов делаем по согласованию.')}</p></li>
      </ol>
    </div>
  </div>
</section>
<section class="section" id="services-table">
  <div class="container">
    <div class="svc-table">
      <div class="svc-head" aria-hidden="true"><span></span><span>Услуга</span><span>Параметры</span><span>Срок</span><span>Биоматериал</span><span></span></div>
      ${services.map(serviceRow).join('')}
    </div>
  </div>
</section>
<section class="section--tight">
  <div class="container">
    <div class="cta-strip" data-reveal>
      <div class="cta-strip__text">
        <h2 class="h3">${typo('Не нашли нужную услугу?')}</h2>
        <p>${typo('Опишите задачу и тип образцов. Поможем выбрать метод исследования и рассчитаем стоимость.')}</p>
      </div>
      ${lm({ href: '#contacts', label: 'Задать вопрос', iconName: 'arrow-down' })}
    </div>
  </div>
</section>
${contactSection()}`;

  return layout({
    title: 'Каталог услуг — AGENE Laboratories',
    description: 'Секвенирование полного генома (WGS), экзома (WES), геномов прокариот de novo, секвенирование по Сэнгеру, HLA-типирование и биоинформатический анализ.',
    active: 'services',
    body,
  });
}

// ---------------------------------------------------------------------------
// Научная деятельность
// ---------------------------------------------------------------------------
export function articlesPage({ manifest }) {
  const slides = articles
    .map(
      (a, i) => `<article class="article-hero__slide${i === 0 ? ' is-active' : ''}" data-slide data-href="${a.url}" data-caption="${esc(fmtDate(a.date))}">
      ${articlePhoto(a, i === 0)}
      <div class="article-hero__content container">
        
        <h1 class="article-hero__title">${typo(a.title)}</h1>
        <p class="article-hero__excerpt">${typo(a.excerpt)}</p>
      </div>
    </article>`,
    )
    .join('');

  const hero = `<section class="article-hero" aria-label="Новые публикации">
  <div class="article-hero__frame" data-wipe-slider data-hold="7000" data-hover-pause>
    <div class="hero__slides">${slides}</div>
    <div class="article-hero__cta container">
      ${lm({ href: articles[0].url, label: 'Читать статью на сайте', variant: 'light', cls: 'button-white', iconName: 'arrow-up-right', attrs: 'target="_blank" rel="noopener" data-slide-link' })}
    </div>
  </div>
</section>`;

  const partnerHtml = `<section class="section section--white">
  <div class="container partner">
    <div class="partner__media" data-reveal>${localMedia(manifest, 'rnimu-building', { alt: 'Главный корпус РНИМУ им. Н. И. Пирогова', sizes: '(max-width: 1100px) 92vw, 58vw' })}</div>
    <div class="partner__text">
      <h2 class="partner__title" data-reveal style="--d:60ms">${typo(partner.title)}</h2>
      <p class="lead" data-reveal style="--d:120ms">${typo(partner.text)}</p>
      <a class="lm partner__link" href="https://rsmu.ru/" target="_blank" rel="noopener" data-reveal style="--d:180ms">${roll('Сайт университета')}${icon('arrow-up-right')}<span class="sr-only">(откроется в новой вкладке)</span></a>
    </div>
  </div>
</section>`;

  const all = `<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Публикации', title: 'Все публикации' })}
    <div class="article-grid">${articles.map(articleCard).join('')}</div>
  </div>
</section>`;

  return layout({
    title: 'Научная деятельность — AGENE Laboratories',
    description: 'Научные исследования и разработки в партнёрстве с РНИМУ им. Н. И. Пирогова. Публикации в журнале «Вестник РГМУ».',
    headerMode: 'overlay',
    active: 'articles',
    body: [hero, partnerHtml, all, contactSection()].join('\n'),
  });
}

// ---------------------------------------------------------------------------
// Страница изделия
// ---------------------------------------------------------------------------
const block = (title, inner) => `<div class="detail__block" data-reveal><h2>${title}</h2>${inner}</div>`;
const specsList = (rows) =>
  `<dl class="specs">${rows.map(([k, v]) => `<div class="specs__row"><dt>${typo(k)}</dt><dd>${typo(v)}</dd></div>`).join('')}</dl>`;

export function productPage(p) {
  const cat = categories.find((c) => c.key === p.cat);
  const related = [...products.filter((x) => x.slug !== p.slug && x.cat === p.cat), ...products.filter((x) => x.cat !== p.cat)].slice(0, 3);
  const regBadge = p.reg
    ? p.regHref
      ? `<a class="badge badge--reg" href="${p.regHref}">${p.reg}</a>`
      : ``
    : '';
  const statusBadge = p.status ? `<span class="badge badge--pending">${p.status}</span>` : '';

  const body = `<section class="section detail-page">
  <div class="container">
    <a class="detail-back" href="catalog_products.html" data-back>${icon('arrow-right')}${roll('Назад')}</a>
    <div class="detail">
      <div class="detail__media" data-reveal>
        ${media({ src: p.image, alt: p.name, tones: p.tones, eager: true })}
      </div>
      <div class="detail__info">
        <h1 class="detail__title" data-reveal style="--d:60ms">${typo(p.name)}</h1>
        ${statusBadge || regBadge ? `<div class="detail__badges" data-reveal style="--d:100ms">${statusBadge}${regBadge}</div>` : ''}
        <p class="lead" data-reveal style="--d:120ms">${typo(p.lead || p.short)}</p>
        ${p.purpose ? block('Назначение', `<ul>${p.purpose.map((x) => `<li>${typo(x)}</li>`).join('')}</ul>`) : ''}
        ${block('Описание', p.body.map((x) => `<p>${typo(x)}</p>`).join(''))}
        ${block('Область применения', `<p>${typo(p.application)}</p>`)}
        ${block('Характеристики', specsList(p.specs))}
        <div class="detail__price" data-reveal><span>Стоимость</span><strong>${typo(p.price)}</strong></div>
        <div class="detail__cta" data-reveal>
          ${lm({ href: '#contacts', label: 'Заказать', iconName: 'arrow-right' })}
          
        </div>
        
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Каталог', title: 'Другие изделия' })}
    <div class="product-grid home-rail">${related.map((r, i) => productCard(r, { delay: i * 80 })).join('')}</div>
  </div>
</section>
${contactSection({ subject: p.name, title: 'Заказать или задать вопрос', lead: 'Оставьте заявку — специалист свяжется с вами, уточнит задачу и условия поставки.' })}`;

  return layout({
    title: `${p.name} — AGENE Laboratories`,
    description: p.short,
    active: 'products',
    body,
  });
}

// ---------------------------------------------------------------------------
// Страница услуги
// ---------------------------------------------------------------------------
export function servicePage(s) {
  const others = services.filter((x) => x.slug !== s.slug);
  const body = `<section class="section detail-page">
  <div class="container">
    <a class="detail-back" href="service_catalog.html" data-back>${icon('arrow-right')}${roll('Назад')}</a>
    <div class="detail">
      <aside class="svc-visual" data-reveal>
        <h1 class="svc-visual__code">${typo(s.name).replace('Специализированные', 'Специа&shy;лизиро&shy;ванные')}</h1>
        <p class="service-code">${s.code}</p>
        <div class="keys">${s.key.map(([v, l]) => `<div class="key"><span class="key__value">${typo(v)}</span><span class="key__label">${typo(l)}</span></div>`).join('')}</div>
      </aside>
      <div class="detail__info">
        
        
        <p class="lead" data-reveal style="--d:120ms">${typo(s.short)}</p>
        ${block('Описание', s.body.map((x) => `<p>${typo(x)}</p>`).join(''))}
        ${s.sub ? block('Что мы делаем', `<ul>${s.sub.map(([t, d]) => `<li><strong>${typo(t)}.</strong> ${typo(d)}</li>`).join('')}</ul>`) : ''}
        ${block('Характеристики', specsList(s.details.filter(([, value]) => !s.key.some(([v, label]) => value === v || value === `${v} ${label}`))))}
        <div class="detail__price" data-reveal><span>Стоимость</span><strong>По запросу</strong></div>
        <div class="detail__cta detail__cta--service" data-reveal>
          ${lm({ href: '#contacts', label: 'Заказать услугу', iconName: 'arrow-right' })}
          
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section section--white">
  <div class="container">
    ${sectionHead({ eyebrow: 'Каталог услуг', title: 'Другие услуги' })}
    <div class="svc-table">${others.map((o) => serviceRow(o, services.indexOf(o))).join('')}</div>
  </div>
</section>
${contactSection({ subject: `${s.name} (${s.code})`, title: 'Заказать услугу', lead: 'Опишите задачу и количество образцов — мы рассчитаем сроки и стоимость.' })}`;

  return layout({
    title: `${s.name} (${s.code}) — AGENE Laboratories`,
    description: s.short,
    active: 'services',
    body,
  });
}

// ---------------------------------------------------------------------------
// Документы
// ---------------------------------------------------------------------------
export function docPage(d) {
  const body = `${pageHead({
    items: [{ href: 'index.html', label: 'Главная' }, { label: d.title }],
    title: d.title,
    lead: d.lead,
  })}
<section class="section--tight" style="padding-top:0">
  <div class="container">
    <div class="doc-viewer">${helix('helix--lg', { label: 'Документ загружается', hidden: false })}
      <iframe src="https://drive.google.com/file/d/${d.drive}/preview" title="${esc(d.title)}" loading="lazy" allow="autoplay"></iframe>
    </div>
    <div class="doc-actions">
      <a class="link-arrow" href="https://drive.google.com/file/d/${d.drive}/view" target="_blank" rel="noopener">${roll('Открыть документ в новой вкладке')}${icon('external')}</a>
      <span class="muted">${typo('Если документ не отображается, откройте его по ссылке.')}</span>
    </div>
  </div>
</section>
${contactSection()}`;
  return layout({ title: `${d.title} — AGENE Laboratories`, description: d.lead, body });
}

// ---------------------------------------------------------------------------
// Политика конфиденциальности
// ---------------------------------------------------------------------------
export function policyPage(policyText) {
  const lines = policyText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let title = '';
  let html = '';
  let list = [];
  let table = [];
  const flushList = () => {
    if (list.length) html += `<ul>${list.map((x) => `<li>${typo(esc(x))}</li>`).join('')}</ul>`;
    list = [];
  };
  const flushTable = () => {
    if (table.length) html += `<dl>${table.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${typo(esc(v))}</dd></div>`).join('')}</dl>`;
    table = [];
  };
  for (const line of lines) {
    if (line.startsWith('# ')) { title = line.slice(2); continue; }
    if (!line.startsWith('— ')) flushList();
    if (!line.startsWith('|')) flushTable();
    if (line.startsWith('## ')) html += `<h2>${typo(esc(line.slice(3)))}</h2>`;
    else if (line.startsWith('— ')) list.push(line.slice(2));
    else if (line.startsWith('|')) {
      const [, k, v] = line.split('|').map((x) => x.trim());
      table.push([k, v]);
    } else html += `<p>${typo(esc(line))}</p>`;
  }
  flushList();
  flushTable();

  const body = `${pageHead({
    items: [{ href: 'index.html', label: 'Главная' }, { label: 'Политика конфиденциальности' }],
    title,
    lead: 'Порядок обработки и защиты персональных данных посетителей сайта.',
  })}
<section class="section--tight" style="padding-top:0">
  <div class="container"><article class="policy">${html}</article></div>
</section>
${contactSection({ title: 'Вопросы об обработке данных', lead: 'Напишите нам — ответим на вопросы об обработке персональных данных и о нашей продукции.' })}`;
  return layout({
    title: 'Политика конфиденциальности — AGENE Laboratories',
    description: 'Политика ООО «Эйджин» в отношении обработки персональных данных.',
    body,
  });
}
