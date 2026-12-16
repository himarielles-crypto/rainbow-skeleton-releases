// ═══════ To fill in later ═══════
// Support links: an empty one is not shown; all empty: the section says "Soon"
const SUPPORT = { boosty: '', patreon: '', itch: '' };
// The promo video: a file beside the page (video: 'video/promo.mp4') OR a YouTube video id; both empty: "Video soon"
const VIDEO = { file: '', youtube: 'Pm8oDe3WjzY' };
// Pictures of the feature cards, e.g. rig: 'img/rig.webp' (16:9). Empty: the drawn placeholder. No game art, no Spine example art.
// The order is the order on the page: by what users ask for most (agreed with the user, 2026-12-08)
const PICTURES = { plugins: '', functions: '', aianim: '', transfer: '', smooth: '', rig: '', images: '', export: '' };
// "Handy in everyday work" under the cards: the keys of its lines in TEXT
const SMALL = ['smallBranch', 'smallClip', 'smallImport', 'smallBars', 'smallMorph', 'smallAlpha', 'smallSoft', 'smallColour', 'smallKey', 'smallCurves', 'smallWorld', 'smallOnion', 'smallUntangle', 'smallGuides'];

// ═══════ Texts ═══════
const TEXT = {
  en: {
    tagline: 'Free editor for Spine 4.1 and 3.8 JSON', download: 'Download for Windows', videoSoon: 'Video soon',
    discord: 'Join Discord', discordText: 'Found a bug or have an idea? Tell us in Discord.',
    filesTitle: 'Works with your files',
    filesText: 'Open your Spine 4.1 or 3.8 JSON, edit, export — your game’s Spine runtime plays it as before. With your Spine installed, .spine projects open and save through it (Spine CLI).',
    step1: 'Open', step1Text: 'Spine 4.1 or 3.8 JSON',
    step2: 'Edit', step2Text: 'Bones, meshes, animations',
    step3: 'Export', step3Text: 'Spine JSON for your game',
    allFeatures: 'Full feature list →', featTitle: 'What it does',newsTitle: 'What’s new', supportTitle: 'Support the project', soon: 'Soon', licence: 'Licence', mb: 'MB',
    plugins: ['Your own plugins, written by AI', 'Describe a task and a chatbot writes a plugin with its own settings panel. For example, a particle plugin.'],
    functions: ['Parametric animation', 'Copy the skeleton data into a chatbot and paste back its system of formulas for a simple motion, or write the formulas yourself: sway, shake, follow another bone with a delay. Tune the motion with sliders and bake it into optimized keys.'],
    aianim: ['Animation from words or video', 'Describe an animation to a chatbot and its answer becomes keys, or use motion capture for a rough draft.'],
    transfer: ['Move motion around', 'Animation presets: save the motion of one bone chain and put it onto another.'],
    smooth: ['Smooth and improve an animation', 'Smooth evens out the motion and optimizes the keys, Tune makes a swing wider and a hit snappier.'],
    rig: ['Quick rig adjustment', 'Set the rotation, the length of a bone and the position of a knee in one drag.'],
    images: ['Pictures right in the editor', 'Paint and fix pictures without leaving the editor.'],
    export: ['Show your animation anywhere', 'One .html file with all animations that plays on any device: send it to a client or the team.'],
    smallTitle: 'Handy in everyday work',
    smallBars: 'The timeline shows how transform keys change, attachment switches and colour.',
    smallKey: 'Put and remove keys with a double click.',
    smallMorph: 'The timeline and the graph switch with a smooth transition.',
    smallAlpha: 'Change the alpha by swiping the mouse across the colour swatch — the key is set for you.',
    smallSoft: 'Soft selection with Alt.',
    smallColour: 'Change the colour of several keys at once.',
    smallCurves: 'Ready-made and your own curves right in the right-click menu of a key.',
    smallWorld: 'Graph shows the world coordinates of a bone.',
    smallOnion: 'Static onion skin for a chosen stretch of the animation.',
    smallBranch: 'Copy a whole bone branch together with its constraints.',
    smallClip: 'Auto clipping with holes.',
    smallUntangle: 'Untangle a mesh.',
    smallImport: 'Import skeletons together with their animations.',
    smallGuides: 'Rulers and guides.'
  },
  ru: {
    tagline: 'Бесплатный редактор для Spine 4.1 и 3.8 JSON', download: 'Скачать для Windows', videoSoon: 'Скоро видео',
    discord: 'Присоединиться к Discord', discordText: 'Нашли ошибку или есть идея? Напишите нам в Discord.',
    filesTitle: 'Работает с вашими файлами',
    filesText: 'Откройте свой Spine 4.1 или 3.8 JSON, отредактируйте, экспортируйте — Spine-рантайм вашей игры играет его как прежде. Если у вас установлен Spine, проекты .spine открываются и сохраняются через него (Spine CLI).',
    step1: 'Открыть', step1Text: 'Spine 4.1 или 3.8 JSON',
    step2: 'Редактировать', step2Text: 'Кости, меши, анимации',
    step3: 'Экспортировать', step3Text: 'Spine JSON для вашей игры',
    allFeatures: 'Полный список возможностей →', featTitle: 'Что умеет',newsTitle: 'Что нового', supportTitle: 'Поддержать проект', soon: 'Скоро', licence: 'Лицензия', mb: 'МБ',
    plugins: ['Свои плагины от нейросети', 'Опишите задачу — чат-бот напишет плагин со своей панелью настроек. Например, плагин частиц.'],
    functions: ['Параметрическая анимация', 'Скопируйте данные скелета в чат-бот и вставьте от него систему формул для простого движения, либо напишите формулы сами: качание, тряска, следование за другой костью с задержкой. Движение настраивается ползунками и запекается в оптимизированные ключи.'],
    aianim: ['Анимация по описанию или из видео', 'Опишите анимацию чат-боту, и ответ станет ключами, или сделайте motion capture для наброска анимации.'],
    transfer: ['Перенос движения', 'Анимационные пресеты: движение одной цепочки костей можно сохранить и перенести на другую.'],
    smooth: ['Сглаживание и улучшение анимации', 'Smooth сглаживает движение и оптимизирует ключи, Tune делает замах шире, а удар резче.'],
    rig: ['Быстрая адаптация рига', 'Поворот, длина кости и положение колена задаются одним движением.'],
    images: ['Картинки прямо в редакторе', 'Картинки рисуются и правятся, не выходя из редактора.'],
    export: ['Покажите анимацию где угодно', 'Один файл .html на все анимации, который играет на любом устройстве: отправьте заказчику или команде.'],
    smallTitle: 'Удобно в работе',
    smallBars: 'На таймлайне видны изменения ключей трансформации, переключения аттачментов и цвета.',
    smallKey: 'Ключи ставятся и убираются двойным кликом.',
    smallMorph: 'Таймлайн и график переключаются плавным переходом.',
    smallAlpha: 'Прозрачность меняется свайпом мыши по семплу цвета — ключ ставится сам.',
    smallSoft: 'Мягкое выделение с Alt.',
    smallColour: 'Цвет нескольких ключей меняется сразу.',
    smallCurves: 'Готовые и свои кривые прямо в меню по правому клику на ключе.',
    smallWorld: 'Graph показывает мировые координаты кости.',
    smallOnion: 'Статичный Onion skin для выбранного фрагмента анимации.',
    smallBranch: 'Ветвь костей копируется целиком вместе с констрейнтами.',
    smallClip: 'Автоклиппинг с отверстиями.',
    smallUntangle: 'Распутывание меша.',
    smallImport: 'Импорт скелетов вместе с анимациями.',
    smallGuides: 'Линейки и направляющие.'
  }
};

// ═══════ Placeholder pictures of the cards (drawn here: abstract bones and curves) ═══════
const bone = (x, y, len, a, color, op = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a})" opacity="${op}"><path d="M0 0L10-7L${len} 0L10 7Z" fill="${color}"/><circle r="5" fill="#23262b" stroke="${color}" stroke-width="2.5"/></g>`;
const curve = (d, color, w = 3, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const dot = (x, y, r, color, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${op}"/>`;
const MESH_P = [[60, 40], [150, 25], [250, 45], [280, 120], [200, 160], [90, 150], [40, 100], [150, 90], [210, 95], [110, 100]];
const MESH_T = [[0, 1, 9], [1, 7, 9], [1, 2, 7], [2, 8, 7], [2, 3, 8], [3, 4, 8], [4, 7, 8], [4, 5, 9], [4, 9, 7], [5, 6, 9], [6, 0, 9]];
const pointer = (x, y) => `<path d="M${x} ${y}v26l7-6 5 11 6-3-5-10h9z" fill="#fff" stroke="#23262b" stroke-width="1.5"/>`;
const DRAWINGS = {
  transfer: bone(48, 140, 48, -70, '#9aa3ad') + bone(64, 95, 44, -20, '#9aa3ad') + bone(105, 80, 36, 20, '#9aa3ad') +
    curve('M140 92H182M172 82L182 92L172 102', '#ff6524') +
    bone(210, 140, 48, -70, '#ff6524') + bone(226, 95, 44, -20, '#ff2e88') + bone(267, 80, 36, 20, '#8b5cff'),
  images: MESH_T.map(t => `<path d="M${t.map(i => MESH_P[i].join(' ')).join('L')}Z" fill="#ff6524" fill-opacity=".08" stroke="#9aa3ad" stroke-width="1.5"/>`).join('') +
    MESH_P.map((p, i) => dot(p[0], p[1], 4.5, i > 6 ? '#ff6524' : '#36d6e7')).join('') +
    '<path d="M232 150l8-24 40-62 16 10-40 62z" fill="#8b5cff"/><path d="M232 150l8-24 16 10z" fill="#ff2e88"/>',
  export: '<rect x="40" y="30" width="110" height="130" rx="10" fill="none" stroke="#9aa3ad" stroke-width="2.5"/>' +
    '<text x="66" y="104" fill="#9aa3ad" font-family="Consolas,monospace" font-size="24">{ }</text>' + curve('M170 95H205M195 85L205 95L195 105', '#ff6524') +
    '<rect x="220" y="45" width="80" height="100" rx="10" fill="#ff6524" fill-opacity=".12" stroke="#ff6524" stroke-width="2.5"/><path d="M250 75L278 95L250 115Z" fill="#ff6524"/>',
  rig: curve('M70 40L130 150L250 140', '#9aa3ad', 2, 'stroke-dasharray="5 7"') +
    bone(70, 40, 106, 38, '#ff6524') + bone(153, 105, 103, 20, '#8b5cff') + dot(256, 140, 6, '#36d6e7') + pointer(155, 108),
  smooth: curve('M60 140L120 70L215 55L265 125', '#9aa3ad', 2, 'stroke-dasharray="5 7"') +
    curve('M60 140C70 20 250 0 265 125', '#ff6524', 4) + bone(160, 150, 92, -62, '#c8ccd2') + dot(60, 140, 6, '#36d6e7') + dot(265, 125, 6, '#36d6e7'),
  plugins: Array.from({ length: 34 }, (_, i) => {
    const t = i / 34, a = -Math.PI / 2 + Math.sin(i * 12.9) * .9, d = 20 + t * 110;
    return dot((160 + Math.cos(a) * d).toFixed(1), (152 + Math.sin(a) * d).toFixed(1), (6 - t * 4).toFixed(1), ['#ff6524', '#ff2e88', '#8b5cff'][i % 3], (1 - t * .6).toFixed(2));
  }).join('') + dot(160, 154, 9, '#fff'),
  functions: curve('M20 92Q45 20 70 92T120 92T170 92T220 92T270 92T320 92', '#8b5cff', 3) +
    curve('M20 92Q45 52 70 92T120 92T170 92T220 92T270 92T320 92', '#ff6524', 3, 'opacity=".7"') +
    '<text x="24" y="156" fill="#9aa3ad" font-family="Consolas,monospace" font-size="17">rot = sin(t * 6) * amp</text>',
  // words in a speech bubble, or a video frame with a person, become a pose of bones
  aianim: '<path d="M34 20h94a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10H74L58 90V74H34a10 10 0 0 1-10-10V30a10 10 0 0 1 10-10z" fill="none" stroke="#9aa3ad" stroke-width="2.5" stroke-linejoin="round"/>' +
    curve('M40 36H120M40 48H104M40 60H86', '#9aa3ad', 5, 'opacity=".5"') +
    '<rect x="24" y="102" width="114" height="62" rx="8" fill="none" stroke="#9aa3ad" stroke-width="2.5"/><path d="M40 121L58 133L40 145Z" fill="#9aa3ad" opacity=".6"/>' +
    dot(98, 117, 6, '#c8ccd2') + curve('M98 125V141M98 128L84 136M98 128L113 118M98 141L88 156M98 141L109 156', '#c8ccd2', 3.5) +
    curve('M156 47Q184 50 192 74M180 70L192 74L194 61M156 133Q184 130 192 106M180 110L192 106L194 119', '#ff6524') +
    bone(254, 112, 42, -96, '#ff6524') + bone(250, 78, 40, -150, '#ff2e88') + bone(216, 58, 34, -62, '#ff2e88') +
    bone(254, 112, 42, 116, '#8b5cff') + bone(254, 112, 42, 62, '#8b5cff') + dot(262, 52, 11, '#c8ccd2')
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

function renderSmall() {
  $('#small').replaceChildren(...SMALL.map((key) => el('li', '', TEXT[lang][key])));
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
  renderCards(); renderSmall(); renderVersion(); renderNews();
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
  f.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play an embed that sends no referrer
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
