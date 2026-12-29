(function () {
  'use strict';

  var API_BASE = 'https://api.helm.cool';
  var TOKEN_KEY = 'hm_setup_session_token';
  var DE = (document.documentElement.lang || '').toLowerCase().indexOf('de') === 0;

  var FALLBACK_CATALOG = {
    themes: [
      { id: 'classic', label_en: 'Classic navy', label_de: 'Klassisch Navy' },
      { id: 'dark_gold', label_en: 'Dark gold', label_de: 'Dunkelgold' },
      { id: 'paper', label_en: 'Paper', label_de: 'Papier' },
      { id: 'mono', label_en: 'Black and white', label_de: 'Schwarzweiß' }
    ],
    lengths: ['detailed', 'short'],
    sections: ['summary', 'needs_you', 'waiting', 'open', 'privacy'],
    default: {
      theme: 'classic',
      length: 'detailed',
      sections: ['summary', 'needs_you', 'waiting', 'open', 'privacy'],
      hidden: []
    }
  };

  var LENGTH_LABELS = {
    en: { detailed: 'Detailed (default)', short: 'Short' },
    de: { detailed: 'Ausführlich (Standard)', short: 'Kurz' }
  };

  var SECTION_LABELS = {
    en: {
      summary: 'Summary',
      needs_you: 'Needs you',
      waiting: 'Waiting',
      open: 'Open items',
      privacy: 'Privacy note'
    },
    de: {
      summary: 'Überblick',
      needs_you: 'Braucht Sie',
      waiting: 'Wartend',
      open: 'Offene Punkte',
      privacy: 'Datenschutzhinweis'
    }
  };

  var langKey = DE ? 'de' : 'en';
  var state = {
    catalog: FALLBACK_CATALOG,
    sections: FALLBACK_CATALOG.sections.slice(),
    hidden: {},
    editions: {
      morning: { customSections: false, sections: FALLBACK_CATALOG.sections.slice(), hidden: {} },
      evening: { customSections: false, sections: FALLBACK_CATALOG.sections.slice(), hidden: {} }
    }
  };

  function getToken() {
    try { return (sessionStorage.getItem(TOKEN_KEY) || '').trim(); } catch (e) { return ''; }
  }

  function themeLabel(item) {
    if (!item) return '';
    return DE ? (item.label_de || item.label_en || item.id) : (item.label_en || item.label_de || item.id);
  }

  function lengthLabel(id) {
    return (LENGTH_LABELS[langKey] && LENGTH_LABELS[langKey][id]) || id;
  }

  function sectionLabel(id) {
    return (SECTION_LABELS[langKey] && SECTION_LABELS[langKey][id]) || id;
  }

  function populateSelect(sel, options, selectedValue, includeInherit) {
    if (!sel) return;
    sel.innerHTML = '';
    if (includeInherit) {
      var opt0 = document.createElement('option');
      opt0.value = '';
      opt0.textContent = DE ? 'Wie Standard' : 'Same as default';
      sel.appendChild(opt0);
    }
    options.forEach(function (opt) {
      var el = document.createElement('option');
      el.value = opt.value;
      el.textContent = opt.label;
      if (opt.value === selectedValue) el.selected = true;
      sel.appendChild(el);
    });
    if (includeInherit && !selectedValue) sel.value = '';
  }

  function normalizeSections(raw, allowed) {
    var out = [];
    if (Array.isArray(raw)) {
      raw.forEach(function (s) {
        if (allowed.indexOf(s) !== -1 && out.indexOf(s) === -1) out.push(s);
      });
    }
    allowed.forEach(function (s) {
      if (out.indexOf(s) === -1) out.push(s);
    });
    return out;
  }

  function hiddenMapFromList(list, allowed) {
    var map = {};
    if (Array.isArray(list)) {
      list.forEach(function (s) {
        if (allowed.indexOf(s) !== -1) map[s] = true;
      });
    }
    return map;
  }

  function hiddenListFromMap(map, allowed) {
    var out = [];
    allowed.forEach(function (s) {
      if (map[s]) out.push(s);
    });
    return out;
  }

  function renderSectionList(ul, target) {
    if (!ul) return;
    ul.innerHTML = '';
    target.sections.forEach(function (secId, idx) {
      var li = document.createElement('li');
      li.className = 'hm-sec-row';

      var lbl = document.createElement('label');
      lbl.className = 'hm-sec-label';
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !target.hidden[secId];
      cb.addEventListener('change', function () {
        if (cb.checked) delete target.hidden[secId];
        else target.hidden[secId] = true;
      });
      var span = document.createElement('span');
      span.textContent = sectionLabel(secId);
      lbl.appendChild(cb);
      lbl.appendChild(span);

      var acts = document.createElement('div');
      acts.className = 'hm-sec-actions';

      var upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'hm-sec-btn';
      upBtn.textContent = '↑';
      upBtn.setAttribute('aria-label', (DE ? 'Nach oben: ' : 'Move up: ') + sectionLabel(secId));
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', function () {
        if (idx === 0) return;
        var tmp = target.sections[idx - 1];
        target.sections[idx - 1] = target.sections[idx];
        target.sections[idx] = tmp;
        renderSectionList(ul, target);
      });

      var downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'hm-sec-btn';
      downBtn.textContent = '↓';
      downBtn.setAttribute('aria-label', (DE ? 'Nach unten: ' : 'Move down: ') + sectionLabel(secId));
      downBtn.disabled = idx === target.sections.length - 1;
      downBtn.addEventListener('click', function () {
        if (idx >= target.sections.length - 1) return;
        var tmp = target.sections[idx + 1];
        target.sections[idx + 1] = target.sections[idx];
        target.sections[idx] = tmp;
        renderSectionList(ul, target);
      });

      acts.appendChild(upBtn);
      acts.appendChild(downBtn);
      li.appendChild(lbl);
      li.appendChild(acts);
      ul.appendChild(li);
    });
  }

  function applyPrefsToUI(prefsData) {
    var cat = (prefsData && prefsData.brief_prefs_catalog) || FALLBACK_CATALOG;
    var themes = Array.isArray(cat.themes) && cat.themes.length ? cat.themes : FALLBACK_CATALOG.themes;
    var lengths = Array.isArray(cat.lengths) && cat.lengths.length ? cat.lengths : FALLBACK_CATALOG.lengths;
    var allowedSections = Array.isArray(cat.sections) && cat.sections.length ? cat.sections : FALLBACK_CATALOG.sections;
    state.catalog = { themes: themes, lengths: lengths, sections: allowedSections, default: cat.default || FALLBACK_CATALOG.default };

    var bp = (prefsData && prefsData.brief_prefs) || state.catalog.default || FALLBACK_CATALOG.default;
    var themeOpts = themes.map(function (t) { return { value: t.id, label: themeLabel(t) }; });
    var lengthOpts = lengths.map(function (l) { return { value: l, label: lengthLabel(l) }; });

    populateSelect(document.getElementById('hmBriefTheme'), themeOpts, bp.theme || 'classic', false);
    populateSelect(document.getElementById('hmBriefLength'), lengthOpts, bp.length || 'detailed', false);

    state.sections = normalizeSections(bp.sections, allowedSections);
    state.hidden = hiddenMapFromList(bp.hidden, allowedSections);
    renderSectionList(document.getElementById('hmBriefSections'), state);

    var morning = bp.morning && typeof bp.morning === 'object' ? bp.morning : {};
    var evening = bp.evening && typeof bp.evening === 'object' ? bp.evening : {};
    var hasEditionOverride = Boolean(
      morning.theme || morning.length || morning.sections || (Array.isArray(morning.hidden) && morning.hidden.length) ||
      evening.theme || evening.length || evening.sections || (Array.isArray(evening.hidden) && evening.hidden.length)
    );

    var sepToggle = document.getElementById('hmBriefSeparateToggle');
    var sepWrap = document.getElementById('hmBriefSeparateWrap');
    if (sepToggle && sepWrap) {
      sepToggle.checked = hasEditionOverride;
      sepWrap.hidden = !hasEditionOverride;
    }

    ['morning', 'evening'].forEach(function (ed) {
      var src = ed === 'morning' ? morning : evening;
      var cap = ed === 'morning' ? 'Morning' : 'Evening';
      populateSelect(document.getElementById('hmBrief' + cap + 'Theme'), themeOpts, src.theme || '', true);
      populateSelect(document.getElementById('hmBrief' + cap + 'Length'), lengthOpts, src.length || '', true);

      var hasCustomSec = Boolean(src.sections || (Array.isArray(src.hidden) && src.hidden.length));
      state.editions[ed].customSections = hasCustomSec;
      state.editions[ed].sections = normalizeSections(src.sections || state.sections, allowedSections);
      state.editions[ed].hidden = hiddenMapFromList(src.hidden !== undefined ? src.hidden : hiddenListFromMap(state.hidden, allowedSections), allowedSections);

      var secToggle = document.getElementById('hmBrief' + cap + 'SecToggle');
      var secList = document.getElementById('hmBrief' + cap + 'Sections');
      if (secToggle && secList) {
        secToggle.checked = hasCustomSec;
        secList.hidden = !hasCustomSec;
        renderSectionList(secList, state.editions[ed]);
      }
    });
  }

  function buildPayload() {
    var allowed = state.catalog.sections;
    var payload = {
      theme: (document.getElementById('hmBriefTheme') || {}).value || 'classic',
      length: (document.getElementById('hmBriefLength') || {}).value || 'detailed',
      sections: state.sections.slice(),
      hidden: hiddenListFromMap(state.hidden, allowed)
    };

    var sepToggle = document.getElementById('hmBriefSeparateToggle');
    if (sepToggle && sepToggle.checked) {
      ['morning', 'evening'].forEach(function (ed) {
        var cap = ed === 'morning' ? 'Morning' : 'Evening';
        var edObj = {};
        var tVal = (document.getElementById('hmBrief' + cap + 'Theme') || {}).value || '';
        var lVal = (document.getElementById('hmBrief' + cap + 'Length') || {}).value || '';
        if (tVal) edObj.theme = tVal;
        if (lVal) edObj.length = lVal;
        var secToggle = document.getElementById('hmBrief' + cap + 'SecToggle');
        if (secToggle && secToggle.checked) {
          edObj.sections = state.editions[ed].sections.slice();
          edObj.hidden = hiddenListFromMap(state.editions[ed].hidden, allowed);
        }
        if (Object.keys(edObj).length) payload[ed] = edObj;
      });
    }
    return payload;
  }

  function wireEvents() {
    var sepToggle = document.getElementById('hmBriefSeparateToggle');
    var sepWrap = document.getElementById('hmBriefSeparateWrap');
    if (sepToggle && sepWrap) {
      sepToggle.addEventListener('change', function () {
        sepWrap.hidden = !sepToggle.checked;
      });
    }
    ['morning', 'evening'].forEach(function (ed) {
      var cap = ed === 'morning' ? 'Morning' : 'Evening';
      var secToggle = document.getElementById('hmBrief' + cap + 'SecToggle');
      var secList = document.getElementById('hmBrief' + cap + 'Sections');
      if (secToggle && secList) {
        secToggle.addEventListener('change', function () {
          state.editions[ed].customSections = secToggle.checked;
          secList.hidden = !secToggle.checked;
          if (secToggle.checked) {
            renderSectionList(secList, state.editions[ed]);
          }
        });
      }
    });

    var saveBtn = document.getElementById('hmBriefPrefsBtn');
    var statusEl = document.getElementById('hmBriefPrefsStatus');
    if (saveBtn && statusEl) {
      saveBtn.addEventListener('click', function () {
        var token = getToken();
        statusEl.className = 'setup-status is-visible';
        if (!token) {
          statusEl.classList.add('is-warn');
          statusEl.textContent = DE
            ? 'Öffnen Sie diese Seite über Ihren persönlichen Link aus der Willkommens-E-Mail, um Einstellungen zu speichern.'
            : 'Open this page from the personal link in your welcome email to save your brief settings.';
          return;
        }
        saveBtn.disabled = true;
        statusEl.classList.remove('is-warn');
        statusEl.textContent = DE ? 'Speichern …' : 'Saving…';

        fetch(API_BASE + '/api/my/preferences', {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ brief_prefs: buildPayload() })
        }).then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok, status: r.status, data: d }; });
        }).then(function (res) {
          saveBtn.disabled = false;
          if (res.ok && res.data && res.data.ok) {
            statusEl.classList.remove('is-warn');
            statusEl.textContent = DE
              ? 'Gespeichert. Ihr nächster Bericht nutzt diese Einstellungen.'
              : 'Saved. Your next brief will use these settings.';
            applyPrefsToUI(res.data);
          } else if (res.data && res.data.error === 'invalid_brief_prefs') {
            statusEl.classList.add('is-warn');
            statusEl.textContent = DE
              ? 'Eine dieser Einstellungen wird nicht unterstützt. Bitte wählen Sie aus den angebotenen Optionen.'
              : 'One of those choices is not supported. Please pick from the listed options.';
          } else {
            statusEl.classList.add('is-warn');
            statusEl.textContent = DE
              ? 'Die Berichtseinstellungen konnten nicht gespeichert werden. Bitte versuchen Sie es noch einmal.'
              : 'Those brief settings could not be saved. Please try again.';
          }
        }).catch(function () {
          saveBtn.disabled = false;
          statusEl.classList.add('is-warn');
          statusEl.textContent = DE
            ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.'
            : 'Not reachable right now. Please try again in a moment.';
        });
      });
    }
  }

  // Initialize with fallback catalog so controls are never empty
  applyPrefsToUI(null);
  wireEvents();

  // Exposed for account/konto pages after GET /api/my/preferences resolves
  window.hmRenderBriefPrefs = function (prefsData) {
    applyPrefsToUI(prefsData);
  };
})();
