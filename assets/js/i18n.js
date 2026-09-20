// Translate existing text nodes, preserving links, icons and interactive state.
document.addEventListener('DOMContentLoaded', () => {
  const dictionaries = window.VILAC_TRANSLATIONS || {};
  const picker = document.getElementById('site-language');
  const supported = ['pt', 'en', 'es', 'de'];
  let language = 'pt';
  const texts = [];
  const attributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style,option,select')) continue;
    const key = node.textContent.trim();
    if (dictionaries[key]) texts.push({node, key, original: node.textContent});
  }
  document.querySelectorAll('[alt],[aria-label],[title]').forEach(element => {
    ['alt','aria-label','title'].forEach(name => {
      const key = element.getAttribute(name);
      if (dictionaries[key]) attributes.push({element, name, key});
    });
  });
  function t(key) { return language === 'pt' ? key : dictionaries[key]?.[language] || key; }
  function apply(next) {
    language = supported.includes(next) ? next : 'pt';
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
    picker.value = language;
    texts.forEach(({node,key,original}) => { node.textContent = original.replace(key, t(key)); });
    attributes.forEach(({element,name,key}) => element.setAttribute(name,t(key)));
    document.title = t('Vilac Citrus | Limão Tahiti');
    const map = document.querySelector('#farm-map iframe');
    if (map) {
      const url = new URL(map.src);
      if (url.searchParams.get('hl') !== language) { url.searchParams.set('hl',language); map.src = url.href; }
    }
    try { localStorage.setItem('vilac-language',language); } catch (_) { /* Language changes also work without storage. */ }
    window.dispatchEvent(new Event('resize'));
  }
  window.VilacI18n = {t, setLanguage: apply};
  picker.addEventListener('change', () => apply(picker.value));
  try { language = localStorage.getItem('vilac-language') || 'pt'; } catch (_) {}
  apply(language);
});
