(() => {
  const params = new URLSearchParams(location.search);
  const fragment = new URLSearchParams(location.hash.slice(1));
  const id = fragment.get('session_id') || params.get('session_id') || params.get('checkout_session_id');
  if (id) history.replaceState(null, '', location.pathname);
  if (!/^cs_live_[a-zA-Z0-9]{20,180}$/.test(id || '')) return;
  document.addEventListener('DOMContentLoaded', async () => {
    const de = document.documentElement.lang === 'de';
    const status = document.getElementById('receipt');
    try {
      const response = await fetch('https://api.helm.cool/api/checkout/receipt', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({session_id:id}), credentials:'omit',
        cache:'no-store', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(12000)
      });
      if (!response.ok) return;
      const {reference, email, portal} = await response.json();
      if (!/^sub_[a-zA-Z0-9]+$/.test(reference || '') || typeof email !== 'string' || !email.includes('@')) return;
      status.textContent = de
        ? 'Anmeldung bestätigt für ' + email + '. Abo-Referenz: ' + reference + '. Wir prüfen die Freischaltung manuell und melden uns innerhalb von 24 Stunden.'
        : 'Checkout confirmed for ' + email + '. Subscription reference: ' + reference + '. We’ll check activation manually and email you within 24 hours.';
      if (portal && new URL(portal).origin === 'https://billing.stripe.com') {
        const manage = document.getElementById('manage');
        manage.href = portal;
        manage.textContent = de ? 'Abonnement verwalten oder kündigen' : 'Manage or cancel subscription';
      }
      document.dispatchEvent(new Event('helm:confirmed'));
    } catch { /* Keep the manual activation and support path visible. */ }
  });
})();
