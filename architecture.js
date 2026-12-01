const menu = document.querySelector('#menu');
document.querySelector('#open-menu').addEventListener('click', () => menu.showModal());
menu.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    menu.close();
    if (link.hash === '#compare') compare.open = true;
  });
});

const serviceRoot = document.querySelector('#service-tabs');
serviceRoot.innerHTML = '<div class="service-buttons" role="tablist" aria-label="Этапы работы">' +
  services.map((item, index) => `<button class="pill" id="tab-${item.id}" role="tab" aria-controls="panel-${item.id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${item.title}</button>`).join('') +
  '</div>' + services.map((item, index) => `<article class="service-panel" id="panel-${item.id}" role="tabpanel" aria-labelledby="tab-${item.id}" ${index ? 'hidden' : ''}><div class="service-copy"><h3>${item.title}</h3><p>${item.description}</p><a class="pill" href="detail.html?service=${item.id}">Об услуге</a></div><img src="assets/${item.image}" alt="${item.alt}" loading="lazy"></article>`).join('');
const tabs = Array.from(serviceRoot.querySelectorAll('[role=tab]'));
function selectTab(selected) {
  tabs.forEach(tab => {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const destinations = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1};
    const destination = destinations[event.key];
    if (!Number.isInteger(destination)) return;
    event.preventDefault();
    selectTab(tabs[destination]);
    tabs[destination].focus();
  });
});

const grid = document.querySelector('#project-grid');
function card(item, group) {
  return `<a class="${group}" href="detail.html?${group}=${item.id}" data-key="${item.id}" data-city="${item.id === 'kazan' ? 'kazan' : 'ekb'}"><span class="photo"><img src="assets/${item.image}" alt="${item.alt}" loading="lazy"></span><h3>${item.title}</h3><p>${item.category}</p></a>`;
}
grid.innerHTML = projects.map(item => card(item, 'project')).join('');
document.querySelector('#solution-grid').innerHTML = solutions.map(item => card(item, 'solution')).join('');

const filters = document.querySelectorAll('#project-filters button');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  grid.classList.toggle('is-filtered', filter !== 'all');
  grid.querySelectorAll('.project').forEach(link => { link.hidden = filter !== 'all' && link.dataset.city !== filter; });
}));

const materials = [
  ['Керамогранит','compare-porcelain.jpg','Плиты со стабильным рисунком и широким выбором форматов.'],
  ['Натуральный камень','compare-stone.jpg','У каждой плиты свой рисунок. При подборе учитывают массу и крепление.'],
  ['Металлические кассеты','compare-metal.jpg','Подходят для регулярной раскладки, сложных углов и акцентных элементов.'],
  ['Фиброцемент','clever-fibre.jpg','Панели для спокойного ритма фасада с разными фактурами и цветами.']
];
document.querySelector('#materials').innerHTML = materials.map(([name, image, copy]) =>
  `<article><img src="assets/${image}" alt="${name}" loading="lazy"><h3>${name}</h3><p>${copy}</p></article>`).join('');
const compare = document.querySelector('#compare');
compare.addEventListener('toggle', () => { if (compare.open) track('materials_open'); });
function openComparisonFromLink() {
  if (location.hash === '#compare') compare.open = true;
}
window.addEventListener('hashchange', openComparisonFromLink);
openComparisonFromLink();
document.querySelectorAll('[data-key]').forEach(link => {
  link.addEventListener('click', () => track(link.classList.contains('project') ? 'project_open' : 'solution_open', link.dataset.key));
});

const form = document.querySelector('#request');
const { topic, reach, method } = form.elements;
const draft = document.querySelector('#draft');
const incoming = new URLSearchParams(location.search);
const selectedItem = [[projects, 'project'], [solutions, 'solution'], [services, 'service']]
  .map(([items, key]) => items.find(item => item.id === incoming.get(key))).find(Boolean);
if (selectedItem) topic.value = selectedItem.title;

method.addEventListener('change', () => {
  const email = method.value === 'Почта';
  reach.type = email ? 'email' : 'tel';
  reach.autocomplete = email ? 'email' : 'tel';
  reach.value = '';
  document.querySelector('#contact-label').textContent = email ? 'Электронная почта' : 'Номер телефона';
});
form.addEventListener('input', () => { draft.hidden = true; });
form.addEventListener('focusin', () => track('brief_start'), {once:true});
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const lines = [
    'Здравствуйте! Прошу рассмотреть запрос на расчёт фасадных работ.',
    '', 'Решение или объект: ' + (values.get('topic').trim() || 'Уточняется'),
    'Описание: ' + values.get('object').trim(),
    'Имя: ' + values.get('person').trim(), values.get('method') + ': ' + values.get('reach').trim()
  ];
  document.querySelector('#email-draft').href = 'mailto:alphatec@yandex.ru?subject=' +
    encodeURIComponent('Запрос на расчёт фасада') + '&body=' + encodeURIComponent(lines.join('\n'));
  draft.hidden = false;
  document.querySelector('#email-draft').focus();
  track('lead_draft');
});
document.querySelector('#email-draft').addEventListener('click', () => track('lead_email_click'));

function enhanceProjectStory(story) {
  const layout = matchMedia('(min-width: 900px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)');
  const visual = story.querySelector('.story-visual');
  const framesContainer = visual.querySelector('.story-frames');
  const steps = Array.from(story.querySelectorAll('.story-step'));
  let frames = [];

  function showFrame(index) {
    frames.forEach((frame, position) => frame.toggleAttribute('data-active', position === index));
  }

  const observer = new IntersectionObserver(entries => {
    const activeStep = entries.find(entry => entry.intersectionRatio >= .5);
    if (activeStep) showFrame(steps.indexOf(activeStep.target));
  }, {threshold:.5});

  function updateLayout() {
    observer.disconnect();
    if (layout.matches && frames.length === 0) {
      frames = steps.map(step => {
        const frame = document.createElement('img');
        frame.alt = '';
        frame.loading = 'lazy';
        frame.decoding = 'async';
        frame.src = step.querySelector('img').getAttribute('src');
        return frame;
      });
      framesContainer.append(...frames);
    }
    visual.hidden = !layout.matches;
    story.classList.toggle('is-sticky-story', layout.matches);
    if (layout.matches) {
      showFrame(0);
      steps.forEach(step => observer.observe(step));
    }
  }

  updateLayout();
  layout.addEventListener('change', updateLayout);
}

if ('IntersectionObserver' in window) {
  const story = document.querySelector('.story-walkthrough');
  if (story) enhanceProjectStory(story);
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
      target.removeAttribute('data-motion-pending');
      target.classList.add('enter');
      reveal.unobserve(target);
    });
  }, {threshold:.12});
  document.querySelectorAll('[data-reveal], [data-scroll-reveal]').forEach(element => {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.setAttribute('data-motion-pending', '');
      reveal.observe(element);
    }
  });
}

