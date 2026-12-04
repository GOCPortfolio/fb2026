/* Check-in desk for the wedding coordinators. Uses CONFIG from script.js */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var res = $('#res'), keyIn = $('#key'), codeIn = $('#code'), vid = $('#vid'), stream = null, scanning = false;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }
  keyIn.value = store('fbStaffKey') || '';
  function parseCode(t) {
    t = String(t || '').trim(); try { var u = new URL(t); if (u.searchParams.get('code')) t = u.searchParams.get('code'); } catch (e) { }
    return t.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  }
  function show(cls, title, lines, btn) {
    res.className = cls; res.textContent = '';
    var h = document.createElement('h2'); h.textContent = title; res.appendChild(h);
    (lines || []).forEach(function (l, i) { var p = document.createElement('p'); if (i === 0) p.className = 'n'; p.textContent = l; res.appendChild(p); });
    if (btn) res.appendChild(btn); res.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function api(action, code) {
    var ep = CONFIG.rsvp.endpoint;
    if (!ep) return Promise.reject(new Error('RSVP endpoint is not set in script.js'));
    return fetch(ep + '?action=' + action + '&code=' + encodeURIComponent(code) + '&key=' + encodeURIComponent(keyIn.value.trim())).then(function (r) { return r.json(); });
  }
  function when(s) { return s ? ' at ' + s : ''; }
  function render(r, code) {
    if (!r.ok) { show('bad', 'Problem', [r.error || 'Unknown error']); return; }
    if (!r.found) { show('bad', 'Not found', ['Code ' + code, 'No RSVP matches this code.']); return; }
    var who = [r.name, 'Admits ' + r.guests + (r.guests > 1 ? ' guests' : ' guest'), r.phone ? 'Phone: ' + r.phone : ''].filter(Boolean);
    if (r.attending !== 'yes') { show('bad', 'Declined', who); return; }
    if (r.checkedIn) { show('warn', 'Already checked in', who.concat(['First scanned' + when(r.checkedInAt)])); return; }
    if (r.justCheckedIn) { show('ok', 'Welcome! Checked in', who); return; }
    var b = document.createElement('button'); b.className = 'btn btn-gold'; b.type = 'button'; b.textContent = 'Check in this guest'; b.style.marginTop = '14px';
    b.addEventListener('click', function () { b.disabled = true; api('checkin', code).then(function (x) { render(x, code); }).catch(fail); });
    show('ok', 'Valid pass', who, b);
  }
  function fail(e) { show('bad', 'Network problem', [String(e && e.message || e)]); }
  function run(code) {
    code = parseCode(code); if (!code) { show('bad', 'Enter a code', ['Type or scan the guest code.']); return; }
    if (!keyIn.value.trim()) { show('bad', 'Staff key needed', ['Enter the staff key first.']); keyIn.focus(); return; }
    store('fbStaffKey', keyIn.value.trim()); codeIn.value = code; show('warn', 'Checking…', []);
    api('lookup', code).then(function (r) { render(r, code); }).catch(fail);
  }
  $('#verify').addEventListener('click', function () { run(codeIn.value); });
  codeIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') run(codeIn.value); });
  function stop() { scanning = false; if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; vid.style.display = 'none'; $('#scan').textContent = 'Scan QR with camera'; }
  $('#scan').addEventListener('click', function () {
    if (scanning) { stop(); return; }
    if (!('BarcodeDetector' in window) || !navigator.mediaDevices) { $('#scanNote').textContent = "This browser can't scan inside the page. Open the phone's normal camera app and point it at the guest's QR code instead (it will open this page)."; return; }
    var det = new BarcodeDetector({ formats: ['qr_code'] });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (s) {
      stream = s; scanning = true; vid.srcObject = s; vid.style.display = 'block'; vid.play(); $('#scan').textContent = 'Stop camera';
      (function loop() { if (!scanning) return; det.detect(vid).then(function (codes) { if (codes.length) { stop(); run(codes[0].rawValue); } else setTimeout(loop, 250); }).catch(function () { setTimeout(loop, 400); }); })();
    }).catch(function () { $('#scanNote').textContent = 'Camera permission was refused. Allow the camera, or type the code instead.'; });
  });
  var q = new URLSearchParams(location.search).get('code');
  if (q) { codeIn.value = parseCode(q); if (keyIn.value) run(q); else show('warn', 'Enter the staff key', ['Then press Verify guest.']); }
})();
