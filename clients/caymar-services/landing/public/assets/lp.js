// Landing pages: the claim form, the action buttons, and the tracking tags.
// No framework: a form and a handful of links do not need one, and an ad click
// on a phone pays for every kilobyte before the page paints. From the Bally
// Beauty Spa offer pages (2026-11-12), with the client's details moved into
// the page's own config block so the same file serves every client.
//
// Live or test (since 2026-11-17). The client's Meta and Google tags fire only
// on the live page. build.mjs stamps <meta name="nudge-env"> with Vercel's
// environment at build: 'production' for the live deploy, 'preview' for the
// staging link. A test is an address that can only be one (a
// -staging.vercel.app link, an IP address such as the board's preview,
// localhost, a nudge.new host) or a preview build on any other vercel.app
// address. In test mode no tag is loaded, every
// event is logged to the console and to window.__nudgeTest.fired, and the
// counter marks it as a test. Before this, every operator preview and every
// test lead from a staging link reached the client's ad accounts. ?nudge_test=1
// puts a live page in test mode for the rest of the visit, ?nudge_test=0 out.
//
// Every event also goes to Nudge's counter (<meta name="nudge-collect">), the
// one the board's Tracking & analytics tab reads, with where the visit came
// from. No cookie, nothing personal. The lead itself is counted from the
// project's lead store, where /api/lead saves it.
(function () {
  var cfg = {};
  try { cfg = JSON.parse((document.getElementById('lp-config') || {}).textContent || '{}'); } catch (e) { /* no config */ }
  var page = cfg.offer || document.body.getAttribute('data-offer') || 'offer';
  var ACTION_URL = cfg.action_url || '';
  var ACTION_IS_CALL = /^tel:/i.test(ACTION_URL);
  var meta = function (n) { return ((document.querySelector('meta[name="' + n + '"]') || {}).content || '').trim(); };

  // ---- live or test -------------------------------------------------------------
  var env = meta('nudge-env');
  var TEST_HOST = /^(localhost|127\.\d+\.\d+\.\d+|\d+\.\d+\.\d+\.\d+|\[?::1\]?)$|\.(local|trycloudflare\.com)$|-staging\.vercel\.app$|(^|\.)nudge\.new$/;
  var forced = false;
  try {
    var q0 = new URLSearchParams(location.search).get('nudge_test');
    if (q0 === '1') sessionStorage.setItem('nudge-test', '1');
    if (q0 === '0') sessionStorage.removeItem('nudge-test');
    forced = sessionStorage.getItem('nudge-test') === '1';
  } catch (e) { /* storage blocked: no override */ }
  // A preview build is a test on a vercel.app address (the staging link, a
  // deployment's own address); on any other address it was promoted by hand.
  var preview = env === 'preview' || env === 'development';
  var live = !forced && !TEST_HOST.test(location.hostname) && !(preview && /\.vercel\.app$/.test(location.hostname));
  window.__nudgeTest = live ? null : { reason: forced ? 'nudge_test' : TEST_HOST.test(location.hostname) ? 'address ' + location.hostname : 'built for ' + env, fired: [] };

  // ---- where the visitor came from, kept with the lead -------------------------
  var params = new URLSearchParams(location.search);
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid', 'msclkid'];
  var source = {};
  try { source = JSON.parse(sessionStorage.getItem('lp-source') || '{}'); } catch (e) { /* storage blocked */ }
  var fresh = false;
  KEYS.forEach(function (k) { if (params.get(k)) { source[k] = params.get(k).slice(0, 200); fresh = true; } });
  if (!source.land || fresh) {
    try { var r = document.referrer ? new URL(document.referrer) : null; if (r && r.hostname !== location.hostname) source.ref = r.hostname.slice(0, 120); } catch (e) { /* no referrer */ }
    source.land = location.pathname.slice(0, 120);
  }
  try { sessionStorage.setItem('lp-source', JSON.stringify(source)); } catch (e) { /* storage blocked */ }

  // ---- Nudge's counter -----------------------------------------------------------
  var COLLECT = meta('nudge-collect'), CLIENT = meta('nudge-client');
  function count(name, extra) {
    if (!COLLECT || !CLIENT) return;
    var body = JSON.stringify(Object.assign({ v: 1, c: CLIENT, s: 'landing', e: name, p: page, src: source, t: live ? 0 : 1 }, extra || {}));
    try { if (navigator.sendBeacon && navigator.sendBeacon(COLLECT, new Blob([body], { type: 'text/plain' }))) return; } catch (e) { /* fall through */ }
    try { fetch(COLLECT, { method: 'POST', body: body, keepalive: true, mode: 'no-cors', headers: { 'content-type': 'text/plain' } }); } catch (e) { /* the page never waits on the counter */ }
  }

  // ---- tags, only the ones whose id is set in the page, and only when live ------------
  function script(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  var pixel = meta('meta-pixel'), ga4 = meta('ga4'), gads = meta('google-ads'), gtm = meta('gtm'), tiktok = meta('tiktok-pixel');
  var LABEL = { Lead: meta('google-ads-lead-label'), Contact: meta('google-ads-call-label'), BookingClick: meta('google-ads-booking-label') };
  if (live) {
    if (pixel) {
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', pixel);
      window.fbq('track', 'PageView');
    }
    if (ga4 || gads) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      if (ga4) window.gtag('config', ga4);
      if (gads) window.gtag('config', gads);
      script('https://www.googletagmanager.com/gtag/js?id=' + (ga4 || gads));
    }
    if (gtm) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      script('https://www.googletagmanager.com/gtm.js?id=' + gtm);
    }
    if (tiktok) {
      /* eslint-disable */
      !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(tiktok);ttq.page()}(window,document,'ttq');
      /* eslint-enable */
    }
  } else {
    console.info('[nudge] test mode (' + window.__nudgeTest.reason + '): Meta and Google are not loaded; events are logged and counted as tests');
  }

  // `adsAs` names the Google Ads conversion an event counts as, when that is
  // not its own name: the action button reports Contact to Meta, as it always
  // has, but is a booking when it does not dial a number.
  function track(name, data, custom, adsAs) {
    data = data || {};
    var toAds = name !== 'FormStart';
    var label = LABEL[adsAs || name];
    if (live) {
      if (window.fbq && toAds) window.fbq(custom ? 'trackCustom' : 'track', name, data, data.eventID ? { eventID: data.eventID } : undefined);
      if (window.gtag) window.gtag('event', name === 'Lead' ? 'generate_lead' : name, data);
      if (window.dataLayer && gtm) window.dataLayer.push({ event: name, offer: page });
      if (window.ttq && name === 'Lead') window.ttq.track('SubmitForm');
      if (toAds && window.gtag && gads && label) window.gtag('event', 'conversion', { send_to: gads + '/' + label });
    } else {
      var would = [];
      if (pixel && toAds) would.push('Meta ' + pixel);
      if (ga4) would.push('Google Analytics ' + ga4);
      if (toAds && gads && label) would.push('Google Ads ' + gads + '/' + label);
      if (gtm) would.push('Tag Manager ' + gtm);
      window.__nudgeTest.fired.push({ event: name, data: data, would: would, at: new Date().toISOString() });
      console.info('[nudge] test event', name, data, would.length ? 'would reach: ' + would.join(', ') : 'reaches no ad platform');
    }
  }

  count('PageView');

  // ---- the action (book, call, a link): every link carries the campaign through ----
  var actionHref = ACTION_URL;
  if (/^https?:/.test(ACTION_URL)) {
    var u = new URL(ACTION_URL);
    // An address that names its own campaign (utm_source in the page's button)
    // opens exactly as the operator wrote it (Bally, 2026-11-18: offer-page).
    if (!u.searchParams.get('utm_source')) {
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) { if (source[k]) u.searchParams.set(k, source[k]); });
      if (!source.utm_source) { u.searchParams.set('utm_source', 'landing-page'); u.searchParams.set('utm_campaign', page); }
    }
    actionHref = u.toString();
  }
  // An optional coupon (cfg.coupon): copied to the clipboard on any tap that goes to the action.
  // A code behind an email (cfg.gate) is out once a lead is saved, or on a
  // later visit from the same browser; until then Book now still books, it
  // just does not copy the code.
  var GATE_KEY = 'nudge-code-' + page;
  var revealed = !cfg.gate;
  function reveal(values) {
    revealed = true;
    try { localStorage.setItem(GATE_KEY, '1'); } catch (e) { /* storage blocked: asked again next visit */ }
    document.querySelectorAll('[data-coupon-code]').forEach(function (n) { n.textContent = cfg.coupon; });
    done(values || {}, '');
  }
  // Resolves once the code is on the clipboard, or could not be put there.
  function copyCoupon() {
    var code = cfg.coupon; if (!code || !revealed) return Promise.resolve(false);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(code).then(function () { return true; }, function () { return copyByHand(code); });
    } catch (e) { /* fall through */ }
    return Promise.resolve(copyByHand(code));
  }
  function copyByHand(code) {
    try {
      var t = document.createElement('textarea'); t.value = code; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); var ok = document.execCommand('copy'); document.body.removeChild(t);
      return ok;
    } catch (e) { return false; /* the code is also printed on the page */ }
  }
  function showCopied() {
    document.querySelectorAll('[data-copy-coupon]').forEach(function (b) {
      if (b.__was == null) b.__was = b.innerHTML;
      b.textContent = b.getAttribute('data-copied') || 'Copied';
      clearTimeout(b.__t);
      b.__t = setTimeout(function () { b.innerHTML = b.__was; b.__was = null; }, 2500);
    });
  }
  document.querySelectorAll('[data-copy-coupon]').forEach(function (b) {
    b.addEventListener('click', function () { copyCoupon(); showCopied(); });
  });
  document.querySelectorAll('[data-action]').forEach(function (a) {
    if (actionHref) a.href = actionHref;
    a.addEventListener('click', function (ev) {
      var copying = copyCoupon();
      track('ActionClick', { offer: page, placement: a.getAttribute('data-action') }, true);
      track('Contact', { content_name: page }, false, ACTION_IS_CALL ? 'Contact' : 'BookingClick');
      count(ACTION_IS_CALL ? 'Contact' : 'BookingClick', { k: (a.getAttribute('data-action') || '').slice(0, 40) });
      // With a coupon, booking opens once the code is on the clipboard (at
      // most 800ms), so it is there to paste at checkout. A tap that opens a
      // new tab is left to the browser.
      if (!cfg.coupon || !revealed || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || a.target === '_blank') return;
      ev.preventDefault();
      showCopied();
      var href = a.href, gone = false;
      var go = function () { if (!gone) { gone = true; location.href = href; } };
      copying.then(go, go);
      setTimeout(go, 800);
    });
  });
  // Any other number or address on the page (the footer's): a tap to call or email.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-action')) return;
    var href = a.getAttribute('href') || '';
    if (!/^(tel|mailto):/i.test(href)) return;
    track('Contact', { content_name: page, method: href.split(':')[0] });
    count('Contact', { k: href.split(':')[0] });
  }, true);

  // ---- the phone bar's button takes you to the form, ready to type ------------------
  // Scrolled to, never followed: following the link left #claim in the address
  // (a coupon box has no input, Bally 2026-11-18), and a shared link carried it.
  if (location.hash === '#claim' && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  document.querySelectorAll('[data-to-form]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var first = document.querySelector('.claim:not(.is-done) input:not([type=radio]):not([type=hidden])');
      var box = first ? first.closest('.claim') : document.querySelector('.claim');
      if (!box) return;
      ev.preventDefault();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    });
  });

  // ---- phones: the bottom bar appears only once no claim form is on screen -----------
  var bar = document.querySelector('.mobile-bar');
  if (bar && 'IntersectionObserver' in window) {
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
      bar.classList.toggle('is-shown', visible.size === 0);
    }, { threshold: 0.15 });
    document.querySelectorAll('.claim').forEach(function (c) { io.observe(c); });
  } else if (bar) {
    bar.classList.add('is-shown');
  }

  // ---- the claim forms --------------------------------------------------------------
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE = /^[+()\-.\s\d]{7,20}$/;
  var claims = document.querySelectorAll('.claim');
  var MESSAGES = {
    first_name: 'Please add your first name.', last_name: 'Please add your last name.',
    email: 'Please check your email address.', phone: 'Please check your phone number.'
  };

  function done(values, choiceLabel) {
    claims.forEach(function (c) {
      c.classList.add('is-done');
      c.querySelectorAll('[data-fill="name"]').forEach(function (n) { n.textContent = values.first_name || ''; });
      c.querySelectorAll('[data-fill="email"]').forEach(function (n) { n.textContent = values.email || ''; });
      c.querySelectorAll('[data-fill="choice"]').forEach(function (n) { n.textContent = choiceLabel || ''; });
    });
  }

  if (cfg.gate) { try { if (localStorage.getItem(GATE_KEY)) reveal(); } catch (e) { /* storage blocked */ } }

  claims.forEach(function (claim) {
    var form = claim.querySelector('form');
    if (!form) return;
    var err = form.querySelector('.form-error');
    var button = form.querySelector('button[type="submit"]');
    var label = button.innerHTML;
    var started = false;

    form.addEventListener('input', function () {
      if (!started) { started = true; track('FormStart', { offer: page }, true); count('FormStart'); }
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      err.textContent = '';
      copyCoupon(); // inside the tap, so the browser allows it
      var values = {};
      var bad = null;
      form.querySelectorAll('input[data-field]').forEach(function (el) {
        el.removeAttribute('aria-invalid');
        var k = el.getAttribute('data-field');
        var v = el.value.trim();
        if (k === 'email') v = v.toLowerCase();
        values[k] = v;
        var wrong = (el.required && !v) || (k === 'email' && v && !EMAIL.test(v)) || (k === 'phone' && v && !PHONE.test(v));
        if (wrong && !bad) bad = el;
      });
      if (bad) { bad.setAttribute('aria-invalid', 'true'); err.textContent = MESSAGES[bad.getAttribute('data-field')] || 'Please check this field.'; bad.focus(); return; }
      var picked = form.querySelector('input[name="choice"]:checked');

      var eventID = 'lead-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      button.disabled = true; button.textContent = cfg.saving || 'Saving';
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          fields: values, offer: page, choice: picked ? picked.value : '',
          company: form.company ? form.company.value : '', // honeypot
          page: location.pathname, referrer: document.referrer.slice(0, 300),
          source: source, event_id: eventID
        })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || 'failed'); });
      }).then(function () {
        track('Lead', { content_name: page, content_category: picked ? picked.value : 'offer', eventID: eventID });
        count('Lead', { via: 'nudge' });
        if (cfg.after === 'reveal') reveal(values);
        done(values, picked ? picked.getAttribute('data-label') : '');
        // What the visitor typed rides on to the action as query params
        // (cfg.carry maps our field name to the vendor's param), so a sign up
        // or booking page that reads them never asks for the same thing twice.
        // Only after a save: the plain action links have no values to carry.
        var onward = actionHref;
        if (cfg.carry && /^https?:/.test(actionHref)) {
          try {
            var cu = new URL(actionHref);
            // 'choice' carries the option they picked (from Bally Beauty Spa's add on pages).
            Object.keys(cfg.carry).forEach(function (k) { var val = k === 'choice' ? (picked ? picked.value : '') : values[k]; if (val) cu.searchParams.set(cfg.carry[k], val); });
            onward = cu.toString();
            document.querySelectorAll('[data-action]').forEach(function (a) { a.href = onward; });
          } catch (e) { onward = actionHref; }
        }
        var shown = document.querySelector('.claim.is-done .claimed');
        if (shown) shown.focus();
        // One button does both when the page has an action: the lead is saved,
        // then straight on to it. The pause lets the pixels' Lead request
        // leave before the page unloads.
        if (cfg.after === 'action' && /^https?:/.test(onward)) setTimeout(function () { location.href = onward; }, 700);
      }).catch(function () {
        button.disabled = false; button.innerHTML = label;
        err.textContent = cfg.failed || 'That did not go through. Please try again.';
      });
    });
  });
})();
