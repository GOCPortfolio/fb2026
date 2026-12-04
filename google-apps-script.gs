/**
 * Favour & Benedict wedding - RSVP + QR check-in backend (Google Apps Script)
 *
 * 1. Saves every RSVP as a row in the "RSVPs" sheet (the website sends each guest's unique code).
 * 2. Lets the check-in page (checkin.html) look up a code and mark the guest as arrived.
 *
 * SETUP: see README.md. After pasting this, CHANGE ADMIN_KEY below, then
 * Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * Every time you edit this script: Deploy > Manage deployments > Edit > New version.
 */
var SHEET_NAME = 'RSVPs';
var ADMIN_KEY = 'CHANGE-THIS-STAFF-KEY';   // the secret the coordinators type into checkin.html. Keep it private.
var TIMEZONE = 'Africa/Lagos';
var HEADERS = ['Timestamp', 'Code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Checked In', 'Checked In At'];
// column numbers (1-based)
var C = { TS: 1, CODE: 2, NAME: 3, PHONE: 4, ATT: 5, GUESTS: 6, MSG: 7, IN: 8, INAT: 9 };

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0B5D3B').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Stop spreadsheet formulas being created from guest input (=, +, -, @ at the start)
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max || 200);
  return s.replace(/^[=+\-@]+/, '');
}
function cleanPhone_(v) { return String(v == null ? '' : v).replace(/[^0-9+() -]/g, '').trim().slice(0, 25); }

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function findRow_(sh, code) {
  if (!code) return 0;
  var last = sh.getLastRow(); if (last < 2) return 0;
  var codes = sh.getRange(2, C.CODE, last - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) { if (String(codes[i][0]).toUpperCase() === code) return i + 2; }
  return 0;
}

// ---------- the website posts RSVPs here ----------
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents || '{}');
    if (d.website) { return json_({ ok: true }); }                    // honeypot filled: ignore silently
    var sh = sheet_();
    var att = d.attending === 'yes' ? 'Yes' : 'No';
    var code = String(d.code || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20);
    if (att === 'Yes' && !/^[A-Z0-9]{2,6}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { return json_({ ok: false, error: 'bad code' }); }
    if (code && findRow_(sh, code)) { return json_({ ok: true, duplicate: true }); }   // same code sent twice
    var guests = att === 'Yes' ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0;
    var row = sh.getLastRow() + 1;
    // store text columns as plain text so phone numbers keep their leading zero and nothing becomes a formula
    sh.getRange(row, C.CODE, 1, 3).setNumberFormat('@');
    sh.getRange(row, C.ATT).setNumberFormat('@');
    sh.getRange(row, C.MSG, 1, 3).setNumberFormat('@');
    sh.getRange(row, 1, 1, HEADERS.length).setValues([[
      Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss'),
      code, clean_(d.name, 80), cleanPhone_(d.phone), att, guests, clean_(d.message, 400), '', ''
    ]]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) { }
  }
}

// ---------- the check-in page asks questions here ----------
// ?action=lookup&code=FB-XXXX-XXXX&key=...   -> shows the guest, changes nothing
// ?action=checkin&code=...&key=...           -> marks the guest as arrived (once)
// ?action=summary&key=...                    -> totals
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.key !== ADMIN_KEY) { return json_({ ok: false, error: 'Wrong staff key' }); }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sh = sheet_();
    if (p.action === 'summary') {
      var n = Math.max(0, sh.getLastRow() - 1), rows = n ? sh.getRange(2, 1, n, HEADERS.length).getValues() : [];
      var yes = 0, guests = 0, arrived = 0, arrivedGuests = 0;
      rows.forEach(function (r) { if (r[C.ATT - 1] === 'Yes') { yes++; guests += Number(r[C.GUESTS - 1]) || 0; if (r[C.IN - 1] === 'YES') { arrived++; arrivedGuests += Number(r[C.GUESTS - 1]) || 0; } } });
      return json_({ ok: true, rsvps: n, accepted: yes, guestsExpected: guests, partiesArrived: arrived, guestsArrived: arrivedGuests });
    }
    var code = String(p.code || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
    var row = findRow_(sh, code);
    if (!row) { return json_({ ok: true, found: false }); }
    var v = sh.getRange(row, 1, 1, HEADERS.length).getValues()[0];
    var out = { ok: true, found: true, name: v[C.NAME - 1], phone: v[C.PHONE - 1], attending: String(v[C.ATT - 1]).toLowerCase(), guests: Number(v[C.GUESTS - 1]) || 1, checkedIn: v[C.IN - 1] === 'YES', checkedInAt: v[C.INAT - 1] || '' };
    if (p.action === 'checkin' && out.attending === 'yes') {
      if (out.checkedIn) { return json_(out); }
      var now = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
      sh.getRange(row, C.IN, 1, 2).setNumberFormat('@').setValues([['YES', now]]);
      sh.getRange(row, 1, 1, HEADERS.length).setBackground('#DFF3E6');
      out.checkedIn = false; out.justCheckedIn = true; out.checkedInAt = now;
    }
    return json_(out);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) { }
  }
}
