/* CalmNest LLC — shared site behaviour (no dependencies, no trackers) */
(function () {
  'use strict';

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.card, .step, .platform, .contact-card, .reveal');
  if (revealables.length && 'IntersectionObserver' in window) {
    revealables.forEach(function (el, i) {
      el.classList.add('reveal-ready');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el) {
      // Anything already on screen shows immediately, in case the observer is slow.
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- table of contents scroll spy ---------- */
  var toc = document.querySelector('.toc');
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var targets = links
      .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
      .filter(Boolean);
    if (targets.length && 'IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.style.color = '';
            a.style.fontWeight = '';
          });
          var active = links.find(function (a) {
            return a.getAttribute('href') === '#' + entry.target.id;
          });
          if (active) {
            active.style.color = 'var(--coral-dark)';
            active.style.fontWeight = '700';
          }
        });
      }, { rootMargin: '-110px 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { spy.observe(t); });
    }
  }

  /* ---------- contact form -> mail client (no backend, no data leaves the browser) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var topic = data.get('topic') || 'General enquiry';
      var name = data.get('name') || '';
      var email = data.get('email') || '';
      var message = data.get('message') || '';
      var body =
        'Topic: ' + topic + '\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        message + '\n';
      var href = 'mailto:contact@calmnestlife.com' +
        '?subject=' + encodeURIComponent('[CalmNest Website] ' + topic) +
        '&body=' + encodeURIComponent(body);
      window.location.href = href;
      if (status) {
        status.textContent =
          'Your email app should now be open with the message pre-filled. ' +
          'If nothing happened, write to contact@calmnestlife.com directly.';
      }
    });
  }
})();
