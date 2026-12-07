// The feature reference. Data: features.json, made by build.js from docs/RAINBOW_VS_SPINE.md and its _en copy
const TEXT = {
  en: {
    back: '← Home page', title: 'Feature list', licence: 'Licence', failed: 'The list could not be loaded.',
    intro: 'What Rainbow Skeleton adds to or does differently from Spine. Each line: name, what it does, where it is in the program.',
    checked: ' Compared with the Spine User Guide as of '
  },
  ru: {
    back: '← На главную', title: 'Список возможностей', licence: 'Лицензия', failed: 'Не удалось загрузить список.',
    intro: 'Что Rainbow Skeleton добавляет к Spine или делает иначе. В строке: название, что делает, где в программе.',
    checked: ' Сверено с Spine User Guide на '
  }
};

const $ = (s) => document.querySelector(s);
let lang = 'en', data = null, failed = false;

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

// `code` of the source doc
function rich(parent, text) {
  text.split('`').forEach((part, i) => { if (part) parent.append(i % 2 ? el('code', '', part) : part); });
  return parent;
}

function row(entry) {
  const item = entry[lang] || entry.ru, li = el('li');
  if (lang === 'en' && !entry.en) li.lang = 'ru';
  if (!item.name) return rich(li, item.text);
  li.append(rich(el('b'), item.name), ' — ');
  rich(li, item.text);
  if (item.where) li.append(' ', rich(el('span', 'where'), item.where));
  return li;
}

function render() {
  const t = TEXT[lang];
  $('#intro').textContent = failed ? t.failed : t.intro + (data && data.checked ? t.checked + data.checked + '.' : '');
  if (!data) return;
  $('#contents').replaceChildren(...data.sections.map((s, i) => {
    const li = el('li'), a = el('a', '', s[lang]);
    a.href = '#s' + (i + 1);
    li.append(a);
    return li;
  }));
  $('#list').replaceChildren(...data.sections.map((s, i) => {
    const box = el('section'), list = el('ul');
    box.id = 's' + (i + 1);
    list.append(...s.items.map(row));
    box.append(el('h2', '', s[lang]), list);
    return box;
  }));
}

function setLang(next, remember) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = TEXT[lang][e.dataset.i18n]; });
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  render();
  if (remember) try { localStorage.setItem('rs-home-lang', lang); } catch (e) { /* not remembered */ }
}

document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

let saved = null;
try { saved = localStorage.getItem('rs-home-lang'); } catch (e) { /* no storage */ }
setLang(saved === 'en' || saved === 'ru' ? saved : /^ru\b/i.test(navigator.language || '') ? 'ru' : 'en');

fetch('features.json', { cache: 'no-cache' })
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((json) => {
    data = json;
    render();
    // a link to a section: the section exists only now
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  })
  .catch(() => { failed = true; render(); });
