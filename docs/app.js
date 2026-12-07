// ═══════ To fill in later ═══════
// Support links: an empty one is not shown; all empty: the section says "Soon"
const SUPPORT = { boosty: '', patreon: '', itch: '' };
// The promo video: a file beside the page (video: 'video/promo.mp4') OR a YouTube video id; both empty: "Video soon"
const VIDEO = { file: '', youtube: '' };
// Pictures of the feature cards, e.g. onion: 'img/onion.webp' (16:9). Empty: the drawn placeholder. No game art, no Spine example art.
const PICTURES = { onion: '', world: '', tune: '', mocap: '', plugins: '', functions: '' };

// ═══════ Texts ═══════
const TEXT = {
  en: {
    tagline: 'Free editor for Spine 4.1 JSON', download: 'Download for Windows', videoSoon: 'Video soon',
    filesTitle: 'Works with your files',
    filesText: 'Open your Spine 4.1 JSON, edit, export — your game’s Spine runtime plays it as before. Spine 3.8 JSON opens too.',
    step1: 'Open', step1Text: 'Spine 4.1 or 3.8 JSON',
    step2: 'Edit', step2Text: 'Bones, meshes, animations',
    step3: 'Export', step3Text: 'Spine 4.1 JSON for your game',
    featTitle: 'What it does', newsTitle: 'What’s new', supportTitle: 'Support the project', soon: 'Soon', licence: 'Licence', mb: 'MB',
    onion: ['Onion silhouettes over a range', 'Silhouettes of the whole character along a stretch of the timeline you drag with the mouse. The colour runs from red to green.'],
    world: ['World curves in Graph', 'Faded curves behind the local ones show where a bone really is, with parents and constraints applied.'],
    tune: ['Tune animation', 'Improves a whole animation: a wider, rounder path of a weapon or hand, smoother motion, a faster strike. Compare Before / After.'],
    mocap: ['Motion capture from video', 'A new animation from a video of a person. Body parts are matched to your bones by their names.'],
    plugins: ['AI plugins and particles', 'Describe a task to a chatbot and paste its answer back as a plugin. Particles are built in and become bones with keys.'],
    functions: ['Functions instead of keys', 'A formula over time for rotate, translate, scale, shear or alpha. Bake it into ordinary keys when you need them.']
  },
  ru: {
    tagline: 'Бесплатный редактор для Spine 4.1 JSON', download: 'Скачать для Windows', videoSoon: 'Скоро видео',
    filesTitle: 'Работает с вашими файлами',
    filesText: 'Откройте свой Spine 4.1 JSON, отредактируйте, экспортируйте — Spine-рантайм вашей игры играет его как прежде. Spine 3.8 JSON тоже открывается.',
    step1: 'Открыть', step1Text: 'Spine 4.1 или 3.8 JSON',
    step2: 'Редактировать', step2Text: 'Кости, меши, анимации',
    step3: 'Экспортировать', step3Text: 'Spine 4.1 JSON для вашей игры',
    featTitle: 'Что умеет', newsTitle: 'Что нового', supportTitle: 'Поддержать проект', soon: 'Скоро', licence: 'Лицензия', mb: 'МБ',
    onion: ['Onion: силуэты в отрезке', 'Силуэты всего персонажа в отрезке таймлайна, который тянется мышью. Цвет идёт от красного к зелёному.'],
    world: ['Мировые кривые в Graph', 'Бледные кривые за локальными показывают, где кость на самом деле: с родителями и констрейнтами.'],
    tune: ['Tune animation', 'Улучшает анимацию целиком: путь оружия или руки шире и круглее, движение плавнее, удар быстрее. Сравнение Before / After.'],
    mocap: ['Захват движения из видео', 'Новая анимация из видео с человеком. Части тела подбираются к вашим костям по именам.'],
    plugins: ['Плагины от нейросети и частицы', 'Опишите задачу чат-боту и вставьте его ответ как плагин. Частицы встроены и становятся костями с ключами.'],
    functions: ['Формулы вместо ключей', 'Формула от времени для rotate, translate, scale, shear или alpha. Когда нужно, запекается в обычные ключи.']
  }
};

// ═══════ Placeholder pictures of the cards (drawn here: abstract bones and curves) ═══════
const bone = (x, y, len, a, color, op = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a})" opacity="${op}"><path d="M0 0L10-7L${len} 0L10 7Z" fill="${color}"/><circle r="5" fill="#23262b" stroke="${color}" stroke-width="2.5"/></g>`;
const curve = (d, color, w = 3, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const dot = (x, y, r, color, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${op}"/>`;
const DRAWINGS = {
  onion: ['#ff4d4d', '#ff8a3d', '#ffc53d', '#b5d63d', '#3fb950'].map((c, i) =>
    bone(76 + i * 40, 134, 82, -128 + i * 22, c, .35 + i * .16) + bone(76 + i * 40, 134, 56, -40 - i * 6, c, .2 + i * .12)).join(''),
  world: curve('M20 130C80 130 100 55 160 55S250 120 300 100', '#9aa3ad', 7, 'opacity=".28"') +
    curve('M20 100C70 40 120 40 160 90S250 150 300 50', '#ff6524') +
    [[20, 100], [160, 90], [300, 50]].map(p => `<rect x="${p[0] - 5}" y="${p[1] - 5}" width="10" height="10" transform="rotate(45 ${p[0]} ${p[1]})" fill="#36d6e7"/>`).join(''),
  tune: curve('M60 140L120 70L215 55L265 125', '#9aa3ad', 2, 'stroke-dasharray="5 7"') +
    curve('M60 140C70 20 250 0 265 125', '#ff6524', 4) + bone(160, 150, 92, -62, '#c8ccd2') + dot(60, 140, 6, '#36d6e7') + dot(265, 125, 6, '#36d6e7'),
  mocap: `<rect x="28" y="30" width="110" height="120" rx="10" fill="none" stroke="#444a54" stroke-width="2"/>` +
    curve('M83 70V108M83 80L58 100M83 80L110 62M83 108L64 138M83 108L106 136', '#9aa3ad', 5) + dot(83, 58, 10, '#9aa3ad') +
    curve('M152 90H180M172 82L180 90L172 98', '#ff6524') +
    bone(237, 108, 38, -90, '#ff6524') + bone(237, 78, 36, 142, '#ff2e88') + bone(237, 78, 40, -32, '#ff2e88') + bone(237, 108, 38, 123, '#8b5cff') + bone(237, 108, 38, 54, '#8b5cff') + dot(237, 54, 10, '#c8ccd2'),
  plugins: Array.from({ length: 34 }, (_, i) => {
    const t = i / 34, a = -Math.PI / 2 + Math.sin(i * 12.9) * .9, d = 20 + t * 110;
    return dot((160 + Math.cos(a) * d).toFixed(1), (152 + Math.sin(a) * d).toFixed(1), (6 - t * 4).toFixed(1), ['#ff6524', '#ff2e88', '#8b5cff'][i % 3], (1 - t * .6).toFixed(2));
  }).join('') + dot(160, 154, 9, '#fff'),
  functions: curve('M20 92Q45 20 70 92T120 92T170 92T220 92T270 92T320 92', '#8b5cff', 3) +
    curve('M20 92Q45 52 70 92T120 92T170 92T220 92T270 92T320 92', '#ff6524', 3, 'opacity=".7"') +
    '<text x="24" y="156" fill="#9aa3ad" font-family="Consolas,monospace" font-size="17">rot = sin(t * 6) * amp</text>'
};

const $ = (s) => document.querySelector(s);
let lang = 'en', release = null, notes = [];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function renderCards() {
  $('#cards').replaceChildren(...Object.keys(PICTURES).map((name) => {
    const card = el('article', 'card');
    if (PICTURES[name]) {
      const img = el('img', 'card-pic');
      img.src = PICTURES[name]; img.alt = TEXT[lang][name][0]; img.loading = 'lazy';
      card.append(img);
    } else card.insertAdjacentHTML('beforeend', `<svg class="card-pic" viewBox="0 0 320 180" aria-hidden="true">${DRAWINGS[name]}</svg>`);
    card.append(el('h3', '', TEXT[lang][name][0]), el('p', '', TEXT[lang][name][1]));
    return card;
  }));
}

function renderVersion() {
  if (!release) return;
  const mb = release.size ? ` · ${Math.round(release.size / 1048576)} ${TEXT[lang].mb}` : '';
  $('#version').textContent = release.tag + mb;
}

function renderNews() {
  const date = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  $('#news').replaceChildren(...notes.map((n) => {
    const box = el('article', 'entry'), time = el('time', '', date.format(new Date(n.date))), list = el('ul');
    time.dateTime = n.date;
    list.append(...n[lang].map((line) => el('li', '', line)));
    box.append(time, list);
    return box;
  }));
  $('#news-section').hidden = !notes.length;
}

function setLang(next, remember) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = TEXT[lang][e.dataset.i18n]; });
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderCards(); renderVersion(); renderNews();
  if (remember) try { localStorage.setItem('rs-home-lang', lang); } catch (e) { /* not remembered */ }
}

// ═══════ Start ═══════
document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

let saved = null;
try { saved = localStorage.getItem('rs-home-lang'); } catch (e) { /* no storage */ }
setLang(saved === 'en' || saved === 'ru' ? saved : /^ru\b/i.test(navigator.language || '') ? 'ru' : 'en');

if (VIDEO.file) {
  const v = el('video');
  v.src = VIDEO.file; v.controls = true; v.playsInline = true; v.preload = 'metadata';
  $('#video').replaceChildren(v);
} else if (VIDEO.youtube) {
  const f = el('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + VIDEO.youtube;
  f.title = 'Rainbow Skeleton'; f.allowFullscreen = true; f.loading = 'lazy';
  $('#video').replaceChildren(f);
}

const links = [['boosty', 'Boosty'], ['patreon', 'Patreon'], ['itch', 'itch.io']].filter(([k]) => SUPPORT[k]).map(([k, label]) => {
  const a = el('a', '', label);
  a.href = SUPPORT[k]; a.target = '_blank'; a.rel = 'noopener';
  return a;
});
$('#support').append(...links);
$('#support-soon').hidden = links.length > 0;

// The latest installer; on any failure the button keeps its link to the releases page
fetch('https://api.github.com/repos/himarielles-crypto/rainbow-skeleton-releases/releases/latest')
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((data) => {
    const exe = (data.assets || []).find((a) => /\.exe$/i.test(a.name));
    if (!exe) return;
    $('#download').href = exe.browser_download_url;
    release = { tag: data.tag_name, size: exe.size };
    renderVersion();
  })
  .catch(() => {});

// What's new: notes.json is made by build.js; without it the section stays hidden
fetch('notes.json', { cache: 'no-cache' })
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((data) => { notes = data; renderNews(); })
  .catch(() => {});
