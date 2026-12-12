/* Werkbank type switch kit · v2.1 (2026-12-12) · pair with wb-type.css, see README.md
   Load it as a plain <script> in <head>, after any script that sets <html lang>, so the face is
   applied before first paint. It sets <html data-wb-type="standard|fraktur">, wires every
   [data-wb-type-switch] on the page, remembers the choice per language for the whole site
   (localStorage, shared by every app on the same origin and synced across open tabs), and fires
   a 'wb:type' event on document with { type, lang }.

   Defaults, set on <html> (optional):
     data-wb-type-default="standard"        face for any language without its own default
     data-wb-type-default-de="fraktur"      per-language default (any language code)
   Script API:  WBType.get()  WBType.set('fraktur'|'standard')  WBType.toggle() */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'wbType2';   /* v2: new key so choices saved before Schwabacher became the default don't override it */
  var TYPES = { standard: 1, fraktur: 1 };
  var LABELS = {
    en: { group: 'Font style', standard: 'Standard font', fraktur: 'Schwabacher (blackletter)' },
    de: { group: 'Schriftstil', standard: 'Standardschrift', fraktur: 'Schwabacher' }
  };

  function lang() { return (root.lang || 'en').toLowerCase().split('-')[0]; }
  function load() {
    try { var m = JSON.parse(localStorage.getItem(KEY) || '{}'); return m && typeof m === 'object' ? m : {}; }
    catch (e) { return {}; }
  }
  function fallback(l) {
    var d = root.getAttribute('data-wb-type-default-' + l) || root.getAttribute('data-wb-type-default');
    return TYPES[d] ? d : 'standard';
  }
  function current() { var t = load()[lang()]; return TYPES[t] ? t : fallback(lang()); }

  function paintSwitches(type) {
    var l = lang(), text = LABELS[l] || LABELS.en;
    var groups = document.querySelectorAll('[data-wb-type-switch]');
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      if (!g.hasAttribute('role')) g.setAttribute('role', 'group');
      g.setAttribute('aria-label', text.group);
      var buttons = g.querySelectorAll('[data-wb-type-value]');
      for (var j = 0; j < buttons.length; j++) {
        var b = buttons[j], v = b.getAttribute('data-wb-type-value'), on = v === type;
        b.setAttribute('aria-label', text[v] || v);
        b.title = text[v] || v;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('active', on);
      }
    }
  }

  var last = null;
  function apply() {
    var type = current();
    root.setAttribute('data-wb-type', type);
    paintSwitches(type);
    var key = type + '|' + lang();
    if (key !== last) {
      last = key;
      try { document.dispatchEvent(new CustomEvent('wb:type', { detail: { type: type, lang: lang() } })); } catch (e) {}
    }
  }

  function set(type) {
    if (!TYPES[type]) return;
    var m = load(); m[lang()] = type;
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {}
    apply();
  }

  // ---- Wordmark auto-fit -------------------------------------------------------------------
  // Every .wb-wordmark sizes its Fraktur word from its standard word as it actually renders in this
  // app, so the pair matches in any app without hand-tuned numbers:
  //   size:  the Fraktur ink is as wide as the standard ink (the space the word fills)
  //   align: the Fraktur lowercase body is centred on the standard body (cap height for an all-caps
  //          word, x-height otherwise), so it sits on the logo exactly where the standard word does.
  // Tune per app with CSS custom properties on .wb-wordmark (see README): --wb-wordmark-fraktur-fit,
  // --wb-wordmark-fraktur-align (center | baseline), --wb-wordmark-fraktur-max-height.
  var ctx = null;
  function fontOf(cs, size) { return [cs.fontStyle, cs.fontWeight, size || cs.fontSize, cs.fontFamily].join(' '); }
  function domAdvance(text, font, spacing) {
    var s = document.createElement('span');
    s.setAttribute('data-wb-type-keep', '');                 // keeps the kit's text layer off the probe
    s.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;letter-spacing:0;text-transform:none';
    s.style.font = font;
    if (spacing) s.style.letterSpacing = spacing;
    s.textContent = text;
    document.body.appendChild(s);
    var w = s.getBoundingClientRect().width;
    s.remove();
    return w;
  }
  // Ink box of text in CSS px. Calibrated against layout, so font-face descriptors such as
  // size-adjust count the same whether or not the browser applies them to canvas text.
  function ink(text, font, spacing) {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = font;
    var m = ctx.measureText(text), k = m.width ? domAdvance(text, font) / m.width : 1;
    return {
      l: -m.actualBoundingBoxLeft * k,                     // where the ink starts, from the pen position
      w: (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) * k + spacing * (text.length - 1),
      asc: m.actualBoundingBoxAscent * k,
      desc: m.actualBoundingBoxDescent * k,
      x: ctx.measureText('x').actualBoundingBoxAscent * k
    };
  }
  // Artwork wordmarks (data-wb-art="file.png"): a transparent image of the exact approved lettering,
  // painted in currentColor through a CSS mask. Its ink box and lowercase body band are read from the
  // image itself, so any new artwork fits the same way with no numbers to enter.
  var arts = {};
  function artInfo(url) {
    if (arts[url]) return arts[url];
    arts[url] = new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        var W = img.naturalWidth, H = img.naturalHeight, c = document.createElement('canvas');
        c.width = W; c.height = H;
        var g = c.getContext('2d'); g.drawImage(img, 0, 0);
        var d = g.getImageData(0, 0, W, H).data, rows = new Array(H).fill(0), x0 = W, x1 = -1, y0 = H, y1 = -1;
        for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 127) {
          rows[y]++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        // Lowercase body band: the run of rows covered at least 55% as densely as the densest row.
        var max = Math.max.apply(null, rows), bt = y0, bb = y1;
        for (y = y0; y <= y1; y++) if (rows[y] >= max * 0.55) { bt = y; break; }
        for (y = y1; y >= y0; y--) if (rows[y] >= max * 0.55) { bb = y; break; }
        resolve({ W: W, H: H, x0: x0, x1: x1 + 1, y0: y0, y1: y1 + 1, bodyTop: bt, bodyBottom: bb + 1 });
      };
      img.onerror = reject;
      img.src = url;
    });
    return arts[url];
  }
  function baselineIn(wm) {                                  // the wordmark line's baseline, from its top
    var p = document.createElement('span');
    p.setAttribute('data-wb-type-keep', '');
    p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    wm.appendChild(p);
    var y = p.getBoundingClientRect().bottom - wm.getBoundingClientRect().top;
    p.remove();
    return y;
  }
  function fitOne(wm) {
    var std = wm.querySelector('[data-wb-type-show="standard"]');
    var fr = wm.querySelector('[data-wb-type-show="fraktur"]');
    if (!std || !fr) return null;
    // Read the standard word exactly as it renders in standard mode: in Fraktur mode the text layer
    // resets letter-spacing on its ancestors, which would make it measure narrower. Style is read
    // synchronously, so the page never paints in between.
    var was = root.getAttribute('data-wb-type');
    root.setAttribute('data-wb-type', 'standard');
    var c0 = getComputedStyle(std);
    var cs = { fontStyle: c0.fontStyle, fontWeight: c0.fontWeight, fontSize: c0.fontSize, fontFamily: c0.fontFamily, letterSpacing: c0.letterSpacing, textTransform: c0.textTransform };
    if (was) root.setAttribute('data-wb-type', was); else root.removeAttribute('data-wb-type');
    var cw = getComputedStyle(wm), cf = getComputedStyle(fr);
    var sText = std.textContent.trim(), fText = fr.textContent.trim();
    var REF = 100, refFont = fontOf(cf, REF + 'px');
    var artUrl = fr.getAttribute('data-wb-art');
    if (artUrl) return fitArt(wm, fr, cs, cw, sText, new URL(artUrl, document.baseURI).href);
    return Promise.all([
      document.fonts.load(fontOf(cs), sText),
      document.fonts.load(refFont, fText)
    ]).then(function () {
      var fit = parseFloat(cw.getPropertyValue('--wb-wordmark-fraktur-fit')) || 1;
      var align = (cw.getPropertyValue('--wb-wordmark-fraktur-align') || 'center').trim();
      var stroke = parseFloat(cw.getPropertyValue('--wb-wordmark-fraktur-stroke')) || 0;
      var maxH = parseFloat(cw.getPropertyValue('--wb-wordmark-fraktur-max-height')) || parseFloat(cw.height) || Infinity;
      var lsEm = (parseFloat(cf.letterSpacing) || 0) / (parseFloat(cf.fontSize) || 1);

      if (cs.textTransform === 'uppercase') sText = sText.toUpperCase();   // measure what is shown
      var s = ink(sText, fontOf(cs), parseFloat(cs.letterSpacing) || 0);
      var f = ink(fText, refFont, lsEm * REF);                 // Fraktur at 100px; everything scales linearly
      var size = REF * (s.w * fit - stroke) / f.w;
      var tall = (f.asc + f.desc) * size / REF;
      if (tall > maxH) size *= maxH / tall;                    // never taller than the wordmark box

      var sBody = sText === sText.toUpperCase() ? s.asc : s.x; // cap height for all-caps, else x-height
      var fBody = f.x * size / REF;
      var shift = align === 'baseline' ? 0 : (fBody - sBody) / 2;

      // The box keeps the standard word's exact width in both faces, so what follows never moves.
      wm.style.width = domAdvance(sText, fontOf(cs), cs.letterSpacing).toFixed(2) + 'px';
      fr.style.fontSize = size.toFixed(2) + 'px';
      fr.style.position = 'relative';
      fr.style.top = shift.toFixed(2) + 'px';
      return { size: size, shift: shift, standardInk: s.w, frakturInk: f.w * size / REF + stroke };
    });
  }
  function fitArt(wm, fr, cs, cw, sText, url) {
    return Promise.all([document.fonts.load(fontOf(cs), sText), artInfo(url)]).then(function (r) {
      var a = r[1];
      var fit = parseFloat(cw.getPropertyValue('--wb-wordmark-fraktur-fit')) || 1;
      var align = (cw.getPropertyValue('--wb-wordmark-fraktur-align') || 'center').trim();
      var maxH = parseFloat(cw.getPropertyValue('--wb-wordmark-fraktur-max-height')) || parseFloat(cw.height) || Infinity;
      if (cs.textTransform === 'uppercase') sText = sText.toUpperCase();
      var s = ink(sText, fontOf(cs), parseFloat(cs.letterSpacing) || 0);
      var scale = s.w * fit / (a.x1 - a.x0);                 // artwork ink exactly as wide as the standard ink
      if ((a.y1 - a.y0) * scale > maxH) scale = maxH / (a.y1 - a.y0);
      var sBody = sText === sText.toUpperCase() ? s.asc : s.x;
      var base = baselineIn(wm);
      var top = align === 'baseline'
        ? base - a.bodyBottom * scale                         // body sits on the standard baseline
        : base - sBody / 2 - (a.bodyTop + a.bodyBottom) / 2 * scale;   // body centred on the standard body
      wm.style.width = domAdvance(sText, fontOf(cs), cs.letterSpacing).toFixed(2) + 'px';
      fr.style.setProperty('-webkit-mask-image', 'url("' + url + '")');
      fr.style.setProperty('mask-image', 'url("' + url + '")');
      fr.style.width = (a.W * scale).toFixed(2) + 'px';
      fr.style.height = (a.H * scale).toFixed(2) + 'px';
      fr.style.left = (s.l - a.x0 * scale).toFixed(2) + 'px';
      fr.style.top = top.toFixed(2) + 'px';
      return { art: url, scale: scale, standardInk: s.w, artInk: (a.x1 - a.x0) * scale };
    });
  }
  function fitWordmarks() {
    if (!document.body || !document.fonts) return Promise.resolve([]);
    var all = document.querySelectorAll('.wb-wordmark');
    return Promise.all(Array.prototype.map.call(all, fitOne)).then(function (r) {
      root.setAttribute('data-wb-wordmark-fitted', '');
      return r;
    });
  }
  var fitTimer = 0;
  function refit() { clearTimeout(fitTimer); fitTimer = setTimeout(fitWordmarks, 60); }
  window.addEventListener('resize', refit);                 // media queries can change the standard size
  document.addEventListener('wb:type', refit);
  document.addEventListener('wb:lang', refit);

  // One delegated listener covers switches added later, in any part of any app.
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-wb-type-switch] [data-wb-type-value]');
    if (b) set(b.getAttribute('data-wb-type-value'));
  });
  // Re-apply when the language changes (wb-lang.js fires 'wb:lang'; other apps may only change <html lang>).
  document.addEventListener('wb:lang', apply);
  try { new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['lang'] }); } catch (e) {}
  // Another tab or app on this site flipped the switch.
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(); });

  apply();                                         // before first paint: sets data-wb-type on <html>
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { apply(); fitWordmarks(); });
  else fitWordmarks();

  window.WBType = {
    get: current,
    set: set,
    fit: fitWordmarks,                              // call after adding or changing a wordmark
    toggle: function () { set(current() === 'fraktur' ? 'standard' : 'fraktur'); }
  };
})();
