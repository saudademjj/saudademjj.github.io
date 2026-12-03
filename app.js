(function () {
  var root = document.documentElement;
  var mainEl = document.getElementById('top');
  var langBtn = document.getElementById('lang-toggle');
  var themeBtn = document.getElementById('theme-toggle');
  var progressBar = document.getElementById('scroll-progress');
  var navEl = document.querySelector('.main-nav');
  var navIndicator = document.getElementById('nav-indicator');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncThemeLabel() {
    if (!themeBtn) return;
    var isDark = root.getAttribute('data-theme') === 'dark';
    var isEn = root.getAttribute('data-lang') === 'en';
    if (isEn) {
      themeBtn.textContent = isDark ? 'Light' : 'Dark';
    } else {
      themeBtn.textContent = isDark ? '浅色' : '深色';
    }
  }

  // Shared-element sliding nav indicator
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a'));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);
  var activeLink = navLinks[0] || null;
  var hoveredLink = null;

  function positionNavIndicator(target) {
    if (!navIndicator || !navEl || !target) return;
    var navRect = navEl.getBoundingClientRect();
    var linkRect = target.getBoundingClientRect();
    if (!linkRect.width) return;
    navIndicator.style.width = linkRect.width.toFixed(1) + 'px';
    navIndicator.style.transform = 'translateX(' + (linkRect.left - navRect.left).toFixed(1) + 'px)';
  }

  function applyLang(lang, animate) {
    var safeLang = lang === 'en' ? 'en' : 'zh';
    root.setAttribute('data-lang', safeLang);
    root.lang = safeLang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-zh][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute(safeLang === 'en' ? 'data-en' : 'data-zh');
    });
    if (langBtn) {
      langBtn.textContent = safeLang === 'en' ? '中文' : 'EN';
    }
    syncThemeLabel();
    if (animate && mainEl && !prefersReduced) {
      mainEl.classList.remove('lang-swap');
      void mainEl.offsetWidth;
      mainEl.classList.add('lang-swap');
      var clearSwap = function () {
        mainEl.classList.remove('lang-swap');
      };
      mainEl.addEventListener('animationend', clearSwap, { once: true });
      setTimeout(clearSwap, 320);
    }
    requestAnimationFrame(function () {
      positionNavIndicator(hoveredLink || activeLink);
    });
    try {
      localStorage.setItem('saudade-lang', safeLang);
    } catch (e) {}
  }

  function applyTheme(theme) {
    var safeTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', safeTheme);
    syncThemeLabel();
    try {
      localStorage.setItem('saudade-theme', safeTheme);
    } catch (e) {}
  }

  applyLang(root.getAttribute('data-lang') || 'zh', false);

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
      applyLang(next, true);
    });
  }

  // Circular View Transition wave expanding from the theme button
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (prefersReduced || typeof document.startViewTransition !== 'function') {
        applyTheme(next);
        return;
      }
      var rect = themeBtn.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
      var transition = document.startViewTransition(function () {
        applyTheme(next);
      });
      transition.ready.then(function () {
        document.documentElement.animate(
          {
            clipPath: [
              'circle(0px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)',
              'circle(' + maxR.toFixed(1) + 'px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)',
            ],
          },
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      }).catch(function () {});
    });
  }

  // Nav hover gliding
  navLinks.forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      hoveredLink = link;
      positionNavIndicator(link);
    });
    link.addEventListener('focus', function () {
      hoveredLink = link;
      positionNavIndicator(link);
    });
  });

  if (navEl) {
    navEl.addEventListener('mouseleave', function () {
      hoveredLink = null;
      positionNavIndicator(activeLink);
    });
    navEl.addEventListener('focusout', function () {
      hoveredLink = null;
      positionNavIndicator(activeLink);
    });
  }

  // Magnetic primary button on fine pointer devices
  var primaryBtn = document.querySelector('.btn-primary');
  if (primaryBtn && !prefersReduced && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    primaryBtn.addEventListener('mousemove', function (e) {
      var rect = primaryBtn.getBoundingClientRect();
      var dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * 0.2));
      var dy = Math.max(-4, Math.min(4, (e.clientY - (rect.top + rect.height / 2)) * 0.25));
      primaryBtn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + (dy - 2).toFixed(1) + 'px, 0)';
    });
    primaryBtn.addEventListener('mouseleave', function () {
      primaryBtn.style.transform = '';
    });
  }

  var revealVisibleInViewport = function () {};

  function updateScrollState() {
    var scrollY = window.scrollY;
    var scrollPos = scrollY + 120;
    var activeId = sections.length ? sections[0].id : '';
    var atBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    if (atBottom && sections.length) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) {
          activeId = sections[i].id;
        }
      }
    }
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('active', isMatch);
      if (isMatch) activeLink = link;
    });
    positionNavIndicator(hoveredLink || activeLink);

    if (progressBar) {
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    revealVisibleInViewport();
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });
  window.addEventListener('load', updateScrollState);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      positionNavIndicator(hoveredLink || activeLink);
    });
  }

  // Remove hero entrance classes once settled so clip-path/transform never clip hover lifts or focus rings
  var heroEnterItems = Array.prototype.slice.call(document.querySelectorAll('.hero-enter'));
  heroEnterItems.forEach(function (el) {
    var clearHeroEnter = function () {
      el.classList.remove('hero-enter', 'hero-enter-1', 'hero-enter-2', 'hero-enter-3');
    };
    if (prefersReduced) {
      clearHeroEnter();
    } else {
      el.addEventListener('animationend', clearHeroEnter, { once: true });
      setTimeout(clearHeroEnter, 950);
    }
  });

  // Staggered scroll-triggered clip-path reveals
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!prefersReduced && 'IntersectionObserver' in window && revealItems.length) {
    root.setAttribute('data-motion', 'ready');

    function revealElement(el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      var markDone = function () {
        el.classList.add('has-revealed');
      };
      el.addEventListener('transitionend', function onEnd(ev) {
        if (ev.propertyName === 'transform' || ev.propertyName === 'clip-path') {
          markDone();
          el.removeEventListener('transitionend', onEnd);
        }
      });
      var stagger = parseInt(el.style.getPropertyValue('--stagger') || '0', 10) || 0;
      setTimeout(markDone, stagger * 60 + 640);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });

    revealVisibleInViewport = function () {
      var vh = window.innerHeight || 900;
      revealItems.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        if (el.getBoundingClientRect().top < vh) {
          revealElement(el);
          observer.unobserve(el);
        }
      });
    };

    requestAnimationFrame(revealVisibleInViewport);
  }
})();
