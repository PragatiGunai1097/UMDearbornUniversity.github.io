/* ==========================================================================
   UM-Dearborn Translate Widget
   Custom UI styled like the screenshot, powered by Google Translate Element.
   ========================================================================== */
(function () {
  if (window.__umdTranslateLoaded) return;
  window.__umdTranslateLoaded = true;

  /* ---------- CSS ---------- */
  var css = `
  .umd-tr-fab{
    position:fixed; right:20px; top:32px; z-index:99991;
    height:44px; padding:0 16px; border-radius:24px;
    background:#00274C; color:#fff; border:none; cursor:pointer;
    display:flex; align-items:center; gap:8px;
    font-weight:700; font-size:13px; letter-spacing:.5px;
    box-shadow:0 6px 18px rgba(0,0,0,.18);
    transition: transform .2s, box-shadow .2s;
  }
  .umd-tr-fab:hover{ transform:translateY(-1px); box-shadow:0 10px 24px rgba(0,0,0,.22); }
  .umd-tr-fab:focus-visible{ outline:3px solid #FFCB05; outline-offset:3px; }
  .umd-tr-fab svg{ width:18px; height:18px; color:#FFCB05; }

  .umd-tr-panel{
    position:fixed; top:13%; right:45px; z-index:99992;
    width:280px; max-height:70vh; overflow:hidden;
    background:#0a3a7a; color:#fff; border-radius:14px;
    box-shadow:0 25px 60px rgba(0,0,0,.4);
    display:none; flex-direction:column;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    animation: umdtrSlide .25s cubic-bezier(.2,.8,.2,1);
  }
  .umd-tr-panel.open{ display:flex; }
  @keyframes umdtrSlide{ from{transform:translateY(-10px); opacity:0} to{transform:translateY(0); opacity:1} }

  .umd-tr-head{
    padding:18px 22px 12px;
    display:flex; align-items:center; justify-content:space-between;
  }
  .umd-tr-head h2{
    margin:0; color:#FFCB05; font-size:22px; font-weight:800;
    letter-spacing:1px; display:flex; align-items:center; gap:10px;
  }
  .umd-tr-head h2 svg{ width:24px; height:24px; }
  .umd-tr-close{
    background:transparent; border:none; color:#fff; cursor:pointer;
    width:30px; height:30px; border-radius:6px;
    display:flex; align-items:center; justify-content:center;
  }
  .umd-tr-close:hover{ background:rgba(255,255,255,.1); }

  .umd-tr-search{
    margin:0 18px 10px; padding:8px 12px; border-radius:8px;
    border:1px solid rgba(255,255,255,.15); background:rgba(0,0,0,.18);
    color:#fff; font-size:13px; outline:none; font-family:inherit;
  }
  .umd-tr-search::placeholder{ color:rgba(255,255,255,.5); }
  .umd-tr-search:focus{ border-color:#FFCB05; }

  .umd-tr-list{
    overflow-y:auto; flex:1; padding:4px 0 18px;
    scrollbar-width:thin; scrollbar-color:#FFCB05 transparent;
  }
  .umd-tr-list::-webkit-scrollbar{ width:6px; }
  .umd-tr-list::-webkit-scrollbar-thumb{ background:#FFCB05; border-radius:3px; }

  .umd-tr-item{
    display:block; width:100%; text-align:left;
    background:transparent; border:none; cursor:pointer;
    padding:10px 22px; color:#fff; font-size:17px; font-weight:500;
    font-family:inherit;
  }
  .umd-tr-item:hover{ background:rgba(255,255,255,.07); }
  .umd-tr-item.active{ color:#FFCB05; font-weight:700; }

  /* hide Google's default toolbar */
  .goog-te-banner-frame, .skiptranslate{ display:none !important; }
  body{ top:0 !important; }
  .goog-te-gadget{ height:0; overflow:hidden; visibility:hidden; }
  .goog-tooltip, .goog-tooltip:hover{ display:none !important; }
  .goog-text-highlight{ background:none !important; box-shadow:none !important; }

  @media (max-width:520px){
    .umd-tr-fab{ top:auto; bottom:96px; right:20px; }
    .umd-tr-panel{ top:auto; bottom:150px; right:20px; }
  }
  `;
  var style = document.createElement('style');
  style.id = 'umd-tr-styles';
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);

  /* ---------- Languages (matches the screenshot, plus more) ---------- */
  var LANGS = [
    {code:'en',     name:'English'},
    {code:'mt',     name:'Malti'},
    {code:'gd',     name:'Gàidhlig'},
    {code:'sm',     name:'"gagana fa\'a Samoa"'},
    {code:'ru',     name:'Русский'},
    {code:'pa',     name:'ਪੰਜਾਬੀ'},
    {code:'pt',     name:'Português'},
    {code:'pl',     name:'Polski'},
    {code:'fa',     name:'فارسی'},
    {code:'ps',     name:'پښتو'},
    {code:'no',     name:'Norsk'},
    {code:'ne',     name:'नेपाली'},
    {code:'mn',     name:'Монгол'},
    {code:'es',     name:'Español'},
    {code:'fr',     name:'Français'},
    {code:'de',     name:'Deutsch'},
    {code:'it',     name:'Italiano'},
    {code:'nl',     name:'Nederlands'},
    {code:'sv',     name:'Svenska'},
    {code:'fi',     name:'Suomi'},
    {code:'da',     name:'Dansk'},
    {code:'el',     name:'Ελληνικά'},
    {code:'tr',     name:'Türkçe'},
    {code:'uk',     name:'Українська'},
    {code:'cs',     name:'Čeština'},
    {code:'ro',     name:'Română'},
    {code:'hu',     name:'Magyar'},
    {code:'bg',     name:'Български'},
    {code:'hr',     name:'Hrvatski'},
    {code:'sr',     name:'Српски'},
    {code:'sk',     name:'Slovenčina'},
    {code:'sl',     name:'Slovenščina'},
    {code:'lt',     name:'Lietuvių'},
    {code:'lv',     name:'Latviešu'},
    {code:'et',     name:'Eesti'},
    {code:'ar',     name:'العربية'},
    {code:'he',     name:'עברית'},
    {code:'hi',     name:'हिन्दी'},
    {code:'bn',     name:'বাংলা'},
    {code:'ta',     name:'தமிழ்'},
    {code:'te',     name:'తెలుగు'},
    {code:'kn',     name:'ಕನ್ನಡ'},
    {code:'ml',     name:'മലയാളം'},
    {code:'gu',     name:'ગુજરાતી'},
    {code:'mr',     name:'मराठी'},
    {code:'ur',     name:'اردو'},
    {code:'th',     name:'ไทย'},
    {code:'vi',     name:'Tiếng Việt'},
    {code:'id',     name:'Bahasa Indonesia'},
    {code:'ms',     name:'Bahasa Melayu'},
    {code:'tl',     name:'Filipino'},
    {code:'ja',     name:'日本語'},
    {code:'ko',     name:'한국어'},
    {code:'zh-CN',  name:'简体中文'},
    {code:'zh-TW',  name:'繁體中文'},
    {code:'sw',     name:'Kiswahili'},
    {code:'so',     name:'Soomaali'},
    {code:'am',     name:'አማርኛ'},
    {code:'ha',     name:'Hausa'},
    {code:'ig',     name:'Igbo'},
    {code:'yo',     name:'Yorùbá'},
    {code:'zu',     name:'isiZulu'},
    {code:'af',     name:'Afrikaans'}
  ];

  /* ---------- HTML ---------- */
  // If the navbar already has an in-line Translate button, use it as the
  // trigger and skip the floating FAB. Otherwise fall back to the FAB.
  var navTrigger = document.getElementById('nav-translate-btn');
  var fabHtml = navTrigger ? '' : `
  <button class="umd-tr-fab" id="umd-tr-fab" aria-label="Translate this page" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 8h6M8 5v3M5 8c0 5 6 8 8 8M11 8c0 5-6 8-8 8M14 21l5-12 5 12M16 17h6"/>
    </svg>
    TRANSLATE
  </button>`;
  var html = fabHtml + `
  <div class="umd-tr-panel" id="umd-tr-panel" role="dialog" aria-modal="false" aria-labelledby="umd-tr-title">
    <div class="umd-tr-head">
      <h2 id="umd-tr-title">
        TRANSLATE
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6a2 2 0 012-2h7a2 2 0 012 2v6a2 2 0 01-2 2H8l-4 3v-3H5a2 2 0 01-2-2z"/><path d="M14 9.5h6a2 2 0 012 2V18a2 2 0 01-2 2h-1l-3 3v-3h-2a2 2 0 01-2-2v-2"/></svg>
      </h2>
      <button class="umd-tr-close" id="umd-tr-close" aria-label="Close translate menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <input type="search" class="umd-tr-search" id="umd-tr-search" placeholder="Find a language..." />
    <div class="umd-tr-list" id="umd-tr-list" role="listbox"></div>
  </div>

  <div id="google_translate_element" style="position:absolute;left:-9999px;top:-9999px;"></div>
  `;
  var root = document.createElement('div');
  root.id = 'umd-tr-root';
  root.innerHTML = html;
  document.body.appendChild(root);

  /* ---------- Google Translate bootstrap ---------- */
  window.googleTranslateElementInit = function(){
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: LANGS.map(function(l){ return l.code; }).join(','),
      autoDisplay: false,
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');
  };
  var gscript = document.createElement('script');
  gscript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  gscript.defer = true;
  document.head.appendChild(gscript);

  /* ---------- Active language (cookie) ---------- */
  function getCookie(name){
    var m = document.cookie.match(new RegExp('(^|; )' + name + '=([^;]+)'));
    return m ? decodeURIComponent(m[2]) : null;
  }
  function getActiveLang(){
    var c = getCookie('googtrans');
    if(!c) return 'en';
    var parts = c.split('/'); // /en/xx
    return parts[2] || 'en';
  }
  function setLanguage(code){
    var host = location.hostname;
    var domain = host.indexOf('.') > -1 ? '.' + host.split('.').slice(-2).join('.') : host;
    var val = '/en/' + code;
    document.cookie = 'googtrans=' + val + '; path=/';
    document.cookie = 'googtrans=' + val + '; path=/; domain=' + host;
    if(domain !== host){
      document.cookie = 'googtrans=' + val + '; path=/; domain=' + domain;
    }
    if(code === 'en'){
      // clear cookies
      document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = 'googtrans=; path=/; domain=' + host + '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
    // trigger via the hidden Google select if available, otherwise reload
    var sel = document.querySelector('select.goog-te-combo');
    if(sel){
      sel.value = code === 'en' ? '' : code;
      sel.dispatchEvent(new Event('change'));
      setTimeout(function(){ renderList(searchInput.value); }, 100);
    } else {
      location.reload();
    }
  }

  /* ---------- Wire up ---------- */
  var fab        = document.getElementById('umd-tr-fab') || navTrigger;
  var panel      = document.getElementById('umd-tr-panel');
  var closeBtn   = document.getElementById('umd-tr-close');
  var listEl     = document.getElementById('umd-tr-list');
  var searchInput= document.getElementById('umd-tr-search');

  function renderList(query){
    var q = (query||'').trim().toLowerCase();
    var active = getActiveLang();
    var items = LANGS.filter(function(l){
      if(!q) return true;
      return l.name.toLowerCase().indexOf(q) !== -1 || l.code.indexOf(q) !== -1;
    });
    listEl.innerHTML = items.map(function(l){
      var isActive = (l.code === active) || (active === 'en' && l.code === 'en');
      return '<button type="button" class="umd-tr-item' + (isActive?' active':'') + '" data-code="'+l.code+'" role="option" aria-selected="'+(isActive?'true':'false')+'">'
        + l.name + '</button>';
    }).join('');
    Array.prototype.forEach.call(listEl.querySelectorAll('.umd-tr-item'), function(btn){
      btn.addEventListener('click', function(){
        setLanguage(btn.getAttribute('data-code'));
      });
    });
  }

  function open(){
    panel.classList.add('open');
    renderList(searchInput.value);
    setTimeout(function(){ searchInput.focus(); }, 80);
  }
  function close(){ panel.classList.remove('open'); fab.focus(); }

  fab.addEventListener('click', function(){
    panel.classList.contains('open') ? close() : open();
  });
  closeBtn.addEventListener('click', close);
  searchInput.addEventListener('input', function(){ renderList(searchInput.value); });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && panel.classList.contains('open')) close();
  });
  document.addEventListener('click', function(e){
    if(!panel.classList.contains('open')) return;
    if(panel.contains(e.target) || fab.contains(e.target)) return;
    close();
  });
})();
