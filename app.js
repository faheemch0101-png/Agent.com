(function () {
  var C = window.AGENT_CONFIG;
  if (!C) return; // config.js mein ghalti ho to HTML ka default content dikhta rahega
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  var ICONS = {
    design: 'M4 20l4-1L19 8a2.1 2.1 0 0 0-3-3L5 16zM14 7l3 3',
    support: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v5H4zM17 13h3v5h-3zM19 18c0 2-3 3-6 3',
    social: 'M6 12a2.5 2.5 0 1 0 0 .1M18 6a2.5 2.5 0 1 0 0 .1M18 18a2.5 2.5 0 1 0 0 .1M8.200 11l7.600-4M8.200 13l7.600 4',
    store: 'M4 8h16l-1 12H5zM8 8a4 4 0 0 1 8 0',
    tech: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
    game: 'M7 8h10a5 5 0 0 1 4 8c-1 2-3 1-5-2H8c-2 3-4 4-5 2a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3M16 11h.1',
    team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M18 14c2 1 3 2 3 5'
  };
  var icon = function (name) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'i'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', ICONS[name] || ICONS.tech); s.appendChild(p); return s;
  };
  var number = String(C.whatsappNumber).replace(/\D/g, '');
  var wa = function (msg) { return 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg || C.whatsappMessage); };
  var external = function (a) { a.target = '_blank'; a.rel = 'noopener'; return a; };

  if (C.gaId) {
    var g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + C.gaId; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', C.gaId);
    if ($('gaNote')) $('gaNote').textContent = 'This website uses Google Analytics, which uses cookies to measure visits.';
  }
  var menu = $('menu'), nav = $('nav');
  function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
  menu.onclick = function () { setMenu(!nav.classList.contains('open')); };
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  $('footFounder').textContent = C.founder;
  $('year').textContent = new Date().getFullYear();
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(); });

  if (!$('cards')) { // baqi pages
    var saved = '';
    try { saved = sessionStorage.getItem('agentMsg') || ''; } catch (e) {}
    if (saved && $('resend')) $('resend').href = wa(saved);
    return;
  }

  $('heroTitle').textContent = C.hero.title;
  $('heroText').textContent = C.hero.text;
  $('aboutTitle').textContent = C.about.title;
  C.about.paragraphs.forEach(function (t) { $('aboutText').appendChild(el('p', '', t)); });
  $('founder').textContent = C.founder;
  $('contactTitle').textContent = C.contactSection.title;
  $('contactText').textContent = C.contactSection.text;

  [['whyList', C.why], ['steps', C.steps]].forEach(function (pair) {
    pair[1].forEach(function (row) {
      var li = el('li'); li.appendChild(el('h3', '', row[0])); if (row[1]) li.appendChild(el('p', '', row[1])); $(pair[0]).appendChild(li);
    });
  });

  C.services.forEach(function (cat) {
    var card = el('article', 'card'), list = el('ul');
    cat.items.forEach(function (t) { list.appendChild(el('li', '', t)); });
    var link = external(el('a', '', 'Ask on WhatsApp →'));
    link.href = wa('Hello AGENT, I am interested in ' + cat.name + '.');
    link.setAttribute('aria-label', 'Ask about ' + cat.name + ' on WhatsApp');
    card.append(icon(cat.icon), el('h3', '', cat.name), el('p', '', cat.intro), list, link);
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--x', e.clientX - r.left + 'px'); card.style.setProperty('--y', e.clientY - r.top + 'px');
    });
    $('cards').appendChild(card);
  });

  if (C.portfolio && C.portfolio.length) {
    $('work').hidden = false;
    C.portfolio.forEach(function (p) {
      var card = el('article', 'card');
      if (p.image) { var img = el('img'); img.src = p.image; img.alt = p.alt || p.title; img.loading = 'lazy'; card.appendChild(img); }
      card.append(el('h4', '', p.title), el('p', '', [p.category, p.description].filter(Boolean).join(' · ')));
      if (p.link) { var a = external(el('a', '', 'View project →')); a.href = p.link; card.appendChild(a); }
      $('portfolio').appendChild(card);
    });
  }

  Object.keys(C.contact).forEach(function (key) {
    var v = C.contact[key]; if (!v) return;
    var li = el('li');
    if (key === 'phone') li.textContent = 'WhatsApp: ' + v;
    else if (key === 'email') li.textContent = v;
    else { var a = external(el('a', '', key.charAt(0).toUpperCase() + key.slice(1))); a.href = v; li.appendChild(a); }
    $('contactInfo').appendChild(li);
  });

  C.faq.forEach(function (row) {
    var d = el('details'); d.append(el('summary', '', row[0]), el('p', '', row[1])); $('faqList').appendChild(d);
  });
  if (C.testimonials && C.testimonials.length) {
    $('testimonials').hidden = false;
    C.testimonials.forEach(function (t) {
      var card = el('figure', 'card');
      card.append(el('blockquote', '', t.quote), el('figcaption', '', [t.name, t.role].filter(Boolean).join(', ')));
      $('quotes').appendChild(card);
    });
  }
  C.services.forEach(function (s) { $('serviceSelect').appendChild(el('option', '', s.name)); });

  var opened = Date.now();
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements;
    if (f.website.value || Date.now() - opened < 3000) { // spam bot
      $('formError').textContent = 'Please wait a moment and try again.'; return;
    }
    var name = f.name.value.trim(), text = f.message.value.trim();
    if (!name || !text) { $('formError').textContent = 'Please enter your name and message.'; return; }
    var msg = 'Hello AGENT, my name is ' + name + '.\nService: ' + f.service.value + '\n' + text;
    try { sessionStorage.setItem('agentMsg', msg); } catch (err) {}
    if (window.gtag) gtag('event', 'generate_lead');
    window.open(wa(msg), '_blank');
    location.href = 'thank-you.html';
  });

  // Floating button: hero aur contact section par chhupa rahta hai
  var float = $('float');
  function floatState() {
    var r = $('contact').getBoundingClientRect();
    float.classList.toggle('off', scrollY < innerHeight * 0.6 || r.top < innerHeight * 0.8);
  }
  addEventListener('scroll', floatState, { passive: true }); floatState();

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('section.wrap h2, .split > div, #cards .card, .why li, .steps li, .glass').forEach(function (n) {
      n.classList.add('reveal'); io.observe(n);
    });
  }
})();
