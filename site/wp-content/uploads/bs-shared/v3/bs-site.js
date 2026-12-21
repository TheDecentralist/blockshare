/* Block Share site header + footer v3 (Dec 2026 redesign)
 *
 * Use on redesigned pages only (old pages keep bs-nav-footer.js):
 *   <head>  <link rel="stylesheet" href="/wp-content/uploads/bs-shared/v3/bs-site.css?v=1">
 *   <body class="bs3">
 *           <div id="bs-site-header"></div>
 *           <main id="main"> … </main>
 *           <div id="bs-site-footer"></div>
 *           <script src="/wp-content/uploads/bs-shared/v3/bs-site.js?v=1"></script>
 *
 * The menu lives in NAV below. The current page is marked from the URL slug.
 */
(function () {
  'use strict';

  var DECODER = 'https://policy-decoder.blockshare.ca';
  var SUBSTACK = 'https://thedecentralistnet.substack.com/';
  var DECENTRALIST = 'https://thedecentralist.net';
  /* Set to the Community's address once that site is live; the footer band is hidden while empty. */
  var COMMUNITYS = '';

  var NAV = [
    { label: 'How it works', href: '/share/', slugs: ['share', 'how-it-works'] },
    { label: 'Programs', items: [
      { label: 'Save Our Pond', note: 'Keep Vancouver\u2019s park ponds full', href: '/save-the-pond/', slug: 'save-the-pond' },
      { label: 'Community Credits', note: 'Earn and spend on your block', href: '/credits/', slug: 'credits' },
      { label: 'Share Pool', note: 'Lend and borrow with neighbours', href: '/share/', slug: 'share' },
      { label: 'Buy Back Your Block', note: 'Own the things you use', href: '/buy-back-your-block/', slug: 'buy-back-your-block' },
      { label: 'Restore to Own', href: '/restore-to-own/', slug: 'restore-to-own' },
      { label: 'Food for Generations', href: '/food-for-generations/', slug: 'food-for-generations' }
    ]},
    { label: 'Tools', items: [
      { label: 'Block Budget Explorer', note: 'See what your block spends', href: '/blockbudget/', slug: 'blockbudget' },
      { label: 'Life Efficiency Calculator', href: '/lei-calculator/', slug: 'lei-calculator' },
      { label: 'Policy Decoder', note: 'Opens in a new tab', href: DECODER, external: true }
    ]},
    { label: 'Read & Listen', items: [
      { label: 'All publications', href: '/publications/', slug: 'publications' },
      { label: 'The Decentralist on Substack', note: 'Opens in a new tab', href: SUBSTACK, external: true },
      { label: 'The Decentralist', note: 'Opens in a new tab', href: DECENTRALIST, external: true }
    ]},
    { label: 'About', items: [
      { label: 'Our story', href: '/about/', slug: 'about' },
      { label: 'Ward Stirrat', href: '/ward-stirrat-biography/', slug: 'ward-stirrat-biography' },
      { label: 'Contact', href: '/contact/', slug: 'contact' }
    ]}
  ];

  var HEART = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F2A30" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/></svg>';
  var CHEV = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var MENU = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2A30" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  var slug = (location.pathname.replace(/\/+$/, '').split('/').pop() || 'bs-home').toLowerCase();

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ext(it) { return it.external ? ' target="_blank" rel="noopener"' : ''; }

  function buildHeader() {
    var h = '<a class="bs-skip" href="#main">Skip to content</a>';
    h += '<header class="bs-head"><div class="bs-head-in">';
    h += '<a class="bs-home" href="/bs-home/" aria-label="Block Share home">' + HEART + '</a>';
    h += '<button class="bs-burger" type="button" aria-expanded="false" aria-controls="bs-nav" aria-label="Menu">' + MENU + '</button>';
    h += '<nav class="bs-nav" id="bs-nav" aria-label="Main">';
    NAV.forEach(function (entry, i) {
      if (!entry.items) {
        var cur = entry.slugs && entry.slugs.indexOf(slug) !== -1 ? ' aria-current="page"' : '';
        h += '<div class="bs-item"><a class="bs-top" href="' + entry.href + '"' + cur + '>' + esc(entry.label) + '</a></div>';
        return;
      }
      var here = entry.items.some(function (it) { return it.slug === slug; });
      h += '<div class="bs-item"><button class="bs-top" type="button" aria-expanded="false" aria-controls="bs-drop-' + i + '"' + (here ? ' aria-current="page"' : '') + '>' + esc(entry.label) + CHEV + '</button>';
      h += '<div class="bs-drop" id="bs-drop-' + i + '">';
      entry.items.forEach(function (it) {
        h += '<a href="' + it.href + '"' + ext(it) + (it.slug === slug ? ' aria-current="page"' : '') + '>' + esc(it.label) + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</a>';
      });
      h += '</div></div>';
    });
    h += '<a class="bs-btn bs-join" href="/join-block/">Join</a>';
    h += '</nav></div></header>';
    return h;
  }

  function buildFooter() {
    var f = '<footer class="bs-foot">';
    if (COMMUNITYS) {
      f += '<div class="bs-foot-cta"><div><p class="bs-big">Want to own it, not just share it?</p><p>Group buys and shared ownership live next door at Community\u2019s.</p></div><a class="bs-btn" href="' + COMMUNITYS + '">Go to Community\u2019s</a></div>';
    }
    f += '<div class="bs-foot-in">';
    NAV.forEach(function (entry) {
      if (!entry.items) return;
      f += '<div><h4>' + esc(entry.label) + '</h4><ul>';
      entry.items.forEach(function (it) { f += '<li><a href="' + it.href + '"' + ext(it) + '>' + esc(it.label) + '</a></li>'; });
      f += '</ul></div>';
    });
    f += '</div><div class="bs-foot-base">\u00A9 ' + new Date().getFullYear() + ' Block Share \u00B7 False Creek South, Vancouver \u00B7 <a href="https://blockshare.ca">blockshare.ca</a></div></footer>';
    return f;
  }

  function mount(id, html, where) {
    var el = document.getElementById(id);
    if (!el) { el = document.createElement('div'); el.id = id; document.body[where === 'top' ? 'prepend' : 'append'](el); }
    el.innerHTML = html;
  }

  function wire() {
    var nav = document.getElementById('bs-nav');
    var burger = document.querySelector('.bs-burger');
    var tops = nav.querySelectorAll('button.bs-top');

    function closeAll(except) {
      tops.forEach(function (b) {
        if (b === except) return;
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).classList.remove('bs-open');
      });
    }
    tops.forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = b.getAttribute('aria-expanded') === 'true';
        closeAll(b);
        b.setAttribute('aria-expanded', String(!open));
        document.getElementById(b.getAttribute('aria-controls')).classList.toggle('bs-open', !open);
      });
    });
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('bs-open', !open);
    });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  }

  function init() {
    if (!document.body.classList.contains('bs3')) document.body.classList.add('bs3');
    mount('bs-site-header', buildHeader(), 'top');
    mount('bs-site-footer', buildFooter(), 'bottom');
    wire();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
