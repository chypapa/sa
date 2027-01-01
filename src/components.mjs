// HTML-компоненты сайта. Каждая функция возвращает строку разметки.
import { site, nav, categories } from './data.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Типограф: неразрывный пробел после коротких слов и перед тире, только в тексте (не в тегах)
const SHORT = '(?:[а-яё]{1,2}|для|без|над|под|при|про|или|что|как|его|её|их|№)';
const shortRe = new RegExp(`(?<=^|[\\s(«„"—\\u00A0])(${SHORT})\\s+(?=\\S)`, 'giu');
export function typo(html) {
  return String(html)
    .split(/(<[^>]+>)/)
    .map((part) =>
      part.startsWith('<')
        ? part
        : part
            .replace(shortRe, '$1 ')
            .replace(/ —/g, ' —')
            .replace(/(\d) (?=\d{3}(?:\D|$))/g, '$1 ')
            .replace(/(\d) (₽|%|×|мм³|мкл|шт\.)/g, '$1 $2'),
    )
    .join('');
}

export const pad = (n) => String(n).padStart(2, '0');

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${pad(d)}.${pad(m)}.${y}`;
};
export const fmtDateLong = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};


// ---------------------------------------------------------------------------
// Иконки и логотип (SVG-спрайт в начале каждой страницы)
// ---------------------------------------------------------------------------
const LOGO_MARK =
  'M38.52 2.8C39.87 2.8 43.79 11.31 45.09 14.38C45.91 16.33 46.06 16.4 49.22 23.59C50.02 25.41 50.74 26.9 51.38 28.14V13.78C51.14 13.23 50.89 12.63 50.61 11.99C46.74 2.89 44.63 1.79 44.63 1.79C44.63 1.79 43.37 0.23 41.67 0.23H35.41C34.85 0.23 34.26 0.6 33.86 0.92C33.35 0.56 32.66 0.23 31.88 0.23H25.62C24.63 0.23 23.57 1.37 23.57 1.37C23.57 1.37 21.14 3.76 19.3 7.52C17.46 11.27 14.42 18.63 13.21 21.54C12.96 22.14 12.42 23.38 11.74 24.83C11.07 23.4 10.49 22.09 10.12 21.21C9.3 19.26 9.15 19.19 5.99 11.99C3.01 5.23 1.14 2.88 0.39 2.12C0.13 1.86 0 1.79 0 1.79L0.39 12.33L0.46 14.38C0.46 14.38 0.73 14.49 4.59 23.59C6.17 27.29 7.45 29.67 8.42 31.19C7.79 32.15 7.25 32.79 6.9 32.79C5.56 32.79 1.73 24.5 0.39 21.33V33.47C0.65 33.73 0.79 33.8 0.79 33.8C0.79 33.8 2.05 35.36 3.75 35.36H10.01C10.57 35.36 11.15 34.99 11.55 34.67C12.07 35.03 12.76 35.36 13.54 35.36H19.8C20.79 35.36 21.85 34.22 21.85 34.22C21.85 34.22 24.28 31.83 26.12 28.07C27.96 24.32 31 16.96 32.21 14.05C32.46 13.45 33 12.21 33.68 10.76C34.31 12.11 34.86 13.35 35.23 14.22C35.26 14.27 35.28 14.32 35.3 14.38C35.36 14.53 35.42 14.67 35.48 14.8C35.76 15.34 36.34 16.57 37.56 19.36C37.56 19.37 37.56 19.38 37.57 19.39C38.06 20.52 38.65 21.9 39.37 23.59C43.24 32.7 45.36 33.8 45.36 33.8C45.36 33.8 46.61 35.36 48.32 35.36H51.38V32.78C49.97 32.44 46.29 24.48 44.97 21.37C44.94 21.31 44.92 21.26 44.9 21.21C44.84 21.06 44.78 20.92 44.72 20.79C44.72 20.79 44.72 20.79 44.72 20.79C44.44 20.25 43.86 19.02 42.65 16.25C42.65 16.23 42.64 16.21 42.63 16.19C42.16 15.15 41.56 13.79 40.77 11.99C39.18 8.38 37.9 6.02 36.94 4.5C36.96 4.47 36.98 4.43 37 4.4C37.63 3.44 38.17 2.8 38.52 2.8ZM29.09 7.52C27.25 11.27 24.21 18.63 23 21.54C22.16 23.56 18.03 32.79 16.69 32.79C16.26 32.79 15.59 31.95 14.82 30.71C15.33 29.94 15.85 29.05 16.33 28.07C18.17 24.32 21.21 16.96 22.42 14.05C23.26 12.03 27.39 2.8 28.73 2.8C29.16 2.8 29.83 3.64 30.6 4.88C30.09 5.65 29.57 6.54 29.09 7.52Z';
const LOGO_WORD =
  'M59.11 24L66.27 4.56H69.29L62.57 24H59.11ZM73.77 24L67.08 4.56H70.26L77.39 24H73.77ZM62.81 16.36H73.45V19.17H62.81V16.36ZM87.91 24.27C85.86 24.27 84.08 23.87 82.59 23.06C81.09 22.23 79.94 21.08 79.13 19.6C78.32 18.11 77.92 16.36 77.92 14.36C77.92 12.36 78.32 10.62 79.13 9.12C79.94 7.61 81.07 6.43 82.51 5.59C83.95 4.72 85.62 4.29 87.53 4.29C89.08 4.29 90.46 4.58 91.69 5.15C92.93 5.71 93.93 6.49 94.68 7.48C95.46 8.45 95.93 9.58 96.09 10.88H92.58C92.4 9.73 91.86 8.82 90.96 8.15C90.06 7.49 88.93 7.15 87.58 7.15C86.36 7.15 85.29 7.44 84.37 8.02C83.45 8.59 82.74 9.41 82.24 10.47C81.73 11.54 81.48 12.8 81.48 14.28C81.48 15.79 81.73 17.09 82.24 18.17C82.76 19.23 83.51 20.04 84.48 20.6C85.47 21.16 86.67 21.44 88.1 21.44C89.19 21.44 90.14 21.3 90.93 21.03C91.72 20.74 92.36 20.32 92.85 19.76L96.22 21.08C95.2 22.13 94.01 22.92 92.66 23.46C91.31 24 89.73 24.27 87.91 24.27ZM92.71 21.08V15.41L93.55 16.25H88.07V13.5H96.22V21.08H92.71ZM99.21 24V4.56H102.72V24H99.21ZM100.89 24V21.22H113.2V24H100.89ZM100.89 15.36V12.63H112.25V15.36H100.89ZM100.89 7.34V4.56H112.9V7.34H100.89ZM116.22 24V4.56H120.57L130.04 21.46L129.04 21.71V4.56H132.45V24H128.1L118.62 7.1L119.62 6.86V24H116.22ZM135.78 24V4.56H139.29V24H135.78ZM137.46 24V21.22H149.77V24H137.46ZM137.46 15.36V12.63H148.82V15.36H137.46ZM137.46 7.34V4.56H149.47V7.34H137.46Z';
const LOGO_LABS =
  'M66.57 35.59H60.05V30.41H60.92V34.72H66.57V35.59ZM75.01 35.59H73.94L73.28 34.51H69.62L68.96 35.59H67.9L70.97 30.41H71.93L75.01 35.59ZM72.75 33.64L71.45 31.52L70.15 33.64H72.75ZM82.86 34.08C82.86 34.49 82.71 34.85 82.41 35.15C82.12 35.44 81.77 35.59 81.35 35.59H76.34V30.41H81.35C81.77 30.41 82.12 30.56 82.41 30.85C82.71 31.15 82.86 31.5 82.86 31.92C82.86 32.3 82.71 32.66 82.41 33C82.71 33.33 82.86 33.69 82.86 34.08ZM81.99 31.92C81.99 31.75 81.92 31.6 81.8 31.47C81.68 31.35 81.53 31.28 81.35 31.28H77.21V32.56H81.35C81.53 32.56 81.68 32.5 81.8 32.37C81.92 32.25 81.99 32.1 81.99 31.92ZM81.99 34.08C81.99 33.9 81.92 33.75 81.8 33.62C81.68 33.5 81.53 33.44 81.35 33.44H77.21V34.72H81.35C81.53 34.72 81.68 34.65 81.8 34.53C81.92 34.4 81.99 34.25 81.99 34.08ZM90.85 34.08C90.85 34.53 90.71 34.89 90.44 35.17C90.16 35.45 89.8 35.59 89.35 35.59H85.84C85.4 35.59 85.04 35.45 84.75 35.17C84.48 34.88 84.34 34.52 84.34 34.08V31.92C84.34 31.5 84.48 31.14 84.77 30.85C85.07 30.56 85.42 30.41 85.84 30.41H89.35C89.78 30.41 90.14 30.55 90.42 30.84C90.71 31.13 90.85 31.49 90.85 31.92V34.08ZM89.98 34.08V31.92C89.98 31.73 89.93 31.57 89.81 31.46C89.69 31.34 89.54 31.28 89.35 31.28H85.84C85.66 31.28 85.51 31.34 85.39 31.46C85.27 31.59 85.21 31.74 85.21 31.92V34.08C85.21 34.5 85.42 34.72 85.84 34.72H89.35C89.77 34.72 89.98 34.5 89.98 34.08ZM98.85 31.92C98.85 32.34 98.7 32.7 98.41 32.99C98.11 33.29 97.76 33.44 97.34 33.44H96.5L98.65 35.59H97.42L95.26 33.44H93.2V35.59H92.34V30.41H97.34C97.76 30.41 98.11 30.56 98.41 30.85C98.7 31.15 98.85 31.5 98.85 31.92ZM97.98 31.92C97.98 31.75 97.92 31.6 97.79 31.47C97.67 31.35 97.52 31.28 97.34 31.28H93.2V32.56H97.34C97.52 32.56 97.67 32.5 97.79 32.37C97.92 32.25 97.98 32.1 97.98 31.92ZM107.38 35.59H106.32L105.66 34.51H102L101.34 35.59H100.28L103.35 30.41H104.31L107.38 35.59ZM105.13 33.64L103.83 31.52L102.53 33.64H105.13ZM115.23 31.28H112.41V35.59H111.54V31.28H108.72V30.41H115.23V31.28ZM123.23 34.08C123.23 34.53 123.09 34.89 122.81 35.17C122.54 35.45 122.18 35.59 121.73 35.59H118.22C117.78 35.59 117.41 35.45 117.13 35.17C116.85 34.88 116.71 34.52 116.71 34.08V31.92C116.71 31.5 116.86 31.14 117.15 30.85C117.44 30.56 117.8 30.41 118.22 30.41H121.73C122.16 30.41 122.52 30.55 122.8 30.84C123.09 31.13 123.23 31.49 123.23 31.92V34.08ZM122.36 34.08V31.92C122.36 31.73 122.3 31.57 122.19 31.46C122.07 31.34 121.92 31.28 121.73 31.28H118.22C118.04 31.28 117.89 31.34 117.76 31.46C117.64 31.59 117.58 31.74 117.58 31.92V34.08C117.58 34.5 117.79 34.72 118.22 34.72H121.73C122.15 34.72 122.36 34.5 122.36 34.08ZM131.23 31.92C131.23 32.34 131.08 32.7 130.78 32.99C130.49 33.29 130.14 33.44 129.72 33.44H128.88L131.03 35.59H129.79L127.64 33.44H125.58V35.59H124.71V30.41H129.72C130.14 30.41 130.49 30.56 130.78 30.85C131.08 31.15 131.23 31.5 131.23 31.92ZM130.36 31.92C130.36 31.75 130.3 31.6 130.17 31.47C130.04 31.35 129.89 31.28 129.72 31.28H125.58V32.56H129.72C129.89 32.56 130.04 32.5 130.17 32.37C130.3 32.25 130.36 32.1 130.36 31.92ZM133.67 35.59H132.8V30.41H133.67V35.59ZM141.67 35.59H135.15V30.41H141.67V31.28H136.02V32.56H141.67V33.44H136.02V34.72H141.67V35.59ZM149.66 31.28H144.65C144.47 31.28 144.32 31.35 144.2 31.47C144.08 31.6 144.02 31.75 144.02 31.92C144.02 32.1 144.08 32.25 144.2 32.37C144.32 32.5 144.47 32.56 144.65 32.56H148.16C148.58 32.56 148.93 32.71 149.22 33.01C149.52 33.3 149.66 33.65 149.66 34.08C149.66 34.49 149.52 34.85 149.22 35.15C148.93 35.44 148.58 35.59 148.16 35.59H143.15V34.72H148.16C148.34 34.72 148.49 34.65 148.61 34.53C148.73 34.4 148.8 34.25 148.8 34.08C148.8 33.9 148.73 33.75 148.61 33.62C148.49 33.5 148.34 33.44 148.16 33.44H144.65C144.24 33.44 143.88 33.29 143.59 32.99C143.29 32.7 143.15 32.34 143.15 31.92C143.15 31.5 143.29 31.15 143.59 30.85C143.88 30.56 144.24 30.41 144.65 30.41H149.66V31.28Z';

export const LOGO_MARK_PATH = LOGO_MARK;

const ICONS = {
  'arrow-down': '<path d="M12 5v14M6 13l6 6 6-6"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-up-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
  'chevron-left': '<path d="m15 6-6 6 6 6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  pause: '<path d="M9 6v12M15 6v12"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export function sprite(grades = '') {
  const symbols = Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body}</symbol>`)
    .join('');
  // Иконка письма из Contact Section (Tabler Icons, MIT)
  const mailFilled =
    '<symbol id="i-mail-filled" viewBox="0 0 24 24"><path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z"/><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z"/></symbol>';
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="logo" viewBox="0 0 153 36"><path d="${LOGO_MARK}"/><path d="${LOGO_WORD}"/><path d="${LOGO_LABS}" stroke="currentColor" stroke-width=".3"/></symbol>
${symbols}${mailFilled}${grades}
</defs></svg>`;
}

export const logo = (cls = 'brand__logo') =>
  `<svg class="${cls}" viewBox="0 0 153 36" role="img" aria-label="AGENE Laboratories"><use href="#logo"/></svg>`;

// ---------------------------------------------------------------------------
// Базовые элементы
// ---------------------------------------------------------------------------
export function helix(cls = '', { label, hidden = true } = {}) {
  const dots = Array.from({ length: 7 }, (_, r) => `<i style="--r:${r}"></i><i style="--r:${r}"></i>`).join('');
  const a11y = hidden ? 'aria-hidden="true"' : `role="status" aria-label="${esc(label || 'Загрузка')}"`;
  return `<span class="helix ${cls}" ${a11y}>${dots}</span>`;
}

export const roll = (text) => `<span data-roll>${text}</span>`;

export function lm({ href, label, variant = 'dark', size = '', type = 'button', iconName = '', attrs = '', cls = '' }) {
  const classes = ['lm', `lm--${variant}`, size && `lm--${size}`, cls].filter(Boolean).join(' ');
  const inner = `<span class="lm__metal" aria-hidden="true"></span><span class="lm__face" aria-hidden="true"></span><span class="lm__label">${label ? `<span>${label}</span>` : ''}${iconName ? icon(iconName) : ''}</span>`;
  return href
    ? `<a class="${classes}" href="${href}" ${attrs}>${inner}</a>`
    : `<button class="${classes}" type="${type}" ${attrs}>${inner}</button>`;
}

export function media({ src, srcset, sizes, alt = '', tones = [], cls = '', pos = '', eager = false, lazy = !eager, dark = false, sources = '' }) {
  const style = [`--tone:${tones[0] || '#dfe4ea'}`, pos && `--pos:${pos}`].filter(Boolean).join(';');
  const loading = eager ? ' fetchpriority="high"' : lazy ? ' loading="lazy"' : '';
  const img = `<img src="${src}"${srcset ? ` srcset="${srcset}" sizes="${sizes}"` : ''} alt="${esc(alt)}"${loading} decoding="async">`;
  return `<div class="media${dark ? ' media--dark' : ''}${cls ? ' ' + cls : ''}" style="${style}" data-tones="${tones.join(' ')}">${helix('media__loader')}${sources ? `<picture>${sources}${img}</picture>` : img}<span class="media__fallback">Изображение не загрузилось</span></div>`;
}

// Локальные (оптимизированные) фото из assets/img
export function localMedia(manifest, name, { alt, cls = '', pos = '', eager = false, lazy = !eager, sizes = '100vw', portraitMobile = false, dark = false, variant = 'main' } = {}) {
  const entry = manifest[name];
  const v = entry[variant];
  const files = v.files;
  const pal = v.palette;
  const largest = files[0];
  const smallest = files[files.length - 1];
  const srcset = files.map((f) => `assets/img/${f.file} ${f.w}w`).join(', ');
  let sources = '';
  if (portraitMobile && entry.portrait) {
    const p = entry.portrait.files[0];
    sources = `<source media="(max-width: 700px) and (orientation: portrait)" srcset="assets/img/${p.file}">`;
  }
  return media({
    src: `assets/img/${smallest.file}`,
    srcset: files.length > 1 ? srcset : '',
    sizes,
    alt,
    tones: [pal.avg, pal.vivid, pal.dark, pal.light],
    cls,
    pos,
    eager,
    lazy,
    dark,
    sources,
  });
}

// ---------------------------------------------------------------------------
// Шапка, мобильное меню, подвал
// ---------------------------------------------------------------------------
export function header(active) {
  const links = nav.filter((n) => n.label !== 'Контакты')
    .map((n) => {
      const cur = n.key === active ? ' aria-current="page"' : '';
      return `<li><a href="${n.href}"${cur}>${roll(n.label)}</a></li>`;
    })
    .join('');
  return `<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href="index.html" aria-label="AGENE Laboratories — на главную">${logo()}</a>
    <nav class="nav" aria-label="Основное меню"><ul>${links}</ul></nav>
    <div class="site-header__actions">
      ${lm({ href: '#contacts', label: 'Связаться с нами', size: 'sm' })}
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Открыть меню"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <nav class="mobile-menu__nav" aria-label="Мобильное меню"><ul>${nav
    .map((n, i) => `<li style="--i:${i}"><a href="${n.href}">${roll(n.label)}</a></li>`)
    .join('')}</ul></nav>
  ${lm({ href: '#contacts', label: 'Написать нам', variant: 'light', cls: 'mobile-menu__cta' })}
  <div class="mobile-menu__contacts">
    <a href="${site.phoneHref}">${site.phone}</a>
    <a href="mailto:${site.email}">${site.email}</a>
    <span>${typo(site.address)}</span>
  </div>
</div>`;
}

export function footer(docs) {
  return `<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <div>
        <a class="brand" href="index.html" aria-label="AGENE Laboratories — на главную">${logo()}</a>
        <p class="site-footer__tagline">Информация на сайте не является публичной офертой. Стоимость и сроки услуг согласовываем индивидуально и фиксируем в договоре.</p>
      </div>
      <div class="site-footer__cols">
        <div>
          <h2 class="site-footer__title">Контакты</h2>
          <ul class="site-footer__list">
            <li>${icon('mail')}<a href="mailto:${site.email}">${roll(site.email)}</a></li>
            <li>${icon('phone')}<a href="${site.phoneHref}">${roll(site.phone)}</a></li>
            <li>${icon('pin')}<span>${typo(site.address)}</span></li>
            <li>${icon('clock')}<span>${site.hours}</span></li>
          </ul>
        </div>
        <div>
          <h2 class="site-footer__title">Документы</h2>
          <ul class="site-footer__list">
            ${docs.map((d) => `<li><a href="${d.slug}.html">${roll(d.title)}</a></li>`).join('')}
            <li><a href="privacy_policy.html">${roll('Политика конфиденциальности')}</a></li>
          </ul>
        </div>
        <div>
          <h2 class="site-footer__title">Навигация</h2>
          <ul class="site-footer__list">
            <li><a href="index.html#about">${roll('О компании')}</a></li>
            <li><a href="catalog_products.html">${roll('Каталог изделий')}</a></li>
            <li><a href="service_catalog.html">${roll('Каталог услуг')}</a></li>
            <li><a href="articles.html">${roll('Научная деятельность')}</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="site-footer__bottom">
      <span>© <span data-year>2026</span> ${site.legal}</span>
      <a href="#top">${roll('Наверх')}${icon('arrow-up')}</a>
    </div>
    <div class="dotword" aria-hidden="true"><canvas data-dotword="AGENE LABORATORIES"></canvas></div>
  </div>
</footer>`;
}

// ---------------------------------------------------------------------------
// Карточки
// ---------------------------------------------------------------------------
export function productBadge(p) {
  if (p.status) return `<span class="badge badge--pending">${p.status}</span>`;
  return '';
}

export function productCard(p, { withText = false, delay = 0 } = {}) {
  const cat = categories.find((c) => c.key === p.cat);
  return `<article class="pcard" data-cat="${p.cat}" data-reveal style="--d:${delay}ms">
  <a class="pcard__link" href="${p.slug}.html">
    <div class="pcard__image">${productBadge(p)}${media({
      src: p.image,
      alt: p.name,
      tones: p.tones,
      cls: 'pcard__media',
    })}</div>
    <div class="pcard__body">
      <p class="pcard__cat">${cat.single}</p>
      <h3 class="pcard__title">${typo(p.name)}</h3>
      ${withText ? `<p class="pcard__text">${typo(p.short)}</p>` : ''}
      <span class="pcard__more">${roll('Подробнее')}${icon('arrow-right')}</span>
    </div>
  </a>
</article>`;
}

export function serviceRow(s, i) {
  return `<a class="svc-row" href="${s.slug}.html" data-reveal style="--d:${i * 70}ms">
  <span class="svc-row__thumb" aria-hidden="true"><img src="assets/img/${s.thumb}-1280.jpg" alt="" loading="lazy" decoding="async"></span>
  <span class="svc-row__title"><span class="svc-row__code">${s.code}</span>${typo(s.name)}</span>
  <span class="svc-row__cell svc-row__cell--mono" data-label="Параметры">${typo(s.row.spec)}</span>
  <span class="svc-row__cell" data-label="Срок">${typo(s.row.time)}</span>
  <span class="svc-row__cell" data-label="Биоматериал">${s.row.bio}</span>
  <span class="svc-row__go" aria-hidden="true">${icon('arrow-right')}</span>
</a>`;
}

export function articlePhoto(article, eager = false) {
  return media({
    src: encodeURI('img/' + article.photo),
    alt: '',
    tones: article.tones,
    eager,
    dark: true,
  });
}

export function articleCard(a, i = 0) {
  return `<article class="acard" data-reveal style="--d:${(i % 3) * 80}ms">
  <a class="acard__link" href="${a.url}" target="_blank" rel="noopener">
    <div class="acard__media">
      ${articlePhoto(a)}
      
    </div>
    <div class="acard__body">
      <h3 class="acard__title">${typo(a.title)}</h3>
      <span class="acard__more">${roll('Читать в «Вестнике РГМУ»')}${icon('arrow-right')}<span class="sr-only">(откроется в новой вкладке)</span></span>
    </div>
  </a>
</article>`;
}

// ---------------------------------------------------------------------------
// Контакты и форма (Contact Section от Aceternity, без карты и геолокации)
// ---------------------------------------------------------------------------
export function contactSection({ subject = '', title = 'Ответим на все ваши вопросы', lead = 'Консультация бесплатна и ни к чему вас не обязывает. Расскажите о своей задаче — поможем выбрать подходящее решение.' } = {}) {
  return `<section class="section section--white contact" id="contacts">
  
  <div class="container contact__grid">
    <div class="contact__info" data-reveal>
      <h2 class="h2 contact__title">${typo(title)}</h2>
      <p class="lead contact__lead">${typo(lead)}</p>
      <div class="contact__help">
        <p class="contact__help-title">Чем поможем</p>
        <ul class="contact__help-list">
          <li>${typo('Подберём тест-систему или набор реагентов под задачи вашей лаборатории')}</li>
          <li>${typo('Рассчитаем сроки и стоимость секвенирования WGS, WES и de novo')}</li>
          <li>${typo('Пришлём регистрационные удостоверения, паспорта ГСО и коммерческое предложение')}</li>
        </ul>
      </div>
      <div class="contact__direct">
        <a class="contact__big" href="${site.phoneHref}">${icon('phone')}${roll(site.phone)}</a>
        <a class="contact__big" href="mailto:${site.email}">${icon('mail')}${roll(site.email)}</a>
        <p class="contact__meta">${typo(site.address)}<br>${site.hours}</p>
      </div>
    </div>
    <form class="contact__card" data-contact-form data-reveal style="--d:120ms" novalidate${subject ? ` data-subject="${esc(subject)}"` : ''} data-endpoint="">
      <div class="field">
        <label for="f-name">Ваше имя</label>
        <input id="f-name" name="name" type="text" autocomplete="name" placeholder="Иван Петров">
      </div>
      <div class="field">
        <label for="f-contact">Электронная почта / Телефон / Ник в мессенджере <span class="req" aria-hidden="true">*</span></label>
        <input id="f-contact" maxlength="254" name="contact" type="text" autocapitalize="none" spellcheck="false" placeholder="name@mail.ru / +7 999 123-45-67 / @username" required aria-describedby="f-contact-err">
        <p class="field__error" id="f-contact-err" aria-live="polite">Укажите почту, номер телефона или ник в формате @username.</p>
      </div>
      <div class="field">
        <label for="f-org">Организация</label>
        <input id="f-org" name="org" type="text" autocomplete="organization" placeholder="Лаборатория, клиника, НИИ">
      </div>
      <div class="field">
        <label for="f-msg">Ваш вопрос <span class="req" aria-hidden="true">*</span></label>
        <textarea id="f-msg" name="message" rows="5" placeholder="Чем мы можем вам помочь?" required aria-describedby="f-msg-err">${subject ? esc(`Здравствуйте! Интересует: ${subject}.\n`) : ''}</textarea>
        <p class="field__error" id="f-msg-err">Напишите, пожалуйста, ваш вопрос</p>
      </div>
      <label class="consent">
        <input type="checkbox" name="consent" required>
        <span>Нажимая «Отправить», вы соглашаетесь с&nbsp;<a href="privacy_policy.html">политикой конфиденциальности</a> в&nbsp;отношении обработки ваших данных</span>
      </label>
      <div class="contact__submit">
        ${lm({ label: 'Отправить', type: 'submit', iconName: 'arrow-right', cls: 'contact__send' })}
      </div>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
}

// ---------------------------------------------------------------------------
// Заголовок страницы с хлебными крошками
// ---------------------------------------------------------------------------
export function crumbs(items) {
  return `<nav aria-label="Навигационная цепочка"><ol class="crumbs">${items
    .map((it, i) =>
      i === items.length - 1 ? `<li><span aria-current="page">${typo(it.label)}</span></li>` : `<li><a href="${it.href}">${it.label}</a></li>`,
    )
    .join('')}</ol></nav>`;
}

export function pageHead({ items, title, lead = '', aside = '', products = false }) {
  return `<section class="page-head${products ? ' page-head--products' : ''}">
  <div class="container">
    <div class="page-head__grid">
      <div class="page-head__title">
        <h1 class="h1">${typo(title)}</h1>
      </div>
      <div class="section-head__aside">
        ${lead ? `<p class="lead">${typo(lead)}</p>` : ''}
        ${aside}
      </div>
    </div>
  </div>
</section>`;
}

export function preloader() {
  return `<div class="preloader" aria-hidden="true">${helix('helix--lg')}<span class="preloader__label">AGENE</span></div>`;
}

