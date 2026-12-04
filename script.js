/* =====================================================================
   ONE CONFIG OBJECT - edit everything about the wedding here.
   (Colours live in styles.css, at the top, as CSS variables.)
   ===================================================================== */
const CONFIG = {
  site: {
    url: 'https://gocportfolio.github.io/fb2026/',   // your live address, ends with /
    shareMessage: 'Favour & Benedict invite you to celebrate their wedding on Saturday, 2nd January 2027. Open your invitation:',
  },
  couple: {
    names: 'Favour & Benedict',
    brideShort: 'Favour',
    groomShort: 'Benedict',
    seal: 'F&B',
    hashtag: '#BeFavored2026',
    tagline: 'Favoured By Love',                       // TO CONFIRM
    chiefHost: 'Our Lord Jesus',
    bride: { title: 'Sis.', given: 'Favour Felicia', surname: 'Awawa', parents: 'Daughter of Mr. Okemini Okpuru Anigor-oke of Nduenwuogu Mgbalukwu, Izzi LGA' },
    groom: { title: 'Bro.', given: 'Benedict Junior', surname: "N'wonumara", aka: '(Bentraco)', parents: 'Son of Late Mr. Nnanna Nwonumara Udeze of Ndigboke Ndiegu Okpuitumo, Abakaliki LGA' },
  },
  date: {
    iso: '2027-01-02T09:00:00+01:00',                  // exact start, with time zone offset (Africa/Lagos = +01:00)
    durationHours: 6,
    display: 'Saturday, 2nd January 2027',
    timeLine: 'Holy Mass \u00B7 9:00 AM',
    cityLine: 'Abakaliki \u00B7 Ebonyi State',
    calendarTitle: "Favour & Benedict's Wedding",
    calendarDetails: 'Holy Mass at 9:00 AM, followed immediately by the reception. #BeFavored2026',
    calendarFile: 'favour-and-benedict-wedding.ics',
  },
  venues: [
    { label: 'Traditional Marriage', name: 'Mr. Okemini Okpuru Compound', sub: 'Nduenwuogu Mgbalukwu, Izzi LGA', when: 'Wednesday, 30th December 2026 \u00B7 1:00 PM',
      address: 'Nduenwuogu Mgbalukwu, Izzi LGA, Ebonyi State', mapQuery: 'Nduenwuogu Mgbalukwu, Izzi, Ebonyi State, Nigeria', mapsUrl: '' },
    { label: 'White Wedding Ceremony', name: 'St. Theresa Catholic Church', sub: 'Abakaliki', when: 'Saturday, 2nd January 2027 \u00B7 Mass 9:00 AM',
      address: 'St. Theresa Catholic Church, Abakaliki', mapQuery: 'St. Theresa Catholic Church, Abakaliki', mapsUrl: '' },
    { label: 'Reception', name: 'Pavilion Hall', sub: 'St. Theresa, Abakaliki', when: 'Saturday, 2nd January 2027 \u00B7 Immediately after Mass',
      address: 'Pavilion Hall, St. Theresa Catholic Church, Abakaliki', mapQuery: 'Pavilion Hall, St. Theresa Catholic Church, Abakaliki', mapsUrl: '' },   // TO CONFIRM: paste the address exactly as Google Maps shows it
  ],
  colours: [
    { name: 'Burgundy', css: '--burg' },
    { name: 'Green', css: '--green' },
    { name: 'Gold', css: '--gold', metal: true },
  ],
  father: { label: 'Father of the Day', name: 'Hon. Lazarus Nwoba Nwonuku', role: 'Ebonyi State Coordinator, PBAT Door-to-Door Campaign' },
  story: {
    intro: "Our story didn't start with anything magical. It started with a simple hello inside a tricycle, one Monday morning on her way to school.",
    moments: [
      { label: 'Where it began', title: 'A Simple Hello', text: 'Just a conversation between two people who had no idea where it would lead.', photo: 'assets/gallery-3-sm.webp', alt: 'A couple framed inside a wedding ring at sunset' },
      { label: 'Through the distance', title: 'Miles Apart', text: "We built something through calls, chats and little moments shared from far away. It wasn't perfect, but somehow it felt right. There was peace in it. I didn't have to chase it or wonder where I stood.", photo: 'assets/gallery-2-sm.webp', alt: 'Two wedding rings in the sand at sunset' },
      { label: 'Where we are', title: 'Here We Are', text: 'The hello became conversations. The conversations became friendship. The friendship became love. And the love brought us here, ready to become husband and wife.', photo: 'assets/gallery-1-sm.webp', alt: 'A wedding arch draped in white with cream roses' },
    ],
    closing: "I wasn't just starting a conversation. I was unknowingly saying hello to my future wife.",
  },
  gallery: [   // thumb = small version, src = full version. Alternate portrait / landscape for rhythm.
    { src: 'assets/gallery-1.webp', thumb: 'assets/gallery-1-sm.webp', w: 480, h: 480, alt: 'A wedding arch draped in white with cream roses' },
    { src: 'assets/gallery-2.webp', thumb: 'assets/gallery-2-sm.webp', w: 480, h: 860, alt: 'Two wedding rings in the sand at sunset' },
    { src: 'assets/gallery-3.webp', thumb: 'assets/gallery-3-sm.webp', w: 480, h: 596, alt: 'A couple framed inside a wedding ring at sunset' },
  ],
  toast: [
    'As the morning star continues to shine,',
    'may our love continue to shine brighter with each passing day.',
    "Whenever we look into each other's eyes, may we see love filled with faith, strengthened by peace, and perfected by the Holy Spirit.",
    'Together, may we build a caring, loving and peaceful home, founded on the blessing and grace of the Most High God.',
    'To a lifetime of love, faith, peace and togetherness.',
    'Cheers to us! \uD83E\uDD42\uD83D\uDC9A',
  ],
  contact: { callNumber: '08081097549', callIntl: '2348081097549', waIntl: '2348081097549', person: 'Our wedding coordinator' },
  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbxjkjzvcsiMBCfYeAQWZBTYdD0Ov3yjFu-fq7zcBNS_Y-IWbJEwYGXN9VcJtuBYxWY8/exec',   // Apps Script Web App URL
    codePrefix: 'FB',
    maxGuests: 10,
    checkinPage: 'checkin.html',
  },
  gifts: {
    message: 'Your presence is the greatest gift. If you would like to bless us further, you may send a gift using the details below. Thank you, with all our love.',   // TO CONFIRM
    bank: 'Opay', accountNumber: '9028990859', accountName: 'Nwonumara Benedict Junior',
  },
  faq: [
    { q: 'What is the dress code?', a: 'Please join us in the colours of the day: Burgundy, Green and Gold.', swatches: true },
    { q: 'Is there parking?', a: "There's enough parking space within the venue." },
    { q: 'Is accommodation available?', a: 'Accommodations will be made available based on perfect arrangement.' },
    { q: 'Who do I contact with questions?', a: 'Please reach out to our wedding coordinator.', contact: true },
    { q: 'Who created this beautiful wedding website?',
      a: 'This website was proudly designed by G.O.C | Brand Strategist \u00D7 AI, where we create beautiful, personalized digital wedding experiences.\nPlanning your wedding? Let\u2019s create yours too!',
      cta: { label: 'Chat with us on WhatsApp (+2348027134537)', href: 'https://wa.me/2348027134537?text=' + encodeURIComponent("Hello G.O.C, I saw Favour & Benedict's wedding website and I'd love one for my wedding.") } },
  ],
  vendors: [
    { role: 'Master of Ceremonies', name: 'Mc. Ndedemade' },
    { role: 'Website Design', name: 'G.O.C | Brand Strategist \u00D7 AI' },   // developer credit stays last
  ],
  footer: { thanks: 'Thank you for celebrating with us. Your love, prayers and presence mean the world to us.' },
  music: { src: 'assets/music.mp3', volume: 0.55 },
};

/* ===================== app code (no need to edit below) ===================== */
(function () {
  'use strict';
  if (document.body.dataset.page === 'checkin') return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var enc = encodeURIComponent;
  var C = CONFIG;
  var params = new URLSearchParams(location.search);
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } return null; }
  function delay(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.textContent = html; return e; }
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function pretty(n) { return n.replace(/^0/, '0').replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3'); }

  /* ---------- fill data-cfg ---------- */
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C); }
  $$('[data-cfg]').forEach(function (n) { var v = get(n.dataset.cfg); if (v == null || v === '') n.hidden = true; else n.textContent = v; });

  /* ---------- guest name ---------- */
  var guest = (params.get('guest') || '').replace(/[<>"`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  if (guest) {
    $('#envDear').hidden = false; $('#envDear').textContent = 'Dear ' + guest;
    $('#cardDear').hidden = false; $('#cardDear').textContent = 'Dear ' + guest + ',';
    $('#fName').value = guest;
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600); }

  /* ---------- swatches ---------- */
  function swatchList(ul) {
    C.colours.forEach(function (c) {
      var li = el('li'); var i = el('i', c.metal ? 'metal' : ''); i.style.background = 'var(' + c.css + ')'; li.appendChild(i); li.appendChild(el('span', '', c.name)); ul.appendChild(li);
    });
  }
  swatchList($('#cardSwatches'));

  /* ---------- venues ---------- */
  function mapsLinks(v) { return { open: v.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + enc(v.mapQuery), dir: 'https://www.google.com/maps/dir/?api=1&destination=' + enc(v.mapQuery) }; }
  C.venues.forEach(function (v) {
    var d = el('article', 'venue reveal'); var L = mapsLinks(v);
    d.appendChild(el('p', 'v-label', v.label)); d.appendChild(el('h3', 'v-name', v.name)); d.appendChild(el('p', 'v-sub', v.sub)); d.appendChild(el('p', 'v-when', v.when)); d.appendChild(el('p', 'v-addr', v.address));
    var row = el('div', 'btn-row');
    var a1 = el('a', 'btn btn-line-d', 'Open in Google Maps'); a1.href = L.open;
    var a2 = el('a', 'btn btn-gold', 'Get directions'); a2.href = L.dir;
    [a1, a2].forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; row.appendChild(a); });
    d.appendChild(row); $('#venueList').appendChild(d);
  });

  /* ---------- father / vendors ---------- */
  if (C.father && C.father.name) $('#father').hidden = false;
  if (C.vendors && C.vendors.length) C.vendors.forEach(function (v) { var li = el('li'); li.appendChild(el('small', '', v.role)); li.appendChild(el('strong', '', v.name)); $('#vendorList').appendChild(li); }); else $('#vendors').hidden = true;

  /* ---------- story ---------- */
  C.story.moments.forEach(function (m) {
    var d = el('article', 'moment reveal'), ph = el('div', 'm-photo'), im = document.createElement('img');
    im.src = m.photo; im.alt = m.alt || ''; im.loading = 'lazy'; im.width = 480; im.height = 600; ph.appendChild(im);
    d.appendChild(ph); d.appendChild(el('p', 'm-label', m.label)); d.appendChild(el('h3', 'm-title', m.title)); d.appendChild(el('p', 'm-text', m.text)); $('#timeline').appendChild(d);
  });

  /* ---------- toast lines ---------- */
  C.toast.forEach(function (t, i) { $('#toastLines').appendChild(el('p', (i === C.toast.length - 1 ? 'last ' : '') + 'reveal', t)); });

  /* ---------- gallery + lightbox ---------- */
  var lbIndex = 0, lbOpener = null, lb = $('#lightbox');
  C.gallery.forEach(function (g, i) {
    var b = el('button', 'm-item reveal'); b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + g.alt);
    var im = document.createElement('img'); im.src = g.thumb; im.alt = g.alt; im.width = g.w; im.height = g.h; im.loading = 'lazy'; b.appendChild(im);
    b.addEventListener('click', function () { openLb(i, b); }); $('#masonry').appendChild(b);
  });
  function showLb() { var g = C.gallery[lbIndex]; $('#lbImg').src = g.src; $('#lbImg').alt = g.alt; $('#lbCap').textContent = g.alt; $('#lbCount').textContent = (lbIndex + 1) + ' / ' + C.gallery.length; }
  function openLb(i, opener) { lbIndex = i; lbOpener = opener; showLb(); lb.hidden = false; document.body.classList.add('locked'); $('.lb-close', lb).focus(); }
  function closeLb() { lb.hidden = true; document.body.classList.remove('locked'); if (lbOpener) lbOpener.focus(); }
  function stepLb(d) { lbIndex = (lbIndex + d + C.gallery.length) % C.gallery.length; showLb(); }
  $('.lb-close', lb).addEventListener('click', closeLb); $('.lb-prev', lb).addEventListener('click', function () { stepLb(-1); }); $('.lb-next', lb).addEventListener('click', function () { stepLb(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('dragstart', function (e) { e.preventDefault(); });
  var sx = null;
  lb.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowRight') stepLb(1); else if (e.key === 'ArrowLeft') stepLb(-1);
    else if (e.key === 'Tab') { var f = $$('button', lb), first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });

  /* ---------- FAQ ---------- */
  C.faq.forEach(function (f, i) {
    var item = el('div', 'faq-item'), h = el('h3'), q = el('button', 'faq-q'); q.type = 'button'; q.id = 'faqq' + i; q.setAttribute('aria-expanded', 'false'); q.setAttribute('aria-controls', 'faqa' + i);
    q.appendChild(el('span', '', f.q)); q.appendChild(el('i')); h.style.margin = 0; h.appendChild(q);
    var a = el('div', 'faq-a'); a.id = 'faqa' + i; a.setAttribute('role', 'region'); a.setAttribute('aria-labelledby', q.id); a.inert = true;
    var w = el('div'), inn = el('div', 'faq-a-in');
    f.a.split('\n').forEach(function (line) { inn.appendChild(el('p', '', line)); });
    if (f.swatches) { var ul = el('ul', 'swatches'); swatchList(ul); inn.appendChild(ul); }
    if (f.contact) {
      var p = el('p'); p.appendChild(document.createTextNode(C.contact.person + ': ')); var t = el('a', '', pretty(C.contact.callNumber)); t.href = 'tel:+' + C.contact.callIntl; p.appendChild(t);
      if (C.contact.waIntl !== C.contact.callIntl) { p.appendChild(document.createTextNode(' \u00B7 WhatsApp: ')); var w2 = el('a', '', '+' + C.contact.waIntl); w2.href = 'https://wa.me/' + C.contact.waIntl; p.appendChild(w2); }
      inn.appendChild(p);
    }
    if (f.cta) { var b = el('a', 'btn btn-gold', f.cta.label); b.href = f.cta.href; b.target = '_blank'; b.rel = 'noopener'; inn.appendChild(b); }
    w.appendChild(inn); a.appendChild(w); item.appendChild(h); item.appendChild(a); $('#faqList').appendChild(item);
    q.addEventListener('click', function () {
      var open = q.getAttribute('aria-expanded') === 'true';
      $$('.faq-q').forEach(function (o) { o.setAttribute('aria-expanded', 'false'); var p = $('#' + o.getAttribute('aria-controls')); p.classList.remove('open'); p.inert = true; });
      if (!open) { q.setAttribute('aria-expanded', 'true'); a.classList.add('open'); a.inert = false; }
    });
  });

  /* ---------- links: call, whatsapp, share, copy ---------- */
  $('#callRsvp').href = 'tel:+' + C.contact.callIntl; $('#callRsvp').textContent = 'Call to RSVP \u00B7 ' + pretty(C.contact.callNumber);
  $('#shareWa').href = 'https://wa.me/?text=' + enc(C.site.shareMessage + ' ' + C.site.url);
  function updateWa() {
    var f = $('#rsvpForm'), name = f.name.value.trim(), att = (f.attending.value || ''), g = f.guests.value || '1';
    var msg = 'Hello, this is ' + (name || '[my name]') + '. ' + (att === 'no' ? "I'm sorry, I won't be able to attend" : 'I will be attending') + ' the wedding of ' + C.couple.names + ' on ' + C.date.display + '.' + (att === 'no' ? '' : ' Number of guests: ' + g + '.');
    $('#waRsvp').href = 'https://wa.me/' + C.contact.waIntl + '?text=' + enc(msg);
  }
  $('#rsvpForm').addEventListener('input', updateWa); updateWa();
  $('#copyBtn').addEventListener('click', function () {
    var n = C.gifts.accountNumber;
    function ok() { toast('Account number copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(n).then(ok, fallback); else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = n; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('Please copy: ' + n); } t.remove(); }
  });

  /* ---------- calendar + countdown ---------- */
  var start = new Date(C.date.iso), end = new Date(start.getTime() + C.date.durationHours * 3600000);
  function utc(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); }
  var mainVenue = C.venues[1] || C.venues[0];
  $('#gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + enc(C.date.calendarTitle) + '&dates=' + utc(start) + '/' + utc(end) + '&details=' + enc(C.date.calendarDetails) + '&location=' + enc(mainVenue.address);
  function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  $('#icsBtn').addEventListener('click', function () {
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Favour and Benedict//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:' + utc(start) + '@favour-benedict-wedding', 'DTSTAMP:' + utc(new Date()), 'DTSTART:' + utc(start), 'DTEND:' + utc(end), 'SUMMARY:' + esc(C.date.calendarTitle), 'LOCATION:' + esc(mainVenue.address), 'DESCRIPTION:' + esc(C.date.calendarDetails), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })), a = document.createElement('a');
    a.href = url; a.download = C.date.calendarFile; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  });
  var last = {};
  function setCd(id, v) { var n = $(id), s = String(v).padStart(2, '0'); if (last[id] !== s) { n.textContent = s; if (last[id] !== undefined && !reduce) { n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip'); } last[id] = s; } }
  function tick() {
    var d = start.getTime() - Date.now();
    if (d <= 0) { $('#cdBoxes').hidden = true; $('#cdDone').hidden = false; $('#cdTitle').textContent = 'Today and always'; return false; }
    var s = Math.floor(d / 1000);
    setCd('#cdD', Math.floor(s / 86400)); setCd('#cdH', Math.floor(s % 86400 / 3600)); setCd('#cdM', Math.floor(s % 3600 / 60)); setCd('#cdS', s % 60);
    return true;
  }
  if (tick()) { var cdT = setInterval(function () { if (!tick()) clearInterval(cdT); }, 1000); }

  /* ---------- deferred images ---------- */
  var deferredLoaded = false;
  function loadDeferred() { if (deferredLoaded) return; deferredLoaded = true; $$('img[data-src]').forEach(function (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }

  /* ---------- reveal ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (n) { n.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- hero slider ---------- */
  var hero = { i: 0, timer: null };
  function initHero() {
    var slides = $$('.slide'), dots = $('#heroDots');
    slides.forEach(function (s, i) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (i + 1)); b.addEventListener('click', function () { go(i); play(); }); dots.appendChild(b); });
    function go(n) {
      n = (n + slides.length) % slides.length; var nx = slides[n];
      if (nx.dataset.src) { nx.src = nx.dataset.src; nx.removeAttribute('data-src'); }
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === n); });
      $$('button', dots).forEach(function (b, i) { b.setAttribute('aria-current', i === n ? 'true' : 'false'); });
      hero.i = n;
    }
    function play() {
      clearInterval(hero.timer); if (reduce) return;
      hero.timer = setInterval(function () { var nx = slides[(hero.i + 1) % slides.length]; if (nx.src && !nx.complete) return; go(hero.i + 1); }, 6000);
    }
    var m = $('#heroSlider'), x0 = null; m.addEventListener('dragstart', function (e) { e.preventDefault(); });
    m.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    m.addEventListener('pointerup', function (e) { if (x0 == null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) { go(hero.i + (dx < 0 ? 1 : -1)); play(); } });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(hero.timer); else play(); });
    go(0); hero.play = play;
  }

  /* ---------- music ---------- */
  var audio = null, soundBtn = $('#soundBtn'), pref = store('fbMuted');
  function paintSound(on) { soundBtn.classList.toggle('muted', !on); soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); soundBtn.setAttribute('aria-label', on ? 'Mute music' : 'Play music'); }
  paintSound(false);
  function playMusic() {
    if (!audio) { audio = new Audio(C.music.src); audio.loop = true; audio.preload = 'auto'; }
    var target = C.music.volume; try { audio.volume = 0; } catch (e) { }
    var p = audio.play(); if (p && p.then) p.then(function () { paintSound(true); var v = 0, t = setInterval(function () { v = Math.min(target, v + 0.03); try { audio.volume = v; } catch (e) { } if (v >= target) clearInterval(t); }, 120); }, function () { paintSound(false); });
  }
  function startMusicFromGesture() { if (pref === '1') return; playMusic(); }
  soundBtn.addEventListener('click', function () {
    if (audio && !audio.paused) { audio.pause(); paintSound(false); pref = '1'; store('fbMuted', '1'); }
    else { pref = '0'; store('fbMuted', '0'); playMusic(); }
  });

  /* ---------- intro (envelope) ---------- */
  var intro = $('#intro'), site = $('#site'), env = $('#env'), card = $('#envCard'), flap = $('#envFlap'), seal = $('#sealBtn'), state = 'idle', anims = [];
  var introDone = false;
  function finishIntro() {
    if (introDone) return; introDone = true;
    anims.forEach(function (a) { try { a.cancel(); } catch (e) { } });
    intro.remove(); site.inert = false; document.body.classList.remove('locked'); window.scrollTo(0, 0);
    loadDeferred(); initReveal(); if (hero.play) hero.play();
    try { $('#main').focus({ preventScroll: true }); } catch (e) { }
  }
  function A(node, kf, opt) { var a = node.animate(kf, Object.assign({ fill: 'forwards' }, opt)); anims.push(a); return a.finished.catch(function () { }); }
  function sparks() {
    var box = $('#sparks'), n = 16;
    for (var i = 0; i < n; i++) {
      var s = el('span', 'spark'), ang = (Math.PI * 2 * i) / n + Math.random() * 0.4, dist = 50 + Math.random() * 60; box.appendChild(s);
      A(s, [{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(ang) * dist + 'px,' + Math.sin(ang) * dist + 'px) scale(1.2)', opacity: 0 }], { duration: 650 + Math.random() * 250, easing: 'ease-out' });
    }
  }
  async function openEnvelope() {
    if (state !== 'idle') return; state = 'running';
    startMusicFromGesture(); loadDeferred();
    $('#envHint').style.visibility = 'hidden'; $('#skipBtn').style.visibility = 'hidden';
    if (reduce) { await A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); finishIntro(); return; }
    seal.classList.add('pressed'); seal.blur();
    var tr = 'translate(-50%,-50%)';
    await A(seal, [{ transform: tr + ' scale(1)' }, { transform: tr + ' scale(.86)' }], { duration: 170, easing: 'ease-out' });
    sparks();
    var halves = $$('.seal-half', seal);
    A(halves[0], [{ transform: 'none', opacity: 1 }, { transform: 'translate(-26%,8%) rotate(-16deg)', opacity: 0 }], { duration: 520, easing: 'ease-out' });
    A(halves[1], [{ transform: 'none', opacity: 1 }, { transform: 'translate(26%,8%) rotate(16deg)', opacity: 0 }], { duration: 520, easing: 'ease-out' });
    A($('#envFloral'), [{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 80 });
    await delay(280);
    var fl = A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 800, easing: 'cubic-bezier(.4,0,.2,1)' });
    setTimeout(function () { env.classList.add('open'); }, 380);
    await fl;
    var ch = card.offsetHeight;
    await A(card, [{ transform: 'translateX(-50%) translateY(0)' }, { transform: 'translateX(-50%) translateY(' + (-ch * 0.62) + 'px)' }], { duration: 620, easing: 'ease-out' });
    /* lift the photo out of the envelope and fly it to fill the screen */
    var r = card.getBoundingClientRect(), w = r.width, h = r.height;
    anims.filter(function (a) { return a.effect && a.effect.target === card; }).forEach(function (a) { a.cancel(); });
    card.classList.add('intro-card-fly');
    card.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + w + 'px;height:' + h + 'px;aspect-ratio:auto;transform:none';
    intro.appendChild(card);
    var s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h), dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
    A(card, [{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)' });
    A($('.env-wrap', intro), [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(55vh)', opacity: 0 }], { duration: 800, delay: 120, easing: 'ease-in' });
    await delay(1000);
    site.inert = false;
    await A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease' });
    finishIntro();
  }
  function skipIntro() {
    if (state === 'running') { finishIntro(); return; }
    state = 'skipped'; startMusicFromGesture(); loadDeferred();
    A(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: reduce ? 1 : 250 }).then(finishIntro);
  }
  initHero();
  if (params.has('nointro')) { finishIntro(); }
  else {
    document.body.classList.add('locked'); site.inert = true; if (!reduce) { /* keep reveal quiet until the intro ends */ }
    seal.addEventListener('click', openEnvelope); $('#skipBtn').addEventListener('click', skipIntro);
    seal.focus({ preventScroll: true });
    document.addEventListener('keydown', function (e) { if (!introDone && e.key === 'Escape') skipIntro(); });
  }

  /* ---------- RSVP ---------- */
  var form = $('#rsvpForm');
  function libQR() { return window.QR ? Promise.resolve() : new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'qr.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function newCode() {
    var al = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = new Uint8Array(8), out = '';
    (window.crypto || window.msCrypto).getRandomValues(b); for (var i = 0; i < 8; i++) out += al[b[i] % al.length];
    return C.rsvp.codePrefix + '-' + out.slice(0, 4) + '-' + out.slice(4);
  }
  function qrText(code) { return C.site.url + C.rsvp.checkinPage + '?code=' + code; }
  function setErr(id, msg) { var e = $('#' + id); e.textContent = msg || ''; var f = e.closest('.field'); if (f) f.classList.toggle('invalid', !!msg); var inp = f && $('input[type=text],input[type=tel],input[type=number],textarea', f); if (inp) { if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); } }
  function validate() {
    var bad = null, name = form.name.value.trim(), phone = form.phone.value.trim(), digits = phone.replace(/\D/g, ''), att = form.attending.value;
    setErr('eName', name.length < 2 ? 'Please enter your full name.' : ''); if (name.length < 2) bad = bad || form.name;
    setErr('ePhone', (digits.length < 7 || digits.length > 15 || /[^\d+\s()-]/.test(phone)) ? 'Please enter a valid phone number.' : ''); if (digits.length < 7 || digits.length > 15 || /[^\d+\s()-]/.test(phone)) bad = bad || form.phone;
    setErr('eAtt', att ? '' : 'Please choose one option.'); if (!att) bad = bad || $('input[name=attending]', form);
    var g = parseInt(form.guests.value, 10);
    if (att === 'yes') { var gb = !(g >= 1 && g <= C.rsvp.maxGuests); setErr('eGuests', gb ? 'Please enter a number from 1 to ' + C.rsvp.maxGuests + '.' : ''); if (gb) bad = bad || form.guests; } else setErr('eGuests', '');
    if (bad) bad.focus(); return !bad;
  }
  $$('input[name=attending]', form).forEach(function (r) { r.addEventListener('change', function () { $('#guestsField').hidden = form.attending.value === 'no'; }); });

  function passCanvas(p) {
    return libQR().then(function () { return document.fonts && document.fonts.ready; }).then(function () {
      var W = 800, H = 1120, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
      var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssVar('--green') || '#0B5D3B'); g.addColorStop(1, cssVar('--green-dd') || '#052A1C'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#D4AF37'; c.lineWidth = 4; c.strokeRect(24, 24, W - 48, H - 48); c.lineWidth = 1.5; c.strokeRect(38, 38, W - 76, H - 76);
      c.textAlign = 'center'; c.fillStyle = '#F3D77A';
      c.font = '400 76px ' + cssVar('--f-script'); c.fillText(C.couple.names, W / 2, 140);
      c.font = '600 24px ' + cssVar('--f-label'); c.fillText('E N T R Y   P A S S', W / 2, 200);
      var q = document.createElement('canvas'); QR.draw(q, qrText(p.code), { scale: 12, margin: 2, ecc: 'M' });
      c.fillStyle = '#fff'; c.fillRect(140, 240, 520, 520); c.drawImage(q, 160, 260, 480, 480);
      c.fillStyle = '#fff'; c.font = '600 44px ' + cssVar('--f-head'); c.fillText(p.name.length > 26 ? p.name.slice(0, 25) + '\u2026' : p.name, W / 2, 840);
      c.fillStyle = '#F3D77A'; c.font = '600 34px ' + cssVar('--f-label'); c.fillText(p.code, W / 2, 900);
      c.fillStyle = '#fff'; c.font = '400 32px ' + cssVar('--f-body'); c.fillText('Admits ' + p.guests + (p.guests > 1 ? ' guests' : ' guest'), W / 2, 950);
      c.fillStyle = '#F3D77A'; c.font = '600 22px ' + cssVar('--f-label'); c.fillText(C.date.display.toUpperCase(), W / 2, 1010);
      c.fillStyle = '#E9E2C8'; c.font = 'italic 26px ' + cssVar('--f-body'); c.fillText('Please show this QR code at the entrance', W / 2, 1056);
      return cv;
    });
  }
  function showPass(p) {
    var box = $('#rsvpResult'); box.hidden = false; form.hidden = true; $('#passSaved').hidden = true; box.textContent = '';
    box.insertAdjacentHTML('beforeend', '<svg class="check" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26.5"/><path d="M18 31l8 8 16-17"/></svg>');
    box.appendChild(el('h3', '', 'Thank you, ' + p.name.split(' ')[0] + '!'));
    box.appendChild(el('p', '', 'Your RSVP has been received. This is your personal entry pass. Please save it and show it on arrival.'));
    var pass = el('div', 'pass'); pass.appendChild(el('p', 'p-k', 'Entry pass')); pass.appendChild(el('p', 'p-n', p.name));
    var cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'QR code for entry pass ' + p.code); pass.appendChild(cv);
    pass.appendChild(el('p', 'p-c', p.code)); pass.appendChild(el('p', 'p-g', 'Admits ' + p.guests + (p.guests > 1 ? ' guests' : ' guest'))); box.appendChild(pass);
    libQR().then(function () { QR.draw(cv, qrText(p.code), { scale: 8, margin: 0, ecc: 'M' }); });
    var row = el('div', 'btn-row'), dl = el('button', 'btn btn-gold', 'Download my pass'); dl.type = 'button';
    dl.addEventListener('click', function () { passCanvas(p).then(function (c) { c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'entry-pass-' + p.code + '.png'; document.body.appendChild(a); a.click(); a.remove(); toast('Pass saved to your device'); }, 'image/png'); }); });
    row.appendChild(dl);
    if (navigator.canShare && navigator.share) {
      var sh = el('button', 'btn btn-line-d', 'Share / send to myself'); sh.type = 'button';
      sh.addEventListener('click', function () { passCanvas(p).then(function (c) { c.toBlob(function (b) { var f = new File([b], 'entry-pass-' + p.code + '.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'Entry pass' }).catch(function () { }); }, 'image/png'); }); });
      row.appendChild(sh);
    }
    box.appendChild(row);
    box.appendChild(el('p', 'pass-note', 'Tip: also take a screenshot. Each pass can only be used once.'));
    box.setAttribute('tabindex', '-1'); box.focus({ preventScroll: true }); box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  function showDecline(name) {
    var box = $('#rsvpResult'); box.hidden = false; form.hidden = true; box.textContent = '';
    box.insertAdjacentHTML('beforeend', '<svg class="check" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26.5"/><path d="M18 31l8 8 16-17"/></svg>');
    box.appendChild(el('h3', '', 'Thank you, ' + name.split(' ')[0] + '.'));
    box.appendChild(el('p', '', "We're sorry you can't be with us, but we are grateful you let us know. You will be in our hearts on the day."));
    box.setAttribute('tabindex', '-1'); box.focus({ preventScroll: true });
  }
  var saved = null; try { saved = JSON.parse(store('fbPass') || 'null'); } catch (e) { }
  if (saved && saved.code) { $('#passSaved').hidden = false; $('#showSavedPass').addEventListener('click', function () { showPass(saved); }); }

  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (!validate()) return;
    var note = $('#rsvpNote'), btn = $('#rsvpSubmit'); note.className = 'form-note'; note.textContent = '';
    var att = form.attending.value, name = form.name.value.trim().replace(/\s+/g, ' '), guests = att === 'yes' ? parseInt(form.guests.value, 10) : 0;
    if (form.website.value) { att === 'yes' ? showPass({ code: newCode(), name: name, guests: guests }) : showDecline(name); return; }  // honeypot: look successful, send nothing
    if (!C.rsvp.endpoint) { note.className = 'form-note bad'; note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.'; return; }
    var code = att === 'yes' ? newCode() : '';
    var payload = { code: code, name: name, phone: form.phone.value.trim(), attending: att, guests: guests, message: form.message.value.trim(), site: C.couple.hashtag };
    btn.disabled = true; btn.textContent = 'Sending\u2026';
    fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).then(function () {
      btn.disabled = false; btn.textContent = 'Send RSVP';
      if (att === 'yes') { var p = { code: code, name: name, guests: guests }; store('fbPass', JSON.stringify(p)); showPass(p); } else showDecline(name);
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Send RSVP'; note.className = 'form-note bad'; note.textContent = "We couldn't send your RSVP. Please check your connection, or use the WhatsApp or Call buttons below.";
    });
  });
})();
