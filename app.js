const { createElement: h, useState, useEffect, useRef } = React;
const $ = (s) => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n) => Math.min(1, Math.max(0, n));

/* React: re-run a measurement on every scroll and resize */
function useScrollValue(measure) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const update = () => setValue(measure());
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);
  return value;
}

/* Effect 1: the portrait expands to full width as you scroll */
function ScrollExpand() {
  const ref = useRef(null);
  const progress = useScrollValue(() => {
    if (!ref.current) return 0;
    const box = ref.current.getBoundingClientRect();
    return clamp((70 - box.top) / (box.height - innerHeight + 70));
  });
  const p = reduced ? 1 : progress;
  const style = {
    width: `${55 + 45 * p}%`,
    height: `${60 + 40 * p}%`,
    borderRadius: `${16 * (1 - p)}px`,
    minWidth: '280px',
  };
  return h('div', { className: reduced ? '' : 'track', ref },
    h('div', { className: 'stage' },
      h('div', { className: 'frame', style },
        h('img', { src: 'portrait.jpg', alt: 'Rama Albashir at Sciences Po in Paris' }),
        h('div', { className: 'caption' },
          h('h3', null, 'Currently at Sciences Po, Paris'),
          h('a', { href: '#projects' }, 'See my research')))));
}

/* Effect 2: reading progress bar */
function ProgressBar() {
  const p = useScrollValue(() =>
    clamp(scrollY / (document.documentElement.scrollHeight - innerHeight)));
  return h('div', { style: { transform: `scaleX(${p})` } });
}

ReactDOM.createRoot($('#expand')).render(h(ScrollExpand));
ReactDOM.createRoot($('#progress')).render(h(ProgressBar));

/* Dark / light mode */
function setMode(mode) {
  document.documentElement.dataset.mode = mode;
  $('#theme').textContent = mode === 'dark' ? 'Light mode' : 'Dark mode';
  try { localStorage.setItem('mode', mode); } catch {}
}
let saved;
try { saved = localStorage.getItem('mode'); } catch {}
setMode(saved || 'dark');
$('#theme').onclick = () =>
  setMode(document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark');

/* Mobile menu */
function toggleMenu(open) {
  $('#links').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
}
$('#menu').onclick = () => toggleMenu(!$('#links').classList.contains('open'));
$('#links').onclick = () => toggleMenu(false);

/* Highlight the current section in the nav */
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
    document.querySelectorAll('#links a').forEach((a) =>
      a.classList.toggle('active', a.hash === `#${target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach((s) => spy.observe(s));

/* Reveal sections once */
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove('hidden');
    reveal.unobserve(e.target);
  });
});
document.querySelectorAll('.reveal').forEach((el) => {
  el.classList.add('hidden');
  reveal.observe(el);
});

/* Contact form: opens the visitor's email app with the message filled in */
$('#send').onclick = () => {
  const form = $('#form');
  if (!form.reportValidity()) return;
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
  location.href = `mailto:albasheerrama@gmail.com?subject=Website message&body=${body}`;
  $('#status').textContent = 'Opening your email app. If nothing happens, use the Gmail icon.';
};
