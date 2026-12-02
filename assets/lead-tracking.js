/* Lead tracking for Google Analytics (sent through the site's existing Google Tag Manager tag).
   Counts: quote form sends, phone clicks, email clicks and LinkedIn clicks.
   Sends no names, emails, phone numbers or form contents. */
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function send(name, params) {
    params = params || {};
    params.page_location_path = window.location.pathname;
    gtag('event', name, params);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^tel:/i.test(href)) {
      send('phone_click', { link_type: 'phone' });
    } else if (/^mailto:/i.test(href)) {
      send('email_click', { link_type: /subject=Shipment/i.test(href) ? 'shipment_status_email' : 'email' });
    } else if (/linkedin\.com\/company\//i.test(href)) {
      send('linkedin_click', { linkedin_profile: 'company' });
    } else if (/linkedin\.com\/in\//i.test(href)) {
      send('linkedin_click', { linkedin_profile: 'owner' });
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.getAttribute && /slQuote/.test(f.getAttribute('onsubmit') || '')) {
      send('generate_lead', { lead_source: 'quote_form' });
    }
  }, true);
})();
