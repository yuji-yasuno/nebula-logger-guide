// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === target));
    document.querySelectorAll('.code-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === target));
  });
});

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const explicit = btn.dataset.copy;
    let text = explicit;
    if (!text) {
      const wrap = btn.closest('.code-wrap');
      const code = wrap?.querySelector('code');
      text = code ? code.innerText : '';
    }
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = orig; }, 1400);
    } catch (e) {}
  });
});

// Highlight.js — Apex is highlighted as Java
if (window.hljs) {
  hljs.registerAliases(['apex'], { languageName: 'java' });
  hljs.highlightAll();
}

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('section h2, .card, .step, .method, .compare, .levels, .feature-list, .code-wrap').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});
