// UM-Dearborn Shared Components — Ticker + Navbar + Footer + Loader

function getNavHTML(activePage) {
  function isActive(page) {
    return activePage === page ? 'active' : '';
  }
  return `
  <!-- PAGE LOADER -->
  <div id="page-loader">
    <div class="loader-logo">UM-<span>Dearborn</span></div>
    <div class="loader-bar"><div class="loader-bar-fill"></div></div>
  </div>

  <!-- BACK TO TOP -->
  <div class="back-to-top" id="back-to-top" title="Back to top">&#8679;</div>

  <!-- ░░ ANNOUNCEMENT TICKER ░░ -->
  <div class="ticker-bar" id="ticker-bar">
    <div class="ticker-track">
      <!-- Items (duplicated for seamless infinite loop) -->
      <span class="ticker-item">
        <span class="ticker-icon">&#127881;</span>
        Spring 2026 Commencement &mdash; May 2 at the UM-Dearborn Fieldhouse
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#127942;</span>
        UM-Dearborn ranks #1 in affordability among Michigan public universities
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#128203;</span>
        Applications now open for Fall 2026 &mdash; Apply before May 1
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#128300;</span>
        UM-Dearborn earns Carnegie R2 high research activity designation
      </span>
      <span class="ticker-sep">&#9679;</span>

      <!-- Duplicate for seamless loop -->
      <span class="ticker-item">
        <span class="ticker-icon">&#127881;</span>
        Spring 2026 Commencement &mdash; May 2 at the UM-Dearborn Fieldhouse
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#127942;</span>
        UM-Dearborn ranks #1 in affordability among Michigan public universities
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#128203;</span>
        Applications now open for Fall 2026 &mdash; Apply before May 1
      </span>
      <span class="ticker-sep">&#9679;</span>
      <span class="ticker-item">
        <span class="ticker-icon">&#128300;</span>
        UM-Dearborn earns Carnegie R2 high research activity designation
      </span>
      <span class="ticker-sep">&#9679;</span>
    </div>

    <!-- Fade edges -->
    <div class="ticker-fade-left"></div>
    <div class="ticker-fade-right"></div>

    <!-- Close button -->
    <button class="ticker-close" id="ticker-close" aria-label="Close announcement ticker">&#10005;</button>
  </div>

  <!-- ░░ NAVBAR ░░ -->
  <nav class="navbar" id="main-navbar">
    <a class="nav-logo" href="../../index.html">
      <div class="nav-logo-emblem">M</div>
      <div class="nav-logo-text">
        <span class="nav-logo-main">University of Michigan</span>
        <span class="nav-logo-sub">Dearborn</span>
      </div>
    </a>

    <div class="nav-links">

      <!-- About -->
      <div class="nav-item">
        <span class="nav-link ${isActive('about')}">About <span class="nav-arrow">&#9660;</span></span>
        <div class="dropdown-mega">
          <div class="dropdown-col">
            <div class="dropdown-col-title">Our Story</div>
            <a class="dropdown-link" href="../../pages/about/index.html"><span class="dropdown-link-icon">&#127963;</span> About UM-Dearborn</a>
            <a class="dropdown-link" href="../../pages/about/history.html"><span class="dropdown-link-icon">&#128218;</span> History &amp; Heritage</a>
            <a class="dropdown-link" href="../../pages/about/facts.html"><span class="dropdown-link-icon">&#128202;</span> Facts &amp; Figures</a>
          </div>
          <div class="dropdown-col">
            <div class="dropdown-col-title">Leadership</div>
            <a class="dropdown-link" href="../../pages/about/chancellor.html"><span class="dropdown-link-icon">&#127891;</span> Chancellor's Office</a>
            <a class="dropdown-link" href="../../pages/about/strategic-plan.html"><span class="dropdown-link-icon">&#127919;</span> Strategic Plan</a>
            <a class="dropdown-link" href="../../pages/about/mission.html"><span class="dropdown-link-icon">&#11088;</span> Mission &amp; Values</a>
          </div>
        </div>
      </div>

      <!-- Admissions -->
      <div class="nav-item">
        <span class="nav-link ${isActive('admissions')}">Admissions <span class="nav-arrow">&#9660;</span></span>
        <div class="dropdown-mega">
          <div class="dropdown-col">
            <div class="dropdown-col-title">Apply</div>
            <a class="dropdown-link" href="../../pages/admissions/index.html"><span class="dropdown-link-icon">&#128196;</span> Admissions Home</a>
            <a class="dropdown-link" href="../../pages/admissions/apply.html"><span class="dropdown-link-icon">&#9999;</span> How to Apply</a>
            <a class="dropdown-link" href="../../pages/admissions/undergraduate.html"><span class="dropdown-link-icon">&#127891;</span> Undergraduate</a>
            <a class="dropdown-link" href="../../pages/admissions/graduate.html"><span class="dropdown-link-icon">&#127979;</span> Graduate</a>
          </div>
          <div class="dropdown-col">
            <div class="dropdown-col-title">Plan Your Visit</div>
            <a class="dropdown-link" href="../../pages/admissions/tuition.html"><span class="dropdown-link-icon">&#128181;</span> Tuition &amp; Aid</a>
            <a class="dropdown-link" href="../../pages/admissions/visit.html"><span class="dropdown-link-icon">&#128205;</span> Visit Campus</a>
            <a class="dropdown-link" href="../../pages/admissions/contact.html"><span class="dropdown-link-icon">&#128222;</span> Contact Us</a>
          </div>
        </div>
      </div>

      <!-- Academics -->
      <div class="nav-item">
        <span class="nav-link ${isActive('academics')}">Academics <span class="nav-arrow">&#9660;</span></span>
        <div class="dropdown-mega">
          <div class="dropdown-col">
            <div class="dropdown-col-title">Programs</div>
            <a class="dropdown-link" href="../../pages/academics/index.html"><span class="dropdown-link-icon">&#127979;</span> Academics Home</a>
            <a class="dropdown-link" href="../../pages/academics/programs.html"><span class="dropdown-link-icon">&#128195;</span> All Programs</a>
            <a class="dropdown-link" href="../../pages/academics/colleges.html"><span class="dropdown-link-icon">&#127963;</span> Our Colleges</a>
          </div>
          <div class="dropdown-col">
            <div class="dropdown-col-title">Degrees</div>
            <a class="dropdown-link" href="../../pages/academics/undergraduate.html"><span class="dropdown-link-icon">&#127891;</span> Undergraduate</a>
            <a class="dropdown-link" href="../../pages/academics/graduate.html"><span class="dropdown-link-icon">&#127979;</span> Graduate</a>
            <a class="dropdown-link" href="../../pages/academics/online.html"><span class="dropdown-link-icon">&#128187;</span> Online Learning</a>
          </div>
        </div>
      </div>

      <!-- Research -->
      <div class="nav-item">
        <span class="nav-link ${isActive('research')}">Research <span class="nav-arrow">&#9660;</span></span>
        <div class="dropdown-mega">
          <div class="dropdown-col">
            <div class="dropdown-col-title">Explore</div>
            <a class="dropdown-link" href="../../pages/research/index.html"><span class="dropdown-link-icon">&#128300;</span> Research Home</a>
            <a class="dropdown-link" href="../../pages/research/centers.html"><span class="dropdown-link-icon">&#127963;</span> Research Centers</a>
          </div>
          <div class="dropdown-col">
            <div class="dropdown-col-title">People</div>
            <a class="dropdown-link" href="../../pages/research/faculty.html"><span class="dropdown-link-icon">&#128104;&#8205;&#127979;</span> Faculty Research</a>
            <a class="dropdown-link" href="../../pages/research/student.html"><span class="dropdown-link-icon">&#127891;</span> Student Research</a>
          </div>
        </div>
      </div>

      <!-- Campus Life -->
      <div class="nav-item">
        <span class="nav-link ${isActive('campus-life')}">Campus Life <span class="nav-arrow">&#9660;</span></span>
        <div class="dropdown-mega">
          <div class="dropdown-col">
            <div class="dropdown-col-title">Life on Campus</div>
            <a class="dropdown-link" href="../../pages/campus-life/index.html"><span class="dropdown-link-icon">&#127968;</span> Campus Life</a>
            <a class="dropdown-link" href="../../pages/campus-life/housing.html"><span class="dropdown-link-icon">&#127970;</span> Housing</a>
            <a class="dropdown-link" href="../../pages/campus-life/dining.html"><span class="dropdown-link-icon">&#127869;</span> Dining</a>
          </div>
          <div class="dropdown-col">
            <div class="dropdown-col-title">Activities</div>
            <a class="dropdown-link" href="../../pages/campus-life/clubs.html"><span class="dropdown-link-icon">&#129309;</span> Clubs &amp; Orgs</a>
            <a class="dropdown-link" href="../../pages/campus-life/athletics.html"><span class="dropdown-link-icon">&#9917;</span> Athletics</a>
            <a class="dropdown-link" href="../../pages/campus-life/events.html"><span class="dropdown-link-icon">&#127881;</span> Events</a>
          </div>
        </div>
      </div>

    </div><!-- /nav-links -->

    <div class="nav-cta">
      <button type="button" class="btn-nav-translate" id="nav-translate-btn" aria-label="Translate this page" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h6M8 5v3M5 8c0 5 6 8 8 8M11 8c0 5-6 8-8 8M14 21l5-12 5 12M16 17h6"/></svg>
        <span>Translate</span>
      </button>
      <a href="../../pages/admissions/apply.html" class="btn-nav-apply">Apply Now &#8594;</a>
      <button type="button" class="btn-nav-search" id="nav-search-btn" aria-label="Search the site (Ctrl+K)" title="Search (Ctrl+K)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      </button>
    </div>

    <div class="hamburger">
      <span></span><span></span><span></span>
    </div>
  </nav>
  `;
}

function getFooterHTML() {
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-col">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px;">
          <div style="width:44px;height:44px;background:var(--maize);border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-weight:900;font-size:18px;color:var(--navy);">M</div>
          <div>
            <div style="font-family:'Montserrat',sans-serif;font-weight:800;font-size:15px;color:var(--white);">University of Michigan</div>
            <div style="font-family:'Montserrat',sans-serif;font-size:11px;color:var(--maize);letter-spacing:1.5px;text-transform:uppercase;font-weight:600;">Dearborn</div>
          </div>
        </div>
        <p class="footer-brand-desc">
          A world-class public university in the heart of metropolitan Detroit. Transforming lives through exceptional education, bold research, and genuine community engagement since 1959.
        </p>
        <div class="footer-social">
          <a class="footer-social-link" href="#" aria-label="Facebook">&#128100;</a>
          <a class="footer-social-link" href="#" aria-label="Twitter">&#128140;</a>
          <a class="footer-social-link" href="#" aria-label="Instagram">&#128247;</a>
          <a class="footer-social-link" href="#" aria-label="LinkedIn">&#128188;</a>
          <a class="footer-social-link" href="#" aria-label="YouTube">&#9654;</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Academics</h4>
        <div class="footer-links">
          <a class="footer-link" href="../../pages/academics/programs.html">All Programs</a>
          <a class="footer-link" href="../../pages/academics/colleges.html">Our Colleges</a>
          <a class="footer-link" href="../../pages/academics/undergraduate.html">Undergraduate</a>
          <a class="footer-link" href="../../pages/academics/graduate.html">Graduate</a>
          <a class="footer-link" href="../../pages/academics/online.html">Online Learning</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Admissions</h4>
        <div class="footer-links">
          <a class="footer-link" href="../../pages/admissions/apply.html">How to Apply</a>
          <a class="footer-link" href="../../pages/admissions/undergraduate.html">Undergraduate</a>
          <a class="footer-link" href="../../pages/admissions/graduate.html">Graduate</a>
          <a class="footer-link" href="../../pages/admissions/tuition.html">Tuition &amp; Aid</a>
          <a class="footer-link" href="../../pages/admissions/visit.html">Visit Campus</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Campus Life</h4>
        <div class="footer-links">
          <a class="footer-link" href="../../pages/campus-life/housing.html">Housing</a>
          <a class="footer-link" href="../../pages/campus-life/dining.html">Dining</a>
          <a class="footer-link" href="../../pages/campus-life/clubs.html">Clubs &amp; Orgs</a>
          <a class="footer-link" href="../../pages/campus-life/athletics.html">Athletics</a>
          <a class="footer-link" href="../../pages/campus-life/events.html">Events</a>
        </div>
      </div>
    </div>
    <div style="max-width:1240px;margin:40px auto 0;padding:0 40px;">
      <div style="background:rgba(255,203,5,0.06);border:1px solid rgba(255,203,5,0.12);border-radius:16px;padding:24px 32px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;">
        <div>
          <div style="font-family:'Montserrat',sans-serif;font-weight:700;font-size:14px;color:var(--white);margin-bottom:4px;">&#128205; 4901 Evergreen Road, Dearborn, Michigan 48128</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.4);">&#128222; (313) 593-5100 &nbsp;|&nbsp; &#9993; info@umd.umich.edu</div>
        </div>
        <a href="../../pages/admissions/apply.html" class="btn-primary" style="font-size:13px;padding:12px 24px;">Start Your Application &#8594;</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span></span>
      <div class="footer-bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Accessibility</a>
        <a href="#">Non-Discrimination</a>
        <a href="#">Site Map</a>
      </div>
    </div>
  </footer>
  `;
}

// ---- Inject components ----
(function() {
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  const activePage = headerPlaceholder ? (headerPlaceholder.dataset.active || '') : '';

  function fixPaths(html) {
    const path = window.location.pathname;
    const depth = (path.match(/\//g) || []).length - 1;
    if (depth <= 1) {
      html = html.replace(/href="\.\.\/\.\.\//g, 'href="');
      html = html.replace(/src="\.\.\/\.\.\//g, 'src="');
    }
    return html;
  }

  if (headerPlaceholder) {
    headerPlaceholder.outerHTML = fixPaths(getNavHTML(activePage));
  }

  if (footerPlaceholder) {
    footerPlaceholder.outerHTML = fixPaths(getFooterHTML());
  }

  // ── Inject helper widgets AFTER the page loader has finished, so the
  //    accessibility / chatbot / translator / search UIs do not flash on
  //    screen while the page is still loading. ──
  (function injectWidgetsAfterLoad(){
    if (window.__umdWidgetsScheduled) return;
    window.__umdWidgetsScheduled = true;

    // 1) Try to find this script's location (works on GitHub Pages and any host)
var jsBase = '';
var scripts = document.getElementsByTagName('script');
for (var i = 0; i < scripts.length; i++){
  var m = (scripts[i].src || '').match(/^(.*\/js\/)components\.js(\?.*)?$/);
  if (m){ jsBase = m[1]; break; }
}

// 2) Fallback: old depth-based prefix (kept as a safety net)
if (!jsBase){
  var path = window.location.pathname;
  var segs = path.split('/').filter(Boolean);
  var isFile = /\.[a-zA-Z0-9]+$/.test(segs[segs.length - 1] || '');
  var depth  = isFile ? segs.length - 1 : segs.length;
  jsBase = (depth > 0 ? '../'.repeat(depth) : '') + 'js/';
}

function loadAll(){
  if (window.__umdWidgetsLoaded) return;
  window.__umdWidgetsLoaded = true;
  ['accessibility.js','chatbot.js','search.js','translate.js'].forEach(function(file){
    var el = document.createElement('script');
    el.src = jsBase + file;
    el.defer = true;
    document.head.appendChild(el);
  });
}




    function whenLoaderGone(){
      var loader = document.getElementById('page-loader');
      // If there is no loader, just wait for window load.
      if (!loader){
        if (document.readyState === 'complete') loadAll();
        else window.addEventListener('load', loadAll, { once:true });
        return;
      }
      // Poll for the loader's "loaded" class (added by main.js) and then
      // wait for the fade-out transition to finish before injecting.
      var done = false;
      function finish(){
        if (done) return; done = true;
        // small extra delay so the fade-out completes
        setTimeout(loadAll, 350);
      }
      var iv = setInterval(function(){
        if (loader.classList.contains('loaded')){
          clearInterval(iv);
          finish();
        }
      }, 100);
      // Hard fallback so widgets always appear eventually
      setTimeout(function(){ clearInterval(iv); finish(); }, 4000);
    }

    if (document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', whenLoaderGone, { once:true });
    } else {
      whenLoaderGone();
    }
  })();

  // ── Ticker dismiss ──
  setTimeout(() => {
    const closeBtn = document.getElementById('ticker-close');
    const tickerBar = document.getElementById('ticker-bar');
    const navbar   = document.getElementById('main-navbar');
    if (closeBtn && tickerBar) {
      closeBtn.addEventListener('click', () => {
        tickerBar.style.height   = tickerBar.offsetHeight + 'px';
        tickerBar.style.overflow = 'hidden';
        requestAnimationFrame(() => {
          tickerBar.style.transition = 'height 0.4s ease, opacity 0.4s ease';
          tickerBar.style.height  = '0';
          tickerBar.style.opacity = '0';
        });
        setTimeout(() => {
          tickerBar.style.display = 'none';
          if (navbar) navbar.style.top = '0';
        }, 420);
      });
    }

    // Pause ticker on hover
    const track = document.querySelector('.ticker-track');
    if (track) {
      track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
      track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
    }
  }, 300);
})();
