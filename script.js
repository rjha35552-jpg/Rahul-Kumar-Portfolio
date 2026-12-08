document.documentElement.classList.add('js');

const nav = document.getElementById('nav');
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const hero = document.getElementById('home');

/* Sticky nav style on scroll */
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Mobile menu */
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Hero: hover or focus a label to shift the split */
document.querySelectorAll('.tag').forEach((tag) => {
  const side = tag.dataset.side;
  const on = () => { hero.dataset.side = side; };
  const off = () => { hero.dataset.side = 'none'; };
  tag.addEventListener('mouseenter', on);
  tag.addEventListener('mouseleave', off);
  tag.addEventListener('focus', on);
  tag.addEventListener('blur', off);
  tag.addEventListener('click', () => {
    hero.dataset.side = hero.dataset.side === side ? 'none' : side; // works on touch screens
  });
});

/* Active link highlight */
const links = [...menu.querySelectorAll('a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => s && spy.observe(s));

/* Scroll reveal */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

/* Placeholder project links */
document.querySelectorAll('[data-placeholder]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Live demo link coming soon.');
  });
});

/* Paste your Formspree link here (looks like https://formspree.io/f/abcdwxyz) to get messages straight in your inbox. */
const FORM_ENDPOINT = '';

/* Contact form */
const form = document.getElementById('form');
const status = document.getElementById('status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, textarea').forEach((f) => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) { status.textContent = 'Please fill in every field with a valid email address.'; return; }
  const d = new FormData(form);
  const mailto = () => {
    window.location.href = 'mailto:rjha35552@gmail.com?subject=' + encodeURIComponent(d.get('subject')) +
      '&body=' + encodeURIComponent(d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')');
    status.textContent = 'Opening your email app to send the message.';
  };
  if (!FORM_ENDPOINT) { mailto(); form.reset(); return; }
  status.textContent = 'Sending...';
  fetch(FORM_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
    .then((r) => { if (!r.ok) throw new Error(); status.textContent = 'Thank you! Your message has been sent.'; form.reset(); })
    .catch(() => { status.textContent = 'Could not send. Opening your email app instead.'; mailto(); });
});

document.getElementById('year').textContent = new Date().getFullYear();
