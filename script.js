document.getElementById('year').textContent = new Date().getFullYear();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Typing effect
const words = ['WordPress', 'Shopify', 'Elementor', 'custom CMS'];
const el = document.getElementById('typed');
let w = 0, c = words[0].length, del = true;
if (!reduce) (function tick() {
  const word = words[w];
  el.textContent = word.slice(0, c);
  if (del) { c--; if (c < 0) { del = false; w = (w + 1) % words.length; c = 0; } }
  else { c++; if (c > words[w].length) { del = true; c = words[w].length; setTimeout(tick, 1400); return; } }
  setTimeout(tick, del ? 45 : 85);
})();

// Reveal, counters, skill bars
document.querySelectorAll('.section-heading,.project-card,.about-copy,.stats>div,.bar,.contact>*').forEach(e => e.classList.add('reveal'));
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const t = en.target; t.classList.add('in'); io.unobserve(t);
  if (t.dataset.level) t.querySelector('i').style.setProperty('--w', t.dataset.level + '%');
  const n = t.querySelector('[data-count]');
  if (n) { const max = +n.dataset.count; let v = 0;
    const id = setInterval(() => { n.textContent = ++v; if (v >= max) clearInterval(id); }, 280); }
}), { threshold: .2 });
document.querySelectorAll('.reveal').forEach(e => io.observe(e));
