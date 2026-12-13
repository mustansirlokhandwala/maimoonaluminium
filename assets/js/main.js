/* Maimoon Aluminium Mart — Zero-dependency vanilla JS (CSP strict-safe) */
(function () {
  'use strict';

  var CONTACT_EMAIL = 'zuzermetal@yahoo.co.in';

  /* 1. Progressive reveal animation */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    var revealItems = document.querySelectorAll('[data-reveal]');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* 2. Accessible mobile navigation toggle */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.querySelector('[data-nav-menu]');
  if (navToggle && navMenu) {
    var closeMenu = function () {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* 3. Dynamic footer copyright year */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 4. Category filter (/products/ and /projects/) */
  var filterButtons = document.querySelectorAll('[data-filter-btn]');
  var filterCards = document.querySelectorAll('[data-category]');
  var filterGroups = document.querySelectorAll('[data-filter-group]');
  if (filterButtons.length > 0 && filterCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter-btn');
        filterButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        filterCards.forEach(function (card) {
          var cats = (card.getAttribute('data-category') || '').split(/\s+/);
          var visible = selected === 'all' || cats.indexOf(selected) !== -1;
          card.classList.toggle('is-hidden', !visible);
        });
        filterGroups.forEach(function (group) {
          var visibleChildren = group.querySelectorAll('[data-category]:not(.is-hidden)');
          group.classList.toggle('is-hidden', visibleChildren.length === 0);
        });
      });
    });
  }

  /* 4b. Zero-dependency accessible Lightbox (/projects/, /, /fabrication/) */
  var lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  if (lightboxTriggers.length > 0) {
    var lbRoot = document.createElement('div');
    lbRoot.className = 'lightbox';
    lbRoot.setAttribute('role', 'dialog');
    lbRoot.setAttribute('aria-modal', 'true');
    lbRoot.setAttribute('aria-labelledby', 'lightbox-title');
    lbRoot.hidden = true;

    var lbDialog = document.createElement('div');
    lbDialog.className = 'lightbox__dialog';

    var lbStage = document.createElement('div');
    lbStage.className = 'lightbox__stage';
    var lbImg = document.createElement('img');
    lbImg.className = 'lightbox__img';
    lbImg.alt = '';
    lbStage.appendChild(lbImg);

    var lbBar = document.createElement('div');
    lbBar.className = 'lightbox__bar';

    var lbMeta = document.createElement('div');
    lbMeta.className = 'lightbox__meta';
    var lbTitle = document.createElement('h3');
    lbTitle.id = 'lightbox-title';
    lbTitle.className = 'lightbox__title';
    var lbCaption = document.createElement('p');
    lbCaption.className = 'lightbox__caption';
    lbMeta.appendChild(lbTitle);
    lbMeta.appendChild(lbCaption);

    var lbControls = document.createElement('div');
    lbControls.className = 'lightbox__controls';

    var lbCounter = document.createElement('span');
    lbCounter.className = 'lightbox__counter';

    var lbPrev = document.createElement('button');
    lbPrev.type = 'button';
    lbPrev.className = 'lightbox__btn';
    lbPrev.setAttribute('aria-label', 'Previous photo');
    lbPrev.textContent = 'Prev';

    var lbNext = document.createElement('button');
    lbNext.type = 'button';
    lbNext.className = 'lightbox__btn';
    lbNext.setAttribute('aria-label', 'Next photo');
    lbNext.textContent = 'Next';

    var lbClose = document.createElement('button');
    lbClose.type = 'button';
    lbClose.className = 'lightbox__btn';
    lbClose.setAttribute('aria-label', 'Close photo viewer');
    lbClose.textContent = 'Close';

    lbControls.appendChild(lbCounter);
    lbControls.appendChild(lbPrev);
    lbControls.appendChild(lbNext);
    lbControls.appendChild(lbClose);

    lbBar.appendChild(lbMeta);
    lbBar.appendChild(lbControls);
    lbDialog.appendChild(lbStage);
    lbDialog.appendChild(lbBar);
    lbRoot.appendChild(lbDialog);
    document.body.appendChild(lbRoot);

    var activeItems = [];
    var activeIndex = 0;
    var lastFocused = null;

    var getVisibleTriggers = function () {
      var list = [];
      lightboxTriggers.forEach(function (t) {
        if (!t.closest('.is-hidden')) {
          list.push(t);
        }
      });
      return list;
    };

    var renderSlide = function () {
      var item = activeItems[activeIndex];
      if (!item) return;
      var src = item.getAttribute('data-lightbox') || '';
      var title = item.getAttribute('data-title') || '';
      var caption = item.getAttribute('data-caption') || '';
      lbImg.src = src;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbCaption.textContent = caption;
      lbCounter.textContent = (activeIndex + 1) + ' / ' + activeItems.length;
      var multi = activeItems.length > 1;
      lbPrev.classList.toggle('is-hidden', !multi);
      lbNext.classList.toggle('is-hidden', !multi);
    };

    var openLightbox = function (trigger) {
      activeItems = getVisibleTriggers();
      activeIndex = activeItems.indexOf(trigger);
      if (activeIndex < 0) activeIndex = 0;
      lastFocused = trigger;
      renderSlide();
      lbRoot.hidden = false;
      document.body.classList.add('lightbox-open');
      lbClose.focus();
    };

    var closeLightbox = function () {
      lbRoot.hidden = true;
      document.body.classList.remove('lightbox-open');
      lbImg.removeAttribute('src');
      if (lastFocused && lastFocused.focus) {
        lastFocused.focus();
      }
    };

    var stepSlide = function (delta) {
      if (activeItems.length <= 1) return;
      activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
      renderSlide();
    };

    lightboxTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openLightbox(trigger);
      });
    });

    lbPrev.addEventListener('click', function () {
      stepSlide(-1);
    });
    lbNext.addEventListener('click', function () {
      stepSlide(1);
    });
    lbClose.addEventListener('click', closeLightbox);

    lbRoot.addEventListener('click', function (event) {
      if (event.target === lbRoot) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (lbRoot.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        stepSlide(-1);
      } else if (event.key === 'ArrowRight') {
        stepSlide(1);
      }
    });
  }

  /* 5. Interactive Quote Builder (/contactus/) — zero innerHTML, safe mailto + clipboard */
  var quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    var nameInput = document.getElementById('quote-name');
    var companyInput = document.getElementById('quote-company');
    var emailInput = document.getElementById('quote-email');
    var phoneInput = document.getElementById('quote-phone');
    var categoryInput = document.getElementById('quote-category');
    var specsInput = document.getElementById('quote-specs');
    var previewBox = document.getElementById('quote-preview-text');
    var statusBox = document.getElementById('quote-status');
    var copyBtn = document.getElementById('quote-copy-btn');

    var cleanText = function (val, maxLen) {
      return String(val || '')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, maxLen);
    };

    var buildSummary = function () {
      var name = cleanText(nameInput.value, 120) || '[Your Name]';
      var company = cleanText(companyInput.value, 140);
      var email = cleanText(emailInput.value, 160) || '[Your Email]';
      var phone = cleanText(phoneInput.value, 40) || '[Your Phone]';
      var category = cleanText(categoryInput.value, 100) || 'General Aluminium Requirement';
      var details = String(specsInput.value || '').trim().slice(0, 1500) || '[Project specifications / dimensions / quantity]';

      var lines = [
        'Quote Inquiry — Maimoon Aluminium Mart',
        '----------------------------------------',
        'Name: ' + name
      ];
      if (company) {
        lines.push('Company / Firm: ' + company);
      }
      lines.push('Phone: ' + phone);
      lines.push('Email: ' + email);
      lines.push('Requirement Category: ' + category);
      lines.push('');
      lines.push('Specifications & Details:');
      lines.push(details);
      return lines.join('\n');
    };

    var updatePreview = function () {
      if (previewBox) {
        previewBox.textContent = buildSummary();
      }
    };

    var showStatus = function (message, isError) {
      if (!statusBox) return;
      statusBox.textContent = message;
      statusBox.classList.remove('is-hidden', 'form-status--success', 'form-status--error');
      statusBox.classList.add(isError ? 'form-status--error' : 'form-status--success');
    };

    [nameInput, companyInput, emailInput, phoneInput, categoryInput, specsInput].forEach(function (field) {
      if (field) {
        field.addEventListener('input', updatePreview);
        field.addEventListener('change', updatePreview);
      }
    });
    updatePreview();

    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        showStatus('Please fill in your name, phone number, email, and project details.', true);
        return;
      }

      var category = cleanText(categoryInput.value, 100);
      var name = cleanText(nameInput.value, 80);
      var subject = 'Quote Inquiry: ' + category + ' (' + name + ')';
      var body = buildSummary();
      var mailtoUrl =
        'mailto:' +
        CONTACT_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

      showStatus(
        'Opening your email app with a pre-filled inquiry to ' +
          CONTACT_EMAIL +
          '. If it does not open, use "Copy Inquiry Summary" below.',
        false
      );
      window.location.href = mailtoUrl;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildSummary();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              showStatus('Inquiry summary copied! Paste it into your email to ' + CONTACT_EMAIL + ' or message.', false);
            })
            .catch(function () {
              showStatus('Could not copy automatically. Please select and copy the preview box above.', true);
            });
        } else {
          showStatus('Please select and copy the inquiry text from the preview box above.', false);
        }
      });
    }
  }
})();
