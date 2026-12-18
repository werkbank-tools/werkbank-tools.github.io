/* Werkbank theme switch — mechanism copied from Ben's other sites
   (Health Stories theme.js + Vitruvian theme.js, 2026-12-14/15):
   - <html data-theme="light|dark"> drives the palette (CSS variables).
   - Button: [data-toggle], aria-label "Switch light or dark"; its label names
     the mode it switches TO ("☾ Dark" while light, "☀ Light" while dark),
     overridable per page with data-label-light / data-label-dark
     (Vitruvian DE uses "☾ Dunkel" / "☀ Hell").
   - Choice persists in localStorage ('wb-theme') and wins over ?theme=;
     ?theme= is only a starting hint (screenshots / cross-site links).
   - Werkbank default differs from the sister sites on purpose: their default
     is light; Werkbank's brand design is dark, so its default is dark. */
(function () {
  var root = document.documentElement;
  function fromQuery() {
    try {
      var q = new URLSearchParams(location.search).get('theme');
      if (q === 'light' || q === 'dark') return q;
    } catch (e) {}
    return null;
  }
  function stored() {
    try {
      var s = localStorage.getItem('wb-theme');
      return (s === 'light' || s === 'dark') ? s : null;
    } catch (e) { return null; }
  }
  function current() { return stored() || fromQuery() || 'dark'; }
  function label(b) {
    var t = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var lbl = t === 'dark' ? (b.getAttribute('data-label-dark') || '☀ Light')
                           : (b.getAttribute('data-label-light') || '☾ Dark');
    b.textContent = lbl;
    b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  function apply() {
    var t = current();
    root.setAttribute('data-theme', t);
    root.style.colorScheme = t;
    document.querySelectorAll('[data-toggle]').forEach(label);
  }
  apply();
  function clearThemeQuery() {
    try {
      var u = new URL(location.href);
      if (!u.searchParams.has('theme')) return;
      u.searchParams.delete('theme');
      var q = u.searchParams.toString();
      history.replaceState(null, '', u.pathname + (q ? '?' + q : '') + u.hash);
    } catch (e) {}
  }
  function bind() {
    document.querySelectorAll('[data-toggle]').forEach(function (b) {
      label(b);
      if (b.hasAttribute('data-wb-theme-bound')) return;
      b.setAttribute('data-wb-theme-bound', '1');
      b.addEventListener('click', function () {
        var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', t);
        root.style.colorScheme = t;
        try { localStorage.setItem('wb-theme', t); } catch (e) {}
        clearThemeQuery();
        document.querySelectorAll('[data-toggle]').forEach(label);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
  window.addEventListener('storage', function (e) {
    if (e.key === 'wb-theme') apply();
  });
})();
