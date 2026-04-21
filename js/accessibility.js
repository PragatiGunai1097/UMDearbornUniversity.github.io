/* ==========================================================================
   UM-Dearborn Accessibility Help Desk
   Self-contained accessibility widget (AudioEye-style).
   Injects its own CSS + DOM. Persists user choices in localStorage.
   ========================================================================== */
(function () {
  if (window.__umdAccessibilityLoaded) return;
  window.__umdAccessibilityLoaded = true;

  /* ---------- CSS ---------- */
  var css = `
  :root{
    --a11y-brand:#00274C;       /* UM blue */
    --a11y-accent:#7C3AED;      /* purple */
    --a11y-accent-2:#FFCB05;    /* maize */
    --a11y-bg:#ffffff;
    --a11y-text:#1f2330;
    --a11y-muted:#6b7280;
    --a11y-border:#e5e7eb;
    --a11y-shadow:0 25px 60px rgba(0,0,0,.25);
  }

  /* Floating launcher */
  .a11y-fab{
    position:fixed; left:18px; bottom:24px; z-index:99998;
    width:56px; height:56px; border-radius:50%;
    background:var(--a11y-brand); color:#fff; border:none;
    box-shadow:0 10px 30px rgba(0,39,76,.45);
    cursor:pointer; display:flex; align-items:center; justify-content:center;
    transition: transform .2s ease, box-shadow .2s ease;
  }
  .a11y-fab:hover{ transform:scale(1.06); box-shadow:0 14px 36px rgba(0,39,76,.55); }
  .a11y-fab:focus-visible{ outline:3px solid var(--a11y-accent-2); outline-offset:3px; }
  .a11y-fab svg{ width:30px; height:30px; }

  /* Side tab "Let's Talk / Ask a Question" */
  .a11y-side-tab{
    position:fixed; left:0; top:42%; transform:translateY(-50%);
    background:var(--a11y-accent-2); color:#1a1a1a;
    writing-mode:vertical-rl; transform-origin:left top;
    padding:14px 8px; font-weight:700; font-size:13px;
    border-radius:0 6px 6px 0; cursor:pointer; z-index:99997;
    border:none; box-shadow:2px 4px 14px rgba(0,0,0,.18);
    letter-spacing:.4px;
  }
  .a11y-side-tab:hover{ background:#ffd633; }

  /* Panel overlay */
  .a11y-overlay{
    position:fixed; inset:0; background:rgba(0,0,0,.35);
    z-index:99999; display:none; align-items:flex-start; justify-content:flex-start;
    padding:24px; animation:a11yFade .25s ease;
  }
  .a11y-overlay.open{ display:flex; }
  @keyframes a11yFade{ from{opacity:0} to{opacity:1} }

  /* Panel */
  .a11y-panel{
    width:380px; max-width:95vw; max-height:92vh; overflow-y:auto;
    background:var(--a11y-bg); color:var(--a11y-text);
    border-radius:14px; box-shadow:var(--a11y-shadow);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    animation:a11ySlide .3s cubic-bezier(.2,.8,.2,1);
  }
  @keyframes a11ySlide{ from{transform:translateX(-20px); opacity:0} to{transform:translateX(0); opacity:1} }

  .a11y-head{
    display:flex; align-items:center; gap:10px;
    padding:14px 16px; border-bottom:1px solid var(--a11y-border);
    background:#f5f7fb; border-radius:14px 14px 0 0;
  }
  .a11y-head .a11y-logo{
    width:26px; height:26px; border-radius:50%;
    background:var(--a11y-brand); color:#fff;
    display:flex; align-items:center; justify-content:center; flex:0 0 auto;
  }
  .a11y-head .a11y-logo svg{ width:16px; height:16px; }
  .a11y-head h2{
    margin:0; font-size:14px; font-weight:600; flex:1;
    color:#111; line-height:1.2;
  }
  .a11y-head h2 b{ font-weight:800; }
  .a11y-close{
    background:transparent; border:none; cursor:pointer;
    width:32px; height:32px; border-radius:8px; color:#444;
    display:flex; align-items:center; justify-content:center;
  }
  .a11y-close:hover{ background:#e5e7eb; }

  /* Tabs */
  .a11y-tabs{ display:flex; border-bottom:1px solid var(--a11y-border); }
  .a11y-tab{
    flex:1; background:none; border:none; cursor:pointer;
    padding:14px 8px; font-size:14px; font-weight:600; color:#444;
    border-bottom:3px solid transparent;
  }
  .a11y-tab.active{ color:var(--a11y-accent); border-bottom-color:var(--a11y-accent); }

  .a11y-body{ padding:16px; }

  .a11y-section-head{
    display:flex; align-items:center; justify-content:space-between;
    margin-bottom:12px;
  }
  .a11y-section-head h3{ margin:0; font-size:16px; font-weight:700; }
  .a11y-reset{
    background:none; border:none; color:var(--a11y-accent);
    font-weight:600; cursor:pointer; font-size:14px;
  }
  .a11y-reset:hover{ text-decoration:underline; }

  .a11y-search{
    width:100%; box-sizing:border-box;
    padding:12px 14px; border:1px solid var(--a11y-border);
    border-radius:10px; font-size:14px; color:#444; background:#fafbfd;
    margin-bottom:14px; cursor:pointer;
  }
  .a11y-search:focus{ outline:2px solid var(--a11y-accent); outline-offset:1px; }

  /* Toggle row */
  .a11y-toggle-row{
    display:flex; align-items:center; justify-content:space-between;
    padding:10px 4px; margin-bottom:8px;
  }
  .a11y-toggle-row span{ font-weight:600; font-size:14px; }
  .a11y-switch{
    position:relative; width:46px; height:24px;
    background:#cbd1da; border-radius:24px; cursor:pointer;
    transition: background .2s;
  }
  .a11y-switch::after{
    content:''; position:absolute; top:2px; left:2px;
    width:20px; height:20px; background:#fff; border-radius:50%;
    transition: transform .2s; box-shadow:0 2px 4px rgba(0,0,0,.2);
  }
  .a11y-switch[aria-checked="true"]{ background:var(--a11y-accent); }
  .a11y-switch[aria-checked="true"]::after{ transform:translateX(22px); }

  /* Tile grid */
  .a11y-grid{
    display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;
    margin-bottom:14px;
  }
  .a11y-tile{
    background:#fff; border:1px solid var(--a11y-border);
    border-radius:10px; padding:14px 8px; cursor:pointer;
    display:flex; flex-direction:column; align-items:center; gap:8px;
    font-size:13px; font-weight:600; color:#333;
    transition: all .15s ease;
  }
  .a11y-tile:hover{ border-color:var(--a11y-accent); transform:translateY(-1px); }
  .a11y-tile svg{ width:22px; height:22px; color:#444; }
  .a11y-tile.active{
    background:var(--a11y-accent); border-color:var(--a11y-accent); color:#fff;
  }
  .a11y-tile.active svg{ color:#fff; }
  .a11y-tile-dots{ font-size:10px; letter-spacing:2px; color:#9ca3af; line-height:.5; }
  .a11y-tile.active .a11y-tile-dots{ color:rgba(255,255,255,.7); }

  .a11y-section-divider{ height:8px; }

  .a11y-footer{
    border-top:1px solid var(--a11y-border);
    padding:12px 16px; display:flex; align-items:center; gap:10px;
    font-size:13px; color:#555;
  }
  .a11y-footer a{ color:#444; text-decoration:underline; }
  .a11y-footer .a11y-cert{
    width:24px; height:24px; border-radius:50%;
    background:#1f2330; color:#fff;
    display:flex; align-items:center; justify-content:center;
  }
  .a11y-footer .a11y-cert svg{ width:14px; height:14px; }

  /* Report Issue panel */
  .a11y-report textarea{
    width:100%; min-height:120px; box-sizing:border-box;
    padding:10px 12px; border:1px solid var(--a11y-border);
    border-radius:8px; font-size:14px; resize:vertical; font-family:inherit;
  }
  .a11y-report input[type="email"]{
    width:100%; box-sizing:border-box;
    padding:10px 12px; border:1px solid var(--a11y-border);
    border-radius:8px; font-size:14px; margin-top:10px;
  }
  .a11y-report-submit{
    margin-top:12px; width:100%; padding:12px; border:none; cursor:pointer;
    background:var(--a11y-accent); color:#fff; font-weight:700;
    border-radius:10px; font-size:14px;
  }
  .a11y-report-submit:hover{ background:#6d28d9; }
  .a11y-report-success{
    margin-top:10px; padding:10px; background:#ecfdf5; color:#065f46;
    border-radius:8px; font-size:13px; display:none;
  }

  /* ===== Personalization effects applied to <html> ===== */
  html.a11y-contrast{
    filter:contrast(1.4) !important;
  }
  html.a11y-contrast-dark{
    filter:invert(1) hue-rotate(180deg) !important;
  }
  html.a11y-contrast-dark img,
  html.a11y-contrast-dark video,
  html.a11y-contrast-dark iframe,
  html.a11y-contrast-dark .hero-bg-image{
    filter:invert(1) hue-rotate(180deg) !important;
  }
  html.a11y-color-shift{
    filter:saturate(0) !important;
  }
  html.a11y-color-shift .hero-bg-image{ filter:saturate(0) !important; }

  html.a11y-pause-anim *,
  html.a11y-pause-anim *::before,
  html.a11y-pause-anim *::after{
    animation:none !important;
    transition:none !important;
  }

  html.a11y-text-lg body{ font-size:118% !important; }
  html.a11y-text-xl body{ font-size:135% !important; }

  html.a11y-spacing body{
    letter-spacing:.06em !important;
    word-spacing:.16em !important;
    line-height:1.85 !important;
  }

  html.a11y-font-readable body,
  html.a11y-font-readable body *{
    font-family:'Atkinson Hyperlegible','Verdana','Tahoma',Arial,sans-serif !important;
  }
  html.a11y-font-dyslexic body,
  html.a11y-font-dyslexic body *{
    font-family:'OpenDyslexic','Comic Sans MS',Verdana,sans-serif !important;
    letter-spacing:.04em !important;
  }

  html.a11y-highlight-links a{
    background:#fff59d !important; color:#111 !important;
    text-decoration:underline !important;
    box-shadow:0 0 0 2px #f59e0b !important; border-radius:3px;
  }

  html.a11y-focus *:focus,
  html.a11y-focus *:focus-visible{
    outline:4px solid #FFCB05 !important;
    outline-offset:2px !important;
    box-shadow:0 0 0 6px rgba(124,58,237,.45) !important;
  }

  html.a11y-big-cursor, html.a11y-big-cursor *{
    cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24'><path d='M3 2l7 18 2-8 8-2z' fill='%237C3AED' stroke='white' stroke-width='1.5'/></svg>") 4 4, auto !important;
  }

  html.a11y-hide-images img,
  html.a11y-hide-images .hero-bg-image,
  html.a11y-hide-images video{
    visibility:hidden !important;
  }
  html.a11y-hide-images img{ outline:1px dashed #999; }

  /* Reading guide bar follows mouse */
  .a11y-reading-guide{
    position:fixed; left:0; right:0; height:60px; pointer-events:none;
    background:rgba(255,203,5,.18);
    border-top:2px solid #FFCB05; border-bottom:2px solid #FFCB05;
    z-index:99996; display:none;
  }
  html.a11y-reading-guide-on .a11y-reading-guide{ display:block; }

  /* Reading mask: dim everything outside a strip around mouse */
  .a11y-reading-mask{
    position:fixed; inset:0; pointer-events:none; z-index:99996;
    display:none; background:rgba(0,0,0,.55);
    -webkit-mask: linear-gradient(transparent calc(var(--my, 0px) - 70px), #000 calc(var(--my, 0px) - 70px), #000 calc(var(--my, 0px) + 70px), transparent calc(var(--my, 0px) + 70px));
            mask: linear-gradient(transparent calc(var(--my, 0px) - 70px), #000 calc(var(--my, 0px) - 70px), #000 calc(var(--my, 0px) + 70px), transparent calc(var(--my, 0px) + 70px));
    -webkit-mask-composite: xor; mask-composite: exclude;
  }
  html.a11y-reading-mask-on .a11y-reading-mask{ display:block; }

  /* Skip link (always present, visible on focus) */
  .a11y-skip{
    position:fixed; top:-50px; left:8px; z-index:100000;
    background:var(--a11y-brand); color:#fff; padding:10px 14px;
    border-radius:0 0 8px 8px; font-weight:700; text-decoration:none;
    transition: top .2s;
  }
  .a11y-skip:focus{ top:0; outline:3px solid var(--a11y-accent-2); }

  @media (max-width:480px){
    .a11y-panel{ width:100%; }
    .a11y-overlay{ padding:0; }
    .a11y-side-tab{ display:none; }
  }

  /* ===== Page Structure view ===== */
  .a11y-ps-head{
    display:flex; align-items:center; gap:10px;
    padding:14px 16px; border-bottom:1px solid var(--a11y-border);
  }
  .a11y-ps-back{
    width:36px; height:36px; border-radius:8px;
    background:#fff; border:2px solid var(--a11y-accent); color:var(--a11y-accent);
    display:flex; align-items:center; justify-content:center; cursor:pointer;
  }
  .a11y-ps-back:hover{ background:#f3eafd; }
  .a11y-ps-head h3{ margin:0; font-size:18px; font-weight:800; color:#111; }

  .a11y-ps-list{ padding:0; }
  .a11y-ps-item{
    border-bottom:1px solid var(--a11y-border);
  }
  .a11y-ps-row{
    width:100%; background:#fff; border:none; cursor:pointer;
    display:flex; align-items:center; gap:14px;
    padding:18px 18px; font-family:inherit; font-size:16px; font-weight:600;
    color:#1f2330; text-align:left;
  }
  .a11y-ps-row:hover{ background:#f5f7fb; }
  .a11y-ps-row .a11y-ps-icon{
    width:28px; height:28px; flex:0 0 auto; color:#4b5563;
    display:flex; align-items:center; justify-content:center;
  }
  .a11y-ps-row .a11y-ps-label{ flex:1; }
  .a11y-ps-row .a11y-ps-count{
    font-size:12px; color:#6b7280; font-weight:600;
    background:#eef2ff; padding:2px 8px; border-radius:10px;
  }
  .a11y-ps-row .a11y-ps-chev{
    width:18px; height:18px; color:#9ca3af; transition:transform .2s;
  }
  .a11y-ps-item.open .a11y-ps-chev{ transform:rotate(180deg); }

  .a11y-ps-sub{
    display:none; max-height:280px; overflow-y:auto;
    background:#fafbfd; border-top:1px solid var(--a11y-border);
  }
  .a11y-ps-item.open .a11y-ps-sub{ display:block; }
  .a11y-ps-sub-item{
    display:flex; gap:10px; padding:10px 18px;
    border-bottom:1px solid #eef0f3; cursor:pointer;
    font-size:13px; color:#1f2330; text-decoration:none;
    background:transparent; border-left:none; border-right:none; border-top:none;
    width:100%; text-align:left; font-family:inherit;
  }
  .a11y-ps-sub-item:hover{ background:#fff; }
  .a11y-ps-sub-tag{
    font-size:11px; font-weight:800; color:#7C3AED;
    background:#ede9fe; padding:2px 6px; border-radius:4px;
    flex:0 0 auto; height:fit-content;
  }
  .a11y-ps-sub-text{ flex:1; line-height:1.4; word-break:break-word; }
  .a11y-ps-sub-empty{
    padding:18px; text-align:center; color:#888; font-size:13px;
  }

  .a11y-ps-flash{
    outline:3px solid #FFCB05 !important;
    outline-offset:4px !important;
    box-shadow:0 0 0 6px rgba(124,58,237,.35) !important;
    transition: outline .2s, box-shadow .2s;
  }
  `;
  var styleEl = document.createElement('style');
  styleEl.id = 'a11y-styles';
  styleEl.appendChild(document.createTextNode(css));
  document.head.appendChild(styleEl);

  /* ---------- HTML ---------- */
  var html = `
  <a href="#main-content" class="a11y-skip">Skip to main content</a>
  <button class="a11y-fab" id="a11y-fab" aria-label="Open accessibility menu" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="7.2" r="1.4" fill="currentColor"/>
      <path d="M6 10.2c2 .6 4 .9 6 .9s4-.3 6-.9"/>
      <path d="M9.5 11.5L8 19M14.5 11.5L16 19M12 14l-1.6 5M12 14l1.6 5"/>
    </svg>
  </button>
  <button class="a11y-side-tab" id="a11y-side-tab" aria-label="Open accessibility menu" style="display:none">
    Let's Talk! Ask a Question
  </button>

  <div class="a11y-overlay" id="a11y-overlay" role="dialog" aria-modal="true" aria-labelledby="a11y-title">
    <div class="a11y-panel">
      <div class="a11y-head">
        <div class="a11y-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/><path d="M8 11h8M10 11l-1 8M14 11l1 8M12 13l-1.5 6M12 13l1.5 6" stroke-linecap="round"/></svg>
        </div>
        <h2 id="a11y-title"><b>UM-Dearborn</b> | Accessibility Help Desk</h2>
        <button class="a11y-close" id="a11y-close" aria-label="Close accessibility menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>

      <div class="a11y-tabs" role="tablist">
        <button class="a11y-tab active" data-tab="tools" role="tab" aria-selected="true">Personalization Tools</button>
        <button class="a11y-tab" data-tab="report" role="tab" aria-selected="false">Report Issue</button>
      </div>

      <div class="a11y-body" id="a11y-body-tools">
        <div class="a11y-section-head">
          <h3>Personalize your experience</h3>
          <button class="a11y-reset" id="a11y-reset">Reset</button>
        </div>

        <button class="a11y-search" type="button">Navigate by page structure</button>

        <div class="a11y-toggle-row">
          <span>Show shortcuts</span>
          <div class="a11y-switch" role="switch" tabindex="0" aria-checked="false" data-switch="shortcuts"></div>
        </div>

        <div class="a11y-grid" id="a11y-grid-1">
          <button class="a11y-tile" data-feature="focus">${icon('focus')}<span>Focus</span></button>
          <button class="a11y-tile" data-feature="bigCursor">${icon('cursor')}<span>Cursor</span></button>
          <button class="a11y-tile" data-feature="highlightLinks">${icon('link')}<span>Highlight</span><span class="a11y-tile-dots">....</span></button>
        </div>

        <div class="a11y-grid" id="a11y-grid-2">
          <button class="a11y-tile" data-feature="contrast">${icon('contrast')}<span>Contrast</span><span class="a11y-tile-dots">...</span></button>
          <button class="a11y-tile" data-feature="colorShift">${icon('colorShift')}<span>Color Shift</span></button>
          <button class="a11y-tile" data-feature="pauseAnim">${icon('animation')}<span>Animation</span></button>

          <button class="a11y-tile" data-feature="textSize">${icon('text')}<span>Text Size</span><span class="a11y-tile-dots">...</span></button>
          <button class="a11y-tile" data-feature="spacing">${icon('spacing')}<span>Spacing</span></button>
          <button class="a11y-tile" data-feature="font">${icon('font')}<span>Font</span><span class="a11y-tile-dots">...</span></button>

          <button class="a11y-tile" data-feature="readingGuide">${icon('guide')}<span>Guide</span></button>
          <button class="a11y-tile" data-feature="readingMask">${icon('window')}<span>Window</span></button>
          <button class="a11y-tile" data-feature="hideImages">${icon('images')}<span>Images</span></button>
        </div>

        <p style="margin:12px 0 0;font-size:13px;color:#555;font-weight:600;">Additional keyboard shortcuts</p>
      </div>

      <div class="a11y-body a11y-report" id="a11y-body-report" style="display:none;">
        <h3 style="margin:0 0 10px;font-size:16px;">Report an accessibility issue</h3>
        <p style="margin:0 0 12px;font-size:13px;color:#555;">Tell us what's not working for you. Our team reviews every report.</p>
        <label for="a11y-issue" style="font-weight:600;font-size:13px;">Describe the issue</label>
        <textarea id="a11y-issue" placeholder="e.g. The dropdown menu doesn't open with keyboard..."></textarea>
        <label for="a11y-email" style="font-weight:600;font-size:13px;">Your email (optional)</label>
        <input type="email" id="a11y-email" placeholder="name@umich.edu">
        <button class="a11y-report-submit" id="a11y-report-submit">Send report</button>
        <div class="a11y-report-success" id="a11y-report-success">Thanks — your report has been recorded locally. Our accessibility team will follow up.</div>
      </div>

      <div class="a11y-body" id="a11y-body-structure" style="display:none;padding:0;">
        <div class="a11y-ps-head">
          <button class="a11y-ps-back" id="a11y-ps-back" aria-label="Back to personalization tools">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h3>Page Structure</h3>
        </div>
        <div class="a11y-ps-list" id="a11y-ps-list"></div>
      </div>

      <div class="a11y-footer">
        <span class="a11y-cert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/><path d="M8 11h8M10 11l-1 8M14 11l1 8" stroke-linecap="round"/></svg></span>
        <a href="#" id="a11y-cert-link"></a>
      </div>
    </div>
  </div>

  <div class="a11y-reading-guide" id="a11y-reading-guide"></div>
  <div class="a11y-reading-mask" id="a11y-reading-mask"></div>
  `;

  function icon(name) {
    var paths = {
      focus: '<path d="M4 4h5M4 4v5M20 4h-5M20 4v5M4 20h5M4 20v-5M20 20h-5M20 20v-5"/>',
      cursor: '<path d="M5 3l6 14 2-6 6-2z" fill="currentColor" stroke="none"/>',
      link: '<path d="M9 13a5 5 0 007.07 0l3-3a5 5 0 10-7.07-7.07l-1 1"/><path d="M15 11a5 5 0 00-7.07 0l-3 3a5 5 0 107.07 7.07l1-1"/>',
      contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 000-18z" fill="currentColor"/>',
      colorShift: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
      animation: '<path d="M3 12h3l3-7 4 14 3-7h5"/>',
      text: '<path d="M5 7h14M9 7v12M15 11v8M13 11h4"/>',
      spacing: '<path d="M12 4v16M4 12h16M7 7l-3 5 3 5M17 7l3 5-3 5"/>',
      font: '<path d="M5 19h14M9 19l3-12 3 12M11 14h2"/>',
      guide: '<path d="M5 7h14M5 12h14M5 17h14"/>',
      window: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18"/>',
      images: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="1.5"/><path d="M21 17l-5-5-8 8"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>';
  }

  var container = document.createElement('div');
  container.id = 'a11y-root';
  container.innerHTML = html;
  document.body.appendChild(container);

  /* ---------- State ---------- */
  var STORAGE_KEY = 'umd-a11y-prefs-v1';
  var defaults = {
    contrast: 0,            // 0 off, 1 high, 2 dark
    colorShift: false,
    pauseAnim: false,
    textSize: 0,            // 0 normal, 1 large, 2 xl
    spacing: false,
    font: 0,                // 0 default, 1 readable, 2 dyslexic
    highlightLinks: false,
    focus: false,
    bigCursor: false,
    hideImages: false,
    readingGuide: false,
    readingMask: false,
    shortcuts: false
  };
  var state = load();

  function load(){
    try{
      var raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return Object.assign({}, defaults);
      return Object.assign({}, defaults, JSON.parse(raw));
    }catch(e){ return Object.assign({}, defaults); }
  }
  function save(){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
  }

  /* ---------- Apply ---------- */
  function apply(){
    var h = document.documentElement;
    h.classList.toggle('a11y-contrast', state.contrast === 1);
    h.classList.toggle('a11y-contrast-dark', state.contrast === 2);
    h.classList.toggle('a11y-color-shift', !!state.colorShift);
    h.classList.toggle('a11y-pause-anim', !!state.pauseAnim);
    h.classList.toggle('a11y-text-lg', state.textSize === 1);
    h.classList.toggle('a11y-text-xl', state.textSize === 2);
    h.classList.toggle('a11y-spacing', !!state.spacing);
    h.classList.toggle('a11y-font-readable', state.font === 1);
    h.classList.toggle('a11y-font-dyslexic', state.font === 2);
    h.classList.toggle('a11y-highlight-links', !!state.highlightLinks);
    h.classList.toggle('a11y-focus', !!state.focus);
    h.classList.toggle('a11y-big-cursor', !!state.bigCursor);
    h.classList.toggle('a11y-hide-images', !!state.hideImages);
    h.classList.toggle('a11y-reading-guide-on', !!state.readingGuide);
    h.classList.toggle('a11y-reading-mask-on', !!state.readingMask);

    // tile active states (multi-step features)
    document.querySelectorAll('.a11y-tile').forEach(function(t){
      var f = t.getAttribute('data-feature');
      var on = false;
      if(f==='contrast') on = state.contrast > 0;
      else if(f==='textSize') on = state.textSize > 0;
      else if(f==='font') on = state.font > 0;
      else on = !!state[f];
      t.classList.toggle('active', on);
    });
    var sw = document.querySelector('[data-switch="shortcuts"]');
    if(sw) sw.setAttribute('aria-checked', state.shortcuts ? 'true' : 'false');
  }

  /* ---------- Cycle handlers ---------- */
  function cycle(feature){
    if(feature==='contrast') state.contrast = (state.contrast + 1) % 3;
    else if(feature==='textSize') state.textSize = (state.textSize + 1) % 3;
    else if(feature==='font') state.font = (state.font + 1) % 3;
    else state[feature] = !state[feature];
    save(); apply();
  }

  /* ---------- Wire up ---------- */
  var overlay = document.getElementById('a11y-overlay');
  var fab = document.getElementById('a11y-fab');
  var sideTab = document.getElementById('a11y-side-tab');
  var closeBtn = document.getElementById('a11y-close');
  var resetBtn = document.getElementById('a11y-reset');

  function open(){ overlay.classList.add('open'); closeBtn.focus(); }
  function close(){ overlay.classList.remove('open'); fab.focus(); }

  fab.addEventListener('click', open);
  sideTab.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function(e){ if(e.target===overlay) close(); });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && overlay.classList.contains('open')) close();
    // Alt+A toggles panel
    if(e.altKey && (e.key==='a' || e.key==='A')){
      e.preventDefault();
      overlay.classList.contains('open') ? close() : open();
    }
  });

  resetBtn.addEventListener('click', function(){
    state = Object.assign({}, defaults);
    save(); apply();
  });

  document.querySelectorAll('.a11y-tile').forEach(function(t){
    t.addEventListener('click', function(){ cycle(t.getAttribute('data-feature')); });
  });

  document.querySelectorAll('.a11y-switch').forEach(function(sw){
    sw.addEventListener('click', function(){
      var key = sw.getAttribute('data-switch');
      state[key] = !state[key];
      save(); apply();
    });
    sw.addEventListener('keydown', function(e){
      if(e.key===' ' || e.key==='Enter'){ e.preventDefault(); sw.click(); }
    });
  });

  // tabs
  document.querySelectorAll('.a11y-tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      document.querySelectorAll('.a11y-tab').forEach(function(t){
        t.classList.remove('active'); t.setAttribute('aria-selected','false');
      });
      tab.classList.add('active'); tab.setAttribute('aria-selected','true');
      var name = tab.getAttribute('data-tab');
      document.getElementById('a11y-body-tools').style.display = (name==='tools'?'block':'none');
      document.getElementById('a11y-body-report').style.display = (name==='report'?'block':'none');
      document.getElementById('a11y-body-structure').style.display = 'none';
    });
  });

  /* ---------- Page Structure (Landmarks / Headings / Links) ---------- */
  var psBtn       = document.querySelector('.a11y-search');
  var psPanel     = document.getElementById('a11y-body-structure');
  var psBackBtn   = document.getElementById('a11y-ps-back');
  var psListEl    = document.getElementById('a11y-ps-list');
  var toolsPanel  = document.getElementById('a11y-body-tools');
  var reportPanel = document.getElementById('a11y-body-report');

  function psIcon(name){
    var paths = {
      landmark: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/><path d="M10 7h4M7 10v4M14 17h3M10 17v3"/>',
      heading:  '<text x="3" y="18" font-family="Georgia,serif" font-size="14" font-weight="700" fill="currentColor" stroke="none">h1</text>',
      link:     '<path d="M9 13a5 5 0 007.07 0l3-3a5 5 0 10-7.07-7.07l-1 1"/><path d="M15 11a5 5 0 00-7.07 0l-3 3a5 5 0 107.07 7.07l1-1"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name]||'') + '</svg>';
  }

  function getLandmarks(){
    // Common HTML5 landmarks + ARIA roles
    var sel = 'header, nav, main, aside, footer, section[aria-label], section[aria-labelledby], form[aria-label], [role="banner"], [role="navigation"], [role="main"], [role="complementary"], [role="contentinfo"], [role="search"], [role="region"]';
    var nodes = Array.prototype.slice.call(document.querySelectorAll(sel));
    return nodes.filter(function(n){
      // skip our own widgets
      return !n.closest('#a11y-root, #umd-search-root, #umd-tr-root, .umd-chat-root, #page-loader');
    }).map(function(n){
      var role = n.getAttribute('role') || n.tagName.toLowerCase();
      var label = n.getAttribute('aria-label')
        || (n.getAttribute('aria-labelledby') && (document.getElementById(n.getAttribute('aria-labelledby'))||{}).textContent)
        || (n.querySelector('h1,h2,h3,h4,h5,h6') && n.querySelector('h1,h2,h3,h4,h5,h6').textContent)
        || '';
      return { tag: role, text: (label||'').trim() || ('<' + role + '>'), node: n };
    });
  }

  function getHeadings(){
    var nodes = Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3,h4,h5,h6'));
    return nodes.filter(function(n){
      return !n.closest('#a11y-root, #umd-search-root, #umd-tr-root, .umd-chat-root, #page-loader, .ticker-bar, footer .footer-bottom');
    }).map(function(n){
      return { tag: n.tagName.toLowerCase(), text: (n.textContent||'').trim().replace(/\s+/g,' ').slice(0, 120), node: n };
    }).filter(function(x){ return x.text; });
  }

  function getLinks(){
    var nodes = Array.prototype.slice.call(document.querySelectorAll('a[href]'));
    return nodes.filter(function(n){
      if (n.closest('#a11y-root, #umd-search-root, #umd-tr-root, .umd-chat-root, #page-loader')) return false;
      var href = n.getAttribute('href') || '';
      return href && href.trim() !== '#';
    }).map(function(n){
      var label = (n.getAttribute('aria-label') || n.textContent || '').trim().replace(/\s+/g,' ').slice(0, 120);
      return { tag: 'a', text: label || n.getAttribute('href'), node: n };
    }).filter(function(x){ return x.text; });
  }

  function flash(node){
    if(!node) return;
    try{ node.scrollIntoView({ behavior:'smooth', block:'center' }); }catch(e){ node.scrollIntoView(); }
    node.classList.add('a11y-ps-flash');
    setTimeout(function(){ node.classList.remove('a11y-ps-flash'); }, 2200);
  }

  function buildPsRow(key, label, iconName, items){
    var listHtml = items.length
      ? items.map(function(it, i){
          return '<button type="button" class="a11y-ps-sub-item" data-key="'+key+'" data-i="'+i+'">'
               + '<span class="a11y-ps-sub-tag">'+ it.tag.toUpperCase() +'</span>'
               + '<span class="a11y-ps-sub-text">'+ it.text.replace(/[<>&]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;'}[c];}) +'</span>'
               + '</button>';
        }).join('')
      : '<div class="a11y-ps-sub-empty">No '+label.toLowerCase()+' found on this page.</div>';

    return '<div class="a11y-ps-item" data-key="'+key+'">'
         +   '<button type="button" class="a11y-ps-row" aria-expanded="false">'
         +     '<span class="a11y-ps-icon">'+ psIcon(iconName) +'</span>'
         +     '<span class="a11y-ps-label">'+ label +'</span>'
         +     '<span class="a11y-ps-count">'+ items.length +'</span>'
         +     '<svg class="a11y-ps-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
         +   '</button>'
         +   '<div class="a11y-ps-sub">'+ listHtml +'</div>'
         + '</div>';
  }

  var psData = { landmarks: [], headings: [], links: [] };

  function renderPageStructure(){
    psData.landmarks = getLandmarks();
    psData.headings  = getHeadings();
    psData.links     = getLinks();
    psListEl.innerHTML =
        buildPsRow('landmarks', 'Landmarks', 'landmark', psData.landmarks)
      + buildPsRow('headings',  'Headings',  'heading',  psData.headings)
      + buildPsRow('links',     'Links',     'link',     psData.links);

    // expand/collapse rows
    psListEl.querySelectorAll('.a11y-ps-row').forEach(function(r){
      r.addEventListener('click', function(){
        var item = r.closest('.a11y-ps-item');
        var open = item.classList.toggle('open');
        r.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    // jump on item click
    psListEl.querySelectorAll('.a11y-ps-sub-item').forEach(function(b){
      b.addEventListener('click', function(){
        var key = b.getAttribute('data-key');
        var i   = parseInt(b.getAttribute('data-i'), 10);
        var entry = (psData[key]||[])[i];
        if(entry && entry.node){
          close();
          setTimeout(function(){ flash(entry.node); }, 250);
        }
      });
    });
  }

  function showPageStructure(){
    renderPageStructure();
    toolsPanel.style.display = 'none';
    reportPanel.style.display = 'none';
    psPanel.style.display = 'block';
  }
  function hidePageStructure(){
    psPanel.style.display = 'none';
    // restore the active tab body
    var activeTab = document.querySelector('.a11y-tab.active');
    var name = activeTab ? activeTab.getAttribute('data-tab') : 'tools';
    toolsPanel.style.display  = (name === 'tools'  ? 'block' : 'none');
    reportPanel.style.display = (name === 'report' ? 'block' : 'none');
  }

  if (psBtn)     psBtn.addEventListener('click', showPageStructure);
  if (psBackBtn) psBackBtn.addEventListener('click', hidePageStructure);

  // report submit (stores locally)
  var submit = document.getElementById('a11y-report-submit');
  if(submit){
    submit.addEventListener('click', function(){
      var msg = document.getElementById('a11y-issue').value.trim();
      var email = document.getElementById('a11y-email').value.trim();
      if(!msg){ alert('Please describe the issue first.'); return; }
      try{
        var key='umd-a11y-reports';
        var arr = JSON.parse(localStorage.getItem(key)||'[]');
        arr.push({ msg: msg, email: email, page: location.pathname, ts: Date.now() });
        localStorage.setItem(key, JSON.stringify(arr));
      }catch(e){}
      document.getElementById('a11y-report-success').style.display='block';
      document.getElementById('a11y-issue').value='';
      document.getElementById('a11y-email').value='';
    });
  }

  // reading guide / mask follow mouse
  var guide = document.getElementById('a11y-reading-guide');
  var mask  = document.getElementById('a11y-reading-mask');
  document.addEventListener('mousemove', function(e){
    if(state.readingGuide){
      guide.style.top = (e.clientY - 30) + 'px';
    }
    if(state.readingMask){
      mask.style.setProperty('--my', e.clientY + 'px');
    }
  });

  // give #main-content a target if not present (skip link)
  if(!document.getElementById('main-content')){
    var firstMain = document.querySelector('main, .hero, section');
    if(firstMain){ firstMain.id = firstMain.id || 'main-content'; }
  }

  apply();
})();
