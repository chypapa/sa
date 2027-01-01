// Сборка статических страниц: node src/build.mjs
// Без зависимостей. Результат — HTML-файлы в корне проекта.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { products, services, docs } from './data.mjs';
import { LOGO_MARK_PATH } from './components.mjs';
import {
  indexPage, catalogPage, servicesPage, articlesPage, productPage, servicePage, docPage, policyPage,
} from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8').replace(/^﻿/, '');

// manifest.json пишет scripts/optimize-images.ps1 (PowerShell сохраняет одиночные массивы как объекты — нормализуем)
const manifest = JSON.parse(read('assets/img/manifest.json'));
for (const entry of Object.values(manifest)) {
  for (const v of Object.values(entry)) {
    if (v && typeof v === 'object' && 'files' in v && !Array.isArray(v.files)) v.files = [v.files];
  }
}

const ctx = { manifest };
const pages = {
  'index.html': indexPage(ctx),
  'catalog_products.html': catalogPage(ctx),
  'service_catalog.html': servicesPage(ctx),
  'articles.html': articlesPage(ctx),
  'privacy_policy.html': policyPage(read('src/policy.txt')),
};
for (const p of products) pages[`${p.slug}.html`] = productPage(p);
for (const s of services) pages[`${s.slug}.html`] = servicePage(s);
for (const d of docs) pages[`${d.slug}.html`] = docPage(d);

for (const [file, html] of Object.entries(pages)) {
  writeFileSync(join(root, file), html, 'utf8');
}

// Фавиконка — знак из логотипа
mkdirSync(join(root, 'assets/img'), { recursive: true });
writeFileSync(
  join(root, 'assets/img/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -14 64 64"><rect x="-6" y="-14" width="64" height="64" rx="3" fill="#18222F"/><path fill="#fff" d="${LOGO_MARK_PATH}"/></svg>\n`,
  'utf8',
);

console.log(`Готово: ${Object.keys(pages).length} страниц`);
