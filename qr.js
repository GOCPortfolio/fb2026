/* qr.js - tiny QR Code generator (byte mode, versions 1-10, ECC L/M/Q/H).
   No dependencies. Usage: QR.encode("text","M") -> {size, get(x,y)};  QR.draw(canvas, "text", {scale:8, margin:4}) */
(function (g) {
  'use strict';
  var ECW = { L: [null, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18], M: [null, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], Q: [null, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24], H: [null, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28] };
  var NB = { L: [null, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4], M: [null, 1, 1, 2, 2, 2, 4, 4, 4, 5, 5], Q: [null, 1, 1, 2, 4, 4, 4, 6, 6, 8, 8], H: [null, 1, 1, 4, 4, 4, 5, 6, 8, 8, 11] };
  var FMT = { L: 1, M: 0, Q: 3, H: 2 };

  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v, e) { return Math.floor(rawModules(v) / 8) - ECW[e][v] * NB[e][v]; }
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; }
  function rsDiv(d) {
    var r = []; for (var i = 0; i < d; i++) r.push(0); r[d - 1] = 1; var root = 1;
    for (i = 0; i < d; i++) { for (var j = 0; j < d; j++) { r[j] = mul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; } root = mul(root, 2); }
    return r;
  }
  function rsRem(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); });
    return r;
  }
  function bit(x, i) { return ((x >>> i) & 1) !== 0; }
  function utf8(s) { return Array.prototype.slice.call(new TextEncoder().encode(s)); }

  function encode(text, ecc) {
    ecc = ecc || 'M';
    var bytes = utf8(text), ver, bits;
    for (ver = 1; ver <= 10; ver++) {
      var cc = ver < 10 ? 8 : 16;
      if (4 + cc + bytes.length * 8 <= dataCodewords(ver, ecc) * 8) break;
    }
    if (ver > 10) throw new Error('Text too long for QR');
    bits = [];
    function put(v, n) { for (var i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); }
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    var cap = dataCodewords(ver, ecc) * 8;
    put(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = (b << 1) | bits[i + k]; data.push(b); }

    var size = ver * 4 + 17, mod = [], fn = [];
    for (i = 0; i < size; i++) { mod.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    function setFn(x, y, d) { mod[y][x] = d; fn[y][x] = true; }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) setFn(x, y, d !== 2 && d !== 4);
      }
    }
    function align(cx, cy) { for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setFn(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
    function formatBits(mask) {
      var d = (FMT[ecc] << 3) | mask, r = d;
      for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var bs = ((d << 10) | r) ^ 0x5412;
      for (i = 0; i <= 5; i++) setFn(8, i, bit(bs, i));
      setFn(8, 7, bit(bs, 6)); setFn(8, 8, bit(bs, 7)); setFn(7, 8, bit(bs, 8));
      for (i = 9; i < 15; i++) setFn(14 - i, 8, bit(bs, i));
      for (i = 0; i < 8; i++) setFn(size - 1 - i, 8, bit(bs, i));
      for (i = 8; i < 15; i++) setFn(8, size - 15 + i, bit(bs, i));
      setFn(8, size - 8, true);
    }
    for (i = 0; i < size; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var ap = [];
    if (ver > 1) {
      var na = Math.floor(ver / 7) + 2, step = Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2;
      ap = [6]; for (var pos = size - 7; ap.length < na; pos -= step) ap.splice(1, 0, pos);
    }
    for (i = 0; i < ap.length; i++) for (var j = 0; j < ap.length; j++) {
      if (!((i === 0 && j === 0) || (i === 0 && j === ap.length - 1) || (i === ap.length - 1 && j === 0))) align(ap[i], ap[j]);
    }
    formatBits(0);
    if (ver >= 7) {
      var rm = ver; for (i = 0; i < 12; i++) rm = (rm << 1) ^ ((rm >>> 11) * 0x1F25);
      var vb = (ver << 12) | rm;
      for (i = 0; i < 18; i++) { var c = bit(vb, i), a = size - 11 + (i % 3), bb = Math.floor(i / 3); setFn(a, bb, c); setFn(bb, a, c); }
    }

    // ECC + interleave
    var nb = NB[ecc][ver], el = ECW[ecc][ver], raw = Math.floor(rawModules(ver) / 8), ns = nb - (raw % nb), sl = Math.floor(raw / nb), div = rsDiv(el), blocks = [], kk = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(kk, kk + sl - el + (i < ns ? 0 : 1)); kk += dat.length;
      var ec = rsRem(dat, div); if (i < ns) dat.push(0); blocks.push(dat.concat(ec));
    }
    var all = [];
    for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl, j) { if (i !== sl - el || j >= ns) all.push(bl[i]); });

    // place codewords
    var n = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && n < all.length * 8) { mod[y][x] = bit(all[n >>> 3], 7 - (n & 7)); n++; }
      }
    }
    function maskFn(m, x, y) {
      switch (m) {
        case 0: return (x + y) % 2 === 0; case 1: return y % 2 === 0; case 2: return x % 3 === 0; case 3: return (x + y) % 3 === 0;
        case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; case 5: return x * y % 2 + x * y % 3 === 0;
        case 6: return (x * y % 2 + x * y % 3) % 2 === 0; default: return ((x + y) % 2 + x * y % 3) % 2 === 0;
      }
    }
    function applyMask(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!fn[y][x] && maskFn(m, x, y)) mod[y][x] = !mod[y][x]; }
    function penalty() {
      var p = 0, y, x, run, dark = 0;
      for (var pass = 0; pass < 2; pass++) for (y = 0; y < size; y++) {
        run = 1;
        for (x = 1; x < size; x++) {
          var cur = pass ? mod[x][y] : mod[y][x], prev = pass ? mod[x - 1][y] : mod[y][x - 1];
          if (cur === prev) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
        }
      }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) {
        if (mod[y][x]) dark++;
        if (x < size - 1 && y < size - 1 && mod[y][x] === mod[y][x + 1] && mod[y][x] === mod[y + 1][x] && mod[y][x] === mod[y + 1][x + 1]) p += 3;
      }
      var pat = [1, 0, 1, 1, 1, 0, 1];
      for (pass = 0; pass < 2; pass++) for (y = 0; y < size; y++) for (x = 0; x + 7 <= size; x++) {
        var ok = true; for (var q = 0; q < 7; q++) { var v = pass ? mod[x + q][y] : mod[y][x + q]; if ((v ? 1 : 0) !== pat[q]) { ok = false; break; } }
        if (ok) p += 40;
      }
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    }
    var best = 0, bestP = 1e9;
    for (var m = 0; m < 8; m++) { applyMask(m); formatBits(m); var pp = penalty(); if (pp < bestP) { bestP = pp; best = m; } applyMask(m); }
    applyMask(best); formatBits(best);
    return { size: size, version: ver, get: function (x, y) { return x >= 0 && y >= 0 && x < size && y < size && mod[y][x]; } };
  }

  function draw(canvas, text, o) {
    o = o || {};
    var q = encode(text, o.ecc || 'M'), sc = o.scale || 8, mg = o.margin == null ? 4 : o.margin, px = (q.size + mg * 2) * sc;
    canvas.width = canvas.height = px;
    var c = canvas.getContext('2d');
    c.fillStyle = o.light || '#fff'; c.fillRect(0, 0, px, px); c.fillStyle = o.dark || '#000';
    for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (q.get(x, y)) c.fillRect((x + mg) * sc, (y + mg) * sc, sc, sc);
    return q;
  }
  g.QR = { encode: encode, draw: draw };
})(typeof window !== 'undefined' ? window : globalThis);
