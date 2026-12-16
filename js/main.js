document.querySelector('#yr').textContent = new Date().getFullYear();

const langBtn = document.querySelector('#openLang');
const ko = window.LSSP_LANG_KO || {};
const en = {};

const FLAGS = {
  EN: '<svg width="15" height="11" viewBox="0 0 15 11" style="border-radius:1.5px;flex-shrink:0"><rect width="15" height="11" fill="#b22234"/><path d="M0 2.2h15M0 4.4h15M0 6.6h15M0 8.8h15" stroke="#fff" stroke-width="1.1"/><rect width="7" height="6" fill="#3c3b6e"/></svg>',
  KO: '<svg width="16" height="11" viewBox="0 0 30 20" style="border-radius:1.5px;flex-shrink:0"><rect width="30" height="20" fill="#fff"/><g transform="translate(15,10)"><circle r="5" fill="#cd2e3a"/><path d="M0,0 A2.5,2.5 0 0,1 5,0 A5,5 0 0,1 -5,0 A2.5,2.5 0 0,0 0,0 Z" fill="#0047a0"/><g stroke="#111" stroke-width="0.95"><g transform="rotate(-33.7)"><path d="M-9.2,-2.2 V2.2 M-7.7,-2.2 V2.2 M-6.2,-2.2 V2.2"/><path d="M6.2,-2.2 V-0.3 M6.2,0.3 V2.2 M7.7,-2.2 V-0.3 M7.7,0.3 V2.2 M9.2,-2.2 V-0.3 M9.2,0.3 V2.2"/></g><g transform="rotate(33.7)"><path d="M-9.2,-2.2 V2.2 M-7.7,-2.2 V-0.3 M-7.7,0.3 V2.2 M-6.2,-2.2 V2.2"/><path d="M6.2,-2.2 V-0.3 M6.2,0.3 V2.2 M7.7,-2.2 V2.2 M9.2,-2.2 V-0.3 M9.2,0.3 V2.2"/></g></g></g></svg>'
};

Object.keys(ko).forEach(id => {
  const el = document.getElementById(id);
  if (el) en[id] = el.innerHTML;
});

if (langBtn) {
  langBtn.title = "Switch Language (EN / KO)";
  langBtn.addEventListener('click', () => {
    const curEl = document.querySelector('#curLang');
    const flagEl = document.querySelector('#langFlag');
    const current = curEl ? curEl.textContent.trim().toUpperCase() : 'EN';
    const nextLang = current === 'EN' ? 'KO' : 'EN';
    const dict = nextLang === 'KO' ? ko : en;

    Object.keys(dict).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = dict[id];
    });

    if (curEl) curEl.textContent = nextLang;
    if (flagEl) flagEl.innerHTML = FLAGS[nextLang];
    document.documentElement.lang = nextLang.toLowerCase();
  });
}

const bpBox = document.querySelector('.build-progress');
if (bpBox) {
  const target = parseInt(bpBox.dataset.target, 10) || 92;
  const fill = bpBox.querySelector('.bp-fill');
  const pctText = bpBox.querySelector('.bp-pct');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      fill.style.width = target + '%';
      let start = null;
      const duration = 1600;
      const step = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        pctText.textContent = Math.round(ease * target) + '%';
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.35 });

  observer.observe(bpBox);
}
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && ['c', 'u', 's', 'a', 'p'].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
  if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))) {
    e.preventDefault();
  }
});