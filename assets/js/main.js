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

  /* 4. Product catalogue category filter (/products/) */
  var filterButtons = document.querySelectorAll('[data-filter-btn]');
  var filterCards = document.querySelectorAll('[data-category]');
  if (filterButtons.length > 0 && filterCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter-btn');
        filterButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        filterCards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          var visible = selected === 'all' || cat === selected;
          card.classList.toggle('is-hidden', !visible);
        });
      });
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
