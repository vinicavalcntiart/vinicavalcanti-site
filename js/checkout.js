/* Vini Cavalcanti School — checkout overlay (2026-11-27/28, Hotmart links authorized by Vini).
   Shared file, identical in the js/ folder of the mentorship LP and the four course LPs.
   Every pay.hotmart.com link opens the checkout inside an overlay iframe (the URL carries
   checkoutMode=2, Hotmart's embedded mode). Since 2026-12-29 this includes phones and tablets
   (Vini: on mobile the school was opening a separate page, the Studios was not); there the overlay
   is a floating card sized like the Studios lightbox (css/motion.css) and the phone's back button closes it instead of leaving
   the page. Without JS, or if anything fails, the link still opens the checkout in a new tab:
   no onclick="return false" anywhere.
   Hotmart's widget.min.js is NOT used on purpose: it loads jQuery + fancybox and, when its health check
   request fails (ad blocker, outage), it removes every hotmart.com link from the page.
   Coupon: links may carry offDiscount=<code>; the checkout pre-fills and applies it. */
(function () {
  'use strict';

  var modal = document.getElementById('checkout-modal');
  if (!modal) return;
  var frameWrap = modal.querySelector('.checkout-modal__frame');
  var closeBtn = modal.querySelector('.checkout-modal__close');
  var iframe = null;
  var lastFocus = null;

  /* back button: opening pushes one history entry; going back closes the overlay instead of leaving the page */
  var pushed = false;
  function pushEntry() {
    try { history.pushState({ vcCheckout: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
  }
  function dropEntry() {
    if (!pushed) return;
    pushed = false;
    try { if (history.state && history.state.vcCheckout) history.back(); } catch (e) {}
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
    pushEntry();
  }

  function close(fromBack) {
    if (modal.hidden) return;
    if (fromBack === true) pushed = false; else dropEntry();
    modal.hidden = true;
    modal.classList.remove('is-loading');
    document.body.classList.remove('checkout-open');
    if (iframe) { iframe.remove(); iframe = null; }
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="pay.hotmart.com"]') : null;
    if (!a) return;
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    open(a.href);
  });
  closeBtn.addEventListener('click', function () { close(); });
  window.addEventListener('popstate', function () { if (!modal.hidden) close(true); });
  modal.addEventListener('click', function (ev) { if (ev.target.classList.contains('checkout-modal__backdrop')) close(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
})();
