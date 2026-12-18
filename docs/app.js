// ═══════ To fill in later ═══════
// Support links: an empty one is not shown; all empty: the section says "Soon"
const SUPPORT = { boosty: '', patreon: '', itch: '' };
// The promo video: a file beside the page (video: 'video/promo.mp4') OR a YouTube video id; both empty: "Video soon"
const VIDEO = { file: '', youtube: 'yi_4dxvpqBU' };
// Pictures of the feature cards, e.g. rig: 'img/rig.webp' (16:9). Empty: the drawn placeholder. No game art, no other editor's example art.
// The order is the order on the page (agreed with the user, 2026-12-18); the texts are the same in build.js
const PICTURES = { functions: '', trails: '', plugins: '', export: '', images: '', transfer: '', rig: '', aianim: '', smooth: '' };
// "Handy in work" under the cards: the lines [name, text] are `small` in TEXT

// ═══════ Texts ═══════
const TEXT = {
  en: {
    tagline: 'Free editor for 2D skeletal animation in JSON', download: 'Download for Windows', videoSoon: 'Video soon',
    discord: 'Join Discord', discordText: 'Found a bug or have an idea? Tell us in Discord.',
    filesTitle: 'How it works',
    filesText: 'Create skeletal animation from scratch or open an existing one in JSON. Rainbow Skeleton saves it as JSON compatible with the Spine 4.1 and 3.8 runtimes, so if your game already uses one of them, the animations work in it as they are.',
    step1: 'Create or open', step1Text: 'A new skeleton from scratch or an existing JSON animation',
    step2: 'Animate', step2Text: 'Bones, meshes, animations',
    step3: 'Export', step3Text: 'JSON for the Spine 4.1 or 3.8 runtime',
    allFeatures: 'Full feature list →', featTitle: 'What it does',newsTitle: 'What’s new', supportTitle: 'Support the project', soon: 'Soon', licence: 'Licence', mb: 'MB',
    functions: ['Animation with formulas', 'Sway, shake, a bouncing ball, following another bone. Describe the motion to a chatbot and it sends back formulas. Adjust the sliders, then bake it into ordinary keys.'],
    trails: ['Bone trajectories', 'The path of every bone is seen right on the skeleton, for several bones at once. You can see where the motion jerks.'],
    plugins: ['Your own plugins', 'Tell a chatbot what you need and it writes a plugin with a settings panel. Particles are already built in.'],
    export: ['Animation in one .html file', 'Opens in any browser. Draw and write notes right on the frame and send it to a client or your team.'],
    images: ['Pictures right in the editor', 'Paint and fix them without leaving the program.'],
    transfer: ['Motion transfer', 'Save the motion of one bone chain and put it onto another.'],
    rig: ['Quick rig adjustment', 'Rotation, bone length and the knee are set in one mouse drag.'],
    aianim: ['Animation from video or words', 'Film a person, and the skeleton repeats the motion. Or describe an animation to a chatbot and it sends back keys.'],
    smooth: ['Smoothing and polish', 'Smooth removes jitter and extra keys. Tune makes a swing wider and a hit snappier.'],
    smallTitle: 'Handy in work',
    small: [
      ['Key by double click', 'Double click a row to put a key, double click a key to remove it.'],
      ['Curves by pictures', 'Pick the interpolation by its picture right in the key’s menu. Your own curves are saved for all projects.'],
      ['Auto clipping', 'The mask is made from the picture by itself, holes included.'],
      ['Copy a bone branch', 'The whole branch is copied together with its constraints.'],
      ['Freeze frame in Preview', 'Stop on any frame and edit the skeleton: the result is seen at once.'],
      ['Relative', 'Move a bone, and all its keys in the animation move with it.'],
      ['First = last', 'Edit the start of a loop, and the end changes by itself.'],
      ['Timeline bars', 'See where keys change the value, where pictures and colour switch.'],
      ['Alpha by swipe', 'Swipe the mouse across the colour swatch, and the key is set by itself.'],
      ['Soft selection', 'Hold Alt and drag vertices: the neighbouring vertices follow.'],
      ['Mesh past the picture edge', 'A mesh can reach past the edge of the picture, the margins are added by themselves.'],
      ['Weight transfer', 'Weights move to any other bone, even one not bound yet.'],
      ['Untangle', 'Untangles a twisted mesh with one button.']
    ]
  },
  ru: {
    tagline: 'Бесплатный редактор 2D-скелетной анимации в формате JSON', download: 'Скачать для Windows', videoSoon: 'Скоро видео',
    discord: 'Присоединиться к Discord', discordText: 'Нашли ошибку или есть идея? Напишите нам в Discord.',
    filesTitle: 'Как это работает',
    filesText: 'Создавайте скелетную анимацию с нуля или открывайте готовую в формате JSON. Rainbow Skeleton сохраняет её в JSON, совместимом с рантаймами Spine 4.1 и 3.8: если ваша игра уже использует один из них, анимации подключаются к ней без доработок.',
    step1: 'Создать или открыть', step1Text: 'Новый скелет с нуля или готовая анимация в JSON',
    step2: 'Анимировать', step2Text: 'Кости, меши, анимации',
    step3: 'Экспортировать', step3Text: 'JSON для рантайма Spine 4.1 или 3.8',
    allFeatures: 'Полный список возможностей →', featTitle: 'Что умеет',newsTitle: 'Что нового', supportTitle: 'Поддержать проект', soon: 'Скоро', licence: 'Лицензия', mb: 'МБ',
    functions: ['Анимация формулами', 'Качание, тряска, мяч, движение вслед за другой костью. Опишите движение чат-боту, и он пришлёт формулы. Крутите ползунки, а в конце запекайте в обычные ключи.'],
    trails: ['Траектории костей', 'Путь каждой кости виден прямо на скелете, сразу для нескольких костей. Видно, где движение дёргается.'],
    plugins: ['Свои плагины', 'Опишите чат-боту, что нужно, и он напишет плагин с панелью настроек. Частицы уже встроены.'],
    export: ['Анимация в одном файле .html', 'Открывается в любом браузере. Рисуйте и пишите правки прямо на кадре и отправляйте заказчику или команде.'],
    images: ['Картинки прямо в редакторе', 'Рисуйте и правьте, не выходя из программы.'],
    transfer: ['Перенос движения', 'Сохраните движение одной цепочки костей и наденьте его на другую.'],
    rig: ['Быстрая подгонка рига', 'Поворот, длина кости и колено ставятся одним движением мыши.'],
    aianim: ['Анимация из видео и по словам', 'Снимите человека на видео, и скелет повторит движение. Или опишите анимацию чат-боту, и он пришлёт ключи.'],
    smooth: ['Сглаживание и доводка', 'Smooth убирает дрожь и лишние ключи. Tune делает замах шире, а удар резче.'],
    smallTitle: 'Удобно в работе',
    small: [
      ['Ключ двойным кликом', 'Двойной клик по строке ставит ключ, двойной клик по ключу убирает его.'],
      ['Кривые по картинкам', 'Нужную интерполяцию выбираете по картинкам прямо в меню ключа. Свои кривые сохраняются для всех проектов.'],
      ['Автоклиппинг', 'Маска строится по картинке сама, вместе с дырками.'],
      ['Копия ветви костей', 'Вся ветвь копируется вместе с констрейнами.'],
      ['Стоп-кадр в Preview', 'Остановитесь на любом кадре и правьте скелет: результат виден сразу.'],
      ['Relative', 'Сдвиньте кость, и все её ключи в анимации сдвинутся вместе с ней.'],
      ['First = last', 'Правите начало цикла, и конец меняется сам.'],
      ['Полосы на таймлайне', 'Видно, где ключи меняют значение, где переключаются картинки и цвет.'],
      ['Прозрачность свайпом', 'Проведите мышью по образцу цвета, и ключ поставится сам.'],
      ['Мягкое выделение', 'Зажмите Alt и тяните вершины: соседние вершины пойдут следом.'],
      ['Меш за краем картинки', 'Меш можно вывести за край картинки, поля добавятся сами.'],
      ['Перенос весов', 'Веса переходят на любую другую кость, даже на ещё не привязанную.'],
      ['Untangle', 'Распутывает перекрученный меш одной кнопкой.']
    ]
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
// two bones: the tip draws a figure of eight, the joint its own path; dots at equal times
const trails = () => {
  const X = 54, Y = 152, L1 = 100, L2 = 150, DEG = 180 / Math.PI;
  const pose = (t) => {
    const tx = 228 + 56 * Math.sin(t), ty = 88 + 50 * Math.sin(2 * t), d = Math.hypot(tx - X, ty - Y);
    const a = Math.atan2(ty - Y, tx - X) - Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
    const jx = X + L1 * Math.cos(a), jy = Y + L1 * Math.sin(a);
    return { a: a * DEG, jx, jy, b: Math.atan2(ty - jy, tx - jx) * DEG, tx, ty };
  };
  const steps = Array.from({ length: 73 }, (_, i) => pose(i / 36 * Math.PI)), now = pose(1.05);
  const path = (x, y) => 'M' + steps.map((p) => p[x].toFixed(1) + ' ' + p[y].toFixed(1)).join('L');
  const dots = (x, y, r, color) => steps.filter((_, i) => i % 3 === 0 && i < 72).map((p) => dot(p[x].toFixed(1), p[y].toFixed(1), r, color)).join('');
  return curve(path('jx', 'jy'), '#8b5cff', 2.5, 'opacity=".8"') + dots('jx', 'jy', 2.5, '#8b5cff') +
    curve(path('tx', 'ty'), '#ff6524', 4, 'stroke-linejoin="round"') + dots('tx', 'ty', 4, '#ff6524') +
    bone(X, Y, L1, now.a.toFixed(1), '#9aa3ad') + bone(now.jx.toFixed(1), now.jy.toFixed(1), L2, now.b.toFixed(1), '#c8ccd2') +
    dot(now.tx.toFixed(1), now.ty.toFixed(1), 7, '#36d6e7');
};
const DRAWINGS = {
  trails: trails(),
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
  $('#small').replaceChildren(...TEXT[lang].small.map(([name, text]) => {
    const li = el('li');
    li.append(el('b', '', name + '.'), ' ' + text);
    return li;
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
