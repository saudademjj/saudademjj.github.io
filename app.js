(function () {
  var root = document.documentElement;
  var langBtn = document.getElementById('lang-toggle');
  var themeBtn = document.getElementById('theme-toggle');
  var progressBar = document.getElementById('scroll-progress');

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

  function applyLang(lang) {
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

  applyLang(root.getAttribute('data-lang') || 'zh');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
      applyLang(next);
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Active nav highlighting & top scroll progress indicator
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a'));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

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
    });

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

  // Staggered scroll-triggered clip-path reveals
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && 'IntersectionObserver' in window && revealItems.length) {
    root.setAttribute('data-motion', 'ready');

    function revealElement(el) {
      el.classList.add('is-visible');
      el.addEventListener(
        'transitionend',
        function onEnd(ev) {
          if (ev.propertyName === 'transform') {
            el.classList.add('has-revealed');
            el.removeEventListener('transitionend', onEnd);
          }
        }
      );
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

    // Ensure items already visible in the initial viewport reveal smoothly on first frame
    requestAnimationFrame(revealVisibleInViewport);
  }
})();
