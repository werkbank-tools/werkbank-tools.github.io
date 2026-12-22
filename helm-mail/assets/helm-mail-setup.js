(function () {
  var STORAGE_KEY = 'hm_setup_prefs_v1';

  function loadPrefs() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      mainBrain: 'claude',
      backupAdded: false,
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
  var brainBtns = document.querySelectorAll('[data-pick-brain]');
  brainBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var picked = btn.getAttribute('data-pick-brain');
      if (picked === 'claude' || picked === 'gemini') {
        savePrefs({ mainBrain: picked });
      }
    });
  });

  // Dynamic brain labels across Steps 3, 4, 7, 8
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
      if (val.indexOf(prefix) === 0 && val.length >= 16) {
        keyStatus.textContent = lang === 'de'
          ? 'Format passt zu ' + mainName + '. Der verschlüsselte Schlüsseltresor und der Live-Testaufruf gehen in Kürze online — Ihr Schlüssel wurde von dieser Seite weder gesendet noch gespeichert.'
          : 'Format looks right for ' + mainName + '. Encrypted vault storage and the live test call are coming online shortly — your key was not sent or saved by this browser page.';
      } else {
        keyStatus.classList.add('is-warn');
        keyStatus.textContent = lang === 'de'
          ? 'Hinweis: ' + mainName + '-Schlüssel beginnen normalerweise mit „' + prefix + '“. Ihr Schlüssel wurde weder gesendet noch gespeichert. Sie können den Ablauf unten trotzdem weitergehen.'
          : 'Note: ' + mainName + ' keys usually start with "' + prefix + '". Your key was not sent or saved. You can still continue through the setup steps below.';
      }
      mainKeyInput.value = '';
    });
  }

  // Step 4: Backup key + auto-backup toggle
  var backupKeyInput = document.getElementById('hmBackupKey');
  var backupKeyBtn = document.getElementById('hmBackupKeyBtn');
  var backupStatus = document.getElementById('hmBackupStatus');
  var skipBackupLink = document.getElementById('hmSkipBackup');
  var autoToggle = document.getElementById('hmAutoBackupToggle');

  if (backupKeyInput) {
    backupKeyInput.placeholder = keyHint(backupId) + '••••••••••••••••••••';
  }
  if (backupKeyBtn && backupKeyInput && backupStatus) {
    backupKeyBtn.addEventListener('click', function () {
      var val = (backupKeyInput.value || '').trim();
      var prefix = keyHint(backupId);
      backupStatus.className = 'setup-status is-visible';
      if (!val) {
        backupStatus.classList.add('is-warn');
        backupStatus.textContent = lang === 'de'
          ? 'Fügen Sie einen ' + backupName + '-Schlüssel ein oder wählen Sie „Erstmal überspringen“.'
          : 'Paste a ' + backupName + ' key first, or choose "Skip for now" below.';
        return;
      }
      savePrefs({ backupAdded: true });
      if (val.indexOf(prefix) === 0 && val.length >= 16) {
        backupStatus.textContent = lang === 'de'
          ? 'Format passt zu ' + backupName + ' (Reserve). Der verschlüsselte Schlüsseltresor geht in Kürze online — Ihr Schlüssel wurde weder gesendet noch gespeichert.'
          : 'Format looks right for ' + backupName + ' (backup). Encrypted vault storage is coming online shortly — your key was not sent or saved.';
      } else {
        backupStatus.classList.add('is-warn');
        backupStatus.textContent = lang === 'de'
          ? 'Hinweis: ' + backupName + '-Schlüssel beginnen normalerweise mit „' + prefix + '“. Ihr Schlüssel wurde weder gesendet noch gespeichert.'
          : 'Note: ' + backupName + ' keys usually start with "' + prefix + '". Your key was not sent or saved.';
      }
      backupKeyInput.value = '';
    });
  }
  if (skipBackupLink) {
    skipBackupLink.addEventListener('click', function () {
      savePrefs({ backupAdded: false });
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

  // Step 8: Done summary
  var summaryBrains = document.getElementById('hmDoneBrains');
  if (summaryBrains) {
    var autoTextEn = prefs.autoBackup ? 'auto-backup on' : 'auto-backup off';
    var autoTextDe = prefs.autoBackup ? 'automatische Reserve ein' : 'automatische Reserve aus';
    if (lang === 'de') {
      summaryBrains.innerHTML = '<strong>' + mainName + '</strong> — Haupt-Assistent &middot; <strong>' + backupName + '</strong> — Reserve, ' + autoTextDe + '.<br>Jederzeit per E-Mail wechseln: &bdquo;nutze jetzt ' + backupName + '.&ldquo;';
    } else {
      summaryBrains.innerHTML = '<strong>' + mainName + '</strong> — main &middot; <strong>' + backupName + '</strong> — backup, ' + autoTextEn + '.<br>Switch anytime by email: &ldquo;use ' + backupName + ' now.&rdquo;';
    }
  }
})();
