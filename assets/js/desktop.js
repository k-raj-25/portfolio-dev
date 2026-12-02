/* Desktop portfolio
   A small window manager (drag, resize, snap to halves, maximize, minimize into the dock),
   ported to plain JS from the 21st.dev "Desktop OS" component, plus a magnifying dock,
   Spotlight, Launchpad, and portfolio apps: Finder, About, Mail, Messages, Gallery,
   Calendar, Terminal, Showreel, Skills, Trash. No build step, no dependencies. */
(function () {
  'use strict';

  /* ---------- Content ---------- */
  var EMAIL = 'rajput.kamal25@gmail.com';
  var FORM_URL = 'https://formsubmit.co/ajax/' + EMAIL;
  var VIDEO_SRC = 'assets/img/man-at-desk-loop.webm';

  var ART = {
    crm: '<svg class="art" viewBox="0 0 300 200"><rect class="s" x="0" y="0" width="300" height="200" rx="14"/><rect class="m" x="16" y="16" width="70" height="8" rx="4"/><rect class="s" x="16" y="40" width="80" height="144" rx="8"/><rect class="s" x="110" y="40" width="80" height="144" rx="8"/><rect class="s" x="204" y="40" width="80" height="144" rx="8"/><rect class="f" x="24" y="52" width="64" height="26" rx="6"/><rect class="m" x="24" y="86" width="64" height="26" rx="6"/><rect class="m" x="118" y="52" width="64" height="26" rx="6"/><rect class="m" x="212" y="52" width="64" height="26" rx="6"/><rect class="m" x="212" y="86" width="64" height="26" rx="6"/></svg>',
    web: '<svg class="art" viewBox="0 0 300 200"><rect class="s" x="0" y="0" width="300" height="200" rx="14"/><rect class="m" x="16" y="16" width="90" height="10" rx="5"/><rect class="s" x="16" y="44" width="84" height="70" rx="8"/><path class="f" d="M38 98 V80 L58 66 L78 80 V98 Z"/><rect class="s" x="108" y="44" width="84" height="70" rx="8"/><path class="m" d="M130 98 V80 L150 66 L170 80 V98 Z"/><rect class="s" x="200" y="44" width="84" height="70" rx="8"/><path class="m" d="M222 98 V80 L242 66 L262 80 V98 Z"/><rect class="m" x="16" y="128" width="120" height="8" rx="4"/><rect class="f" x="16" y="150" width="76" height="24" rx="12"/></svg>',
    law: '<svg class="art" viewBox="0 0 300 200"><rect class="s" x="0" y="0" width="300" height="200" rx="14"/><rect class="s" x="16" y="16" width="268" height="24" rx="12"/><rect class="m" x="30" y="25" width="90" height="6" rx="3"/><rect class="f" x="236" y="21" width="40" height="14" rx="7"/><rect class="m" x="16" y="50" width="44" height="12" rx="6"/><rect class="m" x="66" y="50" width="56" height="12" rx="6"/><rect class="f" x="128" y="50" width="40" height="12" rx="6"/><rect class="s" x="16" y="74" width="128" height="52" rx="8"/><circle class="f" cx="38" cy="100" r="12"/><rect class="m" x="58" y="88" width="64" height="7" rx="3.5"/><rect class="m" x="58" y="102" width="44" height="6" rx="3"/><rect class="s" x="156" y="74" width="128" height="52" rx="8"/><circle class="m" cx="178" cy="100" r="12"/><rect class="m" x="198" y="88" width="64" height="7" rx="3.5"/><rect class="m" x="198" y="102" width="44" height="6" rx="3"/><rect class="s" x="16" y="134" width="128" height="52" rx="8"/><circle class="m" cx="38" cy="160" r="12"/><rect class="m" x="58" y="148" width="64" height="7" rx="3.5"/><rect class="m" x="58" y="162" width="44" height="6" rx="3"/><rect class="s" x="156" y="134" width="128" height="52" rx="8"/><circle class="m" cx="178" cy="160" r="12"/><rect class="m" x="198" y="148" width="64" height="7" rx="3.5"/><rect class="m" x="198" y="162" width="44" height="6" rx="3"/></svg>'
  };

  var CASES = [
    {
      id: 'crm', name: 'Real estate CRM', industry: 'Real estate', type: 'SaaS product',
      tags: ['Real estate', 'SaaS', 'CRM', 'Automation'], href: 'work/real-estate-crm.html',
      summary: 'A multi-tenant CRM for realtors, built around a live building view where every flat shows its status, with leads matched to flats automatically.',
      built: [
        'A building view that draws each tower floor by floor, with every flat coloured by status',
        'One-click actions on any flat: change its status, hold it for a client, book a site visit or start a deal',
        'Matching both ways: flats that fit a client, and clients who fit a flat',
        'A visual automation builder with triggers, conditions, actions and delays'
      ],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Flask', 'PostgreSQL', 'Redis', 'Celery']
    },
    {
      id: 'web', name: 'Real estate website', industry: 'Real estate', type: 'Business website + admin panel',
      tags: ['Real estate', 'Website'], href: 'work/real-estate-website.html',
      summary: 'A property website for a real estate company, with searchable listings, rich project pages and callback requests the team manages from its own admin panel.',
      built: [
        'Searchable listings by name, location, developer, project type or RERA ID',
        'Project pages with galleries, videos, amenities, FAQs, a map and a downloadable brochure',
        'A callback request on every project page, saved with the property it came from',
        'An admin panel where the team manages properties, enquiries, posts and job openings'
      ],
      stack: ['Laravel', 'Filament', 'PostgreSQL', 'Tailwind CSS', 'Vite']
    },
    {
      id: 'law', name: 'Lawyer directory', industry: 'Legal', type: 'Directory platform',
      tags: ['Legal', 'Website'], href: 'work/lawyer-directory.html',
      summary: 'A law firm’s website with a directory of verified lawyers, an approval workflow for new profiles, and privacy built in so clients always go through the firm.',
      built: [
        'Search by state, city, practice area, experience, language, court and fee',
        'A five-step lawyer registration with Bar enrolment proof and ID upload',
        'An approval workflow with an email at every step: approve, reject with a reason, or suspend',
        'Contact only through the firm: helpline, pre-filled WhatsApp message or callback request'
      ],
      stack: ['Laravel', 'MySQL', 'Blade', 'Tailwind CSS', 'Alpine.js']
    }
  ];

  var SERVICES = [
    { id: 'web', name: 'Website building', need: 'Website', tags: ['Website'], desc: 'Fast, clear business websites that explain what you offer and turn visitors into enquiries. Listings, landing pages and full business sites.' },
    { id: 'auto', name: 'Automation', need: 'Automation', tags: ['Automation'], desc: 'Your forms, CRM, email and spreadsheets wired together, so follow-ups, reminders and reports happen on their own.' },
    { id: 'crm', name: 'CRM builds', need: 'CRM', tags: ['CRM', 'Automation'], desc: 'Pipelines shaped around how your team actually sells.' },
    { id: 'lead', name: 'Lead forms', need: 'Website', tags: ['Website', 'Automation'], desc: 'Enquiry and application forms that route to the right person.' },
    { id: 'fast', name: 'Fast and findable', need: 'Website', tags: ['Website'], desc: 'Mobile-first, quick to load, and built so search engines can read it.' }
  ];

  var SKILLS = [
    ['Front end', [['Next.js', 'Nx'], ['TypeScript', 'Ts'], ['Tailwind CSS', 'Tw'], ['Framer Motion', 'Fm'], ['Alpine.js', 'Al'], ['Blade', 'Bl'], ['Vite', 'Vi']]],
    ['Back end', [['Laravel', 'Lv'], ['Filament', 'Fi'], ['Flask', 'Fl'], ['Celery', 'Ce']]],
    ['Data', [['PostgreSQL', 'Pg'], ['MySQL', 'My'], ['Redis', 'Rd']]],
    ['Payments', [['Stripe', 'St'], ['Razorpay', 'Rp']]]
  ];

  /* ---------- Small helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phoneMq = window.matchMedia('(max-width: 720px)');
  function isPhone() { return phoneMq.matches; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function caseById(id) { for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i]; return null; }
  function svcById(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i]; return null; }
  function istNow() {
    var d = new Date();
    return new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000);
  }
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function copyEmail() {
    var done = function () { toast('Email copied', EMAIL); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(EMAIL).then(done, fallback); else fallback();
    function fallback() {
      var t = document.createElement('textarea'); t.value = EMAIL; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('Email', EMAIL); }
      t.remove();
    }
  }

  /* ---------- Glyphs ---------- */
  var G = {
    folder: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
    grid: '<circle cx="6" cy="6" r="1.3"/><circle cx="12" cy="6" r="1.3"/><circle cx="18" cy="6" r="1.3"/><circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/><circle cx="6" cy="18" r="1.3"/><circle cx="12" cy="18" r="1.3"/><circle cx="18" cy="18" r="1.3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4.5 7.5l7.5 5.5 7.5-5.5"/>',
    chat: '<path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16.5H10l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 16l5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.4"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="M10.2 8.8v6.4l5.2-3.2z"/>',
    layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/><path d="M3.5 16.5L12 21l8.5-4.5"/>',
    trash: '<path d="M4.5 7h15"/><path d="M9.5 7V5h5v2"/><path d="M6.5 7l1 12.5h9l1-12.5"/><path d="M10 11v5.5M14 11v5.5"/>',
    doc: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/>',
    bolt: '<path d="M13 3.5L5.5 13H12l-1 7.5L18.5 11H12z"/>',
    send: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
    list: '<path d="M8 6.5h12M8 12h12M8 17.5h12"/><circle cx="4.5" cy="6.5" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="17.5" r=".8"/>',
    tiles: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
    link: '<path d="M8 16L16 8M10 8h6v6"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.4 4-5 7-5s5.8 1.6 7 5"/>'
  };
  function ico(name) { return '<svg viewBox="0 0 24 24">' + G[name] + '</svg>'; }

  // Desktop / Finder icon art (shared gradients injected once)
  document.body.insertAdjacentHTML('afterbegin',
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="gFold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3038"/><stop offset="1" stop-color="#191C21"/></linearGradient>' +
    '<linearGradient id="gDoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1F2F4"/><stop offset="1" stop-color="#C9CDD3"/></linearGradient>' +
    '</defs></svg>');
  function folderSvg(glyph) {
    return '<svg viewBox="0 0 56 48" aria-hidden="true">' +
      '<path d="M4 10a3 3 0 0 1 3-3h12.5l4 4H49a3 3 0 0 1 3 3v2H4z" fill="#3B414B"/>' +
      '<rect x="3" y="13" width="50" height="32" rx="3.5" fill="url(#gFold)" stroke="rgba(255,255,255,.12)"/>' +
      '<path d="M6 14.5h44" stroke="rgba(255,255,255,.14)"/>' +
      (glyph ? '<g transform="translate(20 21) scale(.67)" fill="none" stroke="#8B929C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + G[glyph] + '</g>' : '') +
      '</svg>';
  }
  function docSvg(badge, glyph) {
    return '<svg viewBox="0 0 56 48" aria-hidden="true">' +
      '<path d="M15 2h19l9 9v34a1.5 1.5 0 0 1-1.5 1.5h-26A1.5 1.5 0 0 1 14 45V3.5A1.5 1.5 0 0 1 15 2z" fill="url(#gDoc)"/>' +
      '<path d="M34 2v7.5A1.5 1.5 0 0 0 35.5 11H43" fill="#AEB3BB"/>' +
      (glyph ? '<g transform="translate(20.5 13) scale(.62)" fill="none" stroke="#2A2F37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + G[glyph] + '</g>'
        : '<path d="M19 17h18M19 21.5h18M19 26h12" stroke="#9AA0A9" stroke-width="1.6" stroke-linecap="round"/>') +
      (badge ? '<rect x="18" y="33" width="20" height="8" rx="2" fill="#0A0B0D"/><text x="28" y="39.2" text-anchor="middle" font-family="Geist Mono, monospace" font-size="5.6" font-weight="600" fill="#63E3FF">' + badge + '</text>' : '') +
      '</svg>';
  }
  function termSvg() {
    return '<svg viewBox="0 0 56 48" aria-hidden="true"><rect x="6" y="3" width="44" height="42" rx="10" fill="#08090B" stroke="rgba(255,255,255,.16)"/>' +
      '<path d="M16 18l6 5-6 5" fill="none" stroke="#63E3FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 29h12" stroke="#ECEDEF" stroke-width="2.4" stroke-linecap="round"/></svg>';
  }

  /* ---------- App registry ---------- */
  var APPS = {
    finder:    { name: 'Finder', w: 780, h: 480, tile: function () { return '<div class="tile">' + ico('folder') + '</div>'; } },
    launchpad: { name: 'Launchpad', overlay: true, tile: function () { return '<div class="tile">' + ico('grid') + '</div>'; } },
    about:     { name: 'About Me', w: 540, h: 520, tile: function () { return '<div class="tile light mono-t">KR</div>'; } },
    spotlight: { name: 'Spotlight', overlay: true, tile: function () { return '<div class="tile">' + ico('search') + '</div>'; } },
    mail:      { name: 'Mail', w: 580, h: 540, tile: function () { return '<div class="tile">' + ico('mail') + '</div>'; } },
    calendar:  { name: 'Calendar', w: 360, h: 520, tile: function () { var d = istNow(); return '<div class="tile calt"><small>' + MON[d.getMonth()].toUpperCase() + '</small><b>' + d.getDate() + '</b></div>'; } },
    messages:  { name: 'Messages', w: 400, h: 540, tile: function () { return '<div class="tile">' + ico('chat') + '</div>'; } },
    gallery:   { name: 'Gallery', w: 780, h: 500, tile: function () { return '<div class="tile">' + ico('image') + '</div>'; } },
    showreel:  { name: 'Showreel', w: 680, h: 440, tile: function () { return '<div class="tile">' + ico('play') + '</div>'; } },
    terminal:  { name: 'Terminal', w: 640, h: 400, tile: function () { return '<div class="tile term-t"><span>&gt;_</span></div>'; } },
    skills:    { name: 'Skills', w: 540, h: 500, tile: function () { return '<div class="tile">' + ico('layers') + '</div>'; } },
    trash:     { name: 'Trash', w: 440, h: 320, tile: function () { return '<div class="tile">' + ico('trash') + '</div>'; } },
    case:      { name: 'Case study', w: 600, h: 600, dock: 'finder' }
  };
  var DOCK = ['finder', 'launchpad', 'about', 'spotlight', 'mail', 'calendar', 'messages', 'gallery', 'showreel', 'terminal', 'skills', '|', 'trash'];

  var DESK_ICONS = [
    { id: 'about', label: 'about.md', art: function () { return docSvg('MD'); }, open: ['about'], x: .07, y: .1 },
    { id: 'cases', label: 'case studies', art: function () { return folderSvg('bolt'); }, open: ['finder', 'cases'], x: .11, y: .52 },
    { id: 'stack', label: 'stack', art: function () { return folderSvg('layers'); }, open: ['skills'], x: .27, y: .74 },
    { id: 'reel', label: 'showreel.webm', art: function () { return docSvg('WEBM', 'play'); }, open: ['showreel'], x: .58, y: .12 },
    { id: 'services', label: 'services', art: function () { return folderSvg('grid'); }, open: ['finder', 'services'], x: .85, y: .08 },
    { id: 'term', label: 'terminal', art: termSvg, open: ['terminal'], x: .87, y: .47 },
    { id: 'contact', label: 'contact.txt', art: function () { return docSvg('TXT'); }, open: ['mail'], x: .73, y: .74 }
  ];

  /* ---------- Desktop + layout ---------- */
  var desk = $('#desk'), winLayer = $('#windows'), snapEl = $('#snap'), dock = $('#dock');
  function deskSize() { return { W: desk.clientWidth, H: desk.clientHeight }; }
  function dockSpace() { return isPhone() ? 84 : 92; }

  /* ---------- Desktop icons ---------- */
  var iconWrap = $('#icons');
  var savedPos = store('kr-desk-icons') || {};
  DESK_ICONS.forEach(function (d, i) {
    var b = h('<button class="dicon enter" type="button" role="listitem" data-id="' + d.id + '"><span class="gfx">' + d.art() + '</span><span class="lbl">' + esc(d.label) + '</span></button>');
    b._def = d;
    iconWrap.appendChild(b);
    setTimeout(function () { b.classList.remove('enter'); }, 1150 + i * 70);
  });
  function placeIcons() {
    if (isPhone()) { $$('.dicon').forEach(function (b) { b.style.left = b.style.top = ''; }); return; }
    var s = deskSize(), maxY = s.H - dockSpace() - 96;
    $$('.dicon').forEach(function (b) {
      var d = b._def, p = savedPos[d.id] || d;
      b.style.left = Math.round(clamp(p.x * (s.W - 96), 4, s.W - 100)) + 'px';
      b.style.top = Math.round(clamp(p.y * s.H, 6, Math.max(6, maxY))) + 'px';
    });
  }
  function selectIcon(b) { $$('.dicon.sel').forEach(function (x) { if (x !== b) x.classList.remove('sel'); }); if (b) b.classList.add('sel'); }
  function openIcon(b) { selectIcon(b); var o = b._def.open; open(o[0], o[1], b); }

  iconWrap.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.dicon'); if (!b || e.button !== 0) return;
    var sx = e.clientX, sy = e.clientY, moved = false, touch = e.pointerType !== 'mouse';
    var x0 = b.offsetLeft, y0 = b.offsetTop, s = deskSize();
    selectIcon(b);
    function mv(ev) {
      if (isPhone() || touch) return;
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      moved = true; b.classList.add('drag');
      b.style.left = clamp(x0 + dx, 0, s.W - 96) + 'px';
      b.style.top = clamp(y0 + dy, 0, s.H - 90) + 'px';
    }
    function up(ev) {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
      b.classList.remove('drag');
      if (moved) {
        savedPos[b._def.id] = { x: b.offsetLeft / Math.max(1, s.W - 96), y: b.offsetTop / Math.max(1, s.H) };
        store('kr-desk-icons', savedPos);
      } else if (touch && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 10) {
        openIcon(b);
      }
    }
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  });
  iconWrap.addEventListener('dblclick', function (e) { var b = e.target.closest('.dicon'); if (b) openIcon(b); });
  iconWrap.addEventListener('click', function (e) { var b = e.target.closest('.dicon'); if (b && e.detail === 0) openIcon(b); });
  desk.addEventListener('pointerdown', function (e) { if (e.target === desk || e.target === iconWrap || e.target.id === 'orb') selectIcon(null); });

  /* ---------- Dock ---------- */
  DOCK.forEach(function (id) {
    if (id === '|') { dock.appendChild(h('<span class="sep" aria-hidden="true"></span>')); return; }
    var a = APPS[id];
    var b = h('<button class="dk" type="button" data-app="' + id + '" aria-label="' + a.name + '">' + a.tile() + '<span class="run" aria-hidden="true"></span><span class="tip">' + a.name + '</span></button>');
    dock.appendChild(b);
  });
  dock.addEventListener('click', function (e) {
    var b = e.target.closest('.dk'); if (!b) return;
    var id = b.dataset.app;
    if (!APPS[id].overlay && !wins[id] && !reduce) { b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce'); }
    if (wins[id] && !wins[id].min && focusKey === id) { minimize(id); return; }
    open(id, undefined, b);
  });
  // Magnification (mouse only)
  var dks = $$('.dk', dock);
  dock.addEventListener('mousemove', function (e) {
    if (isPhone() || reduce) return;
    dks.forEach(function (d) {
      var r = d.getBoundingClientRect(), c = r.left + r.width / 2, dist = Math.abs(e.clientX - c);
      var f = dist < 150 ? (Math.cos(dist / 150 * Math.PI) + 1) / 2 : 0;
      d.style.setProperty('--s', (48 + 26 * f).toFixed(1) + 'px');
    });
  });
  dock.addEventListener('mouseleave', function () { dks.forEach(function (d) { d.style.removeProperty('--s'); }); });
  function dockTile(id) { var a = APPS[id]; return $('.dk[data-app="' + ((a && a.dock) || id) + '"]', dock); }
  function syncDock() {
    dks.forEach(function (d) {
      var id = d.dataset.app, on = false;
      Object.keys(wins).forEach(function (k) { var w = wins[k]; if (w.app === id || APPS[w.app].dock === id) on = true; });
      d.classList.toggle('on', on);
    });
  }

  /* ---------- Window manager ---------- */
  var wins = {}, zTop = 20, focusKey = null;
  var RZ = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
  var X = '<svg viewBox="0 0 8 8"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5"/></svg>';
  var MINUS = '<svg viewBox="0 0 8 8"><path d="M1.2 4h5.6"/></svg>';
  var PLUS = '<svg viewBox="0 0 8 8"><path d="M1.2 4h5.6M4 1.2v5.6"/></svg>';

  function geom(w) {
    var s = deskSize(), H = s.H - (isPhone() ? 0 : 0);
    if (w.max) return { x: 0, y: 0, w: s.W, h: s.H - dockSpace() + 6 };
    if (w.snap === 'l') return { x: 0, y: 0, w: Math.round(s.W / 2), h: s.H - dockSpace() + 6 };
    if (w.snap === 'r') return { x: Math.round(s.W / 2), y: 0, w: s.W - Math.round(s.W / 2), h: s.H - dockSpace() + 6 };
    return { x: w.x, y: w.y, w: Math.min(w.w, s.W), h: Math.min(w.h, H) };
  }
  function apply(w) {
    var g = geom(w), el = w.el;
    if (isPhone()) { el.style.left = el.style.top = el.style.width = el.style.height = ''; }
    else { el.style.left = g.x + 'px'; el.style.top = g.y + 'px'; el.style.width = g.w + 'px'; el.style.height = g.h + 'px'; }
    el.classList.toggle('tiled', !!(w.max || w.snap));
    el.classList.toggle('min', !!w.min);
  }
  function focus(key) {
    var w = wins[key]; if (!w) return;
    zTop += 1; w.el.style.zIndex = zTop; focusKey = key;
    Object.keys(wins).forEach(function (k) { wins[k].el.classList.toggle('blur', k !== key); });
    $('#mb-app').textContent = APPS[w.app].name;
  }
  function refocusTop() {
    var best = null, bz = -1;
    Object.keys(wins).forEach(function (k) { var w = wins[k]; var z = +w.el.style.zIndex || 0; if (!w.min && z > bz) { bz = z; best = k; } });
    if (best) focus(best); else { focusKey = null; $('#mb-app').textContent = 'Desktop'; }
  }
  function flyFrom(el, origin, reverse, done) {
    if (!origin || !el.animate || reduce || isPhone() && !reverse && false) { if (done) done(); return; }
    var a = el.getBoundingClientRect(), b = origin.getBoundingClientRect();
    if (!a.width || !b.width) { if (done) done(); return; }
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    var far = { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.08)', opacity: 0 }, near = { transform: 'none', opacity: 1 };
    var an = el.animate(reverse ? [near, far] : [far, near], { duration: reverse ? 300 : 360, easing: 'cubic-bezier(.3,.7,.1,1)' });
    an.onfinish = function () { if (done) done(); };
  }

  function open(appId, arg, origin) {
    var app = APPS[appId]; if (!app) return;
    if (appId === 'spotlight') return toggleSpotlight(true);
    if (appId === 'launchpad') return toggleLaunchpad(true);
    closeOverlays();
    var key = appId === 'case' ? 'case-' + arg : appId;
    var w = wins[key];
    if (w) {
      if (arg !== undefined && w.api && w.api.update) w.api.update(arg);
      var wasMin = w.min;
      w.min = false; apply(w); focus(key);
      if (wasMin) flyFrom(w.el, dockTile(appId), false);
      if (w.api && w.api.show) w.api.show();
      return w;
    }
    var title = appId === 'case' ? (caseById(arg) || {}).name || 'Case study' : app.name;
    var el = h('<section class="win" role="dialog" aria-label="' + esc(title) + '">' +
      '<div class="win-bar"><div class="lights"><button class="l-close" type="button" aria-label="Close">' + X + '</button><button class="l-min" type="button" aria-label="Minimize">' + MINUS + '</button><button class="l-max" type="button" aria-label="Zoom">' + PLUS + '</button></div>' +
      '<div class="win-title">' + esc(title) + '</div><div></div></div>' +
      '<div class="win-body"></div>' + RZ.map(function (d) { return '<div class="rz rz-' + d + '" data-rz="' + d + '"></div>'; }).join('') + '</section>');
    var s = deskSize();
    var ww = Math.min(app.w, s.W - 24), hh = Math.min(app.h, s.H - dockSpace() - 24);
    var n = Object.keys(wins).filter(function (k) { return !wins[k].min; }).length % 6;
    var x = Math.round(clamp((s.W - ww) / 2 + (n - 2) * 28, 8, Math.max(8, s.W - ww - 8)));
    var y = Math.round(clamp((s.H - dockSpace() - hh) / 2 + (n - 2) * 24, 8, Math.max(8, s.H - dockSpace() - hh)));
    w = { key: key, app: appId, el: el, x: x, y: y, w: ww, h: hh, max: false, snap: '', min: false };
    wins[key] = w;
    winLayer.appendChild(el);
    apply(w); focus(key);
    var body = $('.win-body', el);
    w.api = RENDER[appId](body, arg, w) || {};
    wireWindow(w);
    flyFrom(el, origin || dockTile(appId), false);
    syncDock();
    return w;
  }
  function close(key) {
    var w = wins[key]; if (!w) return;
    var fin = function () { if (w.api.destroy) w.api.destroy(); w.el.remove(); delete wins[key]; syncDock(); if (focusKey === key) refocusTop(); };
    if (w.el.animate && !reduce) { var a = w.el.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.96)', opacity: 0 }], { duration: 150, easing: 'ease-in' }); a.onfinish = fin; }
    else fin();
  }
  function minimize(key) {
    var w = wins[key]; if (!w) return;
    flyFrom(w.el, dockTile(w.app), true, function () { w.min = true; apply(w); if (w.api.hide) w.api.hide(); if (focusKey === key) refocusTop(); });
  }
  function toggleMax(key) { var w = wins[key]; if (!w || isPhone()) return; w.max = !(w.max || w.snap); w.snap = ''; apply(w); }

  function wireWindow(w) {
    var el = w.el, bar = $('.win-bar', el);
    el.addEventListener('pointerdown', function () { if (focusKey !== w.key) focus(w.key); }, true);
    $('.l-close', el).addEventListener('click', function () { close(w.key); });
    $('.l-min', el).addEventListener('click', function () { minimize(w.key); });
    $('.l-max', el).addEventListener('click', function () { toggleMax(w.key); });
    bar.addEventListener('dblclick', function (e) { if (!e.target.closest('.lights')) toggleMax(w.key); });

    bar.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || isPhone() || e.target.closest('.lights')) return;
      e.preventDefault();
      var dr = desk.getBoundingClientRect(), s = deskSize(), g = geom(w);
      var tiled = w.max || !!w.snap;
      var sx = e.clientX, sy = e.clientY, x0 = g.x, y0 = g.y;
      var w0 = tiled ? Math.min(w.w, s.W - 40) : g.w, h0 = tiled ? Math.min(w.h, s.H - 40) : g.h;
      var started = false, snap = '', cx = x0, cy = y0;
      function mv(ev) {
        var dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!started) {
          if (Math.abs(dx) + Math.abs(dy) < 4) return;
          started = true; el.classList.add('moving');
          if (tiled) {
            var frac = (sx - dr.left - g.x) / g.w;
            x0 = Math.round(sx - dr.left - frac * w0); y0 = 0;
            el.style.width = w0 + 'px'; el.style.height = h0 + 'px'; el.classList.remove('tiled');
          }
        }
        var px = ev.clientX - dr.left, py = ev.clientY - dr.top;
        cx = Math.round(clamp(x0 + dx, -w0 + 120, s.W - 120));
        cy = Math.round(clamp(y0 + dy, 0, s.H - 60));
        el.style.left = cx + 'px'; el.style.top = cy + 'px';
        var ns = py <= 3 ? 'max' : px <= 6 ? 'l' : px >= s.W - 6 ? 'r' : '';
        if (ns !== snap) { snap = ns; showSnap(ns); }
      }
      function up() {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        if (!started) return;
        el.classList.remove('moving'); showSnap('');
        w.x = cx; w.y = Math.max(0, cy); w.w = w0; w.h = h0;
        w.max = snap === 'max'; w.snap = snap === 'l' || snap === 'r' ? snap : '';
        apply(w);
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    });

    $$('.rz', el).forEach(function (hd) {
      hd.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || isPhone()) return;
        e.stopPropagation(); e.preventDefault();
        var dir = hd.dataset.rz, s = deskSize(), g0 = geom(w), n = { x: g0.x, y: g0.y, w: g0.w, h: g0.h };
        var sx = e.clientX, sy = e.clientY;
        el.classList.add('moving');
        function mv(ev) {
          var dx = ev.clientX - sx, dy = ev.clientY - sy;
          n = { x: g0.x, y: g0.y, w: g0.w, h: g0.h };
          if (dir.indexOf('e') > -1) n.w = clamp(g0.w + dx, 320, s.W - g0.x);
          if (dir.indexOf('s') > -1) n.h = clamp(g0.h + dy, 200, s.H - g0.y);
          if (dir.indexOf('w') > -1) { var nw = clamp(g0.w - dx, 320, g0.x + g0.w); n.x = g0.x + g0.w - nw; n.w = nw; }
          if (dir.indexOf('n') > -1) { var nh = clamp(g0.h - dy, 200, g0.y + g0.h); n.y = g0.y + g0.h - nh; n.h = nh; }
          el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; el.style.width = n.w + 'px'; el.style.height = n.h + 'px';
        }
        function up() {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
          el.classList.remove('moving');
          w.x = Math.round(n.x); w.y = Math.round(n.y); w.w = Math.round(n.w); w.h = Math.round(n.h); w.max = false; w.snap = '';
          apply(w);
        }
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
      });
    });
  }
  function showSnap(kind) {
    var s = deskSize(), r = null, hh = s.H - dockSpace() + 6;
    if (kind === 'max') r = [6, 6, s.W - 12, hh - 12];
    if (kind === 'l') r = [6, 6, s.W / 2 - 12, hh - 12];
    if (kind === 'r') r = [s.W / 2 + 6, 6, s.W / 2 - 12, hh - 12];
    if (!r) { snapEl.classList.remove('on'); return; }
    snapEl.style.left = r[0] + 'px'; snapEl.style.top = r[1] + 'px'; snapEl.style.width = r[2] + 'px'; snapEl.style.height = r[3] + 'px';
    snapEl.classList.add('on');
  }
  window.addEventListener('resize', function () {
    placeIcons();
    var s = deskSize();
    Object.keys(wins).forEach(function (k) {
      var w = wins[k];
      w.w = Math.min(w.w, s.W - 16); w.h = Math.min(w.h, s.H - dockSpace() - 16);
      w.x = clamp(w.x, 0, Math.max(0, s.W - w.w)); w.y = clamp(w.y, 0, Math.max(0, s.H - dockSpace() - 40));
      apply(w);
    });
  });

  /* ---------- Apps ---------- */
  var RENDER = {};

  RENDER.about = function (body) {
    body.innerHTML =
      '<div class="pad about">' +
        '<div class="about-head"><div class="avatar">KR</div><div><span class="eyebrow">about me</span><h2 class="h" style="margin-top:6px">Kamal Rajput</h2><p class="p">Freelance developer for websites &amp; automation</p></div></div>' +
        '<div>' +
          '<p class="p">I design and build business websites, then connect them to your CRM, email and sheets so every lead is captured and followed up without manual work.</p>' +
          '<p class="p">Recent work spans real estate and legal: a multi-tenant CRM for realtors, a property website with its own admin panel, and a lawyer directory with an approval workflow. I handled each one as a full-stack build.</p>' +
        '</div>' +
        '<div class="facts"><div><span class="eyebrow">Based in</span><b>India · IST</b></div><div><span class="eyebrow">Focus</span><b>Websites, automation</b></div><div><span class="eyebrow">Status</span><b>Taking projects</b></div></div>' +
        '<div class="sig">— Kamal</div>' +
        '<div class="btn-row" style="margin-top:0"><button class="btn solid" data-open="mail">Request a call</button><button class="btn" data-open="finder" data-arg="cases">See my work</button><button class="btn" data-act="copy">Copy email</button></div>' +
      '</div>';
  };

  RENDER.finder = function (body, arg) {
    var st = { view: arg || 'cases', mode: 'grid', q: '', sel: null };
    body.innerHTML =
      '<div class="finder">' +
        '<aside class="f-side">' +
          '<h4>Favorites</h4>' +
          '<button data-v="cases">' + ico('folder') + 'Case studies</button>' +
          '<button data-v="services">' + ico('folder') + 'Services</button>' +
          '<button data-v="all">' + ico('tiles') + 'Everything</button>' +
          '<h4>Tags</h4>' +
          ['Real estate', 'Legal', 'SaaS', 'Website', 'Automation', 'CRM'].map(function (t) { return '<button data-v="tag:' + t + '"><span class="dot"></span>' + t + '</button>'; }).join('') +
        '</aside>' +
        '<div class="f-main">' +
          '<div class="f-tool"><span class="crumb"></span>' +
            '<label class="f-search"><svg viewBox="0 0 24 24">' + G.search + '</svg><input type="search" placeholder="Search" aria-label="Search this folder"></label>' +
            '<div class="seg"><button data-m="grid" class="on" aria-label="Icon view">' + ico('tiles') + '</button><button data-m="list" aria-label="List view">' + ico('list') + '</button></div>' +
          '</div>' +
          '<div class="f-split"><div class="f-items" role="listbox" aria-label="Items"></div><div class="f-preview"></div></div>' +
          '<div class="f-status"></div>' +
        '</div>' +
      '</div>';
    var items = $('.f-items', body), prev = $('.f-preview', body), crumb = $('.crumb', body), status = $('.f-status', body);
    function all() {
      return CASES.map(function (c) { return { kind: 'case', id: c.id, name: c.name, sub: c.industry, tags: c.tags, ref: c }; })
        .concat(SERVICES.map(function (s) { return { kind: 'svc', id: s.id, name: s.name, sub: 'Service', tags: s.tags, ref: s }; }));
    }
    function list() {
      var a = all();
      if (st.view === 'cases') a = a.filter(function (x) { return x.kind === 'case'; });
      else if (st.view === 'services') a = a.filter(function (x) { return x.kind === 'svc'; });
      else if (st.view.indexOf('tag:') === 0) { var t = st.view.slice(4); a = a.filter(function (x) { return x.tags.indexOf(t) > -1; }); }
      if (st.q) { var q = st.q.toLowerCase(); a = a.filter(function (x) { return (x.name + ' ' + x.tags.join(' ') + ' ' + (x.ref.summary || x.ref.desc)).toLowerCase().indexOf(q) > -1; }); }
      return a;
    }
    function label() { return st.view === 'cases' ? 'Case studies' : st.view === 'services' ? 'Services' : st.view === 'all' ? 'Everything' : st.view.slice(4); }
    function render() {
      $$('.f-side button', body).forEach(function (b) { b.classList.toggle('on', b.dataset.v === st.view); });
      $$('.seg button', body).forEach(function (b) { b.classList.toggle('on', b.dataset.m === st.mode); });
      items.classList.toggle('list', st.mode === 'list');
      crumb.textContent = label();
      var a = list();
      items.innerHTML = a.map(function (x) {
        var key = x.kind + ':' + x.id;
        return '<button class="f-item' + (st.sel === key ? ' sel' : '') + '" type="button" role="option" data-k="' + key + '">' +
          (x.kind === 'case' ? folderSvg('bolt') : docSvg('', 'doc')) + '<span>' + esc(x.name) + '</span><em>' + esc(x.kind === 'case' ? 'Case study' : 'Service') + '</em></button>';
      }).join('') || '<p class="p" style="grid-column:1/-1;text-align:center;margin-top:30px;color:var(--muted)">No items match.</p>';
      status.textContent = a.length + (a.length === 1 ? ' item' : ' items');
      renderPreview();
    }
    function renderPreview() {
      if (!st.sel) { prev.innerHTML = '<p class="ph">Select an item to preview it.<br>Double-click a case study to open it.</p>'; return; }
      var p = st.sel.split(':');
      if (p[0] === 'case') {
        var c = caseById(p[1]);
        prev.innerHTML = '<div class="case-art" style="height:110px;border:1px solid var(--line);border-radius:8px">' + ART[c.id] + '</div>' +
          '<span class="eyebrow">' + esc(c.industry) + ' · ' + esc(c.type) + '</span><h3>' + esc(c.name) + '</h3><p class="p" style="font-size:12.5px">' + esc(c.summary) + '</p>' +
          '<div class="chips">' + c.tags.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="btn-row" style="margin-top:6px"><button class="btn solid" data-open="case" data-arg="' + c.id + '">Open</button><a class="btn" href="' + c.href + '" target="_blank" rel="noopener">Full page ' + '↗</a></div>';
      } else {
        var s = svcById(p[1]);
        prev.innerHTML = '<span class="eyebrow">Service</span><h3>' + esc(s.name) + '</h3><p class="p" style="font-size:12.5px">' + esc(s.desc) + '</p>' +
          '<div class="btn-row" style="margin-top:6px"><button class="btn solid" data-open="mail" data-arg="need:' + s.need + '">Ask about this</button></div>';
      }
    }
    body.addEventListener('click', function (e) {
      var v = e.target.closest('.f-side button'); if (v) { st.view = v.dataset.v; st.sel = null; render(); return; }
      var m = e.target.closest('.seg button'); if (m) { st.mode = m.dataset.m; render(); return; }
      var it = e.target.closest('.f-item');
      if (it) { st.sel = it.dataset.k; $$('.f-item', items).forEach(function (x) { x.classList.toggle('sel', x === it); }); renderPreview(); if (e.detail === 0 && it.dataset.k.indexOf('case:') === 0) open('case', it.dataset.k.slice(5), it); }
      else if (e.target === items) { st.sel = null; $$('.f-item.sel', items).forEach(function (x) { x.classList.remove('sel'); }); renderPreview(); }
    });
    body.addEventListener('dblclick', function (e) {
      var it = e.target.closest('.f-item'); if (it && it.dataset.k.indexOf('case:') === 0) open('case', it.dataset.k.slice(5), it);
    });
    $('input', body).addEventListener('input', function (e) { st.q = e.target.value; render(); });
    render();
    return { update: function (a) { if (a) { st.view = a; st.sel = null; st.q = ''; $('input', body).value = ''; render(); } } };
  };

  RENDER['case'] = function (body, id) {
    var c = caseById(id); if (!c) return;
    body.innerHTML = '<article class="case"><div class="case-art">' + ART[c.id] + '</div><div class="pad">' +
      '<span class="eyebrow">' + esc(c.industry) + ' · ' + esc(c.type) + '</span>' +
      '<h2 class="h" style="margin-top:8px">' + esc(c.name) + '</h2>' +
      '<p class="p" style="margin-top:8px">' + esc(c.summary) + '</p>' +
      '<div class="sec"><span class="eyebrow">What I built</span><ul class="list">' + c.built.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="sec"><span class="eyebrow">Stack</span><div class="chips" style="margin-top:10px">' + c.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div></div>' +
      '<div class="btn-row"><a class="btn solid" href="' + c.href + '" target="_blank" rel="noopener">Read the full case study ↗</a><button class="btn" data-open="mail">Request a call</button></div>' +
      '</div></article>';
  };

  RENDER.gallery = function (body) {
    body.innerHTML = '<div class="gallery">' + CASES.map(function (c) {
      return '<button class="g-card" type="button" data-open="case" data-arg="' + c.id + '"><div class="case-art">' + ART[c.id] + '</div><div class="meta"><b>' + esc(c.name) + '</b><small>' + esc(c.industry) + ' · ' + esc(c.type) + '</small></div></button>';
    }).join('') + '</div>';
  };

  RENDER.mail = function (body, arg) {
    var needs = ['Website', 'Automation', 'CRM', 'Not sure yet'];
    body.innerHTML =
      '<form class="mail" novalidate>' +
        '<div class="mail-tool"><span style="font-weight:600;font-size:13px">Request a call</span><button class="btn solid" type="submit">' + 'Send <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + G.send + '</svg></button></div>' +
        '<input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="mail-row"><span>To</span><span class="to">Kamal Rajput</span></div>' +
        '<label class="mail-row"><span>Name</span><input name="name" autocomplete="name" placeholder="Your name" required></label>' +
        '<label class="mail-row"><span>Email</span><input name="email" type="email" autocomplete="email" placeholder="you@company.com" required></label>' +
        '<div class="mail-row" role="group" aria-label="I need help with"><span>About</span><div class="chips">' +
          needs.map(function (n) { return '<label class="tog"><input type="checkbox" name="need" value="' + n + '">' + n + '</label>'; }).join('') +
        '</div></div>' +
        '<label class="mail-row"><span>When</span><input name="time" placeholder="Best time to call, e.g. weekday evenings"></label>' +
        '<textarea name="message" aria-label="About your project" placeholder="Tell me what you’re building, and where it’s stuck."></textarea>' +
        '<div class="mail-foot"><span class="note" aria-live="polite">Or email me at ' + EMAIL + '</span><button class="btn" type="button" data-act="copy">Copy email</button></div>' +
      '</form>';
    var f = $('form', body), note = $('.note', body), send = $('button[type=submit]', body);
    function prefill(a) {
      if (!a) return;
      if (a.indexOf('need:') === 0) $$('input[name=need]', f).forEach(function (c) { c.checked = c.value === a.slice(5); });
      if (a.indexOf('time:') === 0) f.time.value = a.slice(5);
    }
    prefill(arg);
    function say(t, cls) { note.textContent = t; note.className = 'note' + (cls ? ' ' + cls : ''); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (send.disabled) return;
      if (!f.name.value.trim() || !f.email.value.trim() || !f.email.checkValidity()) { say('Add your name and a valid email so I can reply.', 'err'); return; }
      if (f._honey.value) return;
      var needsSel = $$('input[name=need]:checked', f).map(function (c) { return c.value; });
      var payload = {
        name: f.name.value.trim(), email: f.email.value.trim(), needs: needsSel.join(', ') || 'Not specified',
        best_time: f.time.value.trim(), message: f.message.value.trim(),
        _subject: 'New call request from ' + f.name.value.trim(), _template: 'table', _replyto: f.email.value.trim()
      };
      send.disabled = true; say('Sending…');
      fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok || String(d.success) === 'false') throw new Error(d.message || 'Request failed'); }); })
        .then(function () { say('Sent. I’ll email you to set up a time.', 'ok'); f.reset(); toast('Request sent', 'Thanks. I’ll be in touch by email.'); })
        .catch(function () { say('That didn’t go through. Please email me at ' + EMAIL + '.', 'err'); })
        .then(function () { send.disabled = false; });
    });
    setTimeout(function () { if (!isPhone()) f.name.focus({ preventScroll: true }); }, 380);
    return { update: prefill };
  };

  RENDER.messages = function (body) {
    var Q = [
      ['What do you do?', 'I build business websites and the automations behind them: forms, CRM, email and sheets wired together, so leads get followed up on their own.'],
      ['Show me your work', 'Here are three recent projects: a real estate CRM, a real estate website and a lawyer directory. Opening them for you.', function () { open('finder', 'cases'); }],
      ['Are you available?', 'Yes, I’m taking on new projects. Request a call and I’ll reply to set up a time.', function () { open('mail'); }],
      ['Where are you based?', 'India, on IST (UTC+5:30). The clock in the menu bar shows my time right now.'],
      ['How do I reach you?', 'Email me at ' + EMAIL + ', or use Mail in the dock to request a call.']
    ];
    body.innerHTML = '<div class="msgs"><div class="to-line">To: <b>Kamal Rajput</b></div><div class="thread" aria-live="polite"></div>' +
      '<div class="quick">' + Q.map(function (q, i) { return '<button type="button" data-q="' + i + '">' + esc(q[0]) + '</button>'; }).join('') + '</div>' +
      '<form class="compose"><input placeholder="Message" aria-label="Message" autocomplete="off"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form></div>';
    var th = $('.thread', body), timers = [];
    function bub(t, who) { var b = h('<div class="bub ' + who + '"></div>'); b.textContent = t; th.appendChild(b); th.scrollTop = th.scrollHeight; return b; }
    function reply(t, after) {
      var ty = h('<div class="bub them typing"><i></i><i></i><i></i></div>'); th.appendChild(ty); th.scrollTop = th.scrollHeight;
      timers.push(setTimeout(function () { ty.remove(); bub(t, 'them'); if (after) timers.push(setTimeout(after, 700)); }, reduce ? 50 : 750));
    }
    function answer(text) {
      var t = text.toLowerCase();
      for (var i = 0; i < Q.length; i++) if (Q[i][0].toLowerCase() === t) return Q[i];
      if (/price|cost|rate|budget|quote|charge/.test(t)) return [0, 'Pricing depends on scope. Request a call from Mail and we can go through what you need.'];
      if (/work|project|portfolio|case|example/.test(t)) return Q[1];
      if (/avail|free|hire|start/.test(t)) return Q[2];
      if (/where|based|location|time ?zone|country/.test(t)) return Q[3];
      if (/email|contact|reach|call|phone/.test(t)) return Q[4];
      if (/what|do you|service|build|automat|website|crm/.test(t)) return Q[0];
      if (/^(hi|hey|hello|yo|hola)\b/.test(t)) return [0, 'Hey! Ask me about my work, services or availability.'];
      return [0, 'I’m a scripted assistant on this page, so I can’t answer that one. Email me at ' + EMAIL + ' and I’ll reply myself.'];
    }
    function ask(text) { bub(text, 'me'); var a = answer(text); reply(a[1], a[2]); }
    timers.push(setTimeout(function () { reply('Hey, I’m Kamal. Ask me anything, or tap a question below.'); }, 250));
    body.addEventListener('click', function (e) { var q = e.target.closest('[data-q]'); if (q) ask(Q[+q.dataset.q][0]); });
    $('.compose', body).addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', e.target); var v = i.value.trim(); if (!v) return; i.value = ''; ask(v); });
    return { destroy: function () { timers.forEach(clearTimeout); } };
  };

  RENDER.terminal = function (body) {
    var user = 'kamal@desktop ~ %';
    body.innerHTML = '<div class="term"><div class="out"></div><form><span class="pr">' + user + '</span><input aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>';
    var out = $('.out', body), inp = $('input', body), hist = [], hi = -1;
    function ln(t, cls) { var d = document.createElement('div'); d.className = 'ln' + (cls ? ' ' + cls : ''); d.textContent = t; out.appendChild(d); }
    function scroll() { body.scrollTop = body.scrollHeight; }
    ln('Last login: ' + new Date().toDateString() + ' on ttys001', 'dim');
    ln('Type "help" to see what you can do here.', 'dim');
    var CMDS = {
      help: function () { ['about       who I am', 'work        list case studies', 'open <x>    open an app or case (open crm, open mail)', 'services    what I can build for you', 'stack       tools from shipped projects', 'contact     how to reach me', 'email       copy my email address', 'neofetch    system info', 'clear       clear the screen'].forEach(function (l) { ln(l); }); },
      whoami: function () { ln('kamal rajput — freelance developer, websites & automation'); },
      about: function () { ln('I design and build business websites, then connect them to your CRM,'); ln('email and sheets so every lead is captured and followed up without manual work.'); },
      work: function () { CASES.forEach(function (c) { ln((c.id + '      ').slice(0, 6) + c.name + '  ·  ' + c.industry); }); ln('try: open crm', 'dim'); },
      ls: function () { ln('about.md  case-studies/  services/  stack/  showreel.webm  contact.txt'); },
      services: function () { SERVICES.forEach(function (s) { ln('• ' + s.name + ' — ' + s.desc); }); },
      stack: function () { SKILLS.forEach(function (g) { ln((g[0] + ':          ').slice(0, 11) + g[1].map(function (x) { return x[0]; }).join(', ')); }); },
      contact: function () { ln('email   ' + EMAIL); ln('call    open mail  (request a call)'); },
      email: function () { copyEmail(); ln('copied ' + EMAIL + ' to clipboard'); },
      date: function () { var d = istNow(); ln(DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ' IST'); },
      neofetch: function () {
        ['  ██╗  ██╗   kamal@desktop', '  ██║ ██╔╝   -------------', '  █████╔╝    Role:   Freelance developer', '  ██╔═██╗    Focus:  Websites, automation, CRM', '  ██║  ██╗   Based:  India (IST)', '  ╚═╝  ╚═╝   Stack:  Next.js · Laravel · Flask · PostgreSQL'].forEach(function (l) { ln(l); });
      },
      clear: function () { out.innerHTML = ''; },
      exit: function () { close('terminal'); },
      sudo: function (a) { if (/hire/.test(a.join(' '))) { ln('Permission granted. Opening Mail…'); setTimeout(function () { open('mail'); }, 400); } else ln('nice try. (psst: sudo hire kamal)'); },
      open: function (a) {
        var q = (a[0] || '').toLowerCase();
        if (caseById(q)) { ln('opening ' + caseById(q).name + '…'); setTimeout(function () { open('case', q); }, 200); return; }
        var id = Object.keys(APPS).filter(function (k) { return k !== 'case' && (k === q || APPS[k].name.toLowerCase().indexOf(q) === 0); })[0];
        if (q && id) { ln('opening ' + APPS[id].name + '…'); setTimeout(function () { open(id); }, 200); }
        else ln('open: nothing called "' + (a[0] || '') + '". Try: open crm, open mail, open gallery');
      }
    };
    CMDS.cat = function (a) { if (/about/.test(a[0] || '')) CMDS.about(); else if (/contact/.test(a[0] || '')) CMDS.contact(); else ln('cat: ' + (a[0] || '') + ': No such file'); };
    $('form', body).addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value; inp.value = ''; hi = -1;
      var row = document.createElement('div'); row.className = 'ln'; row.innerHTML = '<span class="pr">' + user + '</span> '; row.appendChild(document.createTextNode(v)); out.appendChild(row);
      var parts = v.trim().split(/\s+/), c = (parts.shift() || '').toLowerCase();
      if (v.trim()) hist.unshift(v);
      if (c) (CMDS[c] || function () { ln('command not found: ' + c + '. Type "help".'); })(parts);
      scroll();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && hist.length) { hi = Math.min(hi + 1, hist.length - 1); inp.value = hist[hi]; e.preventDefault(); }
      if (e.key === 'ArrowDown') { hi = Math.max(hi - 1, -1); inp.value = hi < 0 ? '' : hist[hi]; e.preventDefault(); }
    });
    body.addEventListener('click', function () { if (!window.getSelection().toString()) inp.focus({ preventScroll: true }); });
    setTimeout(function () { if (!isPhone()) inp.focus({ preventScroll: true }); }, 380);
    return { show: function () { inp.focus({ preventScroll: true }); } };
  };

  RENDER.showreel = function (body) {
    body.innerHTML = '<div class="reel"><video muted loop playsinline autoplay preload="auto" aria-label="Motion study: a man working at a desk"><source src="' + VIDEO_SRC + '" type="video/webm"></video>' +
      '<div class="reel-bar"><button type="button" aria-label="Pause"><svg viewBox="0 0 12 12"><rect x="2" y="1.5" width="2.6" height="9" rx=".6"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".6"/></svg></button><span class="track"><i></i></span><span class="mono">motion study · loop</span></div></div>';
    var v = $('video', body), btn = $('.reel-bar button', body), bar = $('.track i', body);
    var PAUSE = btn.innerHTML, PLAY = '<svg viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z"/></svg>';
    function sync() { btn.innerHTML = v.paused ? PLAY : PAUSE; btn.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'); }
    btn.addEventListener('click', function () { if (v.paused) v.play(); else v.pause(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    v.addEventListener('timeupdate', function () { if (v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; });
    var p = v.play(); if (p && p.catch) p.catch(sync);
    return { hide: function () { v.pause(); }, show: function () { v.play().catch(function () {}); }, destroy: function () { v.pause(); } };
  };

  RENDER.skills = function (body) {
    body.innerHTML = '<div class="pad skills"><span class="eyebrow">Stack</span><h2 class="h" style="margin-top:6px">Tools from shipped projects</h2>' +
      '<p class="p" style="margin-top:6px">Everything here was used in the case studies on this desktop.</p>' +
      SKILLS.map(function (g) {
        return '<div class="grp"><span class="eyebrow">' + g[0] + '</span><div class="sk-grid">' + g[1].map(function (s) { return '<div class="sk"><i>' + s[1] + '</i>' + esc(s[0]) + '</div>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
  };

  RENDER.calendar = function (body) {
    var now = istNow(), y = now.getFullYear(), m = now.getMonth(), t;
    body.innerHTML = '<div class="cal"><div class="cal-head"><b>' + MONTHS[m] + ' ' + y + '</b><span class="eyebrow">IST</span></div><div class="cal-grid"></div>' +
      '<div class="cal-time"><div><span class="eyebrow">My local time</span><div style="margin-top:6px"><b class="clk">--:--</b></div></div><button class="btn solid" data-open="mail">Request a call</button></div>' +
      '<p class="p" style="margin-top:12px;font-size:12.5px;color:var(--muted)">Pick a day and I’ll pre-fill it in your call request.</p></div>';
    var grid = $('.cal-grid', body), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    var html = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(function (d) { return '<span class="dow">' + d + '</span>'; }).join('');
    for (var i = 0; i < first; i++) html += '<span></span>';
    for (var d = 1; d <= days; d++) {
      var past = d < now.getDate(), today = d === now.getDate();
      html += '<button type="button" data-d="' + d + '"' + (past ? ' disabled' : '') + (today ? ' class="today" aria-current="date"' : '') + '>' + d + '</button>';
    }
    grid.innerHTML = html;
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-d]'); if (!b) return;
      var dt = new Date(y, m, +b.dataset.d);
      open('mail', 'time:' + DOW[dt.getDay()] + ' ' + dt.getDate() + ' ' + MON[m] + ' (IST), any time that suits');
    });
    var clk = $('.clk', body);
    function tick() { var n = istNow(); clk.textContent = pad2(n.getHours()) + ':' + pad2(n.getMinutes()) + ':' + pad2(n.getSeconds()); }
    tick(); t = setInterval(tick, 1000);
    return { destroy: function () { clearInterval(t); } };
  };

  RENDER.trash = function (body) {
    body.innerHTML = '<div class="trash">' + ico('trash') + '<h3 style="font-size:15px;font-weight:650">Trash is empty</h3>' +
      '<p class="p" style="max-width:300px">Already thrown out: slow page loads, copy-paste templates, and leads followed up by hand.</p>' +
      '<div class="btn-row" style="margin-top:6px"><button class="btn" disabled>Empty Trash</button></div></div>';
  };

  /* ---------- Spotlight ---------- */
  var sp = $('#spotlight'), spQ = $('#sp-q'), spList = $('#sp-list'), spSel = 0, spItems = [];
  function spIndex() {
    var a = [];
    CASES.forEach(function (c) { a.push({ g: 'Case studies', t: c.name, k: c.industry, ic: 'folder', run: function () { open('case', c.id); }, s: c.name + ' ' + c.tags.join(' ') + ' ' + c.summary }); });
    SERVICES.forEach(function (s) { a.push({ g: 'Services', t: s.name, k: 'Service', ic: 'doc', run: function () { open('finder', 'services'); }, s: s.name + ' ' + s.desc }); });
    a.push({ g: 'Actions', t: 'Request a call', k: 'Mail', ic: 'mail', run: function () { open('mail'); }, s: 'request call book contact hire' });
    a.push({ g: 'Actions', t: 'Copy email address', k: EMAIL, ic: 'mail', run: copyEmail, s: 'copy email contact' });
    a.push({ g: 'Actions', t: 'Open the classic site', k: 'Website', ic: 'link', run: function () { location.href = 'classic/'; }, s: 'classic website home scroll' });
    Object.keys(APPS).forEach(function (k) { if (k !== 'case' && k !== 'spotlight') a.push({ g: 'Applications', t: APPS[k].name, k: 'App', ic: 'grid', run: function () { open(k); }, s: APPS[k].name + ' ' + k }); });
    return a;
  }
  var SP_ALL = spIndex();
  function spRender() {
    var q = spQ.value.trim().toLowerCase();
    spItems = q ? SP_ALL.filter(function (x) { return x.s.toLowerCase().indexOf(q) > -1 || x.t.toLowerCase().indexOf(q) > -1; }).slice(0, 12)
      : SP_ALL.filter(function (x) { return x.g === 'Case studies' || x.g === 'Actions'; });
    spSel = Math.min(spSel, Math.max(0, spItems.length - 1));
    var html = '', last = '';
    spItems.forEach(function (x, i) {
      if (x.g !== last) { html += '<li class="grp" role="presentation">' + (q ? x.g : x.g === 'Actions' ? 'Quick actions' : 'Suggested') + '</li>'; last = x.g; }
      html += '<li role="option" data-i="' + i + '"' + (i === spSel ? ' class="act" aria-selected="true"' : '') + '><span class="ic">' + ico(x.ic) + '</span>' + esc(x.t) + '<span class="k">' + esc(x.k) + '</span></li>';
    });
    if (q && !spItems.length) html = '<li class="grp">No results for “' + esc(q) + '”</li>';
    spList.innerHTML = html;
    var act = $('li.act', spList); if (act) act.scrollIntoView({ block: 'nearest' });
  }
  function toggleSpotlight(on) {
    if (on === undefined) on = sp.hidden;
    if (on) { $('#launchpad').hidden = true; sp.hidden = false; spQ.value = ''; spSel = 0; spRender(); spQ.focus(); }
    else sp.hidden = true;
  }
  spQ.addEventListener('input', function () { spSel = 0; spRender(); });
  spQ.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { spSel = Math.min(spSel + 1, spItems.length - 1); spRender(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { spSel = Math.max(spSel - 1, 0); spRender(); e.preventDefault(); }
    if (e.key === 'Enter' && spItems[spSel]) { var x = spItems[spSel]; toggleSpotlight(false); x.run(); }
  });
  spList.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (!li) return; var x = spItems[+li.dataset.i]; toggleSpotlight(false); x.run(); });
  sp.addEventListener('pointerdown', function (e) { if (e.target === sp) toggleSpotlight(false); });

  /* ---------- Launchpad ---------- */
  var lp = $('#launchpad'), lpQ = $('#lp-q'), lpGrid = $('#lp-grid');
  function lpRender() {
    var q = lpQ.value.trim().toLowerCase(), i = 0;
    lpGrid.innerHTML = Object.keys(APPS).filter(function (k) { return k !== 'case' && k !== 'launchpad' && (!q || APPS[k].name.toLowerCase().indexOf(q) > -1); }).map(function (k) {
      return '<button class="lp-app" type="button" data-open="' + k + '" style="animation-delay:' + (i++ * 25) + 'ms"><span class="dk">' + APPS[k].tile() + '</span>' + APPS[k].name + '</button>';
    }).join('');
  }
  function toggleLaunchpad(on) {
    if (on === undefined) on = lp.hidden;
    if (on) { sp.hidden = true; lp.hidden = false; lpQ.value = ''; lpRender(); setTimeout(function () { if (!isPhone()) lpQ.focus(); }, 10); }
    else lp.hidden = true;
  }
  lpQ.addEventListener('input', lpRender);
  lp.addEventListener('click', function (e) { if (e.target === lp || e.target.classList.contains('lp-inner') || e.target === lpGrid) toggleLaunchpad(false); });
  function closeOverlays() { sp.hidden = true; lp.hidden = true; }

  /* ---------- Global wiring ---------- */
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); closeOverlays(); open(o.dataset.open, o.dataset.arg, o); return; }
    var a = e.target.closest('[data-act]');
    if (a && a.dataset.act === 'copy') copyEmail();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleSpotlight(); }
    else if (e.key === 'Escape') { if (!sp.hidden || !lp.hidden) closeOverlays(); }
    else if (e.key === 'F4' || ((e.metaKey || e.ctrlKey) && e.key === 'l' && false)) toggleLaunchpad();
  });

  /* ---------- Menu bar clock ---------- */
  var clockEl = $('#mb-clock');
  function clock() { var d = istNow(); clockEl.innerHTML = '<span class="d">' + DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + '&nbsp;&nbsp;</span>' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ' IST'; }
  clock(); setInterval(clock, 15000);

  /* ---------- Toasts ---------- */
  var toastWrap = $('#toasts');
  function toast(title, text) {
    var t = h('<div class="toast" role="status"><span class="ic">K</span><div><b></b><p></p></div></div>');
    $('b', t).textContent = title; $('p', t).textContent = text;
    toastWrap.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 320); }, 5200);
  }

  /* ---------- 3D point sphere (canvas, no libraries) ---------- */
  (function orb() {
    var cv = $('#orb'), ctx = cv.getContext('2d'); if (!ctx) return;
    var N = isPhone() ? 420 : 900, pts = [], dpr = Math.min(2, window.devicePixelRatio || 1), W, H, mx = 0, my = 0, tmx = 0, tmy = 0, raf, t0 = performance.now();
    var gold = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) { var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = gold * i; pts.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
    function size() { W = desk.clientWidth; H = desk.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
    size(); window.addEventListener('resize', size);
    window.addEventListener('pointermove', function (e) { tmx = (e.clientX / window.innerWidth - .5); tmy = (e.clientY / window.innerHeight - .5); });
    function frame(now) {
      var t = (now - t0) / 1000;
      mx += (tmx - mx) * .05; my += (tmy - my) * .05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var R = Math.min(W, H) * (isPhone() ? .42 : .36), cx = W / 2, cy = isPhone() ? H * .62 : H * .45;
      var ay = t * .12 + mx * .8, ax = -.35 + my * .5, sy = Math.sin(ay), cyy = Math.cos(ay), sx = Math.sin(ax), cxx = Math.cos(ax);
      var scan = Math.sin(t * .55) * .95, fov = 2.6;
      for (var i = 0; i < N; i++) {
        var p = pts[i];
        var x1 = p[0] * cyy + p[2] * sy, z1 = -p[0] * sy + p[2] * cyy;
        var y2 = p[1] * cxx - z1 * sx, z2 = p[1] * sx + z1 * cxx;
        var k = fov / (fov + z2), X = cx + x1 * R * k, Y = cy + y2 * R * k;
        var front = z2 < 0, near = Math.abs(p[1] - scan) < .035;
        var a = front ? .5 - z2 * .25 : .1;
        ctx.fillStyle = near ? 'rgba(99,227,255,' + (front ? .95 : .3) + ')' : 'rgba(220,224,230,' + a.toFixed(3) + ')';
        var s = (near ? 1.7 : 1.15) * k;
        ctx.fillRect(X - s / 2, Y - s / 2, s, s);
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', function () { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) raf = requestAnimationFrame(frame); });
  })();

  /* ---------- Boot ---------- */
  placeIcons();
  phoneMq.addEventListener ? phoneMq.addEventListener('change', placeIcons) : phoneMq.addListener(placeIcons);
  var boot = $('#boot');
  setTimeout(function () {
    boot.classList.add('done');
    setTimeout(function () {
      var touch = window.matchMedia('(pointer: coarse)').matches;
      toast('Welcome', touch ? 'Tap an icon to open it, or use the dock.' : 'Double-click an icon to open it. Press Ctrl K to search.');
    }, 700);
  }, reduce ? 0 : 1150);
  syncDock();

  /* ---------- Hash routes (case pages link to #work, #services, #call) ---------- */
  var ROUTES = { work: ['finder', 'cases'], services: ['finder', 'services'], call: ['mail'], contact: ['mail'], about: ['about'] };
  function route() { var r = ROUTES[(location.hash || '').slice(1)]; if (r) open(r[0], r[1]); }
  window.addEventListener('hashchange', route);
  setTimeout(route, reduce ? 0 : 1300);
})();
