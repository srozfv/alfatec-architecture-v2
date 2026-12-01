const menu = document.querySelector('#menu');
document.querySelector('#open-menu').addEventListener('click', () => menu.showModal());
menu.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    menu.close();
    if (link.hash === '#compare') compare.open = true;
  });
});

const grid = document.querySelector('#project-grid');
function card(item, group) {
  return `<a class="${group}" href="detail.html?${group}=${item.id}" data-key="${item.id}" data-city="${item.id === 'kazan' ? 'kazan' : 'ekb'}"><span class="photo"><img src="assets/${item.image}" alt="${item.alt}" loading="lazy"></span><h3>${item.title}</h3><p>${item.category}</p></a>`;
}
const photoGrid = document.querySelector('#project-photos');
const projectCity = item => item.id === 'kazan' ? 'kazan' : 'ekb';
grid.innerHTML = projects.map(item => `
  <article class="project model-card" data-city="${projectCity(item)}">
    <div data-building-model="${item.id}"></div>
    <div class="model-card-copy">
      <h3>${item.title}</h3><p>${item.category}</p>
      <a class="pill model-project-link" href="detail.html?project=${item.id}" data-key="${item.id}" data-project-link>Смотреть объект</a>
    </div>
  </article>`).join('');
photoGrid.innerHTML = projects.map(item => `
  <a class="project-photo-card" href="detail.html?project=${item.id}#gallery" data-city="${projectCity(item)}" data-key="${item.id}" data-project-link>
    <span class="photo"><img src="assets/${item.image}" alt="${item.alt}" loading="lazy"></span>
    <h3>${item.title}</h3><p>${item.category}</p>
  </a>`).join('');
const photoGroups = document.querySelector('#portfolio-photo-groups');
photoGroups.innerHTML = projects.map(item => `
  <details class="portfolio-photo-group" id="photos-${item.id}" data-city="${projectCity(item)}" tabindex="-1">
    <summary>${item.title}</summary>
    <div class="detail-gallery-grid">${projectPhotos(item).map(projectPhotoFigure).join('')}</div>
  </details>`).join('');
function openLinkedGallery() {
  const gallery = document.getElementById(location.hash.slice(1));
  if (gallery?.classList.contains('portfolio-photo-group')) gallery.open = true;
}
window.addEventListener('hashchange', openLinkedGallery);
openLinkedGallery();
document.querySelector('#solution-grid').innerHTML = solutions.map(item => card(item, 'solution')).join('');

const filters = document.querySelectorAll('#project-filters button');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  grid.classList.toggle('is-filtered', filter !== 'all');
  [grid, photoGrid, photoGroups].forEach(container => {
    container.querySelectorAll('[data-city]').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.city !== filter;
    });
  });
}));

const materials = [
  ['Керамогранит','compare-porcelain.jpg','Плиты со стабильным рисунком и широким выбором форматов.'],
  ['Натуральный камень','compare-travertine.webp','У каждой плиты свой рисунок. При подборе учитывают массу и крепление.','Фактура натурального травертина на фасаде'],
  ['Металлические кассеты','compare-metal.jpg','Подходят для регулярной раскладки, сложных углов и акцентных элементов.'],
  ['Фиброцемент','clever-fibre.jpg','Панели для спокойного ритма фасада с разными фактурами и цветами.']
];
document.querySelector('#materials').innerHTML = materials.map(([name, image, copy, alt = name]) =>
  `<article><img src="assets/${image}" alt="${alt}" loading="lazy"><h3>${name}</h3><p>${copy}</p></article>`).join('');
const compare = document.querySelector('#compare');
compare.addEventListener('toggle', () => { if (compare.open) track('materials_open'); });
function openComparisonFromLink() {
  if (location.hash === '#compare') compare.open = true;
}
window.addEventListener('hashchange', openComparisonFromLink);
openComparisonFromLink();
document.querySelectorAll('[data-key]').forEach(link => {
  link.addEventListener('click', () => track(link.hasAttribute('data-project-link') ? 'project_open' : 'solution_open', link.dataset.key));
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
  let requestedIndex = -1;

  async function showFrame(index) {
    requestedIndex = index;
    const frame = frames[index];
    frame.loading = 'eager';

    try {
      await frame.decode();
    } catch {
      return;
    }

    if (requestedIndex === index) {
      frames.forEach((item, position) => item.toggleAttribute('data-active', position === index));
    }
  }

  const observer = new IntersectionObserver(entries => {
    const activeStep = entries.find(entry => entry.intersectionRatio >= .5);
    if (activeStep) showFrame(steps.indexOf(activeStep.target));
  }, {threshold:.5});

  function updateLayout() {
    observer.disconnect();
    requestedIndex = -1;
    if (layout.matches && frames.length === 0) {
      frames = steps.map(step => {
        const frame = step.querySelector('img').cloneNode();
        frame.alt = '';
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
  document.querySelectorAll('.story-walkthrough').forEach(enhanceProjectStory);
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

