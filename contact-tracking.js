(function () {
  'use strict';
  var measurementId = 'G-VRFSGKMVD6';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);
  document.addEventListener('click', function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (/^tel:/i.test(href)) {
      gtag('event', 'contact_phone_click', { transport_type: 'beacon' });
      return;
    }
    try {
      var host = new URL(href, window.location.href).hostname.toLowerCase();
      if (host === 'lin.ee' || host === 'line.me' || host.endsWith('.line.me')) {
        gtag('event', 'contact_line_click', { transport_type: 'beacon' });
      }
    } catch (_) {}
  }, true);
})();
