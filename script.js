// RussAsia Travels — interactions that answer the visitor's click.
// Per the frontend-design skill: no scroll-triggered reveals, no counters;
// motion happens when something is opened, switched or confirmed.
document.getElementById('year').textContent = new Date().getFullYear();

// Header border once the page scrolls
const header = document.getElementById('siteHeader');
addEventListener('scroll', () => header.classList.toggle('is-stuck', scrollY > 24), { passive: true });

// Mobile navigation
const burger = document.getElementById('burger');
const nav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Route: the plane flies to the selected day's pin
const rail = document.getElementById('routeRail');
const plane = document.getElementById('routePlane');
const stops = [...document.querySelectorAll('.route-stop')];
const dayPanels = document.querySelectorAll('.route-day');

function placePlane(stop) {
  plane.style.top = (stop.offsetTop + stop.offsetHeight / 2) + 'px';
}
function selectDay(stop) {
  stops.forEach(s => s.classList.toggle('is-active', s === stop));
  dayPanels.forEach(p => p.classList.toggle('is-visible', p.dataset.panel === stop.dataset.day));
  placePlane(stop);
}
stops.forEach(stop => stop.addEventListener('click', () => selectDay(stop)));
addEventListener('resize', () => placePlane(document.querySelector('.route-stop.is-active')));
requestAnimationFrame(() => placePlane(stops[0]));

// FAQ: answers expand in response to the question being opened
document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  question.addEventListener('click', () => {
    const open = item.classList.toggle('is-open');
    question.setAttribute('aria-expanded', String(open));
    answer.style.maxHeight = open ? answer.scrollHeight + 'px' : '0px';
  });
});

// Trip-type pills and place rows feed the form's select
const typeSelect = document.getElementById('typeSelect');
function chooseType(value, scrollToForm) {
  [...typeSelect.options].forEach(o => {
    if (o.value === value || o.text === value) typeSelect.value = o.value || o.text;
  });
  // The select uses plain text values; match by text when needed.
  [...typeSelect.options].forEach(o => { if (o.text === value) typeSelect.selectedIndex = o.index; });
  document.querySelectorAll('.type-pill').forEach(p =>
    p.classList.toggle('is-selected', p.dataset.value === value));
  if (scrollToForm) document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}
document.querySelectorAll('.type-pill').forEach(pill =>
  pill.addEventListener('click', () => chooseType(pill.dataset.value, false)));
document.querySelectorAll('.choose-place').forEach(btn =>
  btn.addEventListener('click', () => {
    const row = btn.closest('.place-row');
    chooseType(row.dataset.type, true);
  }));

// Lead form: build a WhatsApp message from the answers
const form = document.getElementById('leadForm');
const fineprint = document.getElementById('formFineprint');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const bad = !field.value.trim();
    field.classList.toggle('is-invalid', bad);
    if (bad) valid = false;
  });
  if (!valid) {
    fineprint.textContent = 'Подскажите имя и телефон или ник в Telegram — без этого мы не сможем ответить.';
    fineprint.classList.remove('is-ok');
    return;
  }
  const lines = [
    'Здравствуйте! Хочу тур в Малайзию на 7 дней.',
    `Имя: ${data.name}`,
    `Контакт: ${data.contact}`,
    data.dates ? `Даты: ${data.dates}` : null,
    data.people ? `Человек: ${data.people}` : null,
    `Тип поездки: ${data.type}`,
    data.comment ? `Пожелания: ${data.comment}` : null,
  ].filter(Boolean).join('\n');
  fineprint.textContent = 'Открываем WhatsApp с вашей заявкой.';
  fineprint.classList.add('is-ok');
  setTimeout(() => window.open('https://wa.me/79517668212?text=' + encodeURIComponent(lines), '_blank'), 400);
});

// Scroll-driven life: the koala starts at the top of the bamboo and slides
// down as you read. Scroll back up and it paddles its limbs to climb again.
// Photographs drift with gentle parallax while they pass through the viewport.
const koala = document.getElementById('koala');
const koalaBubble = document.getElementById('koalaBubble');
const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ticking = false;
let lastY = scrollY;
let mode = 'idle';
let lastMoveAt = 0;
let bubbleTimer = null;

function showBubble(text) {
  koalaBubble.textContent = text;
  koalaBubble.style.opacity = '1';
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => { koalaBubble.style.opacity = '0'; }, 2600);
}

function onScrollFrame() {
  ticking = false;
  const vh = innerHeight;
  const y = scrollY;
  const dy = y - lastY;
  lastY = y;
  const now = performance.now();

  if (dy < -1.2) {
    if (mode !== 'climbing') { mode = 'climbing'; showBubble('карабкаюсь обратно наверх'); }
    lastMoveAt = now;
  } else if (dy > 1.2) {
    if (mode !== 'sliding') { mode = 'sliding'; showBubble(y > 400 ? 'скольжу вниз по бамбуку' : 'скатываюсь вниз — листайте дальше'); }
    lastMoveAt = now;
  }
  if (now - lastMoveAt > 200) mode = 'idle';
  koala.classList.toggle('is-climbing', mode === 'climbing');
  koala.classList.toggle('is-sliding', mode === 'sliding');

  // Position: top of the bamboo at the page top, foot of it at the page end.
  const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
  const progress = Math.min(Math.max(y / maxScroll, 0), 1);
  const startTop = 94;
  const endTop = vh - 195;
  koala.style.top = (startTop + (endTop - startTop) * progress) + 'px';

  // Limbs: strong paddling while climbing up, lazy trail while sliding down.
  let amplitude = 3, frequency = 0.05;
  if (mode === 'climbing') { amplitude = 27; frequency = 0.085; }
  if (mode === 'sliding') { amplitude = 7; frequency = 0.03; }
  koala.style.setProperty('--swing', (Math.sin(y * frequency) * amplitude).toFixed(1) + 'deg');
  const lean = mode === 'climbing' ? -2.5 : Math.sin(progress * 40) * 2.5;
  koala.style.transform = `rotate(${lean.toFixed(2)}deg)`;

  // Parallax photographs.
  if (!reducedMotion) {
    parallaxEls.forEach(el => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      const speed = parseFloat(el.dataset.parallax) || 0.12;
      const offset = ((box.top + box.height / 2) - vh / 2) * -speed;
      el.style.transform = `translateY(${offset.toFixed(1)}px)`;
    });
  }
}
function requestFrame() {
  if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
}
addEventListener('scroll', requestFrame, { passive: true });
addEventListener('resize', requestFrame);
onScrollFrame();
