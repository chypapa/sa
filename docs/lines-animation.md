# Линии второго блока AGENE — архив и устройство анимации

В карточной версии блока «О компании» линии отключены: нет разметки `[data-flow]`, функция initFlow завершает работу сразу. Ниже сохранены точные исходники до замены. Содержание блока перераспределено в шесть карточек.

## Разметка

Шаблон `src/pages.mjs`, функция `indexPage`, локальная функция `flowSvg`. Два SVG с viewBox `0 0 1920 915`: дополнительный, затем основной. В каждом — базовый путь с линейным градиентом currentColor и путь `.flow__pulse` с той же геометрией. Нормализованная длина `pathLength=1000`. Штрихи: `90 910` и `120 880`. Идентификаторы градиентов `flowGradSub` и `flowGradMain` должны быть уникальными в документе. SVG декоративные, aria-hidden; линии не принимают события указателя.

## Движение

`assets/js/main.js`, initFlow вызывается при инициализации страницы. Прогресс p = clamp((высота окна − верх секции)/(высота окна + высота секции), 0, 1). Дополнительный путь: offset = −1040 + 980p. Основной: −1000 + 1000p. При p > 0,82 opacity = 1 − (p − 0,82)/0,18, иначе 1. Движение зависит от прокрутки, а не от таймера: прокрутка назад возвращает штрих назад. Scroll слушатель passive, resize пересчитывает положение. requestAnimationFrame объединяет события; при инициализации выполняется один update. Переменная raf сбрасывается в начале update. Отдельного бесконечного цикла нет.

## Слои, адаптив и доступность

Секция relative/overflow:hidden; линии z-index:1, содержимое z-index:2. Цвет наследуется от --accent (теперь #18222F). Толщина импульса 1,5 px, vector-effect:non-scaling-stroke; скруглённые соединения. SVG смещены вверх на 14 и 26 px. Базовые прозрачности 0,25/0,5, дополнительный импульс stroke-opacity:0,55. До 1100 px линии скрываются. При prefers-reduced-motion функция скрывает импульсы и не устанавливает обработчики. Настройка проверяется при инициализации; динамическое переключение предпочтения не отслеживается. Существующая реализация ищет только первую секцию data-flow и не предусматривает демонтаж обработчиков (сайт статический).

## Восстановление

Вернуть разметку `.flow__lines` и атрибут data-flow из архива в нужный блок; сохранить относительное позиционирование и слои. CSS и initFlow оставлены в проекте как неактивная совместимость. Проверить ширины 1440 и 390 px, прямую/обратную прокрутку, resize и reduced motion. Для нескольких секций требуется querySelectorAll и отдельные обработчики/состояние; IDs градиентов должны различаться.

## Исходный шаблон
```js
  // Композиция блока по мотивам cantor8.io: заголовок, «ступенчатые» линии с импульсом при прокрутке, текст справа
  const flowSvg = (cls, d, grad, x1, y1, x2, y2, op, dash) => `<svg class="flow__svg ${cls}" viewBox="0 0 1920 915" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><linearGradient id="${grad}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      <path d="${d}" stroke="url(#${grad})" stroke-opacity="${op}"/>
      <path class="flow__pulse" d="${d}" pathLength="1000" stroke-dasharray="${dash}"/>
    </svg>`;
  const about = `<section class="section section--white about flow" id="about" data-tick="О компании" data-flow>
  <div class="flow__lines">
    ${flowSvg('flow__svg--sub', 'M-10 913H634C645.046 913 654 904.046 654 893V482.5C654 471.454 662.954 462.5 674 462.5H935C946.046 462.5 955 453.546 955 442.5V227.5C955 216.454 963.954 207.5 975 207.5H1573.5C1584.55 207.5 1593.5 216.454 1593.5 227.5V325.5C1593.5 336.546 1602.45 345.5 1613.5 345.5H1734.5C1745.55 345.5 1754.5 336.546 1754.5 325.5V20.5C1754.5 9.4543 1763.45 0.5 1774.5 0.5H2092.5', 'flowGradSub', 1926, -47.5, 43.5, 937, 0.25, '90 910')}
    ${flowSvg('flow__svg--main', 'M-40 913.5H604C615.046 913.5 624 904.546 624 893.5V483C624 471.954 632.954 463 644 463H905C916.046 463 925 454.046 925 443V228C925 216.954 933.954 208 945 208H1543.5C1554.55 208 1563.5 216.954 1563.5 228V326C1563.5 337.046 1572.45 346 1583.5 346H1704.5C1715.55 346 1724.5 337.046 1724.5 326V21C1724.5 9.9543 1733.45 1 1744.5 1H2062.5', 'flowGradMain', 1896, -47, 13.5, 937.5, 0.5, '120 880')}
  </div>
  <div class="container flow__inner">
    <div class="flow__head">
      <h2 class="h2" data-reveal style="--d:60ms">${typo('Помогаем вам стать лидерами в вашей области')}</h2>
    </div>
    <div class="flow__box">
      <p class="flow__title" data-reveal>${typo('Научно обоснованное и надёжное оснащение для вашей лаборатории')}</p>
      <p data-reveal style="--d:80ms">${typo('Разработка ведётся совместно с ведущим медицинским вузом страны — РНИМУ им. Н. И. Пирогова, а производство — под надзором собственной лаборатории контроля качества. Такой подход позволяет нам выполнять серьёзные государственные заказы и одновременно гибко помогать каждому клиенту: мы проанализируем ваш запрос и предложим оптимальную модель сотрудничества.')}</p>
      <a class="btn-ghost" href="articles.html" data-reveal style="--d:140ms">${roll('О научной деятельности')}${icon('arrow-right')}</a>
    </div>
    <ol class="pillars">${pillars
      .map((p, i) => `<li class="pillar" data-reveal style="--d:${i * 90}ms"><h3 class="h3">${typo(p.title)}</h3><p>${typo(p.text)}</p></li>`)
      .join('')}</ol>
  </div>
</section>`;


```

## Исходные стили
```css
/* Блок «О компании» в композиции cantor8.io: линии под текстом, импульс бежит при прокрутке */
.flow { position: relative; overflow: hidden; }
.flow__inner { position: relative; z-index: 2; }
.flow__lines { position: absolute; inset: 0; z-index: 1; pointer-events: none; color: var(--accent); }
.flow__svg { position: absolute; left: 50%; top: 0; width: 100%; height: auto; transform: translate(-50%, -14px); }
.flow__svg--sub { transform: translate(-50%, -26px); }
.flow__svg path { vector-effect: non-scaling-stroke; stroke-linecap: round; stroke-linejoin: round; }
.flow__pulse { stroke: var(--accent); stroke-width: 1.5; stroke-dashoffset: 1000; }
.flow__svg--sub .flow__pulse { stroke-opacity: .55; }
.flow__head { display: grid; gap: var(--s3); justify-items: start; max-width: 760px; }
.flow__box { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s3); justify-items: start; width: min(560px, calc(100% - 52vw)); margin: max(var(--s4), calc(18vw - var(--spacing-120))) 0 0 auto; }
.flow__title {    color: var(--ink); }
.flow__box p:not(.flow__title) { color: var(--ink-2); }
@media (max-width: 1100px) {
  /* на узких экранах линии упираются в текст — оставляем только композицию */
  .flow__lines { display: none; }
  .flow__box { width: 100%; max-width: 640px; margin: var(--s4) 0 0; }
  
}


```

## Исходная функция
```js
  function initFlow() {
    const sec = $('[data-flow]');
    if (!sec) return;
    const pulses = $$('.flow__pulse', sec);
    if (reduceMotion()) return pulses.forEach((p) => (p.style.opacity = '0'));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
      pulses.forEach((el, i) => {
        el.style.strokeDashoffset = String((i ? -1000 : -1040) + p * (i ? 1000 : 980));
        el.style.opacity = p > 0.82 ? String(1 - (p - 0.82) / 0.18) : '1';
      });
    };
    const req = () => raf || (raf = requestAnimationFrame(update));
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    update();
  }


```
