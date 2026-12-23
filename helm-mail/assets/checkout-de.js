(() => {
  const payment = 'https://buy.stripe.com/9B614p5F9ekl7ST0BmdUY04?locale=de';
  let busy = false;
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[href]');
    if (!link || link.href !== payment || event.defaultPrevented) return;
    event.preventDefault();
    if (busy) return;
    busy = true;
    link.setAttribute('aria-busy','true');
    try {
      const response = await fetch('https://api.helm.cool/api/checkout/de', {
        method:'POST', headers:{'Content-Type':'application/json'}, body:'{}',
        credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(12000)
      });
      if (!response.ok) throw Error();
      const {url} = await response.json();
      if (new URL(url).origin !== 'https://checkout.stripe.com') throw Error();
      location.assign(url);
    } catch {
      if (window.confirm('Der Gründungspreis bleibt bei 10,00 € im Monat. Die ersten 14 Tage sind kostenlos. Bitte wählen Sie bei Stripe EUR und prüfen Sie vor dem Start, dass 10,00 € pro Monat angezeigt werden. Weiter zu Stripe?')) location.assign(payment);
    } finally {
      link.removeAttribute('aria-busy');
      busy = false;
    }
  });
})();
