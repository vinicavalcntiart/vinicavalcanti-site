/* Vini Cavalcanti School — checkout overlay (2026-11-27/28, Hotmart links authorized by Vini).
   Shared file, identical in the js/ folder of the mentorship LP and the four course LPs.
   Desktop: every pay.hotmart.com link opens the checkout inside an overlay iframe (the URL carries
   checkoutMode=2, Hotmart's embedded mode). Phones and tablets (<= 600px or a mobile user agent) keep
   the normal link, the same rule Hotmart's own widget uses. Without JS, or if anything fails, the link
   still opens the checkout in a new tab: no onclick="return false" anywhere.
   Hotmart's widget.min.js is NOT used on purpose: it loads jQuery + fancybox and, when its health check
   request fails (ad blocker, outage), it removes every hotmart.com link from the page.
   Coupon: links may carry offDiscount=<code>; the checkout pre-fills and applies it. On the mentorship LP,
   while html.bf-live is on (Black Friday, see the head script), MENTORSHIP20 becomes VINIBLACK60OFF. */
(function () {
  'use strict';

  var modal = document.getElementById('checkout-modal');
  if (!modal) return;
  var frameWrap = modal.querySelector('.checkout-modal__frame');
  var closeBtn = modal.querySelector('.checkout-modal__close');
  var iframe = null;
  var lastFocus = null;

  /* Black Friday (mentorship only): the coupon in the links follows the sale state */
  if (document.documentElement.classList.contains('bf-live')) {
    document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function (a) {
      try {
        var u = new URL(a.href);
        if (u.searchParams.get('offDiscount') === 'MENTORSHIP20') { u.searchParams.set('offDiscount', 'VINIBLACK60OFF'); a.href = u.toString(); }
      } catch (e) { /* invalid href: leave it */ }
    });
  }

  function isMobile() {
    return window.innerWidth <= 600 || /Android|iPhone|iPad|iPod|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);
  }

  function open(url) {
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.classList.add('is-loading');
    document.body.classList.add('checkout-open');
    iframe = document.createElement('iframe');
    iframe.className = 'checkout-modal__iframe';
    iframe.title = 'Hotmart checkout';
    iframe.setAttribute('allow', 'payment *; clipboard-write');
    iframe.addEventListener('load', function () { modal.classList.remove('is-loading'); });
    iframe.src = url;
    frameWrap.appendChild(iframe);
    closeBtn.focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.classList.remove('is-loading');
    document.body.classList.remove('checkout-open');
    if (iframe) { iframe.remove(); iframe = null; }
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="pay.hotmart.com"]') : null;
    if (!a || isMobile()) return;
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    open(a.href);
  });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (ev) { if (ev.target.classList.contains('checkout-modal__backdrop')) close(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
})();
