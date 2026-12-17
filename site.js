const gallery = document.querySelector('.gallery');
const photos = [...gallery.querySelectorAll('img')];
const tools = gallery.querySelector('.gallery-tools');
let shown = 0;
function slide(direction) {
  shown = (shown + direction + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.classList.toggle('current', i === shown);
    photo.setAttribute('aria-hidden', String(i !== shown));
  });
  tools.querySelector('.number').textContent = String(shown + 1).padStart(2, '0');
}
tools.hidden = false;
tools.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => slide(i ? 1 : -1));
});

let touch;
gallery.addEventListener('touchstart', event => {
  touch = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
gallery.addEventListener('touchend', event => {
  if (!touch) return;
  const x = event.changedTouches[0].clientX - touch.clientX;
  const y = event.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.8) slide(x < 0 ? 1 : -1);
  touch = null;
}, {passive: true});

const toggle = document.querySelector('.toggle');
const header = document.querySelector('.masthead');
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
const setOpen = open => toggle.setAttribute('aria-expanded', String(open));
toggle.addEventListener('click', () => setOpen(!isOpen()));
document.addEventListener('click', e => {
  if (isOpen() && !toggle.contains(e.target)) setOpen(false);
});
document.addEventListener('focusin', e => {
  if (isOpen() && !header.contains(e.target)) setOpen(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && isOpen()) {
    setOpen(false);
    toggle.focus();
  }
});
matchMedia('(max-width: 1030px)').addEventListener('change', () => setOpen(false));

const art = document.querySelectorAll('.method-art img');
document.querySelectorAll('.areas details').forEach((detail, index) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    art.forEach((image, i) => {
      image.classList.toggle('current', i === index);
      image.setAttribute('aria-hidden', String(i !== index));
    });
  });
});

const filters = document.querySelector('.filters');
const months = filters.querySelectorAll('button');
const panels = document.querySelectorAll('[data-events]');
function showMonth(month) {
  months.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.month === month)));
  panels.forEach(panel => panel.hidden = panel.dataset.events !== month);
}
months.forEach(button => button.addEventListener('click', () => showMonth(button.dataset.month)));
showMonth('02');
filters.hidden = false;

if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('#menu a')];
  const sections = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const hash = entry.target.id === 'inclui' ? '#metodo' : '#' + entry.target.id;
      for (const link of links) {
        if (link.hash === hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, {rootMargin:'-25% 0px -65% 0px'});
  document.querySelectorAll('main > section').forEach(section => sections.observe(section));
}
