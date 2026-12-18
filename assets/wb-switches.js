/* Werkbank view switch — mechanism copied from Ben's other sites
   (Health Stories hs-switches.js setView, 2026-12-14):
   - Buttons [data-view="human"|"agent"] set <html data-wb-view>.
   - Agent view: the #evi-agent section is shown and every [data-wb-human]
     element is hidden (.evi-hidden). Human view is the default.
   - Choice persists in localStorage ('wb.view').
   Font stays with wb-type.js and language with the page's own links/buttons,
   exactly as on the sister sites (separate small switches, separate keys). */
(function () {
  var root = document.documentElement;
  function save(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function setView(v) {
    v = v === 'agent' ? 'agent' : 'human';
    root.setAttribute('data-wb-view', v);
    var a = document.getElementById('evi-agent');
    if (a) a.hidden = v !== 'agent';
    document.querySelectorAll('[data-wb-human]').forEach(function (el) {
      el.classList.toggle('evi-hidden', v === 'agent');
    });
    document.querySelectorAll('[data-view]').forEach(function (b) {
      var on = b.getAttribute('data-view') === v;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('active', on);
    });
    save('wb.view', v);
  }
  function init() {
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
    });
    setView(read('wb.view'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
