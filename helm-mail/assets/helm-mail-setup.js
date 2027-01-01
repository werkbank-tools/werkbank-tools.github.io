(function () {
  var STORAGE_KEY = 'hm_setup_prefs_v2';
  var API_BASE = 'https://api.helm.cool';
  var TOKEN_KEY = 'hm_setup_session_token';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function escapeHtml(t) {
    return String(t || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function initSetupToken() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var urlTok = (params.get('token') || '').trim();
      if (urlTok) {
        sessionStorage.setItem(TOKEN_KEY, urlTok);
        params.delete('token');
        var cleanSearch = params.toString();
        var cleanUrl = window.location.pathname + (cleanSearch ? '?' + cleanSearch : '') + window.location.hash;
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title, cleanUrl);
        }
        return urlTok;
      }
      return (sessionStorage.getItem(TOKEN_KEY) || '').trim();
    } catch (e) {
      return '';
    }
  }

  var setupToken = initSetupToken();

  function callVaultApi(method, path, bodyObj) {
    if (!setupToken || typeof fetch !== 'function') {
      return Promise.reject(new Error('no_live_session'));
    }
    var opts = {
      method: method,
      headers: {
        'Authorization': 'Bearer ' + setupToken
      }
    };
    if (bodyObj !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(bodyObj);
    }
    return fetch(API_BASE + path, opts).then(function (resp) {
      return resp.json().then(function (data) {
        return { status: resp.status, ok: resp.ok, data: data };
      });
    });
  }

  function withTimeout(promise, ms) {
    // A hung request must never look like a dead button: race every
    // long call against a clock and let the caller answer in words.
    return Promise.race([
      promise,
      new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error('timeout')); }, ms);
      })
    ]);
  }

  function loadPrefs() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      mainBrain: 'claude',
      backupProviders: ['gemini'],
      autoBackup: true,
      routingEmail: ''
    };
  }

  function savePrefs(patch) {
    var cur = loadPrefs();
    Object.keys(patch).forEach(function (k) {
      cur[k] = patch[k];
    });
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    } catch (e) {}
    return cur;
  }

  function brainLabel(id) {
    if (id === 'gemini') return 'Gemini';
    if (id === 'grok') return 'Grok';
    return 'Claude';
  }

  function otherBrain(id) {
    return id === 'gemini' ? 'claude' : 'gemini';
  }

  function keyHint(id) {
    return id === 'gemini' ? 'AIza' : 'sk-ant-';
  }

  var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
  var prefs = loadPrefs();

  // Live verification state hydrated from /api/keys/status
  var mainKeyVerified = false;
  var backupTestFailed = false;

  var keysStatusPromise = setupToken
    ? callVaultApi('GET', '/api/keys/status').then(function (res) {
        if (res.ok && res.data && res.data.ok) {
          var keys = Array.isArray(res.data.keys) ? res.data.keys : [];
          mainKeyVerified = keys.some(function (k) {
            return Number(k.priority) === 0 && k.last_test_ok === true;
          });
          var patch = { autoBackup: !!res.data.auto_backup };
          if (res.data.main_provider === 'claude' || res.data.main_provider === 'gemini') {
            patch.mainBrain = res.data.main_provider;
          }
          savePrefs(patch);
          return res.data;
        }
        return null;
      }).catch(function () { return null; })
    : Promise.resolve(null);

  var setupStatusPromise = setupToken
    ? callVaultApi('GET', '/api/setup/status').then(function (res) {
        if (res.ok && res.data && res.data.ok) {
          if (res.data.routing_email) {
            savePrefs({ routingEmail: res.data.routing_email });
          }
          return res.data;
        }
        return null;
      }).catch(function () { return null; })
    : Promise.resolve(null);

  // Step 2: Choose main brain — the kept choice shows as the gold
  // (primary) button, so going back never looks like starting over.
  document.querySelectorAll('[data-pick-brain]').forEach(function (btn) {
    if (btn.getAttribute('data-pick-brain') === prefs.mainBrain) {
      btn.classList.remove('btn-secondary');
      btn.classList.add('btn-primary');
      btn.setAttribute('aria-current', 'true');
    }
    btn.addEventListener('click', function () {
      var picked = btn.getAttribute('data-pick-brain');
      if (picked === 'claude' || picked === 'gemini') {
        var nextBackup = otherBrain(picked);
        savePrefs({ mainBrain: picked, backupProviders: [nextBackup] });
      }
    });
  });

  var mainName = brainLabel(prefs.mainBrain);
  var backupId = otherBrain(prefs.mainBrain);
  var backupName = brainLabel(backupId);

  document.querySelectorAll('[data-main-brain]').forEach(function (el) {
    el.textContent = mainName;
  });
  document.querySelectorAll('[data-backup-brain]').forEach(function (el) {
    el.textContent = backupName;
  });

  // Step 3: Main key — real provider test + encrypted vault save; failing/unverified key BLOCKS Continue
  var mainKeyInput = document.getElementById('hmMainKey');
  var testKeyBtn = document.getElementById('hmTestKeyBtn');
  var keyStatus = document.getElementById('hmKeyStatus');
  var mainKeyContinue = document.getElementById('hmMainKeyContinue');
  if (mainKeyInput) {
    mainKeyInput.placeholder = keyHint(prefs.mainBrain) + '••••••••••••••••••••';
  }
  if (keyStatus && setupToken) {
    keysStatusPromise.then(function (st) {
      if (!st) return;
      var verifiedMain = (st.keys || []).find(function (k) {
        return Number(k.priority) === 0 && k.last_test_ok === true;
      });
      if (verifiedMain) {
        mainKeyVerified = true;
        keyStatus.className = 'setup-status is-visible';
        keyStatus.classList.remove('is-warn');
        keyStatus.textContent = lang === 'de'
          ? brainLabel(verifiedMain.provider) + '-Schlüssel ist bereits geprüft und verschlüsselt gespeichert (' + (verifiedMain.mask || '••••') + '). Sie können fortfahren.'
          : brainLabel(verifiedMain.provider) + ' key is already verified and saved encrypted (' + (verifiedMain.mask || '••••') + '). You can continue.';
      }
    });
  }
  if (testKeyBtn && mainKeyInput && keyStatus) {
    testKeyBtn.addEventListener('click', function () {
      var val = (mainKeyInput.value || '').trim();
      keyStatus.className = 'setup-status is-visible';
      if (!val) {
        mainKeyVerified = false;
        keyStatus.classList.add('is-warn');
        keyStatus.textContent = lang === 'de'
          ? 'Bitte fügen Sie zuerst Ihren ' + mainName + '-Schlüssel ein.'
          : 'Please paste your ' + mainName + ' key first.';
        return;
      }
      mainKeyInput.value = '';
      if (!setupToken) {
        mainKeyVerified = false;
        keyStatus.classList.add('is-warn');
        keyStatus.textContent = lang === 'de'
          ? 'Öffnen Sie Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail, um Ihren Schlüssel live zu prüfen und verschlüsselt zu speichern.'
          : 'Open the personal setup link from your welcome email to verify your key with a live check and save it encrypted.';
        return;
      }
      testKeyBtn.disabled = true;
      mainKeyVerified = false;
      keyStatus.classList.remove('is-warn');
      keyStatus.textContent = lang === 'de'
        ? 'Prüfe Ihren ' + mainName + '-Schlüssel mit einem echten Testaufruf …'
        : 'Testing your ' + mainName + ' key with a real provider check…';
      withTimeout(callVaultApi('POST', '/api/keys/test', { provider: prefs.mainBrain, api_key: val }), 20000)
        .then(function (res) {
          if (res.ok && res.data && res.data.ok) {
            return callVaultApi('POST', '/api/keys/save', {
              scope: 'primary',
              keys: [{ provider: prefs.mainBrain, api_key: val, label: 'Main', last_test_ok: true }],
              preferred_main_provider: prefs.mainBrain
            }).then(function (saveRes) {
              testKeyBtn.disabled = false;
              if (saveRes.ok && saveRes.data && saveRes.data.ok) {
                mainKeyVerified = true;
                keyStatus.classList.remove('is-warn');
                keyStatus.textContent = lang === 'de'
                  ? mainName + '-Schlüssel geprüft und verschlüsselt im Tresor gespeichert (' + (res.data.mask || '••••') + ').'
                  : mainName + ' key verified and saved encrypted in your vault (' + (res.data.mask || '••••') + ').';
              } else {
                mainKeyVerified = false;
                keyStatus.classList.add('is-warn');
                keyStatus.textContent = (saveRes.data && (saveRes.data.detail || saveRes.data.error)) || (lang === 'de'
                  ? 'Schlüssel geprüft, aber das Speichern im Tresor ist fehlgeschlagen — bitte versuchen Sie es erneut.'
                  : 'Key verified, but saving to your vault failed — please try again.');
              }
            });
          }
          testKeyBtn.disabled = false;
          mainKeyVerified = false;
          keyStatus.classList.add('is-warn');
          keyStatus.textContent = (res.data && res.data.detail) || (lang === 'de'
            ? 'Schlüsselprüfung fehlgeschlagen — bitte prüfen Sie den Schlüssel, bevor Sie fortfahren.'
            : 'Key check failed — please verify your key before continuing.');
        })
        .catch(function () {
          testKeyBtn.disabled = false;
          mainKeyVerified = false;
          keyStatus.classList.add('is-warn');
          keyStatus.textContent = lang === 'de'
            ? 'Die Prüfung hat zu lange gedauert oder der Tresor ist nicht erreichbar. Ihr Schlüssel wurde nicht gespeichert — bitte versuchen Sie es noch einmal.'
            : 'The check took too long, or the vault is not reachable. Your key was not saved — please try again.';
        });
    });
  }
  if (mainKeyContinue && keyStatus) {
    // 2027-01-01: look unavailable until the key is verified. The click handler below still explains why.
    var showContinueState = function () {
      mainKeyContinue.setAttribute('aria-disabled', mainKeyVerified ? 'false' : 'true');
      mainKeyContinue.style.opacity = mainKeyVerified ? '' : '0.5';
    };
    showContinueState();
    new MutationObserver(showContinueState).observe(keyStatus, { childList: true, attributes: true, characterData: true, subtree: true });
    keysStatusPromise.then(showContinueState, showContinueState);
    mainKeyContinue.addEventListener('click', function (ev) {
      if (!mainKeyVerified) {
        ev.preventDefault();
        keyStatus.className = 'setup-status is-visible is-warn';
        keyStatus.textContent = !setupToken
          ? (lang === 'de'
            ? 'Öffnen Sie Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail und prüfen Sie Ihren Schlüssel, bevor Sie fortfahren.'
            : 'Open the personal setup link from your welcome email and verify your key before continuing.')
          : (lang === 'de'
            ? 'Bitte prüfen und speichern Sie zuerst Ihren Haupt-Schlüssel, bevor Sie zu Schritt 4 weitergehen.'
            : 'Verify and save your main key before continuing to Step 4.');
      }
    });
  }

  // Step 4: Multi-backup failover chain — real provider test per backup key; failing backup key BLOCKS Continue
  var backupListEl = document.getElementById('hmBackupList');
  var addBackupBtn = document.getElementById('hmAddBackupBtn');
  var checkBackupsBtn = document.getElementById('hmBackupKeyBtn');
  var backupStatus = document.getElementById('hmBackupStatus');
  var chainPreview = document.getElementById('hmChainPreview');
  var skipBackupLink = document.getElementById('hmSkipBackup');
  var autoToggle = document.getElementById('hmAutoBackupToggle');
  var step4Continue = document.getElementById('hmBackupContinue');

  if (backupListEl) {
    var rows = (Array.isArray(prefs.backupProviders) && prefs.backupProviders.length > 0)
      ? prefs.backupProviders.slice()
      : [backupId];

    function syncChainSummary() {
      savePrefs({ backupProviders: rows.slice() });
      if (!chainPreview) return;
      if (rows.length === 0) {
        chainPreview.textContent = lang === 'de'
          ? 'Keine Reserve-Schlüssel in der Liste — Sie können unten beliebig viele hinzufügen.'
          : 'No backup keys queued — add as many as you want below.';
        return;
      }
      var parts = rows.map(function (prov, idx) {
        return (lang === 'de' ? 'Reserve #' : 'Backup #') + (idx + 1) + ': ' + brainLabel(prov);
      });
      chainPreview.textContent = parts.join(' → ');
    }

    function renderBackupRows() {
      backupListEl.innerHTML = '';
      rows.forEach(function (prov, idx) {
        var item = document.createElement('div');
        item.className = 'setup-backup-item';

        var head = document.createElement('div');
        head.className = 'setup-backup-head';

        var rank = document.createElement('span');
        rank.className = 'setup-backup-rank';
        rank.textContent = (lang === 'de' ? 'Reserve #' : 'Backup #') + (idx + 1);

        var controls = document.createElement('div');
        controls.className = 'setup-backup-controls';

        var sel = document.createElement('select');
        sel.className = 'setup-select';
        sel.setAttribute('aria-label', (lang === 'de' ? 'Anbieter für Reserve #' : 'Provider for Backup #') + (idx + 1));
        ['gemini', 'claude'].forEach(function (optId) {
          var opt = document.createElement('option');
          opt.value = optId;
          opt.textContent = brainLabel(optId);
          if (optId === prov) opt.selected = true;
          sel.appendChild(opt);
        });

        var input = document.createElement('input');
        input.type = 'password';
        input.className = 'setup-input';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.setAttribute('data-backup-key-input', String(idx));
        input.placeholder = keyHint(prov) + '••••••••••••••••••••';
        input.addEventListener('input', function () {
          backupTestFailed = false;
        });

        sel.addEventListener('change', function () {
          rows[idx] = sel.value;
          input.placeholder = keyHint(sel.value) + '••••••••••••••••••••';
          syncChainSummary();
        });

        controls.appendChild(sel);

        if (rows.length > 1) {
          var rem = document.createElement('button');
          rem.type = 'button';
          rem.className = 'setup-remove-btn';
          rem.textContent = lang === 'de' ? 'Entfernen' : 'Remove';
          rem.addEventListener('click', function () {
            rows.splice(idx, 1);
            backupTestFailed = false;
            renderBackupRows();
          });
          controls.appendChild(rem);
        }

        head.appendChild(rank);
        head.appendChild(controls);
        item.appendChild(head);
        item.appendChild(input);
        backupListEl.appendChild(item);
      });
      syncChainSummary();
    }

    renderBackupRows();

    if (addBackupBtn) {
      addBackupBtn.addEventListener('click', function () {
        var nextProv = rows.length % 2 === 0 ? backupId : prefs.mainBrain;
        rows.push(nextProv);
        renderBackupRows();
      });
    }

    if (checkBackupsBtn && backupStatus) {
      checkBackupsBtn.addEventListener('click', function () {
        var inputs = backupListEl.querySelectorAll('[data-backup-key-input]');
        var liveKeys = [];
        inputs.forEach(function (inp, idx) {
          var val = (inp.value || '').trim();
          if (!val) return;
          var prov = rows[idx] || 'gemini';
          liveKeys.push({ provider: prov, api_key: val, label: 'Backup #' + (idx + 1), idx: idx });
        });
        backupStatus.className = 'setup-status is-visible';
        if (liveKeys.length === 0) {
          backupStatus.classList.add('is-warn');
          backupStatus.textContent = lang === 'de'
            ? 'Fügen Sie mindestens einen Reserve-Schlüssel ein — oder nutzen Sie unten „Erstmal überspringen“.'
            : 'Paste at least one backup key first — or use "Skip for now" below.';
          return;
        }
        if (!setupToken) {
          backupTestFailed = true;
          backupStatus.classList.add('is-warn');
          backupStatus.textContent = lang === 'de'
            ? 'Öffnen Sie Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail, um Reserve-Schlüssel live zu prüfen und verschlüsselt zu speichern.'
            : 'Open the personal setup link from your welcome email to verify and save backup keys encrypted.';
          return;
        }
        inputs.forEach(function (inp) { inp.value = ''; });
        checkBackupsBtn.disabled = true;
        backupTestFailed = true;
        backupStatus.classList.remove('is-warn');
        backupStatus.textContent = lang === 'de'
          ? 'Prüfe ' + liveKeys.length + ' Reserve-Schlüssel mit echten Testaufrufen …'
          : 'Testing ' + liveKeys.length + ' backup key(s) with real provider checks…';

        Promise.all(liveKeys.map(function (entry) {
          return callVaultApi('POST', '/api/keys/test', { provider: entry.provider, api_key: entry.api_key })
            .then(function (r) { return { entry: entry, res: r }; });
        })).then(function (results) {
          var failed = results.filter(function (x) { return !(x.res.ok && x.res.data && x.res.data.ok); });
          if (failed.length > 0) {
            checkBackupsBtn.disabled = false;
            backupTestFailed = true;
            var first = failed[0];
            var reason = (first.res.data && first.res.data.detail) || (lang === 'de' ? 'Prüfung fehlgeschlagen.' : 'Verification failed.');
            backupStatus.classList.add('is-warn');
            backupStatus.textContent = lang === 'de'
              ? first.entry.label + ' (' + brainLabel(first.entry.provider) + ') fehlgeschlagen: ' + reason + ' Kein Schlüssel wurde gespeichert.'
              : first.entry.label + ' (' + brainLabel(first.entry.provider) + ') failed: ' + reason + ' Nothing was saved.';
            return;
          }
          var curPrefs = loadPrefs();
          var verifiedPayload = {
            scope: 'backups',
            keys: liveKeys.map(function (e) {
              return { provider: e.provider, api_key: e.api_key, label: e.label, last_test_ok: true };
            }),
            auto_backup: !!curPrefs.autoBackup
          };
          return callVaultApi('POST', '/api/keys/save', verifiedPayload).then(function (saveRes) {
            checkBackupsBtn.disabled = false;
            if (saveRes.ok && saveRes.data && saveRes.data.ok) {
              backupTestFailed = false;
              backupStatus.classList.remove('is-warn');
              backupStatus.textContent = lang === 'de'
                ? liveKeys.length + ' Reserve-Schlüssel geprüft und verschlüsselt im Tresor gespeichert.'
                : liveKeys.length + ' backup key(s) verified and saved encrypted in your vault.';
            } else {
              backupTestFailed = true;
              backupStatus.classList.add('is-warn');
              backupStatus.textContent = (saveRes.data && saveRes.data.error) || (lang === 'de'
                ? 'Speichern im Tresor fehlgeschlagen — bitte versuchen Sie es erneut.'
                : 'Vault save failed — please try again.');
            }
          });
        }).catch(function () {
          checkBackupsBtn.disabled = false;
          backupTestFailed = true;
          backupStatus.classList.add('is-warn');
          backupStatus.textContent = lang === 'de'
            ? 'Der Schlüsseltresor ist gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.'
            : 'The key vault is not reachable right now. Please try again in a moment.';
        });
      });
    }
  }

  if (skipBackupLink) {
    skipBackupLink.addEventListener('click', function () {
      backupTestFailed = false;
      savePrefs({ backupProviders: [] });
    });
  }

  if (autoToggle) {
    function renderAutoToggle() {
      var cur = loadPrefs();
      autoToggle.setAttribute('aria-pressed', cur.autoBackup ? 'true' : 'false');
      autoToggle.textContent = lang === 'de'
        ? (cur.autoBackup ? 'Automatische Reserve: ein' : 'Automatische Reserve: aus')
        : (cur.autoBackup ? 'Auto-backup: on' : 'Auto-backup: off');
    }
    renderAutoToggle();
    autoToggle.addEventListener('click', function () {
      var cur = loadPrefs();
      savePrefs({ autoBackup: !cur.autoBackup });
      renderAutoToggle();
    });
  }

  if (step4Continue) {
    step4Continue.addEventListener('click', function (ev) {
      var hasUntestedInput = false;
      if (backupListEl) {
        backupListEl.querySelectorAll('[data-backup-key-input]').forEach(function (inp) {
          if ((inp.value || '').trim()) hasUntestedInput = true;
        });
      }
      if (backupTestFailed || hasUntestedInput) {
        ev.preventDefault();
        if (backupStatus) {
          backupStatus.className = 'setup-status is-visible is-warn';
          backupStatus.textContent = lang === 'de'
            ? 'Bitte prüfen Sie Ihren Reserve-Schlüssel zuerst erfolgreich — oder nutzen Sie „Erstmal überspringen“.'
            : 'Please verify your backup key first — or use "Skip for now" if you do not want a backup key.';
        }
        return;
      }
      if (setupToken) {
        var curPrefs = loadPrefs();
        var targetHref = step4Continue.getAttribute('href');
        if (targetHref) {
          ev.preventDefault();
          if (backupStatus) {
            backupStatus.className = 'setup-status is-visible';
            backupStatus.classList.remove('is-warn');
            backupStatus.textContent = lang === 'de'
              ? 'Speichere Ihre Reserve-Einstellung …'
              : 'Saving your backup setting…';
          }
          withTimeout(callVaultApi('POST', '/api/keys/save', {
            scope: 'settings',
            auto_backup: !!curPrefs.autoBackup
          }), 4000).catch(function () {}).finally(function () {
            window.location.href = targetHref;
          });
        }
      }
    });
  }

  // Step 5: Mail client clicks guide
  var showClicksBtn = document.getElementById('hmShowClicksBtn');
  var clicksGuide = document.getElementById('hmClicksGuide');
  if (showClicksBtn && clicksGuide) {
    showClicksBtn.addEventListener('click', function () {
      var isHidden = clicksGuide.hasAttribute('hidden');
      if (isHidden) {
        clicksGuide.removeAttribute('hidden');
        showClicksBtn.setAttribute('aria-expanded', 'true');
      } else {
        clicksGuide.setAttribute('hidden', '');
        showClicksBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  var tabs = document.querySelectorAll('[data-mail-tab]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-mail-tab');
      tabs.forEach(function (t) {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('[data-mail-panel]').forEach(function (panel) {
        panel.classList.toggle('active', panel.getAttribute('data-mail-panel') === target);
      });
    });
  });

  // Step 5: show the customer's real Helm address + manage additional inboxes (setup session only)
  var helmAddrEl = document.getElementById('hmHelmAddress');
  var helmAddrTag = document.getElementById('hmHelmAddressTag');
  var inboxList = document.getElementById('hmInboxList');
  function renderInboxes(d) {
    if (helmAddrEl && d && d.helm_address) {
      helmAddrEl.textContent = d.helm_address;
      if (helmAddrTag) helmAddrTag.textContent = lang === 'de' ? 'Ihre Postfachadresse' : 'Your inbox address';
    }
    if (inboxList && d) {
      var items = [];
      (d.connected_inboxes || []).forEach(function (a) {
        items.push('<li>' + escapeHtml(a) + (lang === 'de' ? ' \u2014 verbunden' : ' \u2014 connected') + '</li>');
      });
      (d.pending_inboxes || []).forEach(function (a) {
        items.push('<li>' + escapeHtml(a) + (lang === 'de' ? ' \u2014 wartet auf Best\u00e4tigung' : ' \u2014 waiting for confirmation') + '</li>');
      });
      inboxList.innerHTML = items.join('');
    }
  }
  if ((helmAddrEl || inboxList) && setupToken) {
    setupStatusPromise.then(function (d) {
      if (d) renderInboxes(d);
    });
  }
  var addInboxBtn = document.getElementById('hmAddInboxBtn');
  var extraInbox = document.getElementById('hmExtraInbox');
  var inboxStatus = document.getElementById('hmInboxStatus');
  if (addInboxBtn && extraInbox && inboxStatus) {
    addInboxBtn.addEventListener('click', function () {
      var addr = (extraInbox.value || '').trim();
      inboxStatus.className = 'setup-status is-visible';
      if (!EMAIL_RE.test(addr)) {
        inboxStatus.classList.add('is-warn');
        inboxStatus.textContent = lang === 'de' ? 'Bitte tragen Sie eine g\u00fcltige E-Mail-Adresse ein.' : 'Please enter a valid email address.';
        return;
      }
      if (!setupToken) {
        inboxStatus.classList.add('is-warn');
        inboxStatus.textContent = lang === 'de'
          ? '\u00d6ffnen Sie die Einrichtung \u00fcber den pers\u00f6nlichen Link in Ihrer Willkommens-E-Mail. Danach k\u00f6nnen Sie hier weitere Postf\u00e4cher hinzuf\u00fcgen.'
          : 'Open setup from the personal link in your welcome email. Then you can add more inboxes here.';
        return;
      }
      callVaultApi('POST', '/api/setup/inboxes', { action: 'add', address: addr }).then(function (res) {
        var d = res.data || {};
        if (res.ok && d.ok) {
          renderInboxes(d);
          inboxStatus.classList.remove('is-warn');
          if (d.status === 'already_connected') {
            inboxStatus.textContent = lang === 'de' ? addr + ' ist bereits verbunden.' : addr + ' is already connected.';
          } else {
            inboxStatus.textContent = lang === 'de'
              ? 'Fast geschafft: Senden Sie von ' + addr + ' eine E-Mail mit dem Text \u201ePostfach best\u00e4tigen\u201c an ' + (d.helm_address || 'Ihre Helm-Adresse') + '. Richten Sie danach in ' + addr + ' die Weiterleitung an Ihre Helm-Adresse ein.'
              : 'Almost done: from ' + addr + ', send an email saying "confirm inbox" to ' + (d.helm_address || 'your Helm address') + '. Then set up forwarding in ' + addr + ' to your Helm address.';
          }
        } else {
          inboxStatus.classList.add('is-warn');
          inboxStatus.textContent = lang === 'de'
            ? 'Diese Adresse kann Ihrem Konto nicht hinzugef\u00fcgt werden. Bitte pr\u00fcfen Sie die Adresse.'
            : 'That address cannot be added to your account. Please check the address.';
        }
      }).catch(function () {
        inboxStatus.classList.add('is-warn');
        inboxStatus.textContent = lang === 'de' ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.' : 'Not reachable right now. Please try again in a moment.';
      });
    });
  }

  // Step 6: Routing address — strict email validation + server-side save; invalid or unowned BLOCKS Continue
  var routingInput = document.getElementById('hmRoutingEmail');
  var routingNext = document.getElementById('hmRoutingNext');
  var routingStatus = document.getElementById('hmRoutingStatus');
  if (routingInput && prefs.routingEmail) {
    routingInput.value = prefs.routingEmail;
  }
  if (routingInput && setupToken) {
    setupStatusPromise.then(function (d) {
      if (d && d.routing_email && !routingInput.value) {
        routingInput.value = d.routing_email;
      }
    });
  }
  if (routingNext && routingInput) {
    routingNext.addEventListener('click', function (ev) {
      ev.preventDefault();
      var v = (routingInput.value || '').trim();
      var targetHref = routingNext.getAttribute('href') || '../test/';
      if (routingStatus) {
        routingStatus.className = 'setup-status is-visible';
      }
      if (!v || !EMAIL_RE.test(v)) {
        if (routingStatus) {
          routingStatus.classList.add('is-warn');
          routingStatus.textContent = lang === 'de'
            ? 'Bitte geben Sie eine g\u00fcltige E-Mail-Adresse ein, bevor Sie fortfahren.'
            : 'Please enter a valid email address before continuing.';
        }
        routingInput.focus();
        return;
      }
      if (!setupToken) {
        if (routingStatus) {
          routingStatus.classList.add('is-warn');
          routingStatus.textContent = lang === 'de'
            ? '\u00d6ffnen Sie Ihren pers\u00f6nlichen Einrichtungslink aus der Willkommens-E-Mail, um Ihre Zieladresse zu speichern.'
            : 'Open the personal setup link from your welcome email to save your routing address.';
        }
        return;
      }
      if (routingStatus) {
        routingStatus.classList.remove('is-warn');
        routingStatus.textContent = lang === 'de' ? 'Speichere Zieladresse …' : 'Saving routing address…';
      }
      callVaultApi('POST', '/api/setup/routing', { routing_email: v }).then(function (res) {
        var d = res.data || {};
        if (res.ok && d.ok) {
          savePrefs({ routingEmail: d.routing_email || v });
          window.location.href = targetHref;
          return;
        }
        if (routingStatus) {
          routingStatus.classList.add('is-warn');
          if (d.error === 'routing_must_be_your_own_inbox') {
            routingStatus.textContent = lang === 'de'
              ? 'Die Zieladresse muss eines Ihrer verbundenen Postf\u00e4cher aus Schritt 5 sein.'
              : 'The routing address must be one of your connected inboxes from Step 5.';
          } else {
            routingStatus.textContent = lang === 'de'
              ? 'Zieladresse konnte nicht gespeichert werden. Bitte pr\u00fcfen Sie die Eingabe.'
              : 'Could not save routing address. Please check the address and try again.';
          }
        }
      }).catch(function () {
        if (routingStatus) {
          routingStatus.classList.add('is-warn');
          routingStatus.textContent = lang === 'de'
            ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.'
            : 'Not reachable right now. Please try again in a moment.';
        }
      });
    });
  }


  // Step 6: Inbox type (Business/Personal) + minimalist mode — GET /api/setup/status, POST /api/setup/preferences
  var inboxTypeSel = document.getElementById('hmInboxType');
  var minimalistBox = document.getElementById('hmMinimalistMode');
  var inboxPrefsBtn = document.getElementById('hmInboxPrefsBtn');
  var inboxPrefsStatus = document.getElementById('hmInboxPrefsStatus');
  var links = [
    { key: 'site_url', input: document.getElementById('hmSiteUrl'), error: document.getElementById('hmSiteUrlError'), available: false },
    { key: 'archive_url', input: document.getElementById('hmArchiveUrl'), error: document.getElementById('hmArchiveUrlError'), available: false }
  ];
  links.forEach(function (link) {
    if (link.input) link.input.addEventListener('input', function () { link.available = true; link.edited = true; });
  });
  function applyLinks(d, initial) {
    links.forEach(function (link) {
      if (link.input && typeof d[link.key] === 'string') {
        if (!(initial && link.edited)) link.input.value = d[link.key];
        if (!initial) link.edited = false;
        link.available = true;
      }
    });
  }
  function addLinks(body) {
    links.forEach(function (link) {
      if (link.error) { link.error.className = 'setup-status'; link.error.textContent = ''; }
      if (link.input) {
        link.input.removeAttribute('aria-invalid');
        // Do not overwrite saved links if the initial settings have not loaded.
        if (link.available) body[link.key] = link.input.value.trim();
      }
    });
  }
  function showLinkError(res) {
    var d = res.data || {};
    if (res.status !== 400) return false;
    var de = lang === 'de';
    var message = de ? 'Bitte geben Sie eine Webadresse ein, die mit https:// beginnt, oder lassen Sie dieses Feld leer.' : 'Please enter a web address starting with https://, or leave this field empty.';
    var target = null;
    links.forEach(function (link) {
      if (d.error === link.key + '_invalid') target = link;
    });
    if (!target) return false;
    if (target.error) {
      target.error.className = 'setup-status is-visible is-warn';
      target.error.style.marginTop = '8px';
      target.error.textContent = message;
    }
    if (target.input) {
      target.input.setAttribute('aria-invalid', 'true');
      target.input.focus();
    }
    return true;
  }
  function applyInboxPrefs(d, initial) {
    if (!d) return;
    applyLinks(d, initial === true);
    if (inboxTypeSel && (d.inbox_type === 'business' || d.inbox_type === 'personal')) inboxTypeSel.value = d.inbox_type;
    if (minimalistBox && typeof d.minimalist_mode === 'boolean') minimalistBox.checked = d.minimalist_mode;
  }
  function inboxPrefsMsg(kind) {
    var de = lang === 'de';
    if (kind === 'saving') return de ? 'Speichere Einstellungen \u2026' : 'Saving preferences\u2026';
    if (kind === 'saved') return de ? 'Gespeichert.' : 'Saved.';
    if (kind === 'notoken') return de ? '\u00d6ffnen Sie Ihren pers\u00f6nlichen Einrichtungslink aus der Willkommens-E-Mail, um Ihre Einstellungen zu speichern.' : 'Open the personal setup link from your welcome email to save your preferences.';
    if (kind === 'offline') return de ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.' : 'Not reachable right now. Please try again in a moment.';
    return de ? 'Die Einstellungen konnten nicht gespeichert werden. Bitte versuchen Sie es noch einmal.' : 'Those preferences could not be saved. Please try again.';
  }
  function saveInboxPrefs() {
    if (!inboxTypeSel || !minimalistBox) return Promise.resolve(true);
    if (inboxPrefsStatus) { inboxPrefsStatus.className = 'setup-status is-visible'; inboxPrefsStatus.classList.remove('is-warn'); }
    if (!setupToken) {
      if (inboxPrefsStatus) { inboxPrefsStatus.classList.add('is-warn'); inboxPrefsStatus.textContent = inboxPrefsMsg('notoken'); }
      return Promise.resolve(false);
    }
    if (inboxPrefsStatus) inboxPrefsStatus.textContent = inboxPrefsMsg('saving');
    var body = {
      inbox_type: inboxTypeSel.value === 'business' ? 'business' : 'personal',
      minimalist_mode: Boolean(minimalistBox.checked)
    };
    addLinks(body);
    return callVaultApi('POST', '/api/setup/preferences', body).then(function (res) {
      var d = res.data || {};
      if (res.ok && d.ok) {
        applyInboxPrefs(d);
        if (inboxPrefsStatus) inboxPrefsStatus.textContent = inboxPrefsMsg('saved');
        return true;
      }
      if (showLinkError(res)) {
        if (inboxPrefsStatus) { inboxPrefsStatus.className = 'setup-status'; inboxPrefsStatus.textContent = ''; }
        return false;
      }
      if (res.status === 400) {
        if (inboxPrefsStatus) { inboxPrefsStatus.classList.add('is-warn'); inboxPrefsStatus.textContent = lang === 'de' ? 'Bitte \u00fcberpr\u00fcfen Sie Ihre Eingaben und versuchen Sie es noch einmal.' : 'Please check your entries and try again.'; }
        return false;
      }
      if (inboxPrefsStatus) { inboxPrefsStatus.classList.add('is-warn'); inboxPrefsStatus.textContent = inboxPrefsMsg('fail'); }
      return false;
    }).catch(function () {
      if (inboxPrefsStatus) { inboxPrefsStatus.classList.add('is-warn'); inboxPrefsStatus.textContent = inboxPrefsMsg('offline'); }
      return false;
    });
  }
  if (inboxTypeSel && minimalistBox) {
    if (setupToken) setupStatusPromise.then(function (d) { applyInboxPrefs(d, true); });
    if (inboxPrefsBtn) inboxPrefsBtn.addEventListener('click', function () { saveInboxPrefs(); });
    if (routingNext) {
      routingNext.addEventListener('click', function (ev) {
        if (routingNext.getAttribute('data-hm-prefs-saved') === '1') {
          routingNext.removeAttribute('data-hm-prefs-saved');
          return;
        }
        if (!setupToken) return;
        var v = routingInput ? (routingInput.value || '').trim() : '';
        if (!v || !EMAIL_RE.test(v)) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        saveInboxPrefs().then(function (ok) {
          if (!ok) return;
          routingNext.setAttribute('data-hm-prefs-saved', '1');
          routingNext.click();
        });
      }, true);
    }
  }

  // Step 7: Test round resend notice + routing address display
  var routingDisplay = document.getElementById('hmRoutingDisplay');
  if (routingDisplay && prefs.routingEmail) {
    routingDisplay.textContent = prefs.routingEmail;
  }
  if (routingDisplay && setupToken) {
    setupStatusPromise.then(function (d) {
      if (d && d.routing_email) routingDisplay.textContent = d.routing_email;
    });
  }
  var routingDisplayInline = document.getElementById('hmRoutingDisplayInline');
  if (routingDisplayInline) {
    setupStatusPromise.then(function (d) {
      if (d && d.routing_email) routingDisplayInline.textContent = d.routing_email;
    });
  }
  var confirmCard = document.getElementById('hmTestConfirmCard');
  var confirmDesignedBtn = document.getElementById('hmConfirmDesignedBtn');
  var confirmPlainBtn = document.getElementById('hmConfirmPlainBtn');
  var confirmStatus = document.getElementById('hmConfirmStatus');
  var plainFixCard = document.getElementById('hmTestPlainFix');

  function applySetupTestState(stTest) {
    if (!stTest) return;
    if (stTest.looks_designed === true && confirmStatus) {
      confirmStatus.className = 'setup-status is-visible';
      confirmStatus.textContent = lang === 'de'
        ? 'Best\u00e4tigt \u2014 Ihr Muster-Morgenbericht ist gestaltet angekommen.'
        : 'Confirmed \u2014 your sample brief arrived designed.';
    } else if (stTest.flagged_plain === true || stTest.looks_designed === false) {
      if (plainFixCard) plainFixCard.hidden = false;
      if (confirmStatus) {
        confirmStatus.className = 'setup-status is-visible is-warn';
        confirmStatus.textContent = lang === 'de'
          ? 'Als einfacher Text gemeldet \u2014 pr\u00fcfen Sie die L\u00f6sungen unten.'
          : 'Flagged as plain text \u2014 check the steps below.';
      }
    }
  }

  if (confirmCard) {
    setupStatusPromise.then(function (d) {
      if (d && d.setup_test) applySetupTestState(d.setup_test);
    });
  }

  function submitTestConfirm(looksDesigned) {
    if (!looksDesigned && plainFixCard) plainFixCard.hidden = false;
    if (!confirmStatus) return;
    confirmStatus.className = 'setup-status is-visible';
    if (!setupToken) {
      confirmStatus.classList.add('is-warn');
      confirmStatus.textContent = looksDesigned
        ? (lang === 'de'
            ? '\u00d6ffnen Sie die Einrichtung \u00fcber Ihren pers\u00f6nlichen Link, damit Helm diese Best\u00e4tigung speichern kann.'
            : 'Open setup from your personal link so Helm can save this confirmation.')
        : (lang === 'de'
            ? 'Pr\u00fcfen Sie die Schritte unten, um die Gestaltung einzuschalten.'
            : 'Check the steps below to restore the designed view.');
      return;
    }
    if (confirmDesignedBtn) confirmDesignedBtn.disabled = true;
    if (confirmPlainBtn) confirmPlainBtn.disabled = true;
    confirmStatus.classList.remove('is-warn');
    confirmStatus.textContent = lang === 'de' ? 'Speichern \u2026' : 'Saving\u2026';
    callVaultApi('POST', '/api/setup/test-brief/confirm', { looks_designed: Boolean(looksDesigned) }).then(function (res) {
      if (confirmDesignedBtn) confirmDesignedBtn.disabled = false;
      if (confirmPlainBtn) confirmPlainBtn.disabled = false;
      var d = res.data || {};
      if (res.ok && d.ok) {
        if (looksDesigned) {
          if (plainFixCard) plainFixCard.hidden = true;
          confirmStatus.classList.remove('is-warn');
          confirmStatus.textContent = lang === 'de'
            ? 'Best\u00e4tigt \u2014 Ihr Muster-Morgenbericht ist gestaltet angekommen.'
            : 'Confirmed \u2014 your sample brief arrived designed.';
        } else {
          if (plainFixCard) plainFixCard.hidden = false;
          confirmStatus.classList.add('is-warn');
          confirmStatus.textContent = lang === 'de'
            ? 'Vermerkt. Pr\u00fcfen Sie die Schritte unten und senden Sie danach gern einen neuen Muster-Morgenbericht.'
            : 'Noted. Check the steps below, then feel free to send a fresh sample brief.';
        }
      } else {
        confirmStatus.classList.add('is-warn');
        confirmStatus.textContent = lang === 'de'
          ? 'Konnte gerade nicht gespeichert werden. Bitte versuchen Sie es noch einmal.'
          : 'Could not save right now. Please try again.';
      }
    }).catch(function () {
      if (confirmDesignedBtn) confirmDesignedBtn.disabled = false;
      if (confirmPlainBtn) confirmPlainBtn.disabled = false;
      confirmStatus.classList.add('is-warn');
      confirmStatus.textContent = lang === 'de'
        ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.'
        : 'Not reachable right now. Please try again in a moment.';
    });
  }

  if (confirmDesignedBtn) {
    confirmDesignedBtn.addEventListener('click', function () { submitTestConfirm(true); });
  }
  if (confirmPlainBtn) {
    confirmPlainBtn.addEventListener('click', function () { submitTestConfirm(false); });
  }

  var resendBtn = document.getElementById('hmResendTestBtn');
  var resendStatus = document.getElementById('hmResendStatus');
  if (resendBtn && resendStatus) {
    resendBtn.addEventListener('click', function () {
      resendStatus.className = 'setup-status is-visible';
      if (!setupToken) {
        resendStatus.classList.add('is-warn');
        resendStatus.textContent = lang === 'de'
          ? '\u00d6ffnen Sie die Einrichtung \u00fcber den pers\u00f6nlichen Link in Ihrer Willkommens-E-Mail, damit Helm den Muster-Morgenbericht senden kann. Pr\u00fcfen Sie au\u00dferdem die Punkte unten.'
          : 'Open setup from the personal link in your welcome email so Helm can send the sample brief. Also check the points below.';
        return;
      }
      resendBtn.disabled = true;
      resendStatus.textContent = lang === 'de' ? 'Helm sendet Ihren Muster-Morgenbericht\u2026' : 'Helm is sending your sample brief\u2026';
      callVaultApi('POST', '/api/setup/test-mail', {}).then(function (res) {
        resendBtn.disabled = false;
        var d = res.data || {};
        if (res.ok && d.ok && d.dry_run) {
          resendStatus.classList.add('is-warn');
          resendStatus.textContent = lang === 'de'
            ? 'Der Muster-Morgenbericht wurde vorbereitet, aber der Versand ist gerade im Testmodus. Pr\u00fcfen Sie die Punkte unten.'
            : 'The sample brief was prepared, but sending is currently in test mode. Check the points below.';
        } else if (res.ok && d.ok) {
          resendStatus.classList.remove('is-warn');
          resendStatus.textContent = lang === 'de'
            ? 'Ein gestalteter Muster-Morgenbericht wurde an ' + (d.to || 'Ihre Zieladresse') + ' gesendet. \u00d6ffnen Sie ihn und best\u00e4tigen Sie unten, ob er gestaltet aussieht.'
            : 'A designed sample brief was sent to ' + (d.to || 'your routing address') + '. Open it and confirm below whether it looks designed.';
          if (confirmCard) confirmCard.hidden = false;
        } else {
          resendStatus.classList.add('is-warn');
          resendStatus.textContent = lang === 'de'
            ? 'Der Muster-Morgenbericht konnte nicht gesendet werden' + (d.error === 'routing_must_be_your_own_inbox' ? ': Die Zieladresse muss eines Ihrer verbundenen Postf\u00e4cher sein.' : '. Pr\u00fcfen Sie die Punkte unten.')
            : 'The sample brief could not be sent' + (d.error === 'routing_must_be_your_own_inbox' ? ': the routing address has to be one of your connected inboxes.' : '. Check the points below.');
        }
      }).catch(function () {
        resendBtn.disabled = false;
        resendStatus.classList.add('is-warn');
        resendStatus.textContent = lang === 'de' ? 'Gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.' : 'Not reachable right now. Please try again in a moment.';
      });
    });
  }

  // Step 7: Finish gate — with a personal link, Helm checks what is
  // actually proven (key verified + inbox connected) before the done
  // page may say "set up". Blocked means words, never silence.
  var finishBtn = document.getElementById('hmFinishBtn');
  var finishStatus = document.getElementById('hmFinishStatus');
  var finishWarned = false;
  if (finishBtn) {
    finishBtn.addEventListener('click', function (ev) {
      if (!setupToken || finishWarned) return;
      ev.preventDefault();
      var targetHref = finishBtn.getAttribute('href');
      Promise.all([keysStatusPromise, setupStatusPromise]).then(function (pair) {
        var kst = pair[0];
        var sst = pair[1];
        if (!kst && !sst) {
          // Verification itself is unreachable: say so, and let the
          // customer through on a second click — the done page will
          // show only what is proven.
          finishWarned = true;
          if (finishStatus) {
            finishStatus.className = 'setup-status is-visible is-warn';
            finishStatus.textContent = lang === 'de'
              ? 'Helm konnte Ihren Stand gerade nicht prüfen. Tippen Sie erneut auf „Abschließen“, um fortzufahren — die letzte Seite zeigt dann nur, was wirklich bestätigt ist.'
              : 'Helm could not verify your status just now. Tap finish again to continue anyway — the last page will show only what is actually proven.';
          }
          return;
        }
        var keys = kst && Array.isArray(kst.keys) ? kst.keys : [];
        var mainOk = keys.some(function (k) { return Number(k.priority) === 0 && k.last_test_ok === true; });
        var connected = sst && Array.isArray(sst.connected_inboxes) ? sst.connected_inboxes : [];
        var missing = [];
        if (!mainOk) missing.push(lang === 'de' ? 'Haupt-Schlüssel (Schritt 3)' : 'main key (Step 3)');
        if (!connected.length) missing.push(lang === 'de' ? 'verbundenes Postfach (Schritt 5)' : 'connected inbox (Step 5)');
        if (missing.length) {
          if (finishStatus) {
            finishStatus.className = 'setup-status is-visible is-warn';
            finishStatus.textContent = lang === 'de'
              ? 'Noch nicht bewiesen: ' + missing.join(' und ') + '. Die Test-Mail kann so noch nicht ankommen — gehen Sie zu dem Schritt zurück und holen Sie es nach, oder tippen Sie erneut, um trotzdem abzuschließen.'
              : 'Not proven yet: ' + missing.join(' and ') + '. The test mail cannot arrive like this — go back to that step and finish it, or tap again to finish anyway.';
          }
          finishWarned = true;
          return;
        }
        window.location.href = targetHref;
      });
    });
  }

  // Step 8: Done summary — ONLY true server-verified statements, NO SMS promise
  var summaryBrains = document.getElementById('hmDoneBrains');
  var summaryMail = document.getElementById('hmDoneMail');
  var doneLead = document.getElementById('hmDoneLead');
  var summarySchedule = document.getElementById('hmDoneSchedule');
  if (summaryBrains && setupToken) {
    Promise.all([keysStatusPromise, setupStatusPromise]).then(function (pair) {
      var kst = pair[0];
      var sst = pair[1];
      var doneH1 = document.getElementById('hmDoneH1');
      if (doneH1 && kst && sst) {
        var _keys0 = Array.isArray(kst.keys) ? kst.keys : [];
        var _main0 = _keys0.some(function (k) { return Number(k.priority) === 0 && k.last_test_ok === true; });
        var _conn0 = Array.isArray(sst.connected_inboxes) ? sst.connected_inboxes : [];
        if (_main0 && _conn0.length) {
          doneH1.innerHTML = lang === 'de'
            ? 'Sie sind <span class="accent">eingerichtet.</span>'
            : 'You&rsquo;re <span class="accent">set up.</span>';
          document.title = lang === 'de'
            ? 'Helm Mail Einrichtung — Schritt 8 von 8: Eingerichtet | Werkbank'
            : 'Helm Mail setup — Step 8 of 8: You\'re set up | Werkbank';
        }
      }
      if (doneLead && (kst || sst)) {
        doneLead.textContent = lang === 'de'
          ? 'Dies ist Ihr aktueller, bestätigter Stand — jede Zeile ist jederzeit per E-Mail änderbar.'
          : 'This is your live, verified setup status — every line can be changed anytime by email.';
      }
      if (kst) {
        var keys = Array.isArray(kst.keys) ? kst.keys : [];
        var mainKey = keys.find(function (k) { return Number(k.priority) === 0 && k.last_test_ok === true; });
        var backups = keys.filter(function (k) { return Number(k.priority) >= 1 && k.last_test_ok === true; });
        if (lang === 'de') {
          var keyHtmlDe = mainKey
            ? '<strong>GEPRÜFT</strong> — ' + escapeHtml(brainLabel(mainKey.provider)) + ' (' + escapeHtml(mainKey.mask || '••••') + ')'
            : '<strong>Noch nicht geprüft</strong> — bitte in Schritt 3 einen Haupt-Schlüssel prüfen und speichern.';
          if (backups.length > 0) {
            keyHtmlDe += '<br>Reserve-Schlüssel geprüft: ' + backups.map(function (b) {
              return escapeHtml(brainLabel(b.provider)) + ' (' + escapeHtml(b.mask || '••••') + ')';
            }).join(' &rarr; ') + ' (' + (kst.auto_backup ? 'automatische Reserve ein' : 'automatische Reserve aus') + ').';
          }
          keyHtmlDe += '<br>Falls alle Schlüssel aufgebraucht sind: Hinweis im nächsten Morgenbericht.';
          summaryBrains.innerHTML = keyHtmlDe;
        } else {
          var keyHtmlEn = mainKey
            ? '<strong>VERIFIED</strong> — ' + escapeHtml(brainLabel(mainKey.provider)) + ' (' + escapeHtml(mainKey.mask || '••••') + ')'
            : '<strong>Not yet verified</strong> — return to Step 3 to verify and save your main key.';
          if (backups.length > 0) {
            keyHtmlEn += '<br>Verified backups: ' + backups.map(function (b) {
              return escapeHtml(brainLabel(b.provider)) + ' (' + escapeHtml(b.mask || '••••') + ')';
            }).join(' &rarr; ') + ' (' + (kst.auto_backup ? 'auto-backup on' : 'auto-backup off') + ').';
          }
          keyHtmlEn += '<br>If all keys run out: notice in your next brief.';
          summaryBrains.innerHTML = keyHtmlEn;
        }
      }
      if (summaryMail && sst) {
        var connected = Array.isArray(sst.connected_inboxes) ? sst.connected_inboxes : [];
        var pending = Array.isArray(sst.pending_inboxes) ? sst.pending_inboxes : [];
        var helmAddr = sst.helm_address || '';
        var routeAddr = sst.routing_email || '';
        if (summarySchedule && sst.morning_brief_time) {
          var mT = escapeHtml(sst.morning_brief_time);
          var eT = sst.evening_brief_time ? escapeHtml(sst.evening_brief_time) : '';
          if (lang === 'de') {
            summarySchedule.textContent = 'Morgenbericht: ' + mT + (eT ? ' \u00b7 Abendbericht: ' + eT : ' \u00b7 kein Abendbericht') + '.';
          } else {
            summarySchedule.textContent = 'Morning brief: ' + mT + (eT ? ' \u00b7 Evening brief: ' + eT : ' \u00b7 no evening brief') + '.';
          }
        }
        if (lang === 'de') {
          var mailHtmlDe = connected.length > 0
            ? '<strong>VERBUNDEN</strong> — ' + connected.map(escapeHtml).join(', ')
            : '<strong>Noch kein Postfach verbunden</strong>';
          if (helmAddr) mailHtmlDe += '<br>Helm-Adresse: <code>' + escapeHtml(helmAddr) + '</code>';
          if (routeAddr) mailHtmlDe += '<br>Zieladresse (Morgenbericht, Abendbericht &amp; Entwürfe): <strong>' + escapeHtml(routeAddr) + '</strong>';
          if (pending.length > 0) mailHtmlDe += '<br>Wartet auf Bestätigung: ' + pending.map(escapeHtml).join(', ');
          summaryMail.innerHTML = mailHtmlDe;
        } else {
          var mailHtmlEn = connected.length > 0
            ? '<strong>CONNECTED</strong> — ' + connected.map(escapeHtml).join(', ')
            : '<strong>Not yet connected</strong>';
          if (helmAddr) mailHtmlEn += '<br>Helm address: <code>' + escapeHtml(helmAddr) + '</code>';
          if (routeAddr) mailHtmlEn += '<br>Routing address (briefs &amp; drafts): <strong>' + escapeHtml(routeAddr) + '</strong>';
          if (pending.length > 0) mailHtmlEn += '<br>Waiting for confirmation: ' + pending.map(escapeHtml).join(', ');
          summaryMail.innerHTML = mailHtmlEn;
        }
      }
    });
  }
})();

