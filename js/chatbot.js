/* ==========================================================================
   UM-Dearborn Help Chat
   Self-contained chatbot widget with "Talk to a live agent" handoff.
   Injects its own CSS + DOM. Persists conversation in sessionStorage.
   ========================================================================== */
(function () {
  if (window.__umdChatbotLoaded) return;
  window.__umdChatbotLoaded = true;

  /* ---------- CSS ---------- */
  var css = `
  :root{
    --chat-brand:#00274C;
    --chat-accent:#FFCB05;
    --chat-bot:#f1f3f8;
    --chat-user:#00274C;
    --chat-text:#1f2330;
    --chat-muted:#6b7280;
    --chat-border:#e5e7eb;
    --chat-shadow:0 25px 60px rgba(0,0,0,.25);
  }

  .chat-fab{
    position:fixed; right:20px; bottom:24px; z-index:99995;
    height:56px; min-width:56px; padding:0 18px 0 14px;
    border-radius:30px; border:none; cursor:pointer;
    background:var(--chat-brand); color:#fff;
    display:flex; align-items:center; gap:10px;
    font-weight:700; font-size:14px;
    box-shadow:0 10px 30px rgba(0,39,76,.45);
    transition: transform .2s, box-shadow .2s;
  }
  .chat-fab:hover{ transform:translateY(-2px); box-shadow:0 14px 36px rgba(0,39,76,.55); }
  .chat-fab:focus-visible{ outline:3px solid var(--chat-accent); outline-offset:3px; }
  .chat-fab .chat-fab-icon{
    width:34px; height:34px; border-radius:50%; background:var(--chat-accent);
    display:flex; align-items:center; justify-content:center;
  }
  .chat-fab .chat-fab-icon svg{ width:20px; height:20px; color:var(--chat-brand); }
  .chat-fab .chat-fab-dot{
    position:absolute; top:6px; right:8px;
    width:10px; height:10px; border-radius:50%;
    background:#22c55e; border:2px solid #fff;
  }

  .chat-panel{
    position:fixed; right:20px; bottom:92px; z-index:99996;
    width:360px; max-width:95vw; height:540px; max-height:80vh;
    background:#fff; border-radius:16px; overflow:hidden;
    display:none; flex-direction:column;
    box-shadow:var(--chat-shadow);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    animation:chatSlide .25s cubic-bezier(.2,.8,.2,1);
  }
  .chat-panel.open{ display:flex; }
  @keyframes chatSlide{ from{transform:translateY(20px); opacity:0} to{transform:translateY(0); opacity:1} }

  .chat-head{
    background:linear-gradient(135deg, var(--chat-brand) 0%, #003e7a 100%);
    color:#fff; padding:16px;
    display:flex; align-items:center; gap:12px;
  }
  .chat-head-avatar{
    width:42px; height:42px; border-radius:50%;
    background:var(--chat-accent); color:var(--chat-brand);
    display:flex; align-items:center; justify-content:center;
    font-weight:800; font-size:16px; flex:0 0 auto;
    position:relative;
  }
  .chat-head-avatar::after{
    content:''; position:absolute; bottom:0; right:0;
    width:11px; height:11px; border-radius:50%;
    background:#22c55e; border:2px solid var(--chat-brand);
  }
  .chat-head-info{ flex:1; min-width:0; }
  .chat-head-info h2{ margin:0; font-size:15px; font-weight:700; }
  .chat-head-info p{ margin:2px 0 0; font-size:12px; opacity:.85; }
  .chat-head-close{
    background:transparent; border:none; color:#fff; cursor:pointer;
    width:32px; height:32px; border-radius:8px;
    display:flex; align-items:center; justify-content:center;
  }
  .chat-head-close:hover{ background:rgba(255,255,255,.15); }

  .chat-body{
    flex:1; overflow-y:auto; padding:16px;
    background:#fafbfd;
    display:flex; flex-direction:column; gap:10px;
  }

  .chat-msg{
    max-width:80%; padding:10px 14px; border-radius:16px;
    font-size:14px; line-height:1.45; word-wrap:break-word;
    animation:msgIn .2s ease;
  }
  @keyframes msgIn{ from{opacity:0; transform:translateY(4px)} to{opacity:1; transform:translateY(0)} }
  .chat-msg.bot{ background:var(--chat-bot); color:var(--chat-text); align-self:flex-start; border-bottom-left-radius:4px; }
  .chat-msg.user{ background:var(--chat-user); color:#fff; align-self:flex-end; border-bottom-right-radius:4px; }
  .chat-msg.system{
    align-self:center; background:#fff7e6; color:#7a5b00;
    border:1px dashed #f5c33b; font-size:12px; font-weight:600;
    padding:8px 12px; border-radius:10px; max-width:90%;
  }
  .chat-msg.agent{
    background:#ecfdf5; color:#065f46; align-self:flex-start;
    border-bottom-left-radius:4px; border:1px solid #a7f3d0;
  }
  .chat-time{ font-size:10px; color:var(--chat-muted); margin-top:2px; }

  .chat-typing{
    align-self:flex-start; padding:10px 14px; background:var(--chat-bot);
    border-radius:16px; border-bottom-left-radius:4px; display:flex; gap:4px;
  }
  .chat-typing span{
    width:7px; height:7px; border-radius:50%; background:#999;
    animation:typingBounce 1.2s infinite;
  }
  .chat-typing span:nth-child(2){ animation-delay:.15s; }
  .chat-typing span:nth-child(3){ animation-delay:.3s; }
  @keyframes typingBounce{
    0%,80%,100%{ transform:translateY(0); opacity:.5; }
    40%{ transform:translateY(-5px); opacity:1; }
  }

  .chat-quick{
    padding:10px 14px; background:#fff;
    border-top:1px solid var(--chat-border);
    display:flex; flex-wrap:wrap; gap:6px;
  }
  .chat-quick button{
    border:1px solid var(--chat-border); background:#fff; cursor:pointer;
    padding:7px 12px; border-radius:20px; font-size:12px;
    color:var(--chat-brand); font-weight:600;
    transition: all .15s;
  }
  .chat-quick button:hover{ background:var(--chat-brand); color:#fff; border-color:var(--chat-brand); }

  .chat-input-row{
    display:flex; gap:8px; padding:12px;
    border-top:1px solid var(--chat-border); background:#fff;
  }
  .chat-input-row input{
    flex:1; padding:10px 14px; border-radius:24px;
    border:1px solid var(--chat-border); font-size:14px;
    outline:none; font-family:inherit;
  }
  .chat-input-row input:focus{ border-color:var(--chat-brand); }
  .chat-send{
    width:42px; height:42px; border-radius:50%; border:none; cursor:pointer;
    background:var(--chat-brand); color:#fff;
    display:flex; align-items:center; justify-content:center;
  }
  .chat-send:hover{ background:#003e7a; }
  .chat-send svg{ width:18px; height:18px; }

  .chat-foot-note{
    text-align:center; font-size:11px; color:var(--chat-muted);
    padding:4px 12px 8px; background:#fff;
  }

  /* Live agent form */
  .chat-agent-form{
    background:#fff; padding:14px; border-radius:12px;
    border:1px solid var(--chat-border); align-self:stretch;
  }
  .chat-agent-form h4{ margin:0 0 10px; font-size:14px; color:var(--chat-brand); }
  .chat-agent-form label{ font-size:12px; font-weight:600; color:#444; display:block; margin-top:8px; }
  .chat-agent-form input, .chat-agent-form select, .chat-agent-form textarea{
    width:100%; box-sizing:border-box; padding:8px 10px;
    border:1px solid var(--chat-border); border-radius:8px;
    font-size:13px; margin-top:4px; font-family:inherit;
  }
  .chat-agent-form button{
    margin-top:12px; width:100%; padding:10px;
    background:var(--chat-brand); color:#fff; border:none;
    border-radius:8px; font-weight:700; cursor:pointer; font-size:13px;
  }
  .chat-agent-form button:hover{ background:#003e7a; }

  @media (max-width:480px){
    .chat-panel{ right:0; left:0; bottom:0; width:100%; height:80vh; border-radius:16px 16px 0 0; }
    .chat-fab span.chat-fab-label{ display:none; }
    .chat-fab{ padding:0; width:56px; justify-content:center; }
  }
  `;
  var style = document.createElement('style');
  style.id = 'chatbot-styles';
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);

  /* ---------- HTML ---------- */
  var html = `
  <button class="chat-fab" id="chat-fab" aria-label="Open help chat" aria-haspopup="dialog">
    <span class="chat-fab-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    </span>
    <span class="chat-fab-label">Chat with us</span>
    <span class="chat-fab-dot"></span>
  </button>

  <div class="chat-panel" id="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title">
    <div class="chat-head">
      <div class="chat-head-avatar">M</div>
      <div class="chat-head-info">
        <h2 id="chat-title">UM-Dearborn Help</h2>
        <p><span style="color:#a7f3d0;">●</span> Online — typically replies in seconds</p>
      </div>
      <button class="chat-head-close" id="chat-close" aria-label="Close chat">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>

    <div class="chat-body" id="chat-body" aria-live="polite"></div>

    <div class="chat-quick" id="chat-quick"></div>

    <form class="chat-input-row" id="chat-form" autocomplete="off">
      <input type="text" id="chat-input" placeholder="Type your message..." aria-label="Type your message">
      <button type="submit" class="chat-send" aria-label="Send message">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>
      </button>
    </form>
    <div class="chat-foot-note">Powered by UM-Dearborn Student Services</div>
  </div>
  `;
  var root = document.createElement('div');
  root.id = 'chat-root';
  root.innerHTML = html;
  document.body.appendChild(root);

  /* ---------- State & knowledge base ---------- */
  var STORE_KEY = 'umd-chat-history-v1';
  var bodyEl  = document.getElementById('chat-body');
  var quickEl = document.getElementById('chat-quick');
  var inputEl = document.getElementById('chat-input');
  var formEl  = document.getElementById('chat-form');
  var fab     = document.getElementById('chat-fab');
  var panel   = document.getElementById('chat-panel');
  var closeBtn= document.getElementById('chat-close');

  var liveAgentMode = false;
  var awaitingAgent = false;

  var welcomeQuick = [
    'How do I apply?',
    'Tuition & financial aid',
    'Campus tours',
    'Programs & majors',
    'Talk to a live agent'
  ];

  // simple intent matcher
  var kb = [
    {
      keys:['apply','application','admission','admissions','enroll','start application'],
      reply:"To apply to UM-Dearborn, head to our Admissions page. Undergraduate applications for Fall 2026 are open until May 1. You'll need transcripts, a personal statement, and either SAT/ACT scores or our test-optional pathway. Want a direct link?",
      quick:['Apply now','International applicants','Transfer students','Talk to a live agent']
    },
    {
      keys:['tuition','cost','price','financial aid','fafsa','scholarship','scholarships','afford'],
      reply:"In-state undergraduate tuition is roughly $14,800/year, and 90% of our students receive financial aid. Submit the FAFSA (school code 002326) by March 1 for priority scholarship consideration.",
      quick:['Scholarships','FAFSA help','Net-price calculator','Talk to a live agent']
    },
    {
      keys:['tour','visit','campus tour','open house','visit campus'],
      reply:"You can book a campus tour Monday–Friday at 10am or 1pm, or join a Saturday Discover Day. Tours start at the Administration Building and last about 90 minutes.",
      quick:['Book a tour','Virtual tour','Open house dates','Talk to a live agent']
    },
    {
      keys:['program','major','degree','study','majors','programs','engineering','business','computer science','cs'],
      reply:"We offer 100+ undergraduate and graduate programs across four colleges: Arts & Sciences, Business, Engineering & Computer Science, and Education. Which area interests you?",
      quick:['Engineering','Business','Computer Science','Education','Talk to a live agent']
    },
    {
      keys:['housing','dorm','live','residence'],
      reply:"UM-Dearborn is primarily a commuter campus, but we partner with nearby off-campus housing options for students who relocate. Our housing office can help you find roommates and apartments within 5 minutes of campus.",
      quick:['Housing partners','Commuter resources','Talk to a live agent']
    },
    {
      keys:['deadline','when','date'],
      reply:"Key deadlines: Fall application priority — May 1, FAFSA priority — March 1, Scholarship review — March 15. Late applications are still considered space-permitting.",
      quick:['Application checklist','Talk to a live agent']
    },
    {
      keys:['contact','phone','email','call'],
      reply:"You can reach us at (313) 593-5100 or info@umd.umich.edu. Office hours are Monday–Friday, 8am–5pm ET.",
      quick:['Talk to a live agent']
    },
    {
      keys:['hello','hi','hey','greetings'],
      reply:"Hi there! 👋 I'm the UM-Dearborn assistant. I can help with admissions, tuition, programs, campus visits, and more. What's on your mind?",
      quick: welcomeQuick
    },
    {
      keys:['thanks','thank you','thx','appreciate'],
      reply:"You're welcome! Anything else I can help you with?",
      quick:['Programs & majors','Tuition & financial aid','Talk to a live agent']
    }
  ];

  function matchIntent(text){
    var t = text.toLowerCase();
    for(var i=0;i<kb.length;i++){
      for(var j=0;j<kb[i].keys.length;j++){
        if(t.indexOf(kb[i].keys[j]) !== -1) return kb[i];
      }
    }
    return null;
  }

  /* ---------- Render ---------- */
  function nowTime(){
    var d = new Date();
    var h = d.getHours(), m = d.getMinutes();
    var am = h < 12; if(h===0) h=12; if(h>12) h-=12;
    return h + ':' + (m<10?'0':'') + m + ' ' + (am?'AM':'PM');
  }

  function append(role, text, opts){
    opts = opts || {};
    var wrap = document.createElement('div');
    wrap.style.display='flex'; wrap.style.flexDirection='column';
    wrap.style.alignItems = (role==='user' ? 'flex-end' : (role==='system' ? 'center' : 'flex-start'));
    var msg = document.createElement('div');
    msg.className = 'chat-msg ' + role;
    msg.textContent = text;
    wrap.appendChild(msg);
    if(role !== 'system'){
      var t = document.createElement('div');
      t.className='chat-time'; t.textContent = nowTime();
      wrap.appendChild(t);
    }
    bodyEl.appendChild(wrap);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    if(!opts.skipSave) saveHistory();
  }

  function setQuick(items){
    quickEl.innerHTML='';
    if(!items || !items.length){ quickEl.style.display='none'; return; }
    quickEl.style.display='flex';
    items.forEach(function(label){
      var b = document.createElement('button');
      b.type='button'; b.textContent = label;
      b.addEventListener('click', function(){ handleUserMessage(label); });
      quickEl.appendChild(b);
    });
  }

  function showTyping(){
    var t = document.createElement('div');
    t.className='chat-typing'; t.id='chat-typing';
    t.innerHTML='<span></span><span></span><span></span>';
    bodyEl.appendChild(t);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }
  function hideTyping(){
    var t = document.getElementById('chat-typing');
    if(t) t.remove();
  }

  function botReply(text, quick){
    showTyping();
    setQuick([]);
    setTimeout(function(){
      hideTyping();
      append('bot', text);
      setQuick(quick || []);
    }, 700 + Math.random()*500);
  }

  /* ---------- Live agent flow ---------- */
  function showAgentForm(){
    setQuick([]);
    var wrap = document.createElement('div');
    wrap.className='chat-agent-form';
    wrap.innerHTML = `
      <h4>Connect to a live agent</h4>
      <p style="margin:0 0 8px;font-size:12px;color:#555;">Average wait: under 3 minutes during office hours.</p>
      <label for="chat-name">Your name</label>
      <input type="text" id="chat-name" required>
      <label for="chat-email">Email</label>
      <input type="email" id="chat-email" required>
      <label for="chat-topic">Topic</label>
      <select id="chat-topic">
        <option>Admissions</option>
        <option>Financial aid</option>
        <option>Academics</option>
        <option>Campus life</option>
        <option>Other</option>
      </select>
      <label for="chat-msg">Briefly, how can we help?</label>
      <textarea id="chat-msg" rows="3"></textarea>
      <button type="button" id="chat-agent-submit">Connect me with an agent</button>
    `;
    bodyEl.appendChild(wrap);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    document.getElementById('chat-agent-submit').addEventListener('click', function(){
      var name  = document.getElementById('chat-name').value.trim();
      var email = document.getElementById('chat-email').value.trim();
      var topic = document.getElementById('chat-topic').value;
      var msg   = document.getElementById('chat-msg').value.trim();
      if(!name || !email){ alert('Please share your name and email so an agent can reach you.'); return; }
      try{
        var key='umd-chat-agent-requests';
        var arr = JSON.parse(localStorage.getItem(key)||'[]');
        arr.push({name:name, email:email, topic:topic, msg:msg, page:location.pathname, ts:Date.now()});
        localStorage.setItem(key, JSON.stringify(arr));
      }catch(e){}
      wrap.remove();
      append('system', 'Connecting you with a live agent...');
      awaitingAgent = true;
      setTimeout(function(){
        awaitingAgent = false; liveAgentMode = true;
        append('agent', 'Hi ' + name + ', this is Jamie from UM-Dearborn ' + topic + '. Thanks for reaching out — how can I help you today?');
        setQuick([]);
      }, 1800);
    });
  }

  /* ---------- Message handling ---------- */
  function handleUserMessage(text){
    if(!text || !text.trim()) return;
    text = text.trim();
    append('user', text);
    inputEl.value='';

    if(/talk.*(live|human|agent|person)|live agent|human|representative/i.test(text)){
      botReply("Sure — let me grab a few details so an agent can help you.");
      setTimeout(showAgentForm, 1400);
      return;
    }

    if(liveAgentMode){
      // Simulated agent response
      showTyping();
      setTimeout(function(){
        hideTyping();
        append('agent', "Thanks for sharing that. I'm pulling up the right info now — one moment please.");
      }, 1200);
      return;
    }

    if(awaitingAgent){
      botReply("An agent will be with you shortly. Feel free to share more details in the meantime.");
      return;
    }

    var hit = matchIntent(text);
    if(hit){
      botReply(hit.reply, hit.quick);
    } else {
      botReply(
        "I'm not 100% sure on that one. I can help with admissions, tuition & financial aid, programs, campus visits, and contact info — or I can connect you with a live agent.",
        ['How do I apply?','Tuition & financial aid','Programs & majors','Talk to a live agent']
      );
    }
  }

  /* ---------- Persistence ---------- */
  function saveHistory(){
    try{
      var nodes = bodyEl.querySelectorAll('.chat-msg');
      var arr = [];
      nodes.forEach(function(n){
        var role = n.classList.contains('user') ? 'user'
                 : n.classList.contains('agent') ? 'agent'
                 : n.classList.contains('system') ? 'system' : 'bot';
        arr.push({role:role, text:n.textContent});
      });
      sessionStorage.setItem(STORE_KEY, JSON.stringify(arr));
    }catch(e){}
  }
  function loadHistory(){
    try{
      var raw = sessionStorage.getItem(STORE_KEY);
      if(!raw) return false;
      var arr = JSON.parse(raw);
      if(!arr || !arr.length) return false;
      arr.forEach(function(m){ append(m.role, m.text, {skipSave:true}); });
      return true;
    }catch(e){ return false; }
  }

  /* ---------- Wire up ---------- */
  function open(){
    panel.classList.add('open');
    fab.setAttribute('aria-expanded','true');
    setTimeout(function(){ inputEl.focus(); }, 200);
  }
  function close(){
    panel.classList.remove('open');
    fab.setAttribute('aria-expanded','false');
    fab.focus();
  }

  fab.addEventListener('click', function(){
    panel.classList.contains('open') ? close() : open();
  });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && panel.classList.contains('open')) close();
  });

  formEl.addEventListener('submit', function(e){
    e.preventDefault();
    handleUserMessage(inputEl.value);
  });

  // Initial state
  var hadHistory = loadHistory();
  if(!hadHistory){
    botReply("Hi there! 👋 I'm the UM-Dearborn assistant. Ask me anything — or pick a topic below.", welcomeQuick);
  } else {
    setQuick(welcomeQuick);
  }
})();
