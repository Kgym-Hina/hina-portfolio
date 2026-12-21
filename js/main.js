const $ = selector => document.querySelector(selector);
const filter = $('sl-radio-group');
const dialog = $('#detail');
const language = $('#language');
const expand = $('#expand');
const theme = $('#theme');
let activeTech = '';
let openProject;
let slideIndex = 0;
let lang = preferences.language();

const localized = (zh, en) => lang === 'zh' ? zh : en;
const projectName = project => localized(project.zhName || project.name, project.name);
const imagePath = file => 'assets/images/' + (file.includes('.') ? file : file + '.webp');
const compact = matchMedia('(max-width: 730px)');

function techButton(tech, fromCard = false) {
  const button = document.createElement('button');
  button.className = 'tag';
  button.textContent = tech || localized('全部', 'All');
  button.setAttribute('aria-pressed', tech === activeTech);
  button.onclick = async () => {
    activeTech = activeTech === tech ? '' : tech;
    expand.setAttribute('aria-expanded', 'false');
    if (dialog.open) await dialog.hide();
    renderWork();
    $('#tags [aria-pressed=true]').focus({ preventScroll: true });
    if (fromCard || $('#work').getBoundingClientRect().top < 0) {
      $('#work').scrollIntoView();
    }
  };
  return button;
}

function addTech(container, project) {
  const tags = project.stack.map(tech => techButton(tech, true));
  container.replaceChildren(...tags);
  const source = project.tags.includes('calvin') ? 'Calvin' : project.tags.includes('upwork') ? 'Upwork' : '';
  if (source) {
    const label = document.createElement('button');
    label.onclick = async () => {
      if (dialog.open) await dialog.hide();
      activeTech = '';
      filter.value = source.toLowerCase();
      expand.setAttribute('aria-expanded', 'false');
      renderWork();
      $('#work').scrollIntoView();
      $('#tags .tag').focus({ preventScroll: true });
    };
    label.textContent = source;
    label.className = 'source';
    container.prepend(label);
  }
}

function renderDetail(project) {
  const [summary, story, ...captions] = project[lang];
  dialog.label = projectName(project);
  $('#overview').textContent = summary;
  $('#story').textContent = story;
  addTech($('#stack'), project);
  const slides = $('#slides');
  const caption = $('#caption');
  slides.hidden = caption.hidden = !project.images.length;
  slides.replaceChildren();
  caption.replaceChildren();
  if (project.images.length) {
    const photo = new Image();
    slides.append(photo);
    const buttons = captions.map((text, i) => {
      const button = document.createElement('button');
      button.textContent = text;
      button.onclick = () => select(i);
      return button;
    });
    function select(index) {
      slideIndex = index;
      photo.src = imagePath(project.images[index]);
      photo.alt = captions[index];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    }
    if (buttons.length > 1) caption.append(...buttons);
    else caption.textContent = captions[0];
    select(slideIndex);
  }
}

function showProject(project) {
  openProject = project;
  slideIndex = 0;
  renderDetail(project);
  dialog.show();
}

function makeCard(project, index) {
  const [summary, , ...captions] = project[lang];
  const card = document.createElement('article');
  card.className = 'project glass';
  card.innerHTML = `<button class="open"><strong><svg aria-hidden="true"><use href="#arrow"/></svg></strong>
    <span class="summary"></span></button><div class="stack"></div>`;
  const open = card.querySelector('.open');
  open.onclick = () => {
    open.focus({ preventScroll: true });
    showProject(project);
  };
  card.querySelector('strong').prepend(projectName(project));
  card.querySelector('.summary').textContent = summary;
  addTech(card.querySelector('.stack'), project);
  if (project.images.length) {
    const cover = document.createElement('span');
    const key = project.images[0].split(/[.-]/)[0];
    cover.className = 'cover ' + key;
    const count = { printer: 2, sooner: 2, boardpeek: 2, workspace: 2, forge: 2, night: 2 }[key] || 1;
    project.images.slice(0, count).forEach((file, i) => {
      const img = new Image();
      img.loading = index < 3 ? 'eager' : 'lazy';
      img.src = imagePath(file);
      img.alt = captions[i];
      cover.append(img);
    });
    open.prepend(cover);
  } else {
    card.classList.add('compact');
  }
  return card;
}

function renderTags(scope) {
  const counts = new Map();
  for (const project of scope) {
    for (const tech of project.stack) counts.set(tech, (counts.get(tech) || 0) + 1);
  }
  if (!counts.has(activeTech)) activeTech = '';
  const ordered = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b));
  const top = ordered.slice(0, compact.matches ? 3 : 8);
  if (activeTech && !top.includes(activeTech)) top[top.length - 1] = activeTech;
  const rest = ordered.filter(t => !top.includes(t)).sort((a, b) => a.localeCompare(b));
  $('#tags').replaceChildren(...['', ...top].map(t => techButton(t)));
  expand.hidden = !rest.length;
  const expanded = expand.getAttribute('aria-expanded') === 'true';
  expand.textContent = expanded ? localized('收起 −', 'Less −') : localized('更多 +', 'More +');
  $('#more-tags').hidden = !expanded || !rest.length;
  const panel = $('#more-tags');
  if (panel.hidden) {
    panel.replaceChildren();
    return;
  }
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = localized('搜索技术标签', 'Find a technology');
  search.setAttribute('aria-label', search.placeholder);
  const choices = document.createElement('div');
  choices.className = 'choices';
  const update = () => {
    const query = search.value.trim().toLowerCase();
    const matches = query ? ordered.filter(t => t.toLowerCase().includes(query)) : rest;
    choices.replaceChildren(...matches.map(t => techButton(t)));
    if (!matches.length) choices.textContent = localized('没有匹配的标签', 'No matching tags');
  };
  search.oninput = update;
  search.onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      choices.querySelector('button')?.click();
    }
    if (event.key === 'Escape' && !search.value) {
      expand.click();
      expand.focus();
    }
  };
  panel.replaceChildren(search, choices);
  update();
}

function categoryProjects() {
  return projects.filter(p => filter.value === 'all' || p.tags.includes(filter.value));
}

function renderWork() {
  const scope = categoryProjects();
  renderTags(scope);
  const visible = scope.filter(p => !activeTech || p.stack.includes(activeTech));
  $('small').textContent = visible.length;
  const cards = visible.map(makeCard);
  $('#projects').replaceChildren(...cards.filter(card => !card.classList.contains('compact')));
  $('#index').replaceChildren(...cards.filter(card => card.classList.contains('compact')));
}

function render() {
  document.documentElement.lang = localized('zh-CN', 'en');
  document.title = localized('BG8LRR · 作品集', 'BG8LRR · Portfolio');
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.zh ??= el.textContent;
    el.textContent = el.dataset[lang];
  });
  $('meta[name="description"]').content = localized(
    'BG8LRR 的嵌入式、移动端与全栈开发作品集。',
    'Embedded systems, mobile apps and full-stack projects by BG8LRR.'
  );
  $('#locale').textContent = localized('中', 'EN');
  language.setAttribute('aria-label', localized('语言', 'Language'));
  theme.setAttribute('aria-label', localized('外观', 'Appearance'));
  language.value = preferences.mode.language;
  theme.value = preferences.mode.theme;
  filter.label = localized('按领域筛选', 'Filter projects');
  if (dialog.open) renderDetail(openProject);
  renderWork();
}

$('#year').textContent = new Date().getFullYear();
theme.addEventListener('change', () => {
  preferences.set('theme', theme.value);
  preferences.applyTheme();
});
function syncLanguage() {
  const next = preferences.language();
  if (lang === next) return;
  lang = next;
  render();
}
language.addEventListener('change', () => {
  preferences.set('language', language.value);
  syncLanguage();
});
window.addEventListener('languagechange', syncLanguage);
expand.onclick = () => {
  expand.setAttribute('aria-expanded', String(expand.getAttribute('aria-expanded') !== 'true'));
  renderTags(categoryProjects());
};
compact.addEventListener('change', () => renderTags(categoryProjects()));
filter.addEventListener('sl-change', () => {
  expand.setAttribute('aria-expanded', 'false');
  renderWork();
});
render();
