(function () {
  var STORAGE_KEY = 'hm_setup_prefs_v2';

  var API_BASE = 'https://api.helm.cool';
  var TOKEN_KEY = 'hm_setup_session_token';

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

  // Hydrate non-sensitive preferences from /api/keys/status when a live setup session exists
  if (setupToken) {
    callVaultApi('GET', '/api/keys/status').then(function (res) {
      if (res.ok && res.data && res.data.ok) {
        var patch = {
          autoBackup: !!res.data.auto_backup,
          smsAlertOn: !!res.data.sms_alert_enabled
        };
        if (res.data.main_provider === 'claude' || res.data.main_provider === 'gemini') {
          patch.mainBrain = res.data.main_provider;
        }
        savePrefs(patch);
      }
    }).catch(function () {});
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
      smsAlertOn: true,
      smsPhone: '',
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
    return id === 'gemini' ? 'Gemini' : 'Claude';
  }

  function otherBrain(id) {
    return id === 'gemini' ? 'claude' : 'gemini';
  }

  function keyHint(id) {
    return id === 'gemini' ? 'AIza' : 'sk-ant-';
  }

  var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
  var prefs = loadPrefs();

  // Step 2: Choose main brain
  document.querySelectorAll('[data-pick-brain]').forEach(function (btn) {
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

  // Step 3: Main key format check (local-only, never stored or sent)
  var mainKeyInput = document.getElementById('hmMainKey');
  var testKeyBtn = document.getElementById('hmTestKeyBtn');
  var keyStatus = document.getElementById('hmKeyStatus');
  if (mainKeyInput) {
    mainKeyInput.placeholder = keyHint(prefs.mainBrain) + '••••••••••••••••••••';
  }
  if (testKeyBtn && mainKeyInput && keyStatus) {
    testKeyBtn.addEventListener('click', function () {
      var val = (mainKeyInput.value || '').trim();
      var prefix = keyHint(prefs.mainBrain);
      keyStatus.className = 'setup-status is-visible';
      if (!val) {
        keyStatus.classList.add('is-warn');
        keyStatus.textContent = lang === 'de'
          ? 'Bitte fügen Sie zuerst Ihren ' + mainName + '-Schlüssel ein — oder klicken Sie unten auf Weiter, um den Ablauf anzusehen.'
          : 'Paste your ' + mainName + ' key first — or click Continue below to preview the rest of setup.';
        return;
      }
      mainKeyInput.value = '';
      if (setupToken) {
        keyStatus.textContent = lang === 'de'
          ? 'Prüfe Ihren ' + mainName + '-Schlüssel über den verschlüsselten Tresor …'
          : 'Testing your ' + mainName + ' key via the encrypted vault…';
        callVaultApi('POST', '/api/keys/test', { provider: prefs.mainBrain, api_key: val })
          .then(function (res) {
            if (res.ok && res.data && res.data.ok) {
              return callVaultApi('POST', '/api/keys/save', {
                scope: 'primary',
                keys: [{ provider: prefs.mainBrain, api_key: val, label: 'Main', last_test_ok: true }],
                preferred_main_provider: prefs.mainBrain
              }).then(function (saveRes) {
                if (saveRes.ok && saveRes.data && saveRes.data.ok) {
                  keyStatus.classList.remove('is-warn');
                  keyStatus.textContent = lang === 'de'
                    ? mainName + '-Schlüssel geprüft und verschlüsselt im Tresor gespeichert (' + (res.data.mask || '••••') + ').'
                    : mainName + ' key verified and saved encrypted in your vault (' + (res.data.mask || '••••') + ').';
                } else {
                  keyStatus.classList.add('is-warn');
                  keyStatus.textContent = (saveRes.data && (saveRes.data.detail || saveRes.data.error)) || (lang === 'de'
                    ? 'Schlüssel geprüft, aber das Speichern im Tresor ist fehlgeschlagen — bitte öffnen Sie Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail und versuchen Sie es erneut.'
                    : 'Key verified, but saving to your vault failed — please open the personal setup link from your welcome email and try again.');
                }
              });
            }
            keyStatus.classList.add('is-warn');
            keyStatus.textContent = (res.data && res.data.detail) || (lang === 'de'
              ? 'Schlüsselprüfung fehlgeschlagen — bitte prüfen Sie den Schlüssel.'
              : 'Key check failed — please double-check this key.');
          })
          .catch(function () {
            if (val.indexOf(prefix) === 0 && val.length >= 16) {
              keyStatus.classList.remove('is-warn');
              keyStatus.textContent = lang === 'de'
                ? 'Format passt zu ' + mainName + '. Der Cloud-Tresor ist noch nicht erreichbar — Ihr Schlüssel wurde im Browser nicht gespeichert.'
                : 'Format looks right for ' + mainName + '. Cloud vault is not reachable yet — your key was not saved in your browser.';
            } else {
              keyStatus.classList.add('is-warn');
              keyStatus.textContent = lang === 'de'
                ? 'Hinweis: ' + mainName + '-Schlüssel beginnen normalerweise mit „' + prefix + '“. Kein Schlüssel wurde im Browser gespeichert.'
                : 'Note: ' + mainName + ' keys usually start with "' + prefix + '". No key was saved in your browser.';
            }
          });
        return;
      }
      if (val.indexOf(prefix) === 0 && val.length >= 16) {
        keyStatus.textContent = lang === 'de'
          ? 'Format passt zu ' + mainName + '. Um Ihren Schlüssel verschlüsselt in Ihrem KI-Tresor zu speichern, öffnen Sie bitte Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail. Dieser Schlüssel wurde hier nicht gespeichert.'
          : 'Format looks right for ' + mainName + '. To save your key encrypted in your SI vault, open the personal setup link from your welcome email. Nothing was saved from this preview page.';
      } else {
        keyStatus.classList.add('is-warn');
        keyStatus.textContent = lang === 'de'
          ? 'Hinweis: ' + mainName + '-Schlüssel beginnen normalerweise mit „' + prefix + '“. Ihr Schlüssel wurde weder gesendet noch gespeichert. Sie können den Ablauf unten trotzdem weitergehen.'
          : 'Note: ' + mainName + ' keys usually start with "' + prefix + '". Your key was not sent or saved. You can still continue through the setup steps below.';
      }
    });
  }

  // Step 4: Multi-backup failover chain + exhausted-keys SMS alert
  var backupListEl = document.getElementById('hmBackupList');
  var addBackupBtn = document.getElementById('hmAddBackupBtn');
  var checkBackupsBtn = document.getElementById('hmBackupKeyBtn');
  var backupStatus = document.getElementById('hmBackupStatus');
  var chainPreview = document.getElementById('hmChainPreview');
  var skipBackupLink = document.getElementById('hmSkipBackup');
  var autoToggle = document.getElementById('hmAutoBackupToggle');
  var smsToggle = document.getElementById('hmSmsAlertToggle');
  var smsPhoneInput = document.getElementById('hmSmsPhone');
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
        input.setAttribute('aria-label', (lang === 'de' ? 'API-Schlüssel für Reserve #' : 'API key for Backup #') + (idx + 1));

        sel.addEventListener('change', function () {
          rows[idx] = sel.value === 'claude' ? 'claude' : 'gemini';
          input.placeholder = keyHint(rows[idx]) + '••••••••••••••••••••';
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
        var checked = 0;
        var formatNotes = [];
        var liveKeys = [];
        inputs.forEach(function (inp, idx) {
          var val = (inp.value || '').trim();
          if (!val) return;
          checked++;
          var prov = rows[idx] || 'gemini';
          var prefix = keyHint(prov);
          liveKeys.push({ provider: prov, api_key: val, label: 'Backup #' + (idx + 1) });
          if (val.indexOf(prefix) !== 0 || val.length < 16) {
            formatNotes.push((lang === 'de' ? 'Reserve #' : 'Backup #') + (idx + 1) + ' (' + brainLabel(prov) + ': ' + prefix + '...)');
          }
          inp.value = '';
        });
        if (setupToken && liveKeys.length > 0) {
          var curPrefs = loadPrefs();
          backupStatus.className = 'setup-status is-visible';
          backupStatus.textContent = lang === 'de'
            ? 'Speichere ' + liveKeys.length + ' Reserve-Schlüssel verschlüsselt im Tresor …'
            : 'Saving ' + liveKeys.length + ' backup key(s) into your encrypted vault…';
          var backupPayload = {
            scope: 'backups',
            keys: liveKeys,
            auto_backup: !!curPrefs.autoBackup,
            sms_alert_enabled: !!curPrefs.smsAlertOn
          };
          var trimmedPhone = (curPrefs.smsPhone || '').trim();
          if (trimmedPhone) {
            backupPayload.sms_phone = trimmedPhone;
          }
          callVaultApi('POST', '/api/keys/save', backupPayload).then(function (res) {
            if (res.ok && res.data && res.data.ok) {
              backupStatus.classList.remove('is-warn');
              backupStatus.textContent = lang === 'de'
                ? liveKeys.length + ' Reserve-Schlüssel verschlüsselt gespeichert. Automatische Reserve und SMS-Einstellung aktiv.'
                : liveKeys.length + ' backup key(s) saved encrypted in your vault. Auto-backup and SMS alert settings updated.';
            } else {
              backupStatus.classList.add('is-warn');
              backupStatus.textContent = (res.data && res.data.error) || (lang === 'de'
                ? 'Speichern im Tresor fehlgeschlagen — bitte später erneut versuchen.'
                : 'Vault save failed — please try again shortly.');
            }
          }).catch(function () {
            backupStatus.classList.remove('is-warn');
            backupStatus.textContent = lang === 'de'
              ? checked + ' Reserve-Schlüssel geprüft. Der Cloud-Tresor ist noch nicht erreichbar — keine Schlüssel im Browser gespeichert.'
              : checked + ' backup key(s) checked. Cloud vault is not reachable yet — no keys were saved in your browser.';
          });
          return;
        }
        backupStatus.className = 'setup-status is-visible';
        if (checked === 0) {
          backupStatus.classList.add('is-warn');
          backupStatus.textContent = lang === 'de'
            ? 'Fügen Sie mindestens einen Reserve-Schlüssel ein — oder wählen Sie „Erstmal überspringen“.'
            : 'Paste at least one backup key to check — or choose "Skip for now" below.';
          return;
        }
        if (formatNotes.length === 0) {
          backupStatus.textContent = lang === 'de'
            ? checked + ' Reserve-Schlüssel geprüft (Format passt). Um diese verschlüsselt in Ihrem KI-Tresor zu speichern, öffnen Sie bitte Ihren persönlichen Einrichtungslink aus der Willkommens-E-Mail. Hier wurde nichts gespeichert.'
            : checked + ' backup key(s) checked (format looks right). To save them encrypted in your SI vault, open the personal setup link from your welcome email. Nothing was saved from this preview page.';
        } else {
          backupStatus.classList.add('is-warn');
          backupStatus.textContent = lang === 'de'
            ? checked + ' Schlüssel geprüft. Hinweis zum üblichen Präfix bei: ' + formatNotes.join(', ') + '. Kein Schlüssel wurde gesendet oder gespeichert.'
            : checked + ' key(s) checked. Note on usual prefix for: ' + formatNotes.join(', ') + '. No keys were sent or saved.';
        }
      });
    }
  }

  if (skipBackupLink) {
    skipBackupLink.addEventListener('click', function () {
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

  if (smsPhoneInput) {
    if (prefs.smsPhone) smsPhoneInput.value = prefs.smsPhone;
    smsPhoneInput.addEventListener('input', function () {
      savePrefs({ smsPhone: (smsPhoneInput.value || '').trim() });
    });
  }
  if (smsToggle) {
    function renderSmsToggle() {
      var cur = loadPrefs();
      smsToggle.setAttribute('aria-pressed', cur.smsAlertOn ? 'true' : 'false');
      smsToggle.textContent = lang === 'de'
        ? (cur.smsAlertOn ? 'SMS-Warnung: ein' : 'SMS-Warnung: aus')
        : (cur.smsAlertOn ? 'SMS alert: on' : 'SMS alert: off');
    }
    renderSmsToggle();
    smsToggle.addEventListener('click', function () {
      var cur = loadPrefs();
      savePrefs({ smsAlertOn: !cur.smsAlertOn });
      renderSmsToggle();
    });
  }
  if (step4Continue) {
    step4Continue.addEventListener('click', function (ev) {
      var phoneVal = smsPhoneInput ? (smsPhoneInput.value || '').trim() : (loadPrefs().smsPhone || '').trim();
      savePrefs({ smsPhone: phoneVal });
      if (setupToken) {
        var curPrefs = loadPrefs();
        var settingsPayload = {
          scope: 'settings',
          auto_backup: !!curPrefs.autoBackup,
          sms_alert_enabled: !!curPrefs.smsAlertOn
        };
        if (phoneVal) {
          settingsPayload.sms_phone = phoneVal;
        }
        var targetHref = step4Continue.getAttribute('href');
        if (targetHref) {
          ev.preventDefault();
          callVaultApi('POST', '/api/keys/save', settingsPayload)
            .catch(function () {})
            .finally(function () {
              window.location.href = targetHref;
            });
        } else {
          callVaultApi('POST', '/api/keys/save', settingsPayload).catch(function () {});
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

  // Step 6: Routing address
  var routingInput = document.getElementById('hmRoutingEmail');
  var routingNext = document.getElementById('hmRoutingNext');
  if (routingInput && prefs.routingEmail) {
    routingInput.value = prefs.routingEmail;
  }
  if (routingNext && routingInput) {
    routingNext.addEventListener('click', function () {
      savePrefs({ routingEmail: (routingInput.value || '').trim() });
    });
  }

  // Step 7: Test round resend notice + routing address display
  var routingDisplay = document.getElementById('hmRoutingDisplay');
  if (routingDisplay && prefs.routingEmail) {
    routingDisplay.textContent = prefs.routingEmail;
  }
  var resendBtn = document.getElementById('hmResendTestBtn');
  var resendStatus = document.getElementById('hmResendStatus');
  if (resendBtn && resendStatus) {
    resendBtn.addEventListener('click', function () {
      resendStatus.className = 'setup-status is-visible';
      resendStatus.textContent = lang === 'de'
        ? 'Der Live-Testversand startet automatisch, sobald Ihr persönliches Helm-Postfach bereitgestellt ist. Sie können die Einrichtung unten abschließen.'
        : 'Live test-mail dispatch activates automatically once your personal Helm mailbox is provisioned. You can finish walking through setup below.';
    });
  }

  // Step 8: Done summary (reflects multi-backup chain + SMS alert)
  var summaryBrains = document.getElementById('hmDoneBrains');
  if (summaryBrains) {
    var backups = Array.isArray(prefs.backupProviders) ? prefs.backupProviders : [backupId];
    var autoTextEn = prefs.autoBackup ? 'auto-backup on' : 'auto-backup off';
    var autoTextDe = prefs.autoBackup ? 'automatische Reserve ein' : 'automatische Reserve aus';
    var smsLineEn = prefs.smsAlertOn
      ? 'If all keys run out: SMS alert on' + (prefs.smsPhone ? ' (' + prefs.smsPhone + ')' : '') + ' + digest notice.'
      : 'If all keys run out: digest notice (SMS alert off).';
    var smsLineDe = prefs.smsAlertOn
      ? 'Falls alle Schlüssel aufgebraucht sind: SMS-Warnung ein' + (prefs.smsPhone ? ' (' + prefs.smsPhone + ')' : '') + ' + Hinweis im Briefing.'
      : 'Falls alle Schlüssel aufgebraucht sind: Hinweis im Briefing (SMS-Warnung aus).';

    if (lang === 'de') {
      var backupDescDe = backups.length > 0
        ? backups.map(function (b, i) { return 'Reserve #' + (i + 1) + ': ' + brainLabel(b); }).join(' &rarr; ')
        : 'keine Reserve gewählt';
      summaryBrains.innerHTML = '<strong>' + mainName + '</strong> — Haupt-Assistent &middot; ' + backupDescDe + ' (' + autoTextDe + ').<br>' + smsLineDe + '<br>Jederzeit per E-Mail wechseln: &bdquo;nutze jetzt ' + backupName + '.&ldquo;';
    } else {
      var backupDescEn = backups.length > 0
        ? backups.map(function (b, i) { return 'Backup #' + (i + 1) + ': ' + brainLabel(b); }).join(' &rarr; ')
        : 'no backup keys yet';
      summaryBrains.innerHTML = '<strong>' + mainName + '</strong> — main &middot; ' + backupDescEn + ' (' + autoTextEn + ').<br>' + smsLineEn + '<br>Switch anytime by email: &ldquo;use ' + backupName + ' now.&rdquo;';
    }
  }
})();
