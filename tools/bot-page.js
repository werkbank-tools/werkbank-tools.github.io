/* Werkbank Twin-Door bot page runner (v2026-12-14). Runs the tool via the free Werkbank API, records one "used-<slug>" event per page load, and handles the update-alert signup. Inputs are never stored. */
(function () {
  "use strict";
  var cfgEl = document.getElementById("wb-bot"); if (!cfgEl) return;
  var CFG = JSON.parse(cfgEl.textContent);
  var API = "https://werkbank-mcp-remote.ksystemnotifications.workers.dev/api/" + CFG.name;
  var CAPTURE_URL = "https://werkbank-forms.ksystemnotifications.workers.dev/submit";
  function de() { return (document.documentElement.lang || "").slice(0, 2) === "de"; }
  function t(en, dee) { return de() ? dee : en; }
  var used = false;
  function markUsed() {
    if (used) return; used = true;
    try { sessionStorage.setItem("wbLastTool", CFG.slug); } catch (e) {}
    var fire = function () { if (window.goatcounter && window.goatcounter.count) { window.goatcounter.count({ path: "used-" + CFG.slug, title: "used " + CFG.slug, event: true }); return true; } return false; };
    if (!fire()) { var n = 0, iv = setInterval(function () { if (fire() || ++n > 20) clearInterval(iv); }, 500); }
  }
  function num(v) {
    var s = String(v).trim(); if (s === "") return undefined;
    var c = s.replace(/[€$%\s]/g, "");
    if (c.indexOf(",") > -1) c = c.replace(/\./g, "").replace(",", ".");
    var n = Number(c); return isNaN(n) ? s : n;
  }
  function collect() {
    var out = {}, bad = [];
    document.querySelectorAll("#runForm [data-field]").forEach(function (el) {
      var k = el.getAttribute("data-field"), kind = el.getAttribute("data-kind"), v;
      if (kind === "bool") { out[k] = el.checked; return; }
      v = el.value;
      if (v === "" || v == null) return;
      if (kind === "num") v = num(v);
      else if (kind === "int") { v = num(v); if (typeof v === "number") v = Math.round(v); }
      else if (kind === "json") { try { v = JSON.parse(v); } catch (e) { bad.push(k); return; } }
      if (v !== undefined) out[k] = v;
    });
    return { args: out, bad: bad };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function label(k) { return k.replace(/_/g, " "); }
  function cell(v) {
    if (v === true) return t("yes", "ja"); if (v === false) return t("no", "nein");
    if (v === null || v === undefined) return "–";
    if (typeof v === "object") return "<pre>" + esc(JSON.stringify(v, null, 2)) + "</pre>";
    var s = String(v);
    if (/^https?:\/\//.test(s)) return '<a href="' + esc(s) + '" rel="noopener" target="_blank">' + esc(s) + "</a>";
    return esc(s);
  }
  function download(b64, name, mime) {
    var bin = atob(b64), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([arr], { type: mime })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }
  function render(o) {
    var box = document.getElementById("runOut"); box.hidden = false;
    var r = (o && o.result) || {};
    if (!o || o.ok === false || o.error) {
      var errs = (o && (o.errors || [o.message || o.error])) || [];
      box.innerHTML = '<p class="run-err" role="alert">' + esc(t("The tool could not use that input: ", "Das Tool konnte die Eingabe nicht verwenden: ")) + esc(errs.join(" · ")) + "</p>";
      return;
    }
    var rows = "", files = [];
    Object.keys(r).forEach(function (k) {
      var v = r[k];
      if (typeof v === "string" && /(_base64|_b64)$/.test(k)) { files.push([k, v]); return; }
      rows += "<tr><th>" + esc(label(k)) + "</th><td>" + cell(v) + "</td></tr>";
    });
    var html = '<h3>' + esc(t("Result", "Ergebnis")) + '</h3>';
    files.forEach(function (f, i) {
      var ext = /xlsx/.test(f[0]) ? "xlsx" : /docx/.test(f[0]) ? "docx" : /png/.test(f[0]) ? "png" : /svg/.test(f[0]) ? "svg" : /pdf/.test(f[0]) ? "pdf" : "bin";
      html += '<button type="button" class="btn dl-btn" data-i="' + i + '">' + esc(t("Download ." + ext, ".") ) + (de() ? esc(ext + " herunterladen") : "") + "</button> ";
    });
    html += '<div class="table-wrap"><table class="params res"><tbody>' + rows + "</tbody></table></div>";
    html += '<p class="res-proof"><code>proof_hash ' + esc(o.proof_hash || "") + '</code> <button type="button" class="cp-btn" id="cpRes">' + esc(t("Copy JSON", "JSON kopieren")) + "</button></p>";
    box.innerHTML = html;
    box.querySelectorAll(".dl-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = files[+b.getAttribute("data-i")], ext = /xlsx/.test(f[0]) ? "xlsx" : /docx/.test(f[0]) ? "docx" : /png/.test(f[0]) ? "png" : /svg/.test(f[0]) ? "svg" : /pdf/.test(f[0]) ? "pdf" : "bin";
        var mime = { xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", png: "image/png", svg: "image/svg+xml", pdf: "application/pdf" }[ext] || "application/octet-stream";
        download(f[1], CFG.slug + "." + ext, mime);
      });
    });
    var cp = document.getElementById("cpRes");
    if (cp) cp.addEventListener("click", function () { try { navigator.clipboard.writeText(JSON.stringify(o, null, 2)); cp.textContent = t("Copied ✓", "Kopiert ✓"); } catch (e) {} });
  }
  var form = document.getElementById("runForm");
  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var c = collect(), btn = document.getElementById("runBtn"), lbl = btn.textContent;
    if (c.bad.length) { render({ ok: false, errors: [t("Check the JSON in: ", "Bitte JSON prüfen in: ") + c.bad.join(", ")] }); return; }
    btn.disabled = true; btn.textContent = t("Running…", "Läuft…");
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c.args), credentials: "omit" })
      .then(function (r) { return r.json(); })
      .then(function (o) { render(o); if (o && o.ok) markUsed(); })
      .catch(function () { render({ ok: false, errors: [t("Network error. Please try again in a minute.", "Netzwerkfehler. Bitte in einer Minute erneut versuchen.")] }); })
      .then(function () { btn.disabled = false; btn.textContent = lbl; });
  });
  // Update-alert signup (same transport and store as the startup waitlists)
  var wl = document.getElementById("wl");
  if (wl) wl.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = document.getElementById("err"); err.textContent = "";
    var email = document.getElementById("email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = t("Please enter a valid email address.", "Bitte geben Sie eine gültige E-Mail-Adresse ein."); return; }
    if (!document.getElementById("consent").checked) { err.textContent = t("Please tick the box so we're allowed to email you.", "Bitte setzen Sie das Häkchen, damit wir Ihnen schreiben dürfen."); return; }
    if (document.getElementById("hpField").value) return;
    var q = new URLSearchParams(location.search), IDEA = "tool-" + CFG.slug;
    var rec = { _subject: "Tool-Updates " + IDEA, _replyto: email, _template: "table", idea: IDEA, status: "updates-consented", tier: "", offer: "rule-change-alerts", email: email, consent: CFG.consent, page: location.pathname, ts: new Date().toISOString(), utm_source: q.get("utm_source") || "", utm_medium: q.get("utm_medium") || "", utm_campaign: q.get("utm_campaign") || "", utm_content: q.get("utm_content") || "", ref: (document.referrer || "") + (used ? " [used-tool]" : "") };
    var btn = document.getElementById("wlBtn"), label0 = btn.textContent; btn.disabled = true; btn.textContent = t("Sending…", "Wird gesendet…");
    window.WerkbankWaitlist.send(CAPTURE_URL, rec)
      .then(function (j) { if (j && (j.success === true || j.success === "true")) { wl.style.display = "none"; document.getElementById("ok").hidden = false; if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "signup-" + IDEA, title: "signup", event: true }); } else window.WerkbankWaitlist.fallback(err, rec, btn, label0); })
      .catch(function () { window.WerkbankWaitlist.fallback(err, rec, btn, label0); });
  });
})();
