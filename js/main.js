document.querySelector('#yr').textContent = new Date().getFullYear();

const modal = document.querySelector('#langModal');
const openBtn = document.querySelector('#openLang');
const opts = document.querySelectorAll('.modal-opt');

if (openBtn && modal) {
  openBtn.addEventListener('click', () => modal.classList.add('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') modal.classList.remove('open');
  });
}

const ko = window.LSSP_LANG_KO || {};
const en = {};
Object.keys(ko).forEach(id => {
  const el = document.getElementById(id);
  if (el) en[id] = el.textContent;
});

opts.forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    const dict = lang === 'KO' ? ko : en;
    Object.keys(dict).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = dict[id];
    });
    document.querySelector('#curLang').textContent = lang;
    document.documentElement.lang = lang.toLowerCase();
    opts.forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.querySelector('b').innerHTML = active ? '&#10003;' : '';
    });
    modal.classList.remove('open');
  });
});