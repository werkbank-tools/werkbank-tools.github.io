(() => {
  const ENDPOINT = 'https://api.helm.cool/api/checkout/de';
  const LOADING_TEXT = 'Euro-Checkout wird geöffnet…';
  const ERROR_ID = 'helm-checkout-de-error';
  let busy = false;
  let activeTrigger = null;

  function restoreTrigger(el) {
    if (!el) return;
    if (el.dataset.origText) {
      el.textContent = el.dataset.origText;
      delete el.dataset.origText;
    }
    el.removeAttribute('aria-busy');
    el.removeAttribute('aria-disabled');
    el.removeAttribute('data-checkout-busy');
  }

  function clearError() {
    const existing = document.getElementById(ERROR_ID);
    if (existing) existing.remove();
  }

  function showError(trigger) {
    clearError();
    const box = document.createElement('div');
    box.id = ERROR_ID;
    box.setAttribute('role', 'alert');
    box.setAttribute('aria-live', 'assertive');
    box.setAttribute('tabindex', '-1');
    box.style.cssText = [
      'margin:14px auto',
      'padding:14px 16px',
      'max-width:680px',
      'width:100%',
      'box-sizing:border-box',
      'border-radius:10px',
      'border:1px solid #d97706',
      'background:#1c1410',
      'color:#fef3c7',
      'font-size:14.5px',
      'line-height:1.5',
      'text-align:left',
      'overflow-wrap:break-word'
    ].join(';');

    const msg = document.createElement('p');
    msg.style.cssText = 'margin:0 0 10px 0';
    msg.innerHTML =
      '<strong>Der Euro-Checkout ist gerade nicht erreichbar.</strong> ' +
      'Bitte versuchen Sie es in einem Moment erneut. Wir leiten nicht auf eine andere Währung um — ' +
      'Ihr Gründerpreis bleibt 10&nbsp;€/Monat (14 Tage kostenlos).';

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;align-items:center';

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.textContent = 'Erneut versuchen';
    retryBtn.style.cssText = [
      'padding:8px 14px',
      'border-radius:8px',
      'border:1px solid #f59e0b',
      'background:#b45309',
      'color:#ffffff',
      'font:inherit',
      'font-size:13.5px',
      'font-weight:700',
      'cursor:pointer'
    ].join(';');
    retryBtn.addEventListener('click', () => startCheckout(trigger));

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'Schließen';
    closeBtn.style.cssText = [
      'padding:8px 12px',
      'border-radius:8px',
      'border:1px solid rgba(254,243,199,0.35)',
      'background:transparent',
      'color:#fef3c7',
      'font:inherit',
      'font-size:13.5px',
      'cursor:pointer'
    ].join(';');
    closeBtn.addEventListener('click', clearError);

    actions.append(retryBtn, closeBtn);
    box.append(msg, actions);

    const header = trigger && trigger.closest('header');
    if (header && header.parentNode) {
      box.style.margin = '12px auto';
      box.style.padding = '14px 16px';
      header.insertAdjacentElement('afterend', box);
    } else if (trigger && trigger.parentNode) {
      const container = trigger.closest('p, li, .wb-bench-row, .cta-row, .hero-cta') || trigger;
      container.insertAdjacentElement('afterend', box);
    } else {
      document.body.prepend(box);
    }

    try {
      box.focus({ preventScroll: true });
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch {}
  }

  async function startCheckout(trigger) {
    if (busy) return;
    busy = true;
    activeTrigger = trigger || null;
    clearError();

    if (activeTrigger) {
      activeTrigger.dataset.origText = activeTrigger.textContent;
      activeTrigger.textContent = LOADING_TEXT;
      activeTrigger.setAttribute('aria-busy', 'true');
      activeTrigger.setAttribute('aria-disabled', 'true');
      activeTrigger.setAttribute('data-checkout-busy', 'true');
    }

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const payload = await response.json();
      if (!payload || typeof payload.url !== 'string') throw new Error('Invalid payload');
      const parsed = new URL(payload.url);
      if (parsed.protocol !== 'https:' || parsed.origin !== 'https://checkout.stripe.com') {
        throw new Error('Untrusted checkout origin');
      }
      location.assign(parsed.href);
    } catch {
      restoreTrigger(activeTrigger);
      activeTrigger = null;
      busy = false;
      showError(trigger);
      return;
    }

    // Fallback cleanup if navigation was cancelled by the browser
    window.setTimeout(() => {
      if (busy) {
        restoreTrigger(activeTrigger);
        activeTrigger = null;
        busy = false;
      }
    }, 6000);
  }

  function findTrigger(target) {
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest('[data-helm-checkout="de"]');
  }

  document.addEventListener('click', event => {
    const trigger = findTrigger(event.target);
    if (!trigger) return;
    event.preventDefault();
    startCheckout(trigger);
  });

  document.addEventListener('auxclick', event => {
    const trigger = findTrigger(event.target);
    if (!trigger) return;
    event.preventDefault();
    if (event.button === 1) startCheckout(trigger);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== ' ') return;
    const trigger = findTrigger(event.target);
    if (!trigger) return;
    event.preventDefault();
    startCheckout(trigger);
  });

  window.addEventListener('pageshow', () => {
    restoreTrigger(activeTrigger);
    activeTrigger = null;
    busy = false;
  });

  window.helmStartCheckoutDe = startCheckout;
})();
