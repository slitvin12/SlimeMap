'use strict';

const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const english = new URL(location.href).searchParams.get('lang') === 'en';
const localize = (ru, en) => english ? en : ru;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const language = find('#language');
const header = find('header');
const menu = find('.menu');
const lightbox = find('#lightbox');
const lightboxImg = find('#lightbox-img');
const lightboxOpen = find('#lightbox-open');
const lightboxCaption = find('#lightbox-caption');
const demo = find('#demo');
const shotLink = find('#shot-link');
const tabs = all('[role="tab"]');
const profile = find('#profile');

if (english) {
  document.documentElement.lang = 'en';
  document.title = 'SlimeMap — standalone minimap & compass for Slime Rancher 2';
  all('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
  all('[data-label]').forEach(el => el.setAttribute('aria-label', el.dataset.label));
  all('[data-alt]').forEach(el => { el.alt = el.dataset.alt; });
  language.textContent = 'RU';
  language.lang = 'ru';
  language.setAttribute('aria-label', 'Русский');
}

function languageURL() {
  const url = new URL(location.href);
  if (english) url.searchParams.delete('lang');
  else url.searchParams.set('lang', 'en');
  language.href = url.href;
}
languageURL();
window.addEventListener('hashchange', languageURL);

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', e => {
  if (!header.contains(e.relatedTarget)) setMenu(false);
});

const entries = {
  minimap: [
    'media/showcase-hud.webp',
    localize('Клавиша F7 · UserData\\SlimeMap\\navigation.cfg', 'Press F7 · UserData\\SlimeMap\\navigation.cfg'),
    localize("Выбери режим «Рельеф» или «Радар», подстрой диаметр (S/M/L), масштаб 30–300 м, любой угол экрана и прозрачность фона. Включи полосу компаса на 50–1000 м (до 16 меток) и переключи вращение на «Север сверху» или по взгляду.",
      "Switch between Terrain and Radar modes, pick S/M/L size, 30–300 m zoom, any screen corner and background opacity. Toggle the 50–1000 m compass strip (1–16 markers) and choose North-Up or heading-up rotation.")
  ],
  atlas: [
    'media/showcase-summit.webp',
    localize('Встроенный атлас · Автономный радар 25–250 м', 'Built-in atlas · Standalone 25–250 m radar'),
    localize("Свыше 450 ключевых меток атласа (капсулы с сокровищами, гордо, телепорты, узлы карты, исследовательские и 12 фантомных дронов, двери и механизмы) плюс автономный каталог слаймов, ларго, еды и ресурсов.",
      "Over 450 core atlas markers — treasure pods, Gordos, teleporters, map nodes, research & 12 phantom drones, gates and gadgets — paired with a standalone live catalog for slimes, largos, food and resources.")
  ],
  island: [
    'media/showcase-island.webp',
    localize('С Classic Slimes 1.4.0+ · Подключается автоматически', 'With Classic Slimes 1.4.0+ · Automatic detection'),
    localize("Живые топографические контуры Острова Классики в режимах «Рельеф» и «Радар», пины всех 6 биомов, метка Древнего портала в Оранжерее, 2 узла карты и классические гордо (Rad, Quantum, Mosaic). Без Classic Slimes полностью скрыто.",
      "Live contour terrain for Classic Island in both Terrain and Radar styles, all 6 biome pins, the Ancient Portal marker in the Conservatory, 2 map nodes and Classic Gordos (Rad, Quantum, Mosaic). Completely hidden with zero warnings when absent.")
  ],
  coop: [
    'media/showcase-cove.webp',
    localize('Lycoreia SDK v1 (2.2.0-rc1) · Без жёсткой зависимости', 'Lycoreia SDK v1 (2.2.0-rc1) · Zero hard dependency'),
    localize("Отображает напарников в текущей зоне на мини-карте с цветом, направлением взгляда, прижимом к краю и поддержкой StreamerMode. Уважает ChatHud, InputGate, CoopWheel и LycoreiaMenu, а метки гостя сохраняет отдельно по серверу.",
      "Tracks teammates in your zone on the minimap with player color, facing direction, edge clamping and StreamerMode support. Respects ChatHud, InputGate, CoopWheel and LycoreiaMenu overlays and stores guest waypoints per host server.")
  ],
  lang: [
    'media/showcase-settings.webp',
    localize('Кнопка языка в F7 · language.cfg · До 32 меток', '1-click F7 language button · language.cfg · 32 waypoints'),
    localize("Полный перевод на 9 языков (RU, EN, FR, DE, ES, PT, ZH, JA, KO) с динамической CJK-типографикой. В v1.2.0 исправлено автоопределение языка ОС и региональных кодов (en-GB, zh-Hans, pt-BR, es-419; #1, спасибо @Akiba275) и добавлена кнопка переключения языка в 1 клик прямо в шапке окна F7.",
      "Localized across 9 languages (RU, EN, FR, DE, ES, PT, ZH, JA, KO) with dynamic CJK typography. v1.2.0 fixes OS & regional locale auto-detection (en-GB, zh-Hans, pt-BR, es-419; #1, thanks @Akiba275) and adds a persistent 1-click language switcher button (Auto / EN / RU / …) right in the F7 header.")
  ]
};

let current;
function select(tab) {
  const key = tab.dataset.feature;
  if (current === key) return;
  const initial = !current;
  current = key;
  tabs.forEach(other => {
    other.setAttribute('aria-selected', String(other === tab));
    other.tabIndex = other === tab ? 0 : -1;
  });
  profile.setAttribute('aria-labelledby', tab.id);
  const name = tab.getAttribute('aria-label');
  const [imgSrc, whereText, tipText] = entries[key];
  find('#name').textContent = name;
  find('#where').textContent = whereText;
  find('#tip').textContent = tipText;
  demo.src = imgSrc;
  demo.alt = name;
  shotLink.href = imgSrc;
  if (!initial && !reduceMotion.matches) {
    find('.entry').animate([{ opacity: .3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240 });
    demo.animate([{ opacity: .45, transform: 'scale(.99)' }, { opacity: 1, transform: 'none' }], { duration: 240 });
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', e => {
    const dest = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    tabs[dest].focus();
    select(tabs[dest]);
  });
});
select(tabs[0]);

if (lightbox && typeof lightbox.showModal === 'function') {
  all('[data-lightbox]').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const img = link.querySelector('img');
    lightboxImg.src = link.href;
    lightboxImg.alt = img ? img.alt : '';
    lightboxOpen.href = link.href;
    lightboxCaption.textContent = (img && img.alt) || localize('Внутриигровой кадр 1080p HDRP', 'In-game screenshot');
    lightbox.showModal();
  }));
  find('#close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.close();
  });
}

const scene = find('.scenery img');
const desktop = matchMedia('(min-width: 1101px) and (prefers-reduced-motion: no-preference)');
let scheduled = false;
function depth() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    const fraction = Math.min(1, Math.max(0, scrollY / innerHeight));
    scene.style.transform = desktop.matches ? 'scale(' + (1 + .065 * fraction) + ')' : '';
    scheduled = false;
  });
}
window.addEventListener('scroll', depth, { passive: true });
desktop.addEventListener('change', depth);
