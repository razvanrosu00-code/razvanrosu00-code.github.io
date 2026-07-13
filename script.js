/* =========================================================
   ROSU STUDIO — Global JavaScript (v2)
   Nav state · mobile menu · scroll reveal · active link ·
   accordion deep-links · contact form (Web3Forms)
   ========================================================= */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Nav: scrolled state ---- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Nav: mobile hamburger ---- */
  var burger = document.querySelector('.nav__hamburger');
  var mobile = document.querySelector('.nav__mobile');
  if (burger && mobile) {
    var setBurger = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      var s = burger.querySelectorAll('span');
      s[0].style.transform = open ? 'translateY(6.5px) rotate(45deg)' : '';
      s[1].style.opacity = open ? '0' : '';
      s[2].style.transform = open ? 'translateY(-6.5px) rotate(-45deg)' : '';
    };
    burger.addEventListener('click', function () {
      setBurger(mobile.classList.toggle('open'));
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && mobile.classList.contains('open')) {
        mobile.classList.remove('open');
        setBurger(false);
      }
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobile.classList.remove('open');
        setBurger(false);
      });
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
    } else {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Active nav link ---- */
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(function (link) {
    var href = link.getAttribute('href') || '';
    if (href === current) link.classList.add('active');
  });

  /* ---- Legal hub: open accordion from URL hash ---- */
  var openFromHash = function () {
    var hash = window.location.hash.replace('#', '');
    if (!hash) return;
    var target = document.getElementById(hash);
    if (target && target.tagName === 'DETAILS') {
      target.open = true;
      window.setTimeout(function () {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }, 60);
    }
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* ---- Smooth anchor scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        history.pushState(null, '', this.getAttribute('href'));
        if (target.tagName === 'DETAILS') target.open = true;
      }
    });
  });

  /* ---- Contact form (Web3Forms AJAX) ---- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      var statusEl = document.getElementById('form-status');
      var key = form.querySelector('[name="access_key"]');

      if (!key || key.value.indexOf('TODO') !== -1) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Contact form is not configured yet. Please check back soon.';
        return;
      }

      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Something went wrong. Please try again.');
          statusEl.className = 'form-status success';
          statusEl.textContent = 'Message sent — thank you! We read every message.';
          form.reset();
        })
        .catch(function (err) {
          statusEl.className = 'form-status error';
          statusEl.textContent = err.message || 'Something went wrong. Please try again.';
        })
        .finally(function () {
          btn.disabled = false;
          btn.textContent = original;
        });
    });
  }
})();
