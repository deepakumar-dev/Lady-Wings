/**
 * Lady Wings — Main Interactive Script (Vanilla JS)
 *
 * Reads all business facts, fees, courses, steps, and FAQs from
 * window.LADY_WINGS_CONFIG (js/config.js) and delegates form
 * submissions to window.LadyWingsAPI.submitBooking (js/api.js).
 */
(function () {
  'use strict';

  var CONFIG = window.LADY_WINGS_CONFIG;
  if (!CONFIG) {
    return;
  }

  /* Simple inline SVG line icons (no external icon libraries) */
  var ICONS = {
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    scooter:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M9 17.5h4.5l1.5-5h-3L10 9H8"/><path d="M14 7h2.5l1.5 10.5"/><path d="M12.5 7h4"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 14l1.8-5a2 2 0 0 1 1.9-1.3h6.6a2 2 0 0 1 1.9 1.3L19 14"/><rect x="3" y="13" width="18" height="5.5" rx="2"/><circle cx="7" cy="18.5" r="1.5"/><circle cx="17" cy="18.5" r="1.5"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/></svg>',
    message:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10Z"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>'
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === 'string') {
      node.textContent = text;
    }
    return node;
  }

  function courseIconMarkup(courseId) {
    if (courseId === 'two-wheeler') return ICONS.scooter;
    if (courseId === 'four-wheeler') return ICONS.car;
    return ICONS.compass;
  }

  /* ------------------------------------------------------------------------
     1. Populate static bindings & WhatsApp links from config.js
     ------------------------------------------------------------------------ */
  function hydrateConfigBindings() {
    var waUrl = CONFIG.buildWhatsAppUrl();

    document.querySelectorAll('[data-whatsapp-link]').forEach(function (link) {
      var customMsg = link.getAttribute('data-whatsapp-message');
      link.setAttribute(
        'href',
        customMsg ? CONFIG.buildWhatsAppUrl(customMsg) : waUrl
      );
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-phone-link]').forEach(function (link) {
      link.setAttribute('href', CONFIG.phoneHref);
      link.textContent = CONFIG.phoneDisplay;
    });

    document.querySelectorAll('[data-email-link]').forEach(function (link) {
      link.setAttribute('href', CONFIG.buildEmailUrl());
      link.textContent = CONFIG.email;
    });

    document.querySelectorAll('[data-email-cta]').forEach(function (link) {
      link.setAttribute('href', CONFIG.buildEmailUrl());
    });

    document.querySelectorAll('[data-config]').forEach(function (node) {
      var key = node.getAttribute('data-config');
      var parts = key ? key.split('.') : [];
      var val = CONFIG;
      for (var i = 0; i < parts.length; i++) {
        val = val && Object.prototype.hasOwnProperty.call(val, parts[i])
          ? val[parts[i]]
          : null;
      }
      if (typeof val === 'string') {
        node.textContent = val;
      }
    });

    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     2. Render navigation menus (desktop, mobile, footer)
     ------------------------------------------------------------------------ */
  function renderNavigation() {
    var desktopNav = document.getElementById('desktop-nav');
    var mobileNavList = document.getElementById('mobile-nav-list');
    var footerNavList = document.getElementById('footer-quick-links');

    if (desktopNav) {
      desktopNav.innerHTML = '';
      CONFIG.navigation.forEach(function (item, idx) {
        var a = el('a', 'nav-link' + (idx === 0 ? ' is-active' : ''), item.label);
        a.setAttribute('href', item.href);
        desktopNav.appendChild(a);
      });
    }

    if (mobileNavList) {
      mobileNavList.innerHTML = '';
      CONFIG.navigation.forEach(function (item) {
        var li = el('li');
        var a = el('a', 'mobile-nav__link', item.label);
        a.setAttribute('href', item.href);
        li.appendChild(a);
        mobileNavList.appendChild(li);
      });
    }

    if (footerNavList) {
      footerNavList.innerHTML = '';
      CONFIG.navigation.forEach(function (item) {
        var li = el('li');
        var a = el('a', '', item.label);
        a.setAttribute('href', item.href);
        li.appendChild(a);
        footerNavList.appendChild(li);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Render dynamic Home page sections from config.js
     ------------------------------------------------------------------------ */
  function renderTrustStrip() {
    var container = document.getElementById('trust-strip');
    if (!container) return;
    container.innerHTML = '';

    CONFIG.hero.trustPoints.forEach(function (point) {
      var item = el('div', 'trust-item');
      var iconWrap = el('span');
      iconWrap.innerHTML = ICONS.check;
      item.appendChild(iconWrap.firstChild);
      item.appendChild(el('span', '', point));
      container.appendChild(item);
    });
  }

  function courseDetailsHref(courseId) {
    if (courseId === 'two-wheeler') return '#two-wheeler-details';
    if (courseId === 'four-wheeler') return '#four-wheeler-details';
    return '#confident-drive-details';
  }

  function renderCourses() {
    var container = document.getElementById('courses-grid');
    if (!container) return;
    container.innerHTML = '';

    CONFIG.courses.forEach(function (course) {
      var card = el('article', 'course-card reveal');
      card.setAttribute('data-course-id', course.id);

      var top = el('div', 'course-card__top');
      top.appendChild(el('span', 'course-card__index', course.code));
      var iconBox = el('div', 'course-card__icon');
      iconBox.innerHTML = courseIconMarkup(course.id);
      top.appendChild(iconBox);
      card.appendChild(top);

      card.appendChild(el('h3', 'course-card__title', course.title));
      card.appendChild(el('p', 'course-card__subtitle', course.subtitle));
      card.appendChild(el('p', 'course-card__duration', course.durations));
      card.appendChild(el('p', 'course-card__desc', course.description));

      var list = el('ul', 'course-card__list');
      course.highlights.forEach(function (text) {
        var li = el('li');
        var checkWrap = el('span');
        checkWrap.innerHTML = ICONS.check;
        li.appendChild(checkWrap.firstChild);
        li.appendChild(el('span', '', text));
        list.appendChild(li);
      });
      card.appendChild(list);

      var footer = el('div', 'course-card__footer');
      footer.appendChild(el('p', 'course-card__note', course.note));

      var actions = el('div', 'course-card__actions');
      var cta = el('a', 'btn btn--primary btn--sm', 'Request this course');
      cta.setAttribute('href', '#booking-request');
      cta.addEventListener('click', function () {
        var select = document.getElementById('course-interest');
        if (select) {
          select.value = course.id;
        }
      });
      actions.appendChild(cta);

      var detailsLink = el('a', 'btn btn--ghost-navy btn--sm', 'Details & Fees');
      detailsLink.setAttribute('href', courseDetailsHref(course.id));
      actions.appendChild(detailsLink);

      footer.appendChild(actions);
      card.appendChild(footer);
      container.appendChild(card);
    });

    /* Interactive course track filter tabs */
    var filterButtons = document.querySelectorAll('[data-course-filter]');
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-course-filter') || 'all';
        filterButtons.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        container.classList.toggle('courses-grid--single', selected !== 'all');
        container.querySelectorAll('.course-card').forEach(function (card) {
          var show =
            selected === 'all' ||
            card.getAttribute('data-course-id') === selected;
          card.hidden = !show;
        });
      });
    });
  }

  function renderWhyChoose() {
    var container = document.getElementById('benefits-grid');
    if (!container) return;
    container.innerHTML = '';

    CONFIG.whyChoose.forEach(function (benefit) {
      var item = el('article', 'benefit-item reveal');
      var iconWrap = el('div', 'benefit-item__icon');
      iconWrap.innerHTML = ICONS[benefit.icon] || ICONS.shield;
      item.appendChild(iconWrap);
      item.appendChild(el('h3', 'benefit-item__title', benefit.title));
      item.appendChild(el('p', 'benefit-item__desc', benefit.description));
      container.appendChild(item);
    });
  }

  function renderTrainingSteps() {
    var container = document.getElementById('steps-grid');
    if (!container) return;
    container.innerHTML = '';

    CONFIG.trainingSteps.forEach(function (step) {
      var card = el('article', 'step-card reveal');
      card.appendChild(el('span', 'step-card__num', step.step));
      var body = el('div');
      body.appendChild(el('h3', 'step-card__title', step.title));
      body.appendChild(el('p', 'step-card__desc', step.description));
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderTrainingDetailsTabs() {
    var configSections =
      CONFIG.trainingDetailsTabs && CONFIG.trainingDetailsTabs.tabs;
    if (!Array.isArray(configSections)) return;

    var containerMap = {
      'two-wheeler': 'section-two-wheeler',
      'four-wheeler': 'section-four-wheeler',
      'confident-drive': 'section-confident-drive',
      'rules-conditions': 'section-rules-conditions'
    };

    configSections.forEach(function (section) {
      var targetId = containerMap[section.id];
      var container = targetId ? document.getElementById(targetId) : null;
      if (!container) return;

      container.innerHTML = '';

      var list = el('dl', 'details-list');
      section.items.forEach(function (item) {
        var row = el('div', 'details-row');
        row.appendChild(el('dt', 'details-row__title', item.title));
        var desc = el('dd', 'details-row__desc');
        desc.appendChild(document.createTextNode(item.text));
        if (item.statusLabel) {
          desc.appendChild(document.createTextNode(' '));
          desc.appendChild(
            el('span', 'details-row__status', item.statusLabel)
          );
        }
        row.appendChild(desc);
        list.appendChild(row);
      });

      container.appendChild(list);
    });
  }

  function renderFees() {
    var fwList = document.getElementById('four-wheeler-fees');
    var twList = document.getElementById('two-wheeler-fees');
    var refresherEl = document.getElementById('refresher-fee-label');

    /* Four-wheeler fees — ALWAYS separate line items, never summed */
    if (fwList) {
      fwList.innerHTML = '';
      CONFIG.fees.fourWheeler.forEach(function (item) {
        var row = el('li', 'fee-row');
        row.appendChild(el('span', 'fee-row__label', item.course));
        var amounts = el('div', 'fee-row__amounts');
        amounts.appendChild(
          el('span', 'fee-row__primary', item.courseFee + ' course fee')
        );
        amounts.appendChild(
          el(
            'span',
            'fee-row__separate',
            '+ ' + item.licenceFee + ' licence assistance fee'
          )
        );
        row.appendChild(amounts);
        fwList.appendChild(row);
      });
    }

    /* Two-wheeler fees — separate licence assistance fee line item */
    if (twList) {
      twList.innerHTML = '';
      CONFIG.fees.twoWheeler.forEach(function (item) {
        var row = el('li', 'fee-row');
        row.appendChild(el('span', 'fee-row__label', item.course));
        var amounts = el('div', 'fee-row__amounts');
        amounts.appendChild(el('span', 'fee-row__primary', item.fee));
        row.appendChild(amounts);
        twList.appendChild(row);
      });

      var licRow = el('li', 'fee-row');
      licRow.appendChild(
        el('span', 'fee-row__label', 'Two-wheeler licence assistance fee')
      );
      var licAmounts = el('div', 'fee-row__amounts');
      licAmounts.appendChild(
        el('span', 'fee-row__separate', CONFIG.fees.twoWheelerLicenceFee)
      );
      licRow.appendChild(licAmounts);
      twList.appendChild(licRow);
    }

    if (refresherEl) {
      refresherEl.textContent = CONFIG.fees.refresherCourse.feeLabel;
    }
  }

  function renderFaqs() {
    var container = document.getElementById('faq-list');
    var toggleMoreBtn = document.getElementById('faq-show-all');
    if (!container) return;
    container.innerHTML = '';

    var initialVisible = 5;

    CONFIG.faqs.forEach(function (faq, idx) {
      var item = el('div', 'faq-item' + (idx >= initialVisible ? ' is-hidden' : ''));
      var triggerId = 'faq-trigger-' + idx;
      var panelId = 'faq-panel-' + idx;

      var button = el('button', 'faq-trigger');
      button.setAttribute('type', 'button');
      button.setAttribute('id', triggerId);
      button.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      button.setAttribute('aria-controls', panelId);
      button.appendChild(el('span', '', faq.question));

      var iconWrap = el('span');
      iconWrap.innerHTML = ICONS.plus;
      button.appendChild(iconWrap.firstChild);

      var panel = el('div', 'faq-panel');
      panel.setAttribute('id', panelId);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', triggerId);
      if (idx !== 0) {
        panel.hidden = true;
      }
      panel.appendChild(el('p', '', faq.answer));

      button.addEventListener('click', function () {
        var expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
      });

      item.appendChild(button);
      item.appendChild(panel);
      container.appendChild(item);
    });

    if (toggleMoreBtn) {
      var expandedAll = false;
      toggleMoreBtn.addEventListener('click', function () {
        expandedAll = !expandedAll;
        var items = container.querySelectorAll('.faq-item');
        items.forEach(function (item, i) {
          if (i >= initialVisible) {
            item.classList.toggle('is-hidden', !expandedAll);
          }
        });
        toggleMoreBtn.textContent = expandedAll
          ? 'Show fewer questions'
          : 'View all ' + CONFIG.faqs.length + ' FAQs';
        toggleMoreBtn.setAttribute('aria-expanded', expandedAll ? 'true' : 'false');
      });
      toggleMoreBtn.textContent = 'View all ' + CONFIG.faqs.length + ' FAQs';
    }
  }

  /* ------------------------------------------------------------------------
     4. Header scroll state, active nav highlight & accessible mobile menu
     ------------------------------------------------------------------------ */
  function initHeaderAndMenu() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');

    function setMenuOpen(open) {
      if (!toggle || !mobileNav) return;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggle && mobileNav) {
      toggle.addEventListener('click', function () {
        var isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });

      mobileNav.addEventListener('click', function (e) {
        if (e.target === mobileNav || e.target.closest('a')) {
          setMenuOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false);
          toggle.focus();
        }
      });
    }

    window.addEventListener(
      'scroll',
      function () {
        if (header) {
          header.classList.toggle('is-scrolled', window.scrollY > 12);
        }
      },
      { passive: true }
    );

    /* Highlight active nav link as user scrolls */
    var navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    var sectionIds = [
      'home',
      'instructor',
      'courses',
      'two-wheeler-details',
      'four-wheeler-details',
      'rules-conditions',
      'faqs',
      'contact'
    ];
    if ('IntersectionObserver' in window && navLinks.length) {
      var sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = '#' + entry.target.id;
              navLinks.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('href') === id);
              });
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' }
      );

      sectionIds.forEach(function (id) {
        var section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Subtle scroll-reveal animations (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* ------------------------------------------------------------------------
     6. Enquiry & booking-request form validation and submission
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;

    var submitBtn = document.getElementById('form-submit-btn');
    var statusBox = document.getElementById('form-status');

    function setError(fieldId, message) {
      var input = document.getElementById(fieldId);
      var errEl = document.getElementById(fieldId + '-error');
      if (input) {
        input.classList.toggle('is-invalid', Boolean(message));
        if (message) {
          input.setAttribute('aria-invalid', 'true');
        } else {
          input.removeAttribute('aria-invalid');
        }
      }
      if (errEl) {
        errEl.textContent = message || '';
      }
    }

    function copyText(text, onDone) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { onDone(true); },
          function () { onDone(false); }
        );
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        var ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (_e) {
          ok = false;
        }
        document.body.removeChild(temp);
        onDone(ok);
      }
    }

    function showStatus(kind, title, message, showContactActions, extra) {
      if (!statusBox) return;
      statusBox.className = 'form-status form-status--' + kind;
      statusBox.innerHTML = '';
      statusBox.appendChild(el('strong', 'form-status__title', title));
      statusBox.appendChild(el('span', '', message));

      if (extra && extra.messageText) {
        var preview = el('pre', 'message-preview', extra.messageText);
        statusBox.appendChild(preview);
      }

      if (showContactActions || (extra && extra.actions)) {
        var actions = el('div', 'form-status__actions');

        if (extra && extra.gmailUrl) {
          var gmailBtn = el('a', 'btn btn--primary btn--sm', 'Open in Gmail');
          gmailBtn.setAttribute('href', extra.gmailUrl);
          gmailBtn.setAttribute('target', '_blank');
          gmailBtn.setAttribute('rel', 'noopener noreferrer');
          actions.appendChild(gmailBtn);
        }

        if (extra && extra.mailtoUrl) {
          var mailAppBtn = el('a', 'btn btn--secondary btn--sm', 'Open Mail App');
          mailAppBtn.setAttribute('href', extra.mailtoUrl);
          actions.appendChild(mailAppBtn);
        }

        if (extra && extra.waUrl) {
          var waOpenBtn = el('a', 'btn btn--primary btn--sm', 'Open WhatsApp');
          waOpenBtn.setAttribute('href', extra.waUrl);
          waOpenBtn.setAttribute('target', '_blank');
          waOpenBtn.setAttribute('rel', 'noopener noreferrer');
          actions.appendChild(waOpenBtn);
        }

        if (extra && extra.messageText) {
          var copyBtn = el('button', 'btn btn--ghost-navy btn--sm', 'Copy Message');
          copyBtn.setAttribute('type', 'button');
          copyBtn.addEventListener('click', function () {
            copyText(extra.messageText, function (ok) {
              copyBtn.textContent = ok ? 'Copied!' : 'Select & copy above';
              window.setTimeout(function () {
                copyBtn.textContent = 'Copy Message';
              }, 2200);
            });
          });
          actions.appendChild(copyBtn);
        }

        if (showContactActions) {
          var waBtn = el('a', 'btn btn--primary btn--sm', 'Enquire on WhatsApp');
          waBtn.setAttribute('href', CONFIG.buildWhatsAppUrl());
          waBtn.setAttribute('target', '_blank');
          waBtn.setAttribute('rel', 'noopener noreferrer');
          actions.appendChild(waBtn);

          var mailBtn = el('a', 'btn btn--secondary btn--sm', 'Open in Gmail');
          mailBtn.setAttribute('href', CONFIG.buildGmailUrl());
          mailBtn.setAttribute('target', '_blank');
          mailBtn.setAttribute('rel', 'noopener noreferrer');
          actions.appendChild(mailBtn);
        }

        statusBox.appendChild(actions);
      }

      statusBox.hidden = false;
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function normalizePhone(raw) {
      return String(raw || '').replace(/[\s\-()]/g, '');
    }

    function isValidPhone(raw) {
      var cleaned = normalizePhone(raw);
      return /^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned);
    }

    function validate() {
      var isValid = true;
      var firstInvalid = null;

      function fail(id, msg) {
        setError(id, msg);
        isValid = false;
        if (!firstInvalid) {
          firstInvalid = document.getElementById(id);
        }
      }

      var fullName = (document.getElementById('full-name').value || '').trim();
      var phone = (document.getElementById('phone-number').value || '').trim();
      var email = (document.getElementById('email-address').value || '').trim();
      var course = document.getElementById('course-interest').value;
      var ageConfirmed = document.getElementById('age-confirm').checked;
      var consentConfirmed = document.getElementById('consent-confirm').checked;

      ['full-name', 'phone-number', 'email-address', 'course-interest', 'age-confirm', 'consent-confirm'].forEach(function (id) {
        setError(id, '');
      });

      if (fullName.length < 2) {
        fail('full-name', 'Please enter your full name.');
      }

      if (!phone) {
        fail('phone-number', 'Please enter your phone or WhatsApp number.');
      } else if (!isValidPhone(phone)) {
        fail('phone-number', 'Please enter a valid 10-digit Indian mobile number.');
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fail('email-address', 'Please enter a valid email address, or leave this blank.');
      }

      if (!course) {
        fail('course-interest', 'Please select a course option.');
      }

      if (!ageConfirmed) {
        fail('age-confirm', 'Please confirm that you are 18 years of age or older.');
      }

      if (!consentConfirmed) {
        fail('consent-confirm', 'Please agree to be contacted regarding this enquiry.');
      }

      if (firstInvalid) {
        firstInvalid.focus();
      }
      return isValid;
    }

    function collectFormData() {
      var courseSelect = document.getElementById('course-interest');
      var courseLabel =
        courseSelect && courseSelect.selectedIndex > 0
          ? courseSelect.options[courseSelect.selectedIndex].text
          : courseSelect.value;

      return {
        fullName: (document.getElementById('full-name').value || '').trim(),
        phone: normalizePhone(document.getElementById('phone-number').value),
        email: (document.getElementById('email-address').value || '').trim(),
        contactMethod: document.getElementById('contact-method').value,
        courseInterest: courseSelect.value,
        courseLabel: courseLabel,
        experienceLevel: document.getElementById('experience-level').value,
        preferredStartDate: document.getElementById('preferred-date').value,
        preferredDays: document.getElementById('preferred-days').value,
        preferredTime: document.getElementById('preferred-time').value,
        locationPreference: (document.getElementById('location-pref').value || '').trim(),
        message: (document.getElementById('message-notes').value || '').trim(),
        ageConfirmed18Plus: document.getElementById('age-confirm').checked,
        consentToContact: document.getElementById('consent-confirm').checked
      };
    }

    function formatEnquiryMessage(data) {
      var lines = [
        'Hello Lady Wings, I would like to submit an enquiry / booking request:',
        '',
        'Full name: ' + data.fullName,
        'Phone / WhatsApp: ' + data.phone
      ];
      if (data.email) lines.push('Email: ' + data.email);
      lines.push('Preferred contact method: ' + data.contactMethod);
      lines.push('Course interest: ' + (data.courseLabel || data.courseInterest));
      lines.push('Experience level: ' + data.experienceLevel);
      if (data.preferredStartDate) lines.push('Preferred start date: ' + data.preferredStartDate);
      lines.push('Preferred days: ' + data.preferredDays);
      lines.push('Preferred time window: ' + data.preferredTime);
      if (data.locationPreference) lines.push('Location preference: ' + data.locationPreference);
      if (data.message) lines.push('Notes: ' + data.message);
      lines.push('');
      lines.push('Confirmed 18+ years old: Yes');
      lines.push('Consent to be contacted: Yes');
      return lines.join('\n');
    }

    var sendWaBtn = document.getElementById('send-whatsapp-btn');
    if (sendWaBtn) {
      sendWaBtn.addEventListener('click', function (event) {
        if (statusBox) statusBox.hidden = true;
        if (!validate()) {
          event.preventDefault();
          return;
        }
        var data = collectFormData();
        var msg = formatEnquiryMessage(data);
        var waUrl = CONFIG.buildWhatsAppUrl(msg);
        sendWaBtn.setAttribute('href', waUrl);
        showStatus(
          'info',
          'WhatsApp enquiry ready',
          'If WhatsApp did not open automatically, use Open WhatsApp or Copy Message below. Your slot is not confirmed until Lady Wings contacts you.',
          false,
          {
            actions: true,
            waUrl: waUrl,
            messageText: msg
          }
        );
      });
    }

    var sendEmailBtn = document.getElementById('send-email-btn');
    if (sendEmailBtn) {
      sendEmailBtn.addEventListener('click', function (event) {
        event.preventDefault();
        if (statusBox) statusBox.hidden = true;
        if (!validate()) {
          return;
        }
        var data = collectFormData();
        var subject =
          'Driving Training Enquiry — ' +
          (data.courseLabel || data.courseInterest) +
          ' (' +
          data.fullName +
          ')';
        var body = formatEnquiryMessage(data);
        var mailtoUrl = CONFIG.buildEmailUrl(subject, body);
        var gmailUrl = CONFIG.buildGmailUrl(subject, body);
        sendEmailBtn.setAttribute('href', mailtoUrl);
        showStatus(
          'info',
          'Email enquiry ready for ' + CONFIG.email,
          'Choose Open in Gmail (works in any browser), Open Mail App, or Copy Message below. Your slot is not confirmed until Lady Wings contacts you.',
          false,
          {
            actions: true,
            gmailUrl: gmailUrl,
            mailtoUrl: mailtoUrl,
            messageText: 'Subject: ' + subject + '\n\n' + body
          }
        );
      });
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (statusBox) {
        statusBox.hidden = true;
      }

      if (!validate()) {
        return;
      }

      var formData = collectFormData();

      var originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting request...';

      try {
        var result = await window.LadyWingsAPI.submitBooking(formData);
        if (result.status === 'demo') {
          showStatus(
            'info',
            'Send directly via WhatsApp or Email',
            result.message,
            true
          );
        } else {
          showStatus(
            'success',
            'Request received (not a confirmed booking)',
            result.message,
            false
          );
          form.reset();
        }
      } catch (_err) {
        showStatus(
          'error',
          'Could not send request',
          CONFIG.formMessages.errorGeneric,
          true
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Interactive Quick Enquiry Modal (supports both Email and WhatsApp)
     ------------------------------------------------------------------------ */
  function initEmailModal() {
    var modal = document.getElementById('email-modal');
    if (!modal) return;

    var titleEl = document.getElementById('email-modal-title');
    var descEl = document.getElementById('email-modal-desc');
    var recipientRow = document.getElementById('modal-recipient-row');
    var addrEl = document.getElementById('email-modal-address');
    var copyRecipientBtn = document.getElementById('copy-email-btn');
    var channelTabs = modal.querySelectorAll('[data-modal-channel]');

    var form = document.getElementById('modal-enquiry-form');
    var submitBtn = document.getElementById('modal-submit-btn');

    var readyStep = document.getElementById('modal-ready');
    var readyBanner = document.getElementById('modal-ready-banner');
    var readyTitle = document.getElementById('modal-ready-title');
    var readyText = document.getElementById('modal-ready-text');
    var previewEl = document.getElementById('modal-message-preview');
    var emailActions = document.getElementById('modal-email-actions');
    var waActions = document.getElementById('modal-whatsapp-actions');
    var gmailLink = document.getElementById('email-modal-gmail');
    var mailtoLink = document.getElementById('email-modal-mailto');
    var waOpenLink = document.getElementById('modal-whatsapp-open');
    var copyMsgBtn = document.getElementById('modal-copy-msg-btn');
    var editBtn = document.getElementById('modal-edit-btn');
    var statusEl = document.getElementById('email-modal-status');

    var activeChannel = 'email';
    var lastTrigger = null;
    var lastEmailText = '';
    var lastWaText = '';

    function currentPreparedText() {
      return activeChannel === 'whatsapp' ? lastWaText : lastEmailText;
    }

    function copyTextValue(text, onDone) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { onDone(true); },
          function () { onDone(false); }
        );
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        var ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (_e) {
          ok = false;
        }
        document.body.removeChild(temp);
        onDone(ok);
      }
    }

    function setChannel(channel) {
      activeChannel = channel === 'whatsapp' ? 'whatsapp' : 'email';
      var isWa = activeChannel === 'whatsapp';

      channelTabs.forEach(function (tab) {
        var selected = tab.getAttribute('data-modal-channel') === activeChannel;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      });

      if (titleEl) {
        titleEl.textContent = isWa ? 'Enquire on WhatsApp' : 'Enquire by Email';
      }
      if (descEl) {
        descEl.textContent = isWa
          ? 'Answer a few quick questions below, then click send to open WhatsApp chat with all details filled in.'
          : 'Answer a few quick questions below, then click send to open your email to Lady Wings with all details filled in.';
      }
      if (recipientRow) {
        recipientRow.classList.toggle('is-whatsapp', isWa);
      }
      if (addrEl) {
        addrEl.textContent = isWa
          ? '+' + CONFIG.whatsappCountryCode + ' ' + CONFIG.whatsappNumber
          : CONFIG.email;
      }
      if (copyRecipientBtn) {
        copyRecipientBtn.textContent = isWa ? 'Copy Number' : 'Copy Email';
      }
      if (submitBtn) {
        submitBtn.textContent = isWa ? 'Send Enquiry to WhatsApp' : 'Send Enquiry to Email';
        submitBtn.classList.toggle('btn--whatsapp', isWa);
        submitBtn.classList.toggle('btn--primary', !isWa);
      }
      if (statusEl) statusEl.textContent = '';

      /* If already on the ready step, switch the action panel and preview to match */
      if (readyStep && !readyStep.hidden && (lastEmailText || lastWaText)) {
        if (previewEl) previewEl.textContent = currentPreparedText();
        if (readyBanner) readyBanner.classList.toggle('is-whatsapp', isWa);
        if (emailActions) emailActions.hidden = isWa;
        if (waActions) waActions.hidden = !isWa;
        if (readyTitle) {
          readyTitle.textContent = isWa ? 'WhatsApp chat message ready' : 'Email enquiry ready';
        }
        if (readyText) {
          readyText.textContent = isWa
            ? 'Click Open WhatsApp Chat & Send below to open WhatsApp (+' + CONFIG.whatsappCountryCode + ' ' + CONFIG.whatsappNumber + ') with these details pre-filled.'
            : 'Click Open in Gmail & Send or Open Mail App & Send below to deliver these details to ' + CONFIG.email + '.';
        }
      }
    }

    function setFieldError(id, msg) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-error');
      if (input) {
        input.classList.toggle('is-invalid', Boolean(msg));
        if (msg) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
      if (err) err.textContent = msg || '';
    }

    function validateModalForm() {
      var valid = true;
      var firstInvalid = null;

      function fail(id, msg) {
        setFieldError(id, msg);
        valid = false;
        if (!firstInvalid) firstInvalid = document.getElementById(id);
      }

      ['modal-full-name', 'modal-phone', 'modal-course', 'modal-email', 'modal-age-confirm', 'modal-consent'].forEach(function (id) {
        setFieldError(id, '');
      });

      var name = (document.getElementById('modal-full-name').value || '').trim();
      var phone = (document.getElementById('modal-phone').value || '').trim();
      var course = document.getElementById('modal-course').value;
      var email = (document.getElementById('modal-email').value || '').trim();
      var ageOk = document.getElementById('modal-age-confirm').checked;
      var consentOk = document.getElementById('modal-consent').checked;

      var cleanedPhone = phone.replace(/[\s\-()]/g, '');

      if (name.length < 2) {
        fail('modal-full-name', 'Please enter your full name.');
      }
      if (!phone) {
        fail('modal-phone', 'Please enter your phone or WhatsApp number.');
      } else if (!/^(?:\+?91|0)?[6-9]\d{9}$/.test(cleanedPhone)) {
        fail('modal-phone', 'Please enter a valid 10-digit Indian mobile number.');
      }
      if (!course) {
        fail('modal-course', 'Please select a course option.');
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fail('modal-email', 'Please enter a valid email address, or leave blank.');
      }
      if (!ageOk) {
        fail('modal-age-confirm', 'Please confirm you are 18 years of age or older.');
      }
      if (!consentOk) {
        fail('modal-consent', 'Please agree to be contacted regarding this enquiry.');
      }

      if (firstInvalid) firstInvalid.focus();
      return valid;
    }

    function buildModalPayload() {
      var data = {
        fullName: (document.getElementById('modal-full-name').value || '').trim(),
        phone: (document.getElementById('modal-phone').value || '').replace(/[\s\-()]/g, ''),
        course: document.getElementById('modal-course').value,
        experience: document.getElementById('modal-experience').value,
        time: document.getElementById('modal-time').value,
        email: (document.getElementById('modal-email').value || '').trim(),
        message: (document.getElementById('modal-message').value || '').trim()
      };

      var lines = [
        'Hello Lady Wings, I would like to enquire about driving training:',
        '',
        'Full name: ' + data.fullName,
        'Phone / WhatsApp: ' + data.phone
      ];
      if (data.email) lines.push('Email: ' + data.email);
      lines.push('Course interest: ' + data.course);
      lines.push('Experience level: ' + data.experience);
      lines.push('Preferred available time: ' + data.time);
      if (data.message) lines.push('Questions / notes: ' + data.message);
      lines.push('');
      lines.push('Confirmed 18+ years old: Yes');
      lines.push('Consent to be contacted: Yes');

      var body = lines.join('\n');
      var subject = 'Driving Training Enquiry — ' + data.course + ' (' + data.fullName + ')';

      return {
        subject: subject,
        body: body,
        gmailUrl: CONFIG.buildGmailUrl(subject, body),
        mailtoUrl: CONFIG.buildEmailUrl(subject, body),
        waUrl: CONFIG.buildWhatsAppUrl(body)
      };
    }

    function showFormStep() {
      if (form) form.hidden = false;
      if (readyStep) readyStep.hidden = true;
      if (statusEl) statusEl.textContent = '';
    }

    function openModal(channel, trigger) {
      lastTrigger = trigger || null;
      setChannel(channel);
      showFormStep();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      var nameInput = document.getElementById('modal-full-name');
      if (nameInput) nameInput.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    /* Intercept Email triggers */
    document.querySelectorAll('[data-email-cta], [data-email-link]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        openModal('email', link);
      });
    });

    /* Intercept WhatsApp triggers */
    document.querySelectorAll('[data-whatsapp-link]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        openModal('whatsapp', link);
      });
    });

    channelTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setChannel(tab.getAttribute('data-modal-channel'));
      });
    });

    modal.querySelectorAll('[data-close-email-modal]').forEach(function (elClose) {
      elClose.addEventListener('click', closeModal);
    });

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (statusEl) statusEl.textContent = '';
        if (!validateModalForm()) {
          return;
        }

        var payload = buildModalPayload();
        var isWa = activeChannel === 'whatsapp';

        lastWaText = payload.body;
        lastEmailText = 'To: ' + CONFIG.email + '\nSubject: ' + payload.subject + '\n\n' + payload.body;

        if (gmailLink) gmailLink.setAttribute('href', payload.gmailUrl);
        if (mailtoLink) mailtoLink.setAttribute('href', payload.mailtoUrl);
        if (waOpenLink) waOpenLink.setAttribute('href', payload.waUrl);
        if (previewEl) previewEl.textContent = currentPreparedText();

        if (readyBanner) readyBanner.classList.toggle('is-whatsapp', isWa);
        if (emailActions) emailActions.hidden = isWa;
        if (waActions) waActions.hidden = !isWa;

        if (readyTitle) {
          readyTitle.textContent = isWa ? 'WhatsApp chat message ready' : 'Email enquiry ready';
        }
        if (readyText) {
          readyText.textContent = isWa
            ? 'Click Open WhatsApp Chat & Send below to open WhatsApp (+' + CONFIG.whatsappCountryCode + ' ' + CONFIG.whatsappNumber + ') with these details pre-filled.'
            : 'Click Open in Gmail & Send or Open Mail App & Send below to send these details to ' + CONFIG.email + '.';
        }

        form.hidden = true;
        if (readyStep) readyStep.hidden = false;

        if (isWa && waOpenLink) waOpenLink.focus();
        else if (!isWa && gmailLink) gmailLink.focus();
      });
    }

    if (editBtn) {
      editBtn.addEventListener('click', function () {
        showFormStep();
        var nameInput = document.getElementById('modal-full-name');
        if (nameInput) nameInput.focus();
      });
    }

    if (copyRecipientBtn) {
      copyRecipientBtn.addEventListener('click', function () {
        var value = activeChannel === 'whatsapp'
          ? '+' + CONFIG.whatsappCountryCode + CONFIG.whatsappNumber
          : CONFIG.email;
        copyTextValue(value, function (ok) {
          var resetLabel = activeChannel === 'whatsapp' ? 'Copy Number' : 'Copy Email';
          copyRecipientBtn.textContent = ok ? 'Copied!' : 'Copy failed';
          if (statusEl) {
            statusEl.textContent = ok ? 'Copied ' + value + ' to clipboard.' : 'Please copy manually: ' + value;
          }
          window.setTimeout(function () {
            copyRecipientBtn.textContent = resetLabel;
          }, 2200);
        });
      });
    }

    if (copyMsgBtn) {
      copyMsgBtn.addEventListener('click', function () {
        var textToCopy = currentPreparedText();
        if (!textToCopy) return;
        copyTextValue(textToCopy, function (ok) {
          copyMsgBtn.textContent = ok ? 'Copied!' : 'Select & copy above';
          if (statusEl) {
            statusEl.textContent = ok ? 'Enquiry message copied to clipboard.' : 'Please select and copy the message above.';
          }
          window.setTimeout(function () {
            copyMsgBtn.textContent = 'Copy Message';
          }, 2200);
        });
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });

    return {
      open: function (channel, trigger, prefill) {
        if (prefill) {
          var courseSel = document.getElementById('modal-course');
          var expSel = document.getElementById('modal-experience');
          var msgInput = document.getElementById('modal-message');
          if (courseSel && prefill.course) courseSel.value = prefill.course;
          if (expSel && prefill.experience) expSel.value = prefill.experience;
          if (msgInput && typeof prefill.message === 'string') msgInput.value = prefill.message;
        }
        openModal(channel, trigger);
      }
    };
  }

  /* --------------------------------------------------------------------------
     Interactive Curriculum Syllabus Tabs (Theory / Simulation / Practical)
     -------------------------------------------------------------------------- */
  function initCurriculumTabs() {
    var tabs = document.querySelectorAll('[data-curr-tab]');
    var panels = document.querySelectorAll('[data-curr-panel]');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-curr-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-curr-panel') !== key;
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Package & Add-On Estimator (keeps fees strictly separated)
     -------------------------------------------------------------------------- */
  function initPlanEstimator(enquiryModalApi) {
    var pkgSelect = document.getElementById('est-package');
    var licenceCheck = document.getElementById('est-licence');
    var ownVehicleCheck = document.getElementById('est-own-vehicle');
    var theorySimCheck = document.getElementById('est-theory-sim');
    var pkgLabelEl = document.getElementById('est-pkg-label');
    var pkgFeeEl = document.getElementById('est-pkg-fee');
    var licenceRow = document.getElementById('est-licence-row');
    var licenceFeeEl = document.getElementById('est-licence-fee');
    var notesEl = document.getElementById('est-notes');
    var waBtn = document.getElementById('est-enquire-wa');
    var emailBtn = document.getElementById('est-enquire-email');

    if (!pkgSelect || !pkgLabelEl || !pkgFeeEl) return;

    var PACKAGES = {
      'tw-5': {
        label: 'Two-Wheeler — 5 Classes',
        fee: 'Rs 2,500',
        licenceFee: 'Rs 2,000',
        courseOption: 'Two-Wheeler Training',
        experience: 'Complete beginner'
      },
      'tw-10': {
        label: 'Two-Wheeler — 10 Classes',
        fee: 'Rs 5,000',
        licenceFee: 'Rs 2,000',
        courseOption: 'Two-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-10': {
        label: 'Four-Wheeler — 10 Days',
        fee: 'Rs 8,500',
        licenceFee: 'Rs 2,750',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-15': {
        label: 'Four-Wheeler — 15 Days',
        fee: 'Rs 10,000',
        licenceFee: 'Rs 2,750',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-20': {
        label: 'Four-Wheeler — 20 Days',
        fee: 'Rs 14,250',
        licenceFee: 'Rs 2,750',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      refresher: {
        label: 'Refresher / Confident Drive',
        fee: 'To be confirmed',
        licenceFee: 'To be confirmed',
        courseOption: 'Refresher / Confidence Course',
        experience: 'Existing driver (refresher)'
      }
    };

    function getSelectedState() {
      var key = pkgSelect.value;
      var pkg = PACKAGES[key] || PACKAGES['fw-15'];
      var addOns = [];
      if (licenceCheck && licenceCheck.checked) {
        addOns.push('Optional RTO Licence Assistance (separate fee: ' + pkg.licenceFee + ')');
      }
      if (ownVehicleCheck && ownVehicleCheck.checked) {
        addOns.push('Enquire about Own Vehicle practice option');
      }
      if (theorySimCheck && theorySimCheck.checked) {
        addOns.push('Ask about Theory & Simulation session schedule');
      }
      return { pkg: pkg, addOns: addOns };
    }

    function updateSummary() {
      var state = getSelectedState();
      pkgLabelEl.textContent = state.pkg.label;
      pkgFeeEl.textContent = state.pkg.fee;

      if (licenceRow && licenceFeeEl) {
        var showLic = Boolean(licenceCheck && licenceCheck.checked);
        licenceRow.hidden = !showLic;
        if (showLic) licenceFeeEl.textContent = state.pkg.licenceFee;
      }

      if (notesEl) {
        var extraNotes = [];
        if (ownVehicleCheck && ownVehicleCheck.checked) {
          extraNotes.push('Own vehicle practice option: confirm eligibility & schedule.');
        }
        if (theorySimCheck && theorySimCheck.checked) {
          extraNotes.push('Theory & simulation classes: confirm availability & hours.');
        }
        if (extraNotes.length) {
          notesEl.innerHTML = '<ul>' + extraNotes.map(function (t) {
            return '<li>' + t + '</li>';
          }).join('') + '</ul>';
        } else {
          notesEl.innerHTML = '';
        }
      }
    }

    function openEnquiry(channel) {
      if (!enquiryModalApi || typeof enquiryModalApi.open !== 'function') return;
      var state = getSelectedState();
      var lines = [
        'Selected package: ' + state.pkg.label + ' (' + state.pkg.fee + ')'
      ];
      if (state.addOns.length) {
        lines.push('Add-ons / questions: ' + state.addOns.join('; '));
      }
      enquiryModalApi.open(channel, null, {
        course: state.pkg.courseOption,
        experience: state.pkg.experience,
        message: lines.join('\n')
      });
    }

    [pkgSelect, licenceCheck, ownVehicleCheck, theorySimCheck].forEach(function (el) {
      if (el) el.addEventListener('change', updateSummary);
    });
    if (waBtn) waBtn.addEventListener('click', function () { openEnquiry('whatsapp'); });
    if (emailBtn) emailBtn.addEventListener('click', function () { openEnquiry('email'); });

    updateSummary();
  }

  /* --------------------------------------------------------------------------
     Opening Course Recommender Quiz Modal
     -------------------------------------------------------------------------- */
  function initCourseQuizModal(enquiryModalApi) {
    var modal = document.getElementById('course-quiz-modal');
    if (!modal) return;

    var form = document.getElementById('course-quiz-form');
    var resultWrap = document.getElementById('quiz-result');
    var errorEl = document.getElementById('quiz-error');
    var titleEl = document.getElementById('quiz-result-title');
    var reasonEl = document.getElementById('quiz-result-reason');
    var feesEl = document.getElementById('quiz-result-fees');
    var licenceBox = document.getElementById('quiz-result-licence');
    var licenceFeeEl = document.getElementById('quiz-result-licence-fee');
    var viewBtn = document.getElementById('quiz-view-course-btn');
    var waBtn = document.getElementById('quiz-enquire-wa-btn');
    var emailBtn = document.getElementById('quiz-enquire-email-btn');
    var retakeBtn = document.getElementById('quiz-retake-btn');
    var closeBtn = modal.querySelector('.quiz-modal__close');

    var STORAGE_KEY = 'lw_quiz_seen';
    var lastTrigger = null;
    var currentRecommendation = null;

    function markSeen() {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (_e) {
        /* Ignore storage errors under restricted file:// contexts */
      }
    }

    function hasSeen() {
      try {
        return window.sessionStorage.getItem(STORAGE_KEY) === '1';
      } catch (_e) {
        return false;
      }
    }

    function showQuestionStep() {
      if (form) form.hidden = false;
      if (resultWrap) resultWrap.hidden = true;
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = '';
      }
    }

    function openQuiz(trigger) {
      lastTrigger = trigger || null;
      showQuestionStep();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeQuiz(restoreFocus) {
      modal.hidden = true;
      document.body.style.overflow = '';
      markSeen();
      if (restoreFocus !== false && lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function getCheckedValue(name) {
      var checked = form.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : '';
    }

    function buildRecommendation(vehicle, experience, hasLicence) {
      var modalExperience = 'Complete beginner';
      if (experience === 'underconfident' || experience === 'well') {
        modalExperience = 'Existing driver (refresher)';
      } else if (experience === 'basics') {
        modalExperience = 'Know basic balance / controls';
      }

      /* Refresher fits women who already know basics/driving or feel underconfident in a car or unsure */
      if ((experience === 'underconfident' || experience === 'well') && vehicle !== 'two-wheeler') {
        return {
          filter: 'refresher',
          courseOption: 'Refresher / Confidence Course',
          modalExperience: modalExperience,
          title: 'Refresher / Confidence Course',
          reason: 'Designed for women who already know the controls or basic driving and want calm, structured road practice to build everyday confidence around Pollachi.',
          fees: 'Duration & course fee: To be confirmed by Lady Wings (please enquire for current batches).',
          licenceFeeNote: 'Optional licence assistance is available separately if needed. Please contact Lady Wings to confirm current requirements and fees.'
        };
      }

      if (vehicle === 'two-wheeler') {
        var twReason = experience === 'none'
          ? 'Start from zero with gearless scooter balance, braking, steering control, and calm road practice guided step by step.'
          : 'Sharpen your balance, traffic judgement, turning, and everyday Pollachi riding confidence at your own pace.';
        return {
          filter: 'two-wheeler',
          courseOption: 'Two-Wheeler Training',
          modalExperience: modalExperience,
          title: 'Two-Wheeler Training (Scooter)',
          reason: twReason,
          fees: '5-class package: Rs 2,500 · 10-class package: Rs 5,000. Optional licence assistance is listed separately (Rs 2,000) and not bundled above.',
          licenceFeeNote: 'Optional two-wheeler licence assistance fee: Rs 2,000 (listed separately from training package fees).'
        };
      }

      if (vehicle === 'four-wheeler') {
        var fwReason = experience === 'none'
          ? 'Learn clutch, brake, accelerator, steering, gears, reverse, and parking step by step before moving smoothly into Pollachi city traffic.'
          : 'Build steady steering control, lane discipline, parking confidence, and safe driving habits tailored to your comfort level.';
        return {
          filter: 'four-wheeler',
          courseOption: 'Four-Wheeler Training',
          modalExperience: modalExperience,
          title: 'Four-Wheeler Training (Car)',
          reason: fwReason,
          fees: '10-day course: Rs 8,500 · 15-day course: Rs 10,000 · 20-day course: Rs 14,250. Optional licence assistance is listed separately (Rs 2,750).',
          licenceFeeNote: 'Optional four-wheeler licence assistance fee: Rs 2,750 (listed separately from training course fees).'
        };
      }

      /* Not sure yet */
      return {
        filter: 'all',
        courseOption: 'Not sure yet',
        modalExperience: modalExperience,
        title: 'Two-Wheeler or Four-Wheeler Training',
        reason: 'Since you are still deciding, compare our beginner scooter and car packages side by side—or chat with Mrs. Kowsalya to pick the best starting track for your routine.',
        fees: 'Two-Wheeler: Rs 2,500 (5 classes) / Rs 5,000 (10 classes) · Four-Wheeler: Rs 8,500 (10 days) / Rs 10,000 (15 days) / Rs 14,250 (20 days). Licence assistance fees are listed separately.',
        licenceFeeNote: 'Optional licence assistance fees (listed separately): Two-Wheeler Rs 2,000 · Four-Wheeler Rs 2,750.'
      };
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var age = getCheckedValue('quiz_age');
        var vehicle = getCheckedValue('quiz_vehicle');
        var experience = getCheckedValue('quiz_experience');
        var licence = getCheckedValue('quiz_licence');

        if (!age || !vehicle || !experience || !licence) {
          if (errorEl) {
            errorEl.textContent = 'Please answer all four questions so we can recommend the right course for you.';
            errorEl.hidden = false;
          }
          return;
        }

        if (errorEl) {
          errorEl.hidden = true;
          errorEl.textContent = '';
        }

        currentRecommendation = buildRecommendation(vehicle, experience, licence === 'yes');
        if (titleEl) titleEl.textContent = currentRecommendation.title;
        if (reasonEl) reasonEl.textContent = currentRecommendation.reason;
        if (feesEl) feesEl.textContent = currentRecommendation.fees;

        if (licenceBox) {
          licenceBox.hidden = licence === 'yes';
          if (licenceFeeEl && licence !== 'yes') {
            licenceFeeEl.textContent = currentRecommendation.licenceFeeNote;
          }
        }

        markSeen();
        form.hidden = true;
        if (resultWrap) resultWrap.hidden = false;
        if (viewBtn) viewBtn.focus();
      });
    }

    if (viewBtn) {
      viewBtn.addEventListener('click', function () {
        var filterKey = currentRecommendation ? currentRecommendation.filter : 'all';
        closeQuiz(false);
        var tabBtn = document.querySelector('[data-course-filter="' + filterKey + '"]');
        if (tabBtn) tabBtn.click();
        var coursesSection = document.getElementById('courses');
        if (coursesSection) {
          coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    function openEnquiryFromQuiz(channel) {
      var rec = currentRecommendation;
      closeQuiz(false);
      if (enquiryModalApi && typeof enquiryModalApi.open === 'function') {
        enquiryModalApi.open(channel, null, rec ? {
          course: rec.courseOption,
          experience: rec.modalExperience
        } : null);
      }
    }

    if (waBtn) {
      waBtn.addEventListener('click', function () {
        openEnquiryFromQuiz('whatsapp');
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        openEnquiryFromQuiz('email');
      });
    }

    if (retakeBtn) {
      retakeBtn.addEventListener('click', function () {
        showQuestionStep();
        var firstRadio = form ? form.querySelector('input[type="radio"]') : null;
        if (firstRadio) firstRadio.focus();
      });
    }

    document.querySelectorAll('[data-open-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openQuiz(btn);
      });
    });

    modal.querySelectorAll('[data-close-quiz]').forEach(function (elClose) {
      elClose.addEventListener('click', function () {
        closeQuiz(true);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeQuiz(true);
      }
    });

    /* Auto-open once per session when visiting the site */
    if (!hasSeen()) {
      window.setTimeout(function () {
        var emailModal = document.getElementById('email-modal');
        if (modal.hidden && (!emailModal || emailModal.hidden)) {
          openQuiz(null);
        }
      }, 450);
    }
  }

  /* Initialize on DOM ready */
  document.addEventListener('DOMContentLoaded', function () {
    hydrateConfigBindings();
    renderNavigation();
    renderTrustStrip();
    renderCourses();
    renderWhyChoose();
    renderTrainingSteps();
    renderTrainingDetailsTabs();
    renderFees();
    renderFaqs();
    initHeaderAndMenu();
    initScrollReveal();
    initEnquiryForm();
    initCurriculumTabs();
    var enquiryModalApi = initEmailModal();
    initPlanEstimator(enquiryModalApi);
    initCourseQuizModal(enquiryModalApi);
  });
})();
