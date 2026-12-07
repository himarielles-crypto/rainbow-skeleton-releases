// The feature reference. Data: features.json, made by build.js from docs/RAINBOW_VS_SPINE.md and its _en copy
const TEXT = {
  en: {
    back: '← Home page', title: 'Feature list', licence: 'Licence', failed: 'The list could not be loaded.',
    intro: 'Main features, handy in work, details. Mostly what Rainbow Skeleton adds to Spine or does differently. Each line: name, what it does, where it is in the program.',
    checked: ' Compared with the Spine User Guide as of '
  },
  ru: {
    back: '← На главную', title: 'Список возможностей', licence: 'Лицензия', failed: 'Не удалось загрузить список.',
    intro: 'Главное, удобно в работе, подробности. В основном то, что Rainbow Skeleton добавляет к Spine или делает иначе. В строке: название, что делает, где в программе.',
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
  const link = (id, text) => {
    const a = el('a', '', text);
    a.href = '#' + id;
    return a;
  };
  // contents: a column per tier with its groups
  $('#contents').replaceChildren(...data.tiers.map((tier) => {
    const box = el('div'), list = el('ul');
    list.append(...tier.groups.filter((g) => g[lang]).map((g) => {
      const li = el('li');
      li.append(link(g.id, g[lang]));
      return li;
    }));
    box.append(link(tier.id, tier[lang]), list);
    return box;
  }));
  $('#list').replaceChildren(...data.tiers.map((tier) => {
    const box = el('section');
    box.id = tier.id;
    box.append(el('h2', '', tier[lang]));
    for (const g of tier.groups) {
      const part = el('div', 'group'), list = el('ul');
      part.id = g.id;
      if (g[lang]) part.append(el('h3', '', g[lang]));
      list.append(...g.items.map(row));
      part.append(list);
      box.append(part);
    }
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
