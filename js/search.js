/* ==========================================================================
   UM-Dearborn Site Search
   Self-contained search overlay. Press the search button or Ctrl/Cmd+K.
   ========================================================================== */
(function () {
  if (window.__umdSearchLoaded) return;
  window.__umdSearchLoaded = true;

  /* ---------- CSS ---------- */
  var css = `
  .umd-search-fab{
    position:fixed; right:20px; top:90px; z-index:99990;
    width:46px; height:46px; border-radius:50%;
    background:#FFCB05; color:#00274C; border:none; cursor:pointer;
    box-shadow:0 6px 18px rgba(0,0,0,.18);
    display:flex; align-items:center; justify-content:center;
    transition: transform .2s, box-shadow .2s;
  }
  .umd-search-fab:hover{ transform:scale(1.07); box-shadow:0 10px 24px rgba(0,0,0,.22); }
  .umd-search-fab:focus-visible{ outline:3px solid #00274C; outline-offset:3px; }
  .umd-search-fab svg{ width:20px; height:20px; }

  .umd-search-overlay{
    position:fixed; inset:0; z-index:99994; background:rgba(0,12,30,.55);
    display:none; align-items:flex-start; justify-content:center; padding:90px 20px 20px;
    backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
    animation: umdsFade .2s ease;
  }
  .umd-search-overlay.open{ display:flex; }
  @keyframes umdsFade{ from{opacity:0} to{opacity:1} }

  .umd-search-box{
    width:640px; max-width:100%;
    background:#fff; border-radius:14px; overflow:hidden;
    box-shadow:0 25px 60px rgba(0,0,0,.35);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    animation: umdsSlide .25s cubic-bezier(.2,.8,.2,1);
  }
  @keyframes umdsSlide{ from{transform:translateY(-12px); opacity:0} to{transform:translateY(0); opacity:1} }

  .umd-search-input-row{
    display:flex; align-items:center; gap:10px;
    padding:14px 18px; border-bottom:1px solid #eee;
  }
  .umd-search-input-row svg{ color:#00274C; flex:0 0 auto; }
  .umd-search-input-row input{
    flex:1; border:none; outline:none; font-size:18px; padding:6px 4px;
    color:#1f2330; background:transparent; font-family:inherit;
  }
  .umd-search-kbd{
    border:1px solid #ddd; padding:2px 6px; border-radius:4px;
    font-size:11px; color:#666; background:#f5f7fb;
  }

  .umd-search-results{
    max-height:55vh; overflow-y:auto; padding:6px 0;
  }
  .umd-search-result{
    display:block; padding:12px 18px; text-decoration:none; color:inherit;
    border-left:3px solid transparent;
  }
  .umd-search-result:hover, .umd-search-result.active{
    background:#f5f7fb; border-left-color:#FFCB05;
  }
  .umd-search-result .umd-r-title{
    font-size:15px; font-weight:600; color:#00274C; margin:0 0 2px;
  }
  .umd-search-result .umd-r-cat{
    font-size:11px; color:#7C3AED; font-weight:700; text-transform:uppercase;
    letter-spacing:.5px; margin:0 0 4px;
  }
  .umd-search-result .umd-r-desc{
    font-size:13px; color:#555; margin:0; line-height:1.4;
  }
  .umd-search-result mark{
    background:#FFCB05; color:#00274C; padding:0 2px; border-radius:2px;
  }

  .umd-search-empty{
    padding:32px 18px; text-align:center; color:#888; font-size:14px;
  }
  .umd-search-foot{
    display:flex; justify-content:space-between; align-items:center;
    padding:10px 18px; border-top:1px solid #eee; font-size:11px; color:#888;
    background:#fafbfd;
  }
  .umd-search-foot span b{ color:#444; }

  @media (max-width:640px){
    .umd-search-overlay{ padding:60px 10px 10px; }
    .umd-search-fab{ top:auto; bottom:96px; right:88px; }
  }
  `;
  var style = document.createElement('style');
  style.id = 'umd-search-styles';
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);

  /* ---------- Site index ---------- */
  // Curated pages — extend as your site grows.
  var INDEX = [
    {t:'Home',                       c:'Home',        d:'University of Michigan-Dearborn — Michigan\'s Opportunity University.',                              href:'index.html', keys:'home dearborn michigan'},
    {t:'About UM-Dearborn',          c:'About',       d:'Our story, mission, and what makes Dearborn distinctive.',                                            href:'pages/about/index.html', keys:'about overview story'},
    {t:'History & Heritage',         c:'About',       d:'A look back at how UM-Dearborn became a regional powerhouse.',                                       href:'pages/about/history.html', keys:'history heritage timeline'},
    {t:'Facts & Figures',            c:'About',       d:'Key stats: enrollment, programs, outcomes, rankings.',                                                href:'pages/about/facts.html', keys:'facts figures stats numbers ranking'},
    {t:'Chancellor\'s Office',       c:'About',       d:'Leadership and message from the Chancellor.',                                                         href:'pages/about/chancellor.html', keys:'chancellor leadership president'},
    {t:'Strategic Plan',             c:'About',       d:'Our roadmap for the next chapter.',                                                                   href:'pages/about/strategic-plan.html', keys:'strategic plan vision future'},
    {t:'Mission & Values',           c:'About',       d:'What we stand for.',                                                                                  href:'pages/about/mission.html', keys:'mission values purpose'},

    {t:'Academics',                  c:'Academics',   d:'Colleges, programs, and academic resources.',                                                         href:'pages/academics/index.html', keys:'academics programs colleges majors'},
    {t:'Research',                   c:'Research',    d:'R2 high research activity at UM-Dearborn.',                                                           href:'pages/research/index.html', keys:'research labs scholarship'},
    {t:'Research Centers',           c:'Research',    d:'Centers and institutes driving innovation.',                                                          href:'pages/research/centers.html', keys:'centers institutes labs'},
    {t:'Student Research',           c:'Research',    d:'Undergraduate and graduate research opportunities.',                                                   href:'pages/research/student.html', keys:'student undergraduate research'},

    {t:'Admissions',                 c:'Admissions',  d:'Apply, deadlines, and admissions requirements.',                                                       href:'pages/admissions/index.html', keys:'admissions apply admission'},
    {t:'Apply Now',                  c:'Admissions',  d:'Start your UM-Dearborn application.',                                                                  href:'pages/admissions/apply.html', keys:'apply application submit'},

    {t:'Campus Life',                c:'Campus Life', d:'Clubs, events, traditions, and student community.',                                                    href:'pages/campus-life/index.html', keys:'campus life student clubs activities'},

    {t:'Tuition & Financial Aid',    c:'Cost',        d:'In-state tuition, scholarships, FAFSA, and aid.',                                                      href:'pages/admissions/index.html#tuition', keys:'tuition cost financial aid scholarship fafsa price'},
    {t:'Campus Tours & Visits',      c:'Visit',       d:'Schedule a tour or virtual visit.',                                                                    href:'pages/admissions/index.html#visit', keys:'tour visit campus open house'},
    {t:'Engineering & Computer Science', c:'Academics', d:'CECS — engineering and CS programs.',                                                                href:'pages/academics/index.html#cecs', keys:'engineering computer science cecs cs ece'},
    {t:'College of Business',        c:'Academics',   d:'COB — business, finance, marketing, accounting.',                                                      href:'pages/academics/index.html#cob', keys:'business cob finance marketing accounting'},
    {t:'Arts & Sciences',            c:'Academics',   d:'CASL — humanities, sciences, social sciences.',                                                        href:'pages/academics/index.html#casl', keys:'casl arts sciences humanities'},
    {t:'College of Education',       c:'Academics',   d:'CEHHS — education, health, human services.',                                                            href:'pages/academics/index.html#cehhs', keys:'education cehhs teaching health'},
    {t:'Contact UM-Dearborn',        c:'Contact',     d:'(313) 593-5100 · info@umd.umich.edu',                                                                  href:'index.html#contact', keys:'contact phone email reach'}
  ];

  /* ---------- Path helper ---------- */
  function resolveHref(href){
    var p = window.location.pathname;
    var segs = p.split('/').filter(Boolean);
    var isFile = /\.[a-zA-Z0-9]+$/.test(segs[segs.length - 1] || '');
    var depth  = isFile ? segs.length - 1 : segs.length;
    return depth > 0 ? '../'.repeat(depth) + href : href;
  }

  /* ---------- HTML ---------- */
  // Use the in-nav search button when present; otherwise fall back to the FAB.
  var navTrigger = document.getElementById('nav-search-btn');
  var fabHtml = navTrigger ? '' : `
  <button class="umd-search-fab" id="umd-search-fab" aria-label="Search the site (Ctrl+K)" title="Search (Ctrl+K)">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>
    </svg>
  </button>`;
  var html = fabHtml + `
  <div class="umd-search-overlay" id="umd-search-overlay" role="dialog" aria-modal="true" aria-label="Search">
    <div class="umd-search-box">
      <div class="umd-search-input-row">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input type="search" id="umd-search-input" placeholder="Search programs, admissions, campus life..." autocomplete="off" />
        <span class="umd-search-kbd">Esc</span>
      </div>
      <div class="umd-search-results" id="umd-search-results"></div>
      <div class="umd-search-foot">
        <span><b>↑↓</b> navigate · <b>↵</b> open · <b>Esc</b> close</span>
        <span>UM-Dearborn site search</span>
      </div>
    </div>
  </div>
  `;
  var root = document.createElement('div');
  root.id = 'umd-search-root';
  root.innerHTML = html;
  document.body.appendChild(root);

  var overlay   = document.getElementById('umd-search-overlay');
  var fab       = document.getElementById('umd-search-fab') || navTrigger;
  var input     = document.getElementById('umd-search-input');
  var resultsEl = document.getElementById('umd-search-results');
  var activeIdx = 0;
  var current   = [];

  function open(){
    overlay.classList.add('open');
    setTimeout(function(){ input.focus(); input.select(); }, 60);
    if(!input.value) render('');
  }
  function close(){
    overlay.classList.remove('open');
    fab.focus();
  }

  function escapeHtml(s){
    return s.replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function highlight(text, q){
    if(!q) return escapeHtml(text);
    var safe = escapeHtml(text);
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')','ig');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function search(q){
    q = q.trim().toLowerCase();
    if(!q){
      // featured (first 8) when empty
      return INDEX.slice(0, 8).map(function(it){ return {it:it, score:0}; });
    }
    var terms = q.split(/\s+/);
    var hits = [];
    INDEX.forEach(function(it){
      var hay = (it.t + ' ' + it.c + ' ' + it.d + ' ' + (it.keys||'')).toLowerCase();
      var score = 0;
      terms.forEach(function(term){
        if(it.t.toLowerCase().indexOf(term) !== -1) score += 5;
        if(it.c.toLowerCase().indexOf(term) !== -1) score += 2;
        if((it.keys||'').toLowerCase().indexOf(term) !== -1) score += 3;
        if(hay.indexOf(term) !== -1) score += 1;
      });
      if(score > 0) hits.push({it:it, score:score});
    });
    hits.sort(function(a,b){ return b.score - a.score; });
    return hits.slice(0, 12);
  }

  function render(q){
    current = search(q);
    activeIdx = 0;
    if(!current.length){
      resultsEl.innerHTML = '<div class="umd-search-empty">No results for "' + escapeHtml(q) + '". Try "admissions", "tuition", or "engineering".</div>';
      return;
    }
    resultsEl.innerHTML = current.map(function(r, i){
      var it = r.it;
      return '<a href="'+ resolveHref(it.href) +'" class="umd-search-result' + (i===0?' active':'') + '" data-idx="'+i+'">'
        + '<div class="umd-r-cat">' + escapeHtml(it.c) + '</div>'
        + '<div class="umd-r-title">' + highlight(it.t, q) + '</div>'
        + '<div class="umd-r-desc">' + highlight(it.d, q) + '</div>'
        + '</a>';
    }).join('');
  }

  function setActive(i){
    var items = resultsEl.querySelectorAll('.umd-search-result');
    if(!items.length) return;
    activeIdx = (i + items.length) % items.length;
    items.forEach(function(el, idx){ el.classList.toggle('active', idx===activeIdx); });
    items[activeIdx].scrollIntoView({block:'nearest'});
  }

  fab.addEventListener('click', open);
  overlay.addEventListener('click', function(e){ if(e.target===overlay) close(); });

  input.addEventListener('input', function(){ render(input.value); });
  input.addEventListener('keydown', function(e){
    if(e.key==='ArrowDown'){ e.preventDefault(); setActive(activeIdx+1); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); setActive(activeIdx-1); }
    else if(e.key==='Enter'){
      e.preventDefault();
      var item = resultsEl.querySelectorAll('.umd-search-result')[activeIdx];
      if(item) window.location.href = item.getAttribute('href');
    }
  });

  document.addEventListener('keydown', function(e){
    if((e.ctrlKey || e.metaKey) && (e.key==='k' || e.key==='K')){
      e.preventDefault(); open();
    } else if(e.key==='/' && !overlay.classList.contains('open')){
      var t = e.target;
      if(t && (t.tagName==='INPUT' || t.tagName==='TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault(); open();
    } else if(e.key==='Escape' && overlay.classList.contains('open')){
      close();
    }
  });
})();
