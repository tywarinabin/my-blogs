// i18n.js
// Lightweight page translator that prefers local data-* translations.
// Optionally can call a backend proxy to use Google Translate API (proxyURL option).

(function(){
  function collectLocalEls(){
    const els = Array.from(document.querySelectorAll('.tr, [data-lang-en], [data-lang-np], [data-lang-el], [data-translate="auto"]'));
    return els;
  }

  async function translateViaProxy(elements, target, proxyURL){
    if(!proxyURL) return null;
    const texts = elements.map(el=>el.textContent.trim());
    try{
      const res = await fetch(proxyURL, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({texts, target})});
      if(!res.ok) throw new Error('Proxy error');
      const data = await res.json();
      if(!Array.isArray(data.translations)) throw new Error('Bad proxy response');
      return data.translations;
    }catch(err){ console.warn('translateViaProxy failed', err); return null; }
  }

  function applyLocalTranslation(lang){
    // .tr elements with data-en / data-np
    const trEls = document.querySelectorAll('.tr');
    trEls.forEach(el=>{
      if(!el.dataset.en) el.dataset.en = el.textContent;
      el.textContent = (lang==='en') ? el.dataset.en : (el.dataset.np || el.dataset.en);
    });

    // elements with explicit data-lang-en / data-lang-np
    const explicit = document.querySelectorAll('[data-lang-en]');
    explicit.forEach(el=>{ el.textContent = (lang==='en') ? el.dataset.langEn : (el.dataset.langNp || el.dataset.langEn); });
  }

  async function translatePage(target, options={}){
    const lang = (target==='ne' || target==='np') ? 'np' : (target==='en' ? 'en' : target);
    // First apply local translations
    applyLocalTranslation(lang);

    // Then, for elements marked for auto-translate and without dataset, attempt proxy
    const autoEls = Array.from(document.querySelectorAll('[data-translate="auto"]'));
    const toProxy = autoEls.filter(el=>!(el.dataset.en && el.dataset.np));
    if(toProxy.length && options.proxyURL){
      const translations = await translateViaProxy(toProxy, target, options.proxyURL);
      if(Array.isArray(translations)){
        toProxy.forEach((el,i)=>{ el.textContent = translations[i] || el.textContent; });
      }
    }

    // set document lang
    document.documentElement.lang = (lang==='en') ? 'en' : 'ne';
    // update UI labels if present
    const label = document.getElementById('langLabel');
    if(label) label.textContent = (lang==='en') ? 'EN / नेपाली' : 'नेपाली / EN';
    const btn = document.getElementById('langBtn');
    if(btn) btn.textContent = (lang==='en') ? 'नेपालीमा हेर्नुहोस्' : 'View in English';
  }

  function initI18n(buttonId, options={proxyURL:null}){
    const btn = document.getElementById(buttonId);
    const stored = localStorage.getItem('siteLang') || 'en';
    let lang = stored;
    // apply initial
    translatePage(lang, options);

    if(!btn) return;
    btn.addEventListener('click', async ()=>{
      lang = (lang==='en') ? 'np' : 'en';
      localStorage.setItem('siteLang', lang);
      await translatePage(lang, options);
    });
  }

  // Expose globally
  window.initI18n = initI18n;
  window.translatePage = translatePage;
})();
