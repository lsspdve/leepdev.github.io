const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();

const langBtn = document.querySelector('.lang-btn');
const langModal = document.querySelector('#langModal');
const closeLangModal = document.querySelector('#closeLangModal');
const langOpts = document.querySelectorAll('.lang-opt');

if (langBtn && langModal) {
  langBtn.addEventListener('click', () => {
    langModal.classList.add('open');
    langBtn.setAttribute('aria-expanded', 'true');
  });
  const closeModal = () => {
    langModal.classList.remove('open');
    langBtn.setAttribute('aria-expanded', 'false');
  };
  if (closeLangModal) closeLangModal.addEventListener('click', closeModal);
  langModal.addEventListener('click', e => { if (e.target === langModal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

const koB64 = "eyJoZXJvLXN1YiI6IuyduOybkCDrtoTrpqzrtYDrhLAg67O07LusIOyEseyYleq5jOyngCwg66Gc7LusIO2ZmOqyveqXkOyEnCDsmYTshLHtlZjripQg7Jis7J247JuQIOyYpOuUlOyYpCDsm4ztgazsiqTthYzsnbTshZguPGJyPu2BtOudvOyasOuTnCDrjIDquLAg7Iuc6rCE7J2064KYIO2MjOydvCDsmqnrn6wg7KCe7ZWcIOyXhuydtCDrgrAgUEMsJ3MgR1BVIOyekOybkOuhnCDsoJXrsIAg7Iqk7YWcIOy2lOy2nOqzvCDrs7Tsu6wg66as65SU7J6Q7J247J2EIOqyve2XmO2VmOyEuOyalC4iLCJoZXJvLW5vdGUiOiIxMDAlIOuhnOy7rCBHUFUg67O07LusIOyymOumrCDCtyA2KyDsiqTthZwg67aE66asIMK3IFZSRFMg67O07LusIOyghOyaqSDsl5Tsp4AiLCJwcm9qLWxlYWQiOiJMU1NQ64qUIO2MnO2OuOuzgCDtlIzrn7qqtuyduOyZgCDrs4jqsbDsmrQg7JuwIO2ItO2ZlOydhCDtlZjrqpgg6rCc7J2YIOyYpOuUlOyYpCDsiqTtipzrlJTsmKTroZwg7Ya17ZWp7ZWcIOuPhOumveqwnOuwnCDtlITroZzsoJ3tirjsnoXri4jri6QuIiwicHJvai1ib2R5Ijoi6rKA7Kad65CcIOyYpO2UiOyGjOyKpCBBSSDrqqjrjbgg7JyE7JeQIOuPhOyekOygoeuNlCBEU1Ag7LKY66asIOyytOyduCwg7JWE64KY66Gc6re4IOyKpO2DgOydvCDrspzsiqQg6riA66OoLCDsi6Tsi5zqsITghZgg7YWU66CI66mU7Yq466as66W8IOqysO2VqeyWiOyKteuLiOuLpC4g67O17J6h7ZWcIO2KuOuekeydhCDquajrgajsl5Ag7Iqk7YWc7Jy866GcIOu2hOumrO2VmOqzoCwg67O07Lus7J2EIFZSRFMg7JeU7KeE7Jy866GcIOuEmOqyrCDsoJXqs7zsnbgg67O17JuQ6rO8IOyblOyDiSDshLHtmJUq7J2EIOyZhOyEse2VmOyEuOyalC4iLCJlbmctc3ViIjoi64uo7Iic7ZWcIOyYpO2UiOyGjOyKpCDrmpjtjbwoV3JhcHBlcinrpbwg64SY7Ja0LCDrj4XsnJDsoIHsnbggRFNQIOuwjyDsm4ztgaztlIzroZwg7JeU7KeE7J2EIOyEpOqzhO2VqeuLiOuLpC4iLCJlbmctMSI6IjxoMz7si6Tsi5zqsIQg66eI7Iqk7YSwIOyVpOuemOydtOyggDwvaDM+PHA+TFVGUywgVHJ1ZSBQZWFrcyhkQlRQKSwg7Iqk7YWM66CI7JikIOyDgeq0gOuPhCwgQlBNLuyhsOyEsSxLZXkpLCDsi6Tsi5zqsIQgQ1BVL0dQVSDrtoDtlZjrpbwg7J6R7JeFIO2ZlOuptOyXkOyEnCDsp4HqsIHsoIHsnLzroZwg66qo64uI7YSw66eB7ZWp64uI64ukLjwvcD4iLCJlbmctMiI6IjxoMz5BSSDrtoTshJ0gKyDslYTrgpjroZzqt7gg6riA66OoPC9oMz48cD7snYztj6zsp4DripQg7J2M7JuQIOu2hOumrO2ZgCBSTVZQRSDtlLzsuZgg7LaU7Lac7JeQIOyngOqzteq0gCDsm4zsiqQsIOyViO2LsO2BtOumvSDsnbzsnYwg67O07Zi4IO2ajOuhnOulvCDqsrDtlantlbQg7Iqk7Yqc65SU7Jik6riJIOyCrOyaqeuNlOulvCDqtaztmITtlZjri4jri6QuPC9wPiIsImVuZy0zIjoiPGgzPuybkO2BtOumrCBMU1NQIOKGlCBWUkRTIOyXsOuPmTwvaDM+PHA+7IiY64+ZIO2MjOydvCDrtIDrs7TrgrTrpbwg7Iqk7YWcIOuztOy7rOydhCBWUkRTIOuztOy7rCDsvZjsppTroZwg7KeB7KCRIOyghOyGoeyVmOyXrCDssL3snpHsnZgg7Z2Q66aE7J2EIOuBhOqwgOyngCDslYrsvZQg6rOg7J6F64uI64ukLjwvcD4iLCJkaXNjLWVuZyI6Iiog7Jik7ZSI7IaM7IqkIOq4sOuwmCDtmIHtmIwgOiBMU1NQ64qUIOqygOymneuQnCDsmKTtlIjshtzsiqQg7Jik65SU7JikIOuwjyBBSSDrnbzsn bTrsIzrn6zrpqzrpbcg7Zmc7Jqp7ZWY66mwLCDrsKnspqXsnLzroZwg6rCc67Cc65Cp64uI64ukLiIsIndzLXN1YiI6IjYrIOupgO2LsCDsiqTthZwg7YOA7J6E65287J246rO8IEFuYWxvZyBHbHVlIOuniOyKpO2EsCDrtIDsiqQsIOyduOudvOyduCDrpqztiqzroZwg67O07LusIOueqeydtCDthbXtlantkJwg7Iuk7KCcIOyepOu5hCDtmZjrqbTsnZTrqbAsIOq4sOuKpeqzvCDqtazshLHsnYAg7JeF642w7J207Yq47JeQIOuUsOudvCDrs4Dqsr3rkKAg7IiYIOyeiOyKteuLiOuLpC4iLCJjYXAtc3ViIjoi7Iqk7JyE7Yq47JeQIO2DkeyepOuQnCDtlbXsi6wg6riw64ql6rO8IOqzvCDrj4XsnJDsoIHsnbgg7JeU7KeE7J2EIOyGjOqwnO2VqeuLiOuLpC48YnI+7IS467aAIOq4sOuKpeydgCDqsJzrsJwg7Yag64yA7J207Yq466W8IO2Gte2VtCDsp4Dsho3soIHsnLzroZwg7ZmV7J6l65Cp64uI64ukLiIsImZlYXQtMSI6Iuu0suy7rMK37L2U65+s7Iqkwrcg65Oc65+8wrfrsqDsnbTsiqTDrqwg7YSwwrftmLzslaTrhbgg7KCV67CAIOu2hOumrCDrsI8g6rCc67OEIOyehOydtOyKpCDsnYztirjsnbDsp5UnLCJmZWF0LTIiOiJXYXJtLCBDbGFyaXR5LCBBaXIsIFNpYiwgR2F0ZSwgQ29tcCwgV2lkdGgsIFNwYWNlLCBIYXJtIDkt64W467iMIOy9mOyGlOuhnCDrs7Tsu6wg7YagIOyEvO2YuSIsImZlYXQtMyI6IlJNVlBFIOq4sOuwmCDsoJXrsIAg7ZS87LmYIO2KnOuLnSwgQUkg67O07J207IqkIOuqqOuNuCDrs4DtmZgsIOyblOydjCDrs7TtmLgg67CPIOyemOuPmSDtmZTsnYwg7IOd7ISxIiwiZmVhdC00Ijoi7LmY7Lcw7J2MKERlLWVzcykg67CPIOuFuOydtOymiCDsoJzqsbDrpbwg7JyE7IScIOumrO2KuOuhnCDtirjruIwg7JuM7Iqk7JmAIOqzteqwhOqwkCDstpjqsIAg7KCV67CAIOyImO2WiSIsInZyZHMtc3ViIjoi67O07Lus66as7Iqk7Yq47JmAIO2UhOuhnOuTgeyEnOulvCDsnITtlZwg64+F66a97KCB7J24IOyekeyXhSDqs7XqsIQsIFZSRFMuPGJyPu2VmCDthbXtlZjrnZAg656p7JeQ7IScIOuztOy7rCDtirjrnpnsnZgg67O17JuQLCDtipzri50sIO2ZlOydjCDsg53shLEg67CPIOuniOustOumrOulvCDsmYTshLHtlZjshLjsmpQuIiwidnJkcy1ib2R5Ijoi67O07LusIOygnOyekeyXnSDtlZjrqbTsnYQg7JyE7ZWcIOyZhOyEse2VmOyEnCDthbXtlantlZjripQg7KCE7Iah7ZWY7JesIOyEnOqzhOyXiOyKteuLiOuLpC4gQUkg67O07LusIO2KnOuLnSwg7J6Q64+ZIO2ZlOydjCDsg53shLEsIOuUlOydtOyLsSDrsI8g7KeE6rO16rSAIOybjOyKpCDtgLUg7Yis6rO8IDkt64W467iMIDxzdHJvbmc+Vk9YQk9YIOy9mOyGlDwvc3Ryb25nPiwgUk1WUEUg7ZS87LmYIOyXlOyngOydhCDqsrDtlantlbQg7Iqk7Yqc65SU7Jik6riJIOyEpeyXrOyeiOyEnCDqtaztmITtlZjri4jri6QuIiwid2YtMSI6IuhnOy7rCDsmKTtlIjsmKTroZwg66Gc65OcIOuwjyDsnJDsnYQgQlBNwrfsobDshLEg7Iqk7LqUIiwid2YtMiI6IkdQVSDrgIDsho0g6riw67CYIDYrIOyKpO2FnCDrtoTshJ0iLCJ3Zi0zIjoiVlJEUyDrs7Tsu6wg7Yqc64udIOuwjyDsvZjsppQg6rCA6rO1Iiwid2YtNCI6IuqwnOuzgCDsiqTthZwgWklQIOuYkOuKlCDrp4jsiqTthLAg66+57Iux64uk7Jq0IiwiZGwtYm9keSI6Iu2YhOyerCDsnIjrj4TsmrAg642w7Iqk7YGs7YOhIO2ZmOqyveqXkOyEnCDslYjsoJXsoIHsnYgg66Gc7LusIEdQVSDrgIDsho3qs7wg7Jik7ZSI7IaM7IqkIOudvOydtOyEoOyKpCDtiKzrqoXshLEsIOq3uOumrOqzoCBMU1NQICsgVlJEUyDthbXtlantlZjripQg7LWc7KKFIOuLpOudvOq4sCDsnpHsl4XsnYQg7KeE7ZaJ7ZWY6rOgIOyeiOyKteuLiOuLpC4g67Cw7Y+sIO2MjOydvOyZgCDshKTsuZgg7JWI64K064qUIOy2lOyLnCDsi5wg7J206rOz7JeQIOqzteqwnOuQpOuLiOuLpC4iLCJzdXAtYm9keSI6IkxTU1Drs7Tsu6wgVlJEU+ydmCDqsJzrsJwg6rO87KCVLCDrs7TslYgg66as7J207IScIOqzsOyngCDrsI8g64uk7J2MIOy2lOyLnCDtlZjrqbTsnYQg7KeA7Lyw67O07KO87IS47JqULiJ9";
const decodeUtf8B64 = str => decodeURIComponent(Array.prototype.map.call(atob(str), c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
const koDict = JSON.parse(decodeUtf8B64(koB64));
const enDict = {};

const mapTargets = () => ({
  'hero-sub': document.querySelector('.hero-sub'),
  'hero-note': document.querySelector('.hero-note'),
  'proj-lead': document.querySelector('#project .lead'),
  'proj-body': document.querySelectorAll('#project .intro-text p')[1],
  'eng-sub': document.querySelector('#engineering .section-heading > p'),
  'eng-1': document.querySelectorAll('#engineering .eng-card > div:last-child')[0],
  'eng-2': document.querySelectorAll('#engineering .eng-card > div:last-child')[1],
  'eng-3': document.querySelectorAll('#engineering .eng-card > div:last-child')[2],
  'disc-eng': document.querySelector('#engineering .disclaimer'),
  'ws-sub': document.querySelector('#workspace .section-heading > p'),
  'cap-sub': document.querySelector('#capabilities .section-heading > p'),
  'feat-1': document.querySelectorAll('.feature-desc')[0],
  'feat-2': document.querySelectorAll('.feature-desc')[1],
  'feat-3': document.querySelectorAll('.feature-desc')[2],
  'feat-4': document.querySelectorAll('.feature-desc')[3],
  'vrds-sub': document.querySelector('#vrds .section-heading > p'),
  'vrds-body': document.querySelector('.vrds-copy p'),
  'wf-1': document.querySelectorAll('.workflow-steps small')[0],
  'wf-2': document.querySelectorAll('.workflow-steps small')[1],
  'wf-3': document.querySelectorAll('.workflow-steps small')[2],
  'wf-4': document.querySelectorAll('.workflow-steps small')[3],
  'dl-body': document.querySelector('.download-copy p'),
  'sup-body': document.querySelector('.support p')
});

const targets = mapTargets();
Object.keys(targets).forEach(k => { if (targets[k]) enDict[k] = targets[k].innerHTML; });

function applyLanguage(lang) {
  const dict = lang === 'KO' ? koDict : enDict;
  Object.keys(targets).forEach(k => { if (targets[k] && dict[k]) targets[k].innerHTML = dict[k]; });
  document.querySelector('#currentLang').textContent = lang;
  document.documentElement.lang = lang.toLowerCase();
  langOpts.forEach(btn => {
    const isMatch = btn.dataset.setLang === lang;
    btn.classList.toggle('active', isMatch);
    btn.querySelector('b').innerHTML = isMatch ? '&#10003;' : '';
  });
}

langOpts.forEach(btn => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.setLang);
    if (langModal) langModal.classList.remove('open');
  });
});