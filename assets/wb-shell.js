/* Werkbank Shared Shell Behavior (Logo glow reveal, white/orange mark toggle, UTM/lang forwarding) */
(function () {
  function initMonogram() {
    document.querySelectorAll('.brand-monogram').forEach(function (mark) {
      var art = mark.querySelector('.brand-monogram-art');
      if (art) {
        var reveal = function () {
          if (art.naturalWidth) mark.setAttribute('data-art-ready', '');
        };
        art.addEventListener('load', reveal, { once: true });
        if (art.complete) reveal();
      }
      if (mark.tagName === 'BUTTON' && !mark.hasAttribute('data-wb-mark-bound')) {
        mark.setAttribute('data-wb-mark-bound', '1');
        mark.addEventListener('click', function () {
          var isOrange = mark.getAttribute('data-mark-color') !== 'orange';
          mark.setAttribute('data-mark-color', isOrange ? 'orange' : 'white');
          mark.setAttribute('aria-pressed', String(isOrange));
        });
      }
    });
  }

  /* Forward utm_* campaign tags and ?lang= on links marked [data-preserve-params] */
  function forwardCampaignParams() {
    var incoming = new URLSearchParams(window.location.search);
    var keep = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      if (incoming.has(k)) keep.push([k, incoming.get(k)]);
    });
    if (!keep.length) return;
    document.querySelectorAll('a[data-preserve-params]').forEach(function (a) {
      try {
        var href = a.getAttribute('href');
        if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;
        var u = new URL(href, window.location.href);
        keep.forEach(function (pair) {
          if (!u.searchParams.has(pair[0])) u.searchParams.set(pair[0], pair[1]);
        });
        a.setAttribute('href', u.origin === window.location.origin ? (u.pathname + u.search + u.hash) : u.toString());
      } catch (e) {}
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initMonogram();
      forwardCampaignParams();
    });
  } else {
    initMonogram();
    forwardCampaignParams();
  }
})();
