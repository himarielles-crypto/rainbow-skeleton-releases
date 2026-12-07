// ═══════ To fill in later ═══════
// Support links: an empty one is not shown; all empty: the section says "Soon"
const SUPPORT = { boosty: '', patreon: '', itch: '' };
// The promo video: a file beside the page (video: 'video/promo.mp4') OR a YouTube video id; both empty: "Video soon"
const VIDEO = { file: '', youtube: '' };
// Pictures of the feature cards, e.g. onion: 'img/onion.webp' (16:9). Empty: the drawn placeholder. No game art, no Spine example art.
// The order is the order on the page, the most important first (user, 2026-12-08: functions and own plugins, then presets…)
const PICTURES = { functions: '', plugins: '', presets: '', tune: '', meshes: '', keys: '', export: '', onion: '' };

// ═══════ Texts ═══════
const TEXT = {
  en: {
    tagline: 'Free editor for Spine 4.1 JSON', download: 'Download for Windows', videoSoon: 'Video soon',
    filesTitle: 'Works with your files',
    filesText: 'Open your Spine 4.1 JSON, edit, export — your game’s Spine runtime plays it as before. Spine 3.8 JSON opens too.',
    step1: 'Open', step1Text: 'Spine 4.1 or 3.8 JSON',
    step2: 'Edit', step2Text: 'Bones, meshes, animations',
    step3: 'Export', step3Text: 'Spine 4.1 JSON for your game',
    allFeatures: 'Full feature list →', featTitle: 'What it does',newsTitle: 'What’s new', supportTitle: 'Support the project', soon: 'Soon', licence: 'Licence', mb: 'MB',
    functions: ['Functions instead of keys', 'Motion from a formula over time: rotate, translate, scale, shear, alpha. Follow another bone with a delay, tune it with sliders, or describe the rig to a chatbot and paste back ready formulas. Bake to keys, or let export bake it.'],
    plugins: ['Your own plugins, written by AI', 'Describe a task, a chatbot writes the plugin. It gets its own panel with sliders, colours and presets, runs safely and undoes in one step. Particles come built in.'],
    presets: ['Animation presets', 'Move the motion of one bone chain onto another and stretch it to any length. Save formulas as presets and reuse them in every project.'],
    tune: ['Tune animation', 'Improves a whole animation: a wider, rounder path of a weapon or hand, smoother motion, a snappier strike. Compare before and after.'],
    meshes: ['Meshes and pictures', 'Trace outlines and meshes for many pictures at once, clipping masks with holes, untangle vertices, move weights to any bone, quick-edit a picture.'],
    keys: ['Keys and curves', 'Right-click a key and pick its curve from pictures; save your own curves for every project. On the timeline, the thicker the bar between two keys, the bigger the change. Reduce and Smooth remove extra keys and smooth the motion.'],
    export: ['Export anywhere', 'Spine JSON with an atlas, a single web page that plays in any browser, MP4 or transparent WebM.'],
    onion: ['Onion silhouettes over a range', 'Silhouettes of the whole character along a stretch of the timeline. It can follow the playhead; the colour runs from red to green.']
  },
  ru: {
    tagline: 'Бесплатный редактор для Spine 4.1 JSON', download: 'Скачать для Windows', videoSoon: 'Скоро видео',
    filesTitle: 'Работает с вашими файлами',
    filesText: 'Откройте свой Spine 4.1 JSON, отредактируйте, экспортируйте — Spine-рантайм вашей игры играет его как прежде. Spine 3.8 JSON тоже открывается.',
    step1: 'Открыть', step1Text: 'Spine 4.1 или 3.8 JSON',
    step2: 'Редактировать', step2Text: 'Кости, меши, анимации',
    step3: 'Экспортировать', step3Text: 'Spine 4.1 JSON для вашей игры',
    allFeatures: 'Полный список возможностей →', featTitle: 'Что умеет',newsTitle: 'Что нового', supportTitle: 'Поддержать проект', soon: 'Скоро', licence: 'Лицензия', mb: 'МБ',
    functions: ['Формулы вместо ключей', 'Движение формулой от времени: rotate, translate, scale, shear, alpha. Следование за другой костью с задержкой, ползунки — или опишите риг чат-боту и вставьте готовые формулы. Запекание в ключи вручную или при экспорте.'],
    plugins: ['Свои плагины от нейросети', 'Опишите задачу — чат-бот напишет плагин. У него своя панель с ползунками, цветами и пресетами, он работает безопасно и отменяется одним шагом. Частицы встроены.'],
    presets: ['Пресеты анимации', 'Движение одной цепочки костей переносится на другую и растягивается на нужную длину. Формулы сохраняются пресетами для всех проектов.'],
    tune: ['Tune animation', 'Улучшает анимацию целиком: путь оружия или руки шире и круглее, движение плавнее, удар резче. Сравнение «до» и «после».'],
    meshes: ['Меши и картинки', 'Контуры и меши сразу для многих картинок, маски клиппинга с дырками, распутывание вершин, перенос весов на любую кость, быстрая правка картинки.'],
    keys: ['Ключи и кривые', 'Правый клик по ключу — и форма кривой выбирается по картинкам; свои кривые сохраняются для всех проектов. На таймлайне чем толще полоса между ключами, тем сильнее меняется значение. Reduce и Smooth убирают лишние ключи и сглаживают движение.'],
    export: ['Экспорт куда угодно', 'Spine JSON с атласом, одна веб-страница, которая играет в любом браузере, MP4 и прозрачный WebM.'],
    onion: ['Onion: силуэты в отрезке', 'Силуэты всего персонажа в отрезке таймлайна. Отрезок может идти за ползунком, цвет идёт от красного к зелёному.']
  }
};

// ═══════ Placeholder pictures of the cards (drawn here: abstract bones and curves) ═══════
const bone = (x, y, len, a, color, op = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a})" opacity="${op}"><path d="M0 0L10-7L${len} 0L10 7Z" fill="${color}"/><circle r="5" fill="#23262b" stroke="${color}" stroke-width="2.5"/></g>`;
const curve = (d, color, w = 3, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const dot = (x, y, r, color, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${op}"/>`;
const MESH_P = [[60, 40], [150, 25], [250, 45], [280, 120], [200, 160], [90, 150], [40, 100], [150, 90], [210, 95], [110, 100]];
const MESH_T = [[0, 1, 9], [1, 7, 9], [1, 2, 7], [2, 8, 7], [2, 3, 8], [3, 4, 8], [4, 7, 8], [4, 5, 9], [4, 9, 7], [5, 6, 9], [6, 0, 9]];
// six small curve tiles: [x1, y1, x2, y2] of a Bezier from the bottom left to the top right of a 75×60 box (null: stepped)
const TILES = [[30, 60, 45, 0], [0, 60, 75, 0], [60, 60, 15, 0], [25, 35, 50, 25], [40, 80, 35, -20], null];
const DRAWINGS = {
  presets: bone(48, 140, 48, -70, '#9aa3ad') + bone(64, 95, 44, -20, '#9aa3ad') + bone(105, 80, 36, 20, '#9aa3ad') +
    curve('M140 92H182M172 82L182 92L172 102', '#ff6524') +
    bone(210, 140, 48, -70, '#ff6524') + bone(226, 95, 44, -20, '#ff2e88') + bone(267, 80, 36, 20, '#8b5cff'),
  meshes: MESH_T.map(t => `<path d="M${t.map(i => MESH_P[i].join(' ')).join('L')}Z" fill="#ff6524" fill-opacity=".08" stroke="#9aa3ad" stroke-width="1.5"/>`).join('') +
    MESH_P.map((p, i) => dot(p[0], p[1], 4.5, i > 6 ? '#ff6524' : '#36d6e7')).join(''),
  keys: TILES.map((c, i) => {
    const x = 30 + (i % 3) * 95, y = 25 + Math.floor(i / 3) * 80, on = i === 0, col = on ? '#ff6524' : '#9aa3ad';
    const d = c ? `M${x} ${y + 60}C${x + c[0]} ${y + c[1]} ${x + c[2]} ${y + c[3]} ${x + 75} ${y}` : `M${x} ${y + 60}H${x + 40}V${y}H${x + 75}`;
    return `<rect x="${x - 8}" y="${y - 8}" width="91" height="76" rx="8" fill="none" stroke="${on ? '#ff6524' : '#444a54'}" stroke-width="2"/>` + curve(d, col, 2.5);
  }).join(''),
  export: '<rect x="40" y="30" width="110" height="130" rx="10" fill="none" stroke="#9aa3ad" stroke-width="2.5"/>' +
    '<text x="66" y="104" fill="#9aa3ad" font-family="Consolas,monospace" font-size="24">{ }</text>' + curve('M170 95H205M195 85L205 95L195 105', '#ff6524') +
    '<rect x="220" y="45" width="80" height="100" rx="10" fill="#ff6524" fill-opacity=".12" stroke="#ff6524" stroke-width="2.5"/><path d="M250 75L278 95L250 115Z" fill="#ff6524"/>',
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
