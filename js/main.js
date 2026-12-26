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

  /* Bespoke women-focused rounded SVG symbols */
  var ICONS = {
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    lotus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 3 4 5.8 4 8.5a4 4 0 1 1-8 0C8 8.8 9.5 6 12 3Z"/><path d="M5 12c2.2.4 3.8 1.5 5 3.3"/><path d="M19 12c-2.2.4-3.8 1.5-5 3.3"/><path d="M8 20h8"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-6.5-4.3-8.4-8.4A4.9 4.9 0 0 1 12 6.8a4.9 4.9 0 0 1 8.4 5.3c-1.9 4.1-8.4 8.4-8.4 8.4Z"/></svg>',
    wheel:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8"/><path d="M4.2 16.5 10 13.1"/><path d="M19.8 16.5 14 13.1"/></svg>',
    scooter:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M9 17.5h4.5l1.5-5h-3L10 9H8"/><path d="M14 7h2.5l1.5 10.5"/><path d="M12.5 7h4"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 14l1.8-5a2 2 0 0 1 1.9-1.3h6.6a2 2 0 0 1 1.9 1.3L19 14"/><rect x="3" y="13" width="18" height="5.5" rx="2"/><circle cx="7" cy="18.5" r="1.5"/><circle cx="17" cy="18.5" r="1.5"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 3 4 5.8 4 8.5a4 4 0 1 1-8 0C8 8.8 9.5 6 12 3Z"/><path d="M5 12c2.2.4 3.8 1.5 5 3.3"/><path d="M19 12c-2.2.4-3.8 1.5-5 3.3"/><path d="M8 20h8"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-6.5-4.3-8.4-8.4A4.9 4.9 0 0 1 12 6.8a4.9 4.9 0 0 1 8.4 5.3c-1.9 4.1-8.4 8.4-8.4 8.4Z"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"/><path d="m9.5 12.2 1.8 1.8 3.5-3.8"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5"/></svg>',
    message:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10Z"/><path d="M9.5 10.5c0-.8.7-1.5 1.5-1.5.5 0 .9.3 1 .7.1-.4.5-.7 1-.7.8 0 1.5.7 1.5 1.5 0 1.3-2.5 2.7-2.5 2.7s-2.5-1.4-2.5-2.7Z"/></svg>',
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
      desktopNav.classList.add('has-slider');
      CONFIG.navigation.forEach(function (item, idx) {
        var a = el('a', 'nav-link' + (idx === 0 ? ' is-active' : ''), item.label);
        a.setAttribute('href', item.href);
        desktopNav.appendChild(a);
      });

      var sliderLine = el('span', 'nav-slider-line');
      sliderLine.id = 'nav-slider-line';
      sliderLine.setAttribute('aria-hidden', 'true');
      desktopNav.appendChild(sliderLine);
    }

    if (mobileNavList) {
      mobileNavList.innerHTML = '';
      CONFIG.navigation.forEach(function (item, idx) {
        var li = el('li');
        var a = el('a', 'mobile-nav__link' + (idx === 0 ? ' is-active' : ''), item.label);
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

    var trustIcons = [ICONS.lotus, ICONS.heart, ICONS.shield, ICONS.wheel];

    CONFIG.hero.trustPoints.forEach(function (point, idx) {
      var item = el('div', 'trust-item');
      var medallion = el('span', 'trust-item__medallion');
      medallion.innerHTML = trustIcons[idx] || ICONS.check;
      item.appendChild(medallion);
      item.appendChild(el('span', '', point));
      container.appendChild(item);
    });
  }

  function courseDetailsHref(courseId) {
    if (courseId === 'two-wheeler') return '#two-wheeler';
    if (courseId === 'four-wheeler') return '#four-wheeler';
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
      cta.setAttribute('href', '#enquiry');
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
        container.querySelectorAll('.faq-trigger').forEach(function (otherBtn) {
          otherBtn.setAttribute('aria-expanded', 'false');
        });
        container.querySelectorAll('.faq-panel').forEach(function (otherPanel) {
          otherPanel.hidden = true;
        });
        if (!expanded) {
          button.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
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
     4. Header scroll state, sliding active scrollspy & accessible mobile menu
     ------------------------------------------------------------------------ */
  function initHeaderAndMenu() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var desktopNav = document.getElementById('desktop-nav');
    var sliderLine = document.getElementById('nav-slider-line');
    var navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    var mobileLinks = document.querySelectorAll('.mobile-nav__link');

    /* Section ID to primary navigation href mapping */
    var sectionToMenuMap = {
      'home': '#home',
      'women-welcome': '#home',
      'courses': '#courses',
      'two-wheeler': '#two-wheeler',
      'four-wheeler': '#four-wheeler',
      'confident-drive-details': '#four-wheeler',
      'journey': '#journey',
      'checklist': '#journey',
      'road-signs': '#road-signs',
      'rules-conditions': '#road-signs',
      'reviews': '#reviews',
      'batch': '#reviews',
      'confidence-slider': '#reviews',
      'faq': '#faq',
      'faqs': '#faq',
      'offers': '#faq',
      'why-choose': '#faq',
      'training-process': '#faq',
      'skills-safety': '#faq',
      'instructor': '#faq',
      'enquiry': '#enquiry',
      'contact': '#contact'
    };

    var currentActiveHref = '#home';
    var isClickScrolling = false;
    var clickScrollTimer = null;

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

    /* Move the pink sliding line under the active desktop link */
    function moveSlider(activeLink, immediate) {
      if (!sliderLine || !desktopNav || !activeLink) return;
      var navRect = desktopNav.getBoundingClientRect();
      var linkRect = activeLink.getBoundingClientRect();

      var offsetLeft = linkRect.left - navRect.left + desktopNav.scrollLeft;
      var width = linkRect.width;

      if (width <= 0) return;

      if (immediate) {
        sliderLine.style.transition = 'none';
      } else {
        sliderLine.style.transition =
          'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), width 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
      }

      sliderLine.style.transform = 'translateX(' + Math.round(offsetLeft) + 'px)';
      sliderLine.style.width = Math.round(width) + 'px';
      sliderLine.style.opacity = '1';

      if (immediate) {
        void sliderLine.offsetWidth;
        sliderLine.style.transition = '';
      }
    }

    /* Set active section in desktop and mobile navigation */
    function setActiveMenu(targetHref, immediate) {
      if (!targetHref) return;
      currentActiveHref = targetHref;

      var activeDesktopLink = null;
      navLinks.forEach(function (link) {
        var match = link.getAttribute('href') === targetHref;
        link.classList.toggle('is-active', match);
        if (match) {
          activeDesktopLink = link;
        }
      });

      mobileLinks.forEach(function (link) {
        var match = link.getAttribute('href') === targetHref;
        link.classList.toggle('is-active', match);
      });

      if (activeDesktopLink) {
        moveSlider(activeDesktopLink, immediate);
      }
    }

    /* Smooth anchor navigation with sticky header offset & click-lock */
    function handleAnchorClick(e) {
      var link = e.target.closest('a');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#' || href.length <= 1) return;

      var targetId = href.substring(1);
      var targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      e.preventDefault();
      setMenuOpen(false);

      var mappedHref = sectionToMenuMap[targetId] || href;
      setActiveMenu(mappedHref);

      isClickScrolling = true;
      if (clickScrollTimer) clearTimeout(clickScrollTimer);
      clickScrollTimer = setTimeout(function () {
        isClickScrolling = false;
        checkScrollBounds();
      }, 950);

      var headerHeight = header ? header.offsetHeight : 72;
      var elemTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
      var offsetPosition = Math.max(0, elemTop - headerHeight - 8);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      if (history.pushState) {
        history.pushState(null, '', href);
      }
    }

    /* Bind click handlers to all anchor links on the page */
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (link) {
        var href = link.getAttribute('href');
        if (href && href !== '#' && href !== '#main-content') {
          handleAnchorClick(e);
        }
      }
    });

    /* Header background state on scroll */
    window.addEventListener(
      'scroll',
      function () {
        if (header) {
          header.classList.toggle('is-scrolled', window.scrollY > 12);
        }
      },
      { passive: true }
    );

    /* Section observation using IntersectionObserver crossing screen center */
    var observedSectionIds = [
      'home',
      'women-welcome',
      'courses',
      'two-wheeler',
      'four-wheeler',
      'confident-drive-details',
      'journey',
      'checklist',
      'road-signs',
      'rules-conditions',
      'reviews',
      'batch',
      'confidence-slider',
      'faq',
      'faqs',
      'offers',
      'why-choose',
      'training-process',
      'skills-safety',
      'instructor',
      'enquiry',
      'contact'
    ];

    if ('IntersectionObserver' in window) {
      var sectionObserver = new IntersectionObserver(
        function (entries) {
          if (isClickScrolling) return;

          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.id;
              var menuHref = sectionToMenuMap[id];
              if (menuHref) {
                setActiveMenu(menuHref);
              }
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );

      observedSectionIds.forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec) sectionObserver.observe(sec);
      });
    }

    /* Top and bottom boundary checks */
    function checkScrollBounds() {
      if (isClickScrolling) return;

      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      var windowHeight = window.innerHeight;
      var docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveMenu('#home');
      } else if (windowHeight + scrollY >= docHeight - 70) {
        setActiveMenu('#contact');
      }
    }

    window.addEventListener('scroll', checkScrollBounds, { passive: true });

    /* Window resize: keep active line accurately positioned */
    window.addEventListener('resize', function () {
      var activeLink = desktopNav ? desktopNav.querySelector('.nav-link.is-active') : null;
      if (activeLink) {
        moveSlider(activeLink, true);
      }
    });

    /* Initial slider positioning after render and fonts ready */
    requestAnimationFrame(function () {
      setActiveMenu('#home', true);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        var activeLink = desktopNav ? desktopNav.querySelector('.nav-link.is-active') : null;
        if (activeLink) moveSlider(activeLink, true);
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
  function buildEnquiryWhatsAppMessage(data) {
    var lines = [
      'New Enquiry - Lady Wings',
      '',
      'Full Name: ' + (data.fullName || ''),
      'Phone / WhatsApp: ' + (data.phone || ''),
      'Email: ' + (data.email || 'Not provided')
    ];
    if (data.contactMethod) {
      lines.push('Preferred Contact Method: ' + data.contactMethod);
    }
    lines.push(
      'Course Interest: ' + (data.courseLabel || data.courseInterest || data.course || ''),
      'Experience Level: ' + (data.experienceLevel || data.experience || 'Not specified')
    );
    if (data.preferredStartDate) {
      lines.push('Preferred Start Date: ' + data.preferredStartDate);
    }
    if (data.preferredDays) {
      lines.push('Preferred Days: ' + data.preferredDays);
    }
    lines.push(
      'Preferred Time Window: ' + (data.preferredTime || data.time || 'Flexible (6:00 AM - 6:00 PM)')
    );
    if (data.locationPreference) {
      lines.push('Location Preference: ' + data.locationPreference);
    }
    lines.push(
      'Message / Notes: ' + (data.message || 'None'),
      'Confirmed 18+ Years: ' + (data.ageConfirmed ? 'Yes' : 'No'),
      'Consent to Contact: ' + (data.consent ? 'Yes' : 'No')
    );
    return lines.join('\n');
  }

  function initEnquiryForm() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;

    var submitBtn = document.getElementById('form-submit-btn');
    var whatsappBtn = document.getElementById('send-whatsapp-btn');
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

    function showStatus(kind, title, message) {
      if (!statusBox) return;
      statusBox.className = 'form-status form-status--' + kind;
      statusBox.innerHTML = '';
      statusBox.appendChild(el('strong', 'form-status__title', title));
      statusBox.appendChild(el('span', '', message));
      statusBox.hidden = false;
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function normalizePhone(raw) {
      return String(raw || '').replace(/[\s\-()]/g, '');
    }

    var isSubmitting = false;

    function isValidPhone(raw) {
      var cleaned = normalizePhone(raw);
      return /^[6-9]\d{9}$/.test(cleaned);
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
      var contactMethod = document.getElementById('contact-method').value;

      return {
        channel: String(contactMethod || 'whatsapp').toLowerCase(),
        fullName: (document.getElementById('full-name').value || '').trim(),
        phone: normalizePhone(document.getElementById('phone-number').value),
        email: (document.getElementById('email-address').value || '').trim(),
        contactMethod: contactMethod,
        courseInterest: courseSelect.value,
        courseLabel: courseLabel,
        experienceLevel: document.getElementById('experience-level').value,
        preferredStartDate: document.getElementById('preferred-date').value,
        preferredDays: document.getElementById('preferred-days').value,
        preferredTime: document.getElementById('preferred-time').value,
        locationPreference: (document.getElementById('location-pref').value || '').trim(),
        message: (document.getElementById('message-notes').value || '').trim(),
        ageConfirmed: document.getElementById('age-confirm').checked,
        consent: document.getElementById('consent-confirm').checked
      };
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function (event) {
        if (statusBox) {
          statusBox.hidden = true;
        }
        if (!validate()) {
          event.preventDefault();
          return;
        }

        var formData = collectFormData();
        var waMessage = buildEnquiryWhatsAppMessage(formData);
        whatsappBtn.setAttribute('href', CONFIG.buildWhatsAppUrl(waMessage));
        showStatus(
          'success',
          'WhatsApp enquiry ready',
          'Your formatted enquiry has been opened in WhatsApp. Please press Send there to reach Mrs. K. Kowsalya.'
        );
      });
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (isSubmitting) {
        return;
      }
      if (statusBox) {
        statusBox.hidden = true;
      }

      if (!validate()) {
        return;
      }

      var formData = collectFormData();
      formData.channel = 'email';

      var originalLabel = submitBtn.textContent;
      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        await window.LadyWingsAPI.submitBooking(formData);
        showStatus(
          'success',
          'Enquiry Sent',
          'Enquiry sent successfully, we will call you soon.'
        );
        form.reset();
      } catch (_err) {
        showStatus(
          'error',
          'Could not send email enquiry',
          'Unable to send your email enquiry right now. Please try clicking "Send via WhatsApp" above or call Mrs. K. Kowsalya at 8248054355.'
        );
      } finally {
        isSubmitting = false;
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
    var waSubmitLink = document.getElementById('modal-whatsapp-submit');

    var readyStep = document.getElementById('modal-ready');
    var readyBanner = document.getElementById('modal-ready-banner');
    var readyTitle = document.getElementById('modal-ready-title');
    var readyText = document.getElementById('modal-ready-text');
    var sendAnotherBtn = document.getElementById('modal-send-another-btn');
    var statusEl = document.getElementById('email-modal-status');

    var activeChannel = 'email';
    var lastTrigger = null;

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
          ? 'Fill in the details below and click Send via WhatsApp to message Mrs. K. Kowsalya.'
          : 'Fill in the details below and click Send Email Enquiry to deliver directly to Mrs. K. Kowsalya.';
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
        submitBtn.hidden = isWa;
        if (!submitBtn.disabled) {
          submitBtn.textContent = 'Send Email Enquiry';
        }
      }
      if (waSubmitLink) {
        waSubmitLink.hidden = !isWa;
      }
      if (statusEl) statusEl.textContent = '';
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
      } else if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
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

    function collectModalPayload() {
      var modalCourseEl = document.getElementById('modal-course');
      var modalCourseLabel =
        modalCourseEl && modalCourseEl.selectedIndex > 0
          ? modalCourseEl.options[modalCourseEl.selectedIndex].text
          : modalCourseEl.value;
      return {
        channel: activeChannel,
        contactMethod: activeChannel === 'whatsapp' ? 'WhatsApp' : 'Email',
        fullName: (document.getElementById('modal-full-name').value || '').trim(),
        phone: (document.getElementById('modal-phone').value || '').replace(/[\s\-()]/g, ''),
        course: modalCourseEl.value,
        courseLabel: modalCourseLabel,
        experience: document.getElementById('modal-experience').value,
        time: document.getElementById('modal-time').value,
        email: (document.getElementById('modal-email').value || '').trim(),
        message: (document.getElementById('modal-message').value || '').trim(),
        ageConfirmed: document.getElementById('modal-age-confirm').checked,
        consent: document.getElementById('modal-consent').checked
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

    /* Direct WhatsApp links open https://wa.me/918248054355 directly without modal intercept */

    channelTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setChannel(tab.getAttribute('data-modal-channel'));
      });
    });

    modal.querySelectorAll('[data-close-email-modal]').forEach(function (elClose) {
      elClose.addEventListener('click', closeModal);
    });

    if (waSubmitLink) {
      waSubmitLink.addEventListener('click', function (event) {
        if (statusEl) statusEl.textContent = '';
        if (!validateModalForm()) {
          event.preventDefault();
          return;
        }

        var payload = collectModalPayload();
        var waMessage = buildEnquiryWhatsAppMessage(payload);
        waSubmitLink.setAttribute('href', CONFIG.buildWhatsAppUrl(waMessage));

        if (readyBanner) readyBanner.classList.toggle('is-whatsapp', true);
        if (readyTitle) readyTitle.textContent = 'Opening WhatsApp';
        if (readyText) {
          readyText.textContent =
            'Your enquiry details are pre-filled in WhatsApp. Please press Send there to reach Mrs. K. Kowsalya.';
        }

        form.reset();
        form.hidden = true;
        if (readyStep) readyStep.hidden = false;
        if (sendAnotherBtn) sendAnotherBtn.focus();
      });
    }

    if (form) {
      form.addEventListener('submit', async function (event) {
        event.preventDefault();
        if (statusEl) statusEl.textContent = '';
        if (!validateModalForm()) {
          return;
        }

        var payload = collectModalPayload();
        payload.channel = 'email';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }

        try {
          await window.LadyWingsAPI.submitBooking(payload);

          if (readyBanner) readyBanner.classList.toggle('is-whatsapp', false);
          if (readyTitle) readyTitle.textContent = 'Email Enquiry Sent';
          if (readyText) {
            readyText.textContent = 'Enquiry sent successfully, we will call you soon.';
          }

          form.reset();
          form.hidden = true;
          if (readyStep) readyStep.hidden = false;
          if (sendAnotherBtn) sendAnotherBtn.focus();
        } catch (_err) {
          if (statusEl) {
            statusEl.textContent =
              'Could not send email enquiry right now. Please try clicking "Send via WhatsApp" above or call Mrs. K. Kowsalya at 8248054355.';
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Email Enquiry';
          }
        }
      });
    }

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener('click', function () {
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
    var pkgLabelEl = document.getElementById('est-pkg-label');
    var pkgFeeEl = document.getElementById('est-pkg-fee');
    var includesEl = document.getElementById('est-includes');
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
        includes: 'Includes Basics, Road Rules & Practical Riding = 5 classes total (1 hour/class)',
        courseOption: 'Two-Wheeler Training',
        experience: 'Complete beginner'
      },
      'tw-10': {
        label: 'Two-Wheeler — 10 Classes',
        fee: 'Rs 5,000',
        licenceFee: 'Rs 2,000',
        includes: 'Includes Basics, Balance, Road Rules & Traffic Riding = 10 classes total (1 hour/class)',
        courseOption: 'Two-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-10': {
        label: 'Four-Wheeler — 10 Days',
        fee: 'Rs 8,500',
        licenceFee: 'Rs 2,750',
        includes: 'Includes Theory + Simulation + On-Road Practical = 10 days total (1 hour/day)',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-15': {
        label: 'Four-Wheeler — 15 Days',
        fee: 'Rs 10,000',
        licenceFee: 'Rs 2,750',
        includes: 'Includes Theory + Simulation + On-Road Practical = 15 days total (1 hour/day)',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      'fw-20': {
        label: 'Four-Wheeler — 20 Days',
        fee: 'Rs 14,250',
        licenceFee: 'Rs 2,750',
        includes: 'Includes Theory + Simulation + On-Road Practical = 20 days total (1 hour/day)',
        courseOption: 'Four-Wheeler Training',
        experience: 'Complete beginner'
      },
      'refresher-2w': {
        label: 'Two-Wheeler Refresher',
        fee: 'Rs 500 / class',
        licenceFee: 'Rs 2,000',
        includes: 'Tailored 1-on-1 On-Road Confidence & Control Practice (Rs 500 per class)',
        courseOption: 'Refresher / Confidence Course',
        experience: 'Existing driver (refresher)'
      },
      'refresher-4w': {
        label: 'Four-Wheeler Refresher',
        fee: 'Rs 850 / class',
        licenceFee: 'Rs 2,750',
        includes: 'Tailored 1-on-1 Traffic, Steering & Parking Confidence Practice (Rs 850 per class)',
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
      return { pkg: pkg, addOns: addOns };
    }

    function parseFeeAmount(str) {
      var digits = String(str || '').replace(/[^0-9]/g, '');
      return digits ? parseInt(digits, 10) : 0;
    }

    function updateSummary() {
      var state = getSelectedState();
      pkgLabelEl.textContent = state.pkg.label;
      pkgFeeEl.textContent = state.pkg.fee;
      if (includesEl) {
        includesEl.textContent = state.pkg.includes;
      }

      var showLic = Boolean(licenceCheck && licenceCheck.checked);
      if (licenceRow && licenceFeeEl) {
        licenceRow.hidden = !showLic;
        if (showLic) licenceFeeEl.textContent = state.pkg.licenceFee;
      }

      if (notesEl) {
        var extraNotes = [];
        if (ownVehicleCheck && ownVehicleCheck.checked) {
          extraNotes.push('Own vehicle practice option: confirm eligibility & schedule.');
        }
        if (extraNotes.length) {
          notesEl.innerHTML = '<ul>' + extraNotes.map(function (t) {
            return '<li>' + t + '</li>';
          }).join('') + '</ul>';
        } else {
          notesEl.innerHTML = '';
        }
      }

      if (waBtn && waBtn.tagName === 'A') {
        var baseAmount = parseFeeAmount(state.pkg.fee);
        var licAmount = showLic ? parseFeeAmount(state.pkg.licenceFee) : 0;
        var totalAmount = baseAmount + licAmount;
        var isPerClass = /\/\s*class/i.test(state.pkg.fee);
        var totalText = isPerClass
          ? state.pkg.fee + (showLic ? ' + ' + state.pkg.licenceFee + ' (separate licence fee)' : '')
          : 'Rs ' + totalAmount.toLocaleString('en-IN');
        var waLines = [
          'Hello Lady Wings, I checked the course plan estimator on your website:',
          'Course / Days: ' + state.pkg.label,
          'Package Fee: ' + state.pkg.fee
        ];
        if (showLic) {
          waLines.push('Optional RTO Licence Assistance: ' + state.pkg.licenceFee);
        }
        waLines.push('Estimated Total Price: ' + totalText);
        if (ownVehicleCheck && ownVehicleCheck.checked) {
          waLines.push('Own vehicle practice option: Please confirm eligibility.');
        }
        waBtn.setAttribute('href', CONFIG.buildWhatsAppUrl(waLines.join('\n')));
        waBtn.setAttribute('target', '_blank');
        waBtn.setAttribute('rel', 'noopener noreferrer');
      }
    }

    function openEnquiry(channel) {
      if (!enquiryModalApi || typeof enquiryModalApi.open !== 'function') return;
      var state = getSelectedState();
      var showLic = Boolean(licenceCheck && licenceCheck.checked);
      var baseAmount = parseFeeAmount(state.pkg.fee);
      var licAmount = showLic ? parseFeeAmount(state.pkg.licenceFee) : 0;
      var lines = [
        'Selected package: ' + state.pkg.label + ' (' + state.pkg.fee + ')',
        'Plan scope: ' + state.pkg.includes
      ];
      if (showLic) {
        lines.push('Estimated Total: Rs ' + (baseAmount + licAmount).toLocaleString('en-IN'));
      }
      if (state.addOns.length) {
        lines.push('Add-ons / questions: ' + state.addOns.join('; '));
      }
      enquiryModalApi.open(channel, null, {
        course: state.pkg.courseOption,
        experience: state.pkg.experience,
        message: lines.join('\n')
      });
    }

    [pkgSelect, licenceCheck, ownVehicleCheck].forEach(function (el) {
      if (el) el.addEventListener('change', updateSummary);
    });
    if (waBtn && waBtn.tagName !== 'A') waBtn.addEventListener('click', function () { openEnquiry('whatsapp'); });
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
          fees: 'Two-Wheeler Refresher: Rs 500 per class · Four-Wheeler Refresher: Rs 850 per class (individual sessions arranged by enquiry).',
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
        reason: 'Since you are still deciding, compare our beginner scooter and car packages side by side—or chat with Mrs. K. Kowsalya to pick the best starting track for your routine.',
        fees: 'Two-Wheeler: Rs 2,500 (5 classes) / Rs 5,000 (10 classes) · Four-Wheeler: Rs 8,500 (10 days) / Rs 10,000 (15 days) / Rs 14,250 (20 days). Refresher: Rs 500/class (2W) or Rs 850/class (4W). Licence assistance fees are listed separately.',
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

  /* --------------------------------------------------------------------------
     Driving School Features: Skill Roadmap, Time Slots, RTO Guide & Road Prep
     -------------------------------------------------------------------------- */
  function roadSignSvg(signId) {
    switch (signId) {
      case 'stop':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/><text x="32" y="38" text-anchor="middle" fill="#FFFFFF" font-family="Outfit, sans-serif" font-size="14" font-weight="700" letter-spacing="0.5">STOP</text></svg>';
      case 'no-entry':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/><rect x="13" y="27" width="38" height="10" rx="2" fill="#FFFFFF"/></svg>';
      case 'one-way':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="5"/><path d="M22 44V26h14m-5-5 6 5-6 5" fill="none" stroke="#1E1B2E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/></svg>';
      case 'no-left-turn':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="5"/><path d="M40 44V26H24m5-5-6 5 6 5" fill="none" stroke="#1E1B2E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/></svg>';
      case 'speed-limit':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="5"/><text x="32" y="40" text-anchor="middle" fill="#1E1B2E" font-family="Outfit, sans-serif" font-size="22" font-weight="700">40</text></svg>';
      case 'u-turn-ban':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="5"/><path d="M23 44V26a9 9 0 0 1 18 0v13m-4-4 4 5 4-5" fill="none" stroke="#1E1B2E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/></svg>';
      case 'horn-prohibited':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="5"/><path d="M18 30h9l12-8v20l-12-8h-9z" fill="#1E1B2E"/><path d="M43 27c2 3 2 7 0 10" fill="none" stroke="#1E1B2E" stroke-width="2.5" stroke-linecap="round"/><line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/></svg>';
      case 'no-parking':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#1D4ED8" stroke="#DC2626" stroke-width="5.5"/><line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round"/><line x1="49" y1="15" x2="15" y2="49" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round"/></svg>';
      case 'school-ahead':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 60,55 4,55" fill="#FFFFFF" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/><circle cx="27" cy="31" r="3" fill="#1E1B2E"/><circle cx="37" cy="33" r="2.6" fill="#1E1B2E"/><path d="M23 48v-8l4-4 4 4v8m5 0v-6l3-3 3 3v6" fill="none" stroke="#1E1B2E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      case 'pedestrian':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 60,55 4,55" fill="#FFFFFF" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/><circle cx="33" cy="27" r="2.8" fill="#1E1B2E"/><path d="M32 31l-4 7m4-7l5 5m-5-5v9l-5 8m5-8l5 8" fill="none" stroke="#1E1B2E" stroke-width="2.5" stroke-linecap="round"/><line x1="18" y1="50" x2="46" y2="50" stroke="#1E1B2E" stroke-width="2.4" stroke-dasharray="4 3"/></svg>';
      case 'narrow-road':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 60,55 4,55" fill="#FFFFFF" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/><path d="M22 49l5-13V25M42 49l-5-13V25" fill="none" stroke="#1E1B2E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      case 'slippery-road':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 60,55 4,55" fill="#FFFFFF" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/><path d="M22 36l3-7h14l3 7v5H22z" fill="#1E1B2E"/><path d="M24 44c-2 2 2 4-1 6M39 44c2 2-2 4 1 6" fill="none" stroke="#1E1B2E" stroke-width="2.2" stroke-linecap="round"/></svg>';
      case 'steep-ascent':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 60,55 4,55" fill="#FFFFFF" stroke="#DC2626" stroke-width="5" stroke-linejoin="round"/><polygon points="15,49 48,49 48,30" fill="#1E1B2E"/><text x="27" y="45" fill="#1E1B2E" font-family="Outfit, sans-serif" font-size="8.5" font-weight="700">10%</text></svg>';
      case 'hospital':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/><path d="M21 17v30M43 17v30M21 32h22" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/></svg>';
      case 'parking-lot':
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/><text x="32" y="44" text-anchor="middle" fill="#FFFFFF" font-family="Outfit, sans-serif" font-size="34" font-weight="700">P</text></svg>';
      default:
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/><rect x="14" y="14" width="36" height="36" rx="4" fill="#FFFFFF"/><path d="M32 21v22M21 32h22" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/></svg>';
    }
  }

  function initSkillRoadmap() {
    var grid = document.getElementById('skill-roadmap-grid');
    var tabs = document.querySelectorAll('[data-roadmap-tab]');
    if (!grid || !CONFIG.skillRoadmaps) return;

    function render(key) {
      var list = CONFIG.skillRoadmaps[key] || CONFIG.skillRoadmaps.twoWheeler;
      grid.innerHTML = '';
      list.forEach(function (item) {
        var card = el('article', 'roadmap-card');
        card.appendChild(el('span', 'roadmap-card__stage', item.stage));
        card.appendChild(el('h4', 'roadmap-card__title', item.title));
        card.appendChild(el('p', 'roadmap-card__detail', item.detail));
        grid.appendChild(card);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-roadmap-tab') || 'twoWheeler';
        tabs.forEach(function (other) {
          var active = other === tab;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        render(key);
      });
    });

    render('twoWheeler');
  }

  function initDailyTimeSlots() {
    var grid = document.getElementById('time-slots-grid');
    if (!grid || !Array.isArray(CONFIG.dailyTimeSlots)) return;

    grid.innerHTML = '';
    CONFIG.dailyTimeSlots.forEach(function (slot) {
      var card = el('article', 'slot-card slot-card--' + (slot.accent || 'rose'));
      card.appendChild(el('h4', 'slot-card__title', slot.title));
      card.appendChild(el('p', 'slot-card__hours', slot.hours));
      card.appendChild(el('p', 'slot-card__desc', slot.bestFor));

      var btn = el('button', 'slot-card__btn', 'Choose This Slot');
      btn.setAttribute('type', 'button');
      btn.addEventListener('click', function () {
        var timeSelect = document.getElementById('preferred-time');
        var bookingSection = document.getElementById('enquiry');
        var nameInput = document.getElementById('full-name');
        if (timeSelect) {
          timeSelect.value = slot.selectValue;
        }
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.setTimeout(function () {
          if (nameInput) nameInput.focus();
        }, 420);
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function initRtoGuideAndChecklist() {
    var stagesGrid = document.getElementById('rto-stages-grid');
    var checklistEl = document.getElementById('rto-checklist');
    var progressEl = document.getElementById('rto-checklist-progress');
    var resetBtn = document.getElementById('rto-checklist-reset');

    if (stagesGrid && Array.isArray(CONFIG.rtoStages)) {
      stagesGrid.innerHTML = '';
      CONFIG.rtoStages.forEach(function (stage) {
        var row = el('div', 'rto-stage');
        row.appendChild(el('span', 'rto-stage__num', stage.step));
        var copy = el('div');
        copy.appendChild(el('h4', 'rto-stage__title', stage.title));
        copy.appendChild(el('p', 'rto-stage__detail', stage.detail));
        row.appendChild(copy);
        stagesGrid.appendChild(row);
      });
    }

    if (!checklistEl || !Array.isArray(CONFIG.rtoChecklist)) return;

    var STORAGE_KEY = 'lw_rto_checklist_v1';
    var checkedState = {};
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) checkedState = JSON.parse(saved) || {};
    } catch (_e) {
      checkedState = {};
    }

    function saveState() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedState));
      } catch (_e) {
        /* Ignore localStorage restrictions */
      }
    }

    function updateProgress() {
      if (!progressEl) return;
      var total = CONFIG.rtoChecklist.length;
      var done = CONFIG.rtoChecklist.filter(function (item) {
        return Boolean(checkedState[item.id]);
      }).length;
      progressEl.textContent = done + ' / ' + total + ' ready';
      progressEl.classList.toggle('is-complete', done === total);
    }

    function renderChecklist() {
      checklistEl.innerHTML = '';
      CONFIG.rtoChecklist.forEach(function (item) {
        var label = el('label', 'rto-check-item');
        var input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = Boolean(checkedState[item.id]);
        input.addEventListener('change', function () {
          checkedState[item.id] = input.checked;
          label.classList.toggle('is-checked', input.checked);
          saveState();
          updateProgress();
        });
        label.classList.toggle('is-checked', input.checked);

        var body = el('div', 'rto-check-item__body');
        body.appendChild(el('strong', 'rto-check-item__title', item.title));
        body.appendChild(el('span', 'rto-check-item__detail', item.detail));

        label.appendChild(input);
        label.appendChild(body);
        checklistEl.appendChild(label);
      });
      updateProgress();
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        checkedState = {};
        saveState();
        renderChecklist();
      });
    }

    renderChecklist();
  }

  function initRoadSignsAndMockQuiz() {
    var prepTabs = document.querySelectorAll('[data-prep-tab]');
    var signsPanel = document.getElementById('panel-road-signs');
    var quizPanel = document.getElementById('panel-ll-quiz');

    prepTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var mode = tab.getAttribute('data-prep-tab');
        prepTabs.forEach(function (other) {
          var active = other === tab;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        if (signsPanel) signsPanel.hidden = mode !== 'signs';
        if (quizPanel) quizPanel.hidden = mode !== 'quiz';
      });
    });

    /* Traffic signs grid + category filters */
    var signsGrid = document.getElementById('road-signs-grid');
    var filterBtns = document.querySelectorAll('[data-sign-filter]');
    if (signsGrid && Array.isArray(CONFIG.roadSigns)) {
      function renderSigns(category) {
        signsGrid.innerHTML = '';
        CONFIG.roadSigns
          .filter(function (sign) {
            return category === 'all' || sign.category === category;
          })
          .forEach(function (sign) {
            var card = el('article', 'sign-card');
            var symbol = el('div', 'sign-card__symbol');
            symbol.innerHTML = roadSignSvg(sign.id);
            card.appendChild(symbol);

            var body = el('div', 'sign-card__body');
            body.appendChild(el('span', 'sign-card__cat sign-card__cat--' + sign.category, sign.categoryLabel));
            body.appendChild(el('h4', 'sign-card__title', sign.name));
            body.appendChild(el('p', 'sign-card__meaning', sign.meaning));
            card.appendChild(body);
            signsGrid.appendChild(card);
          });
      }

      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cat = btn.getAttribute('data-sign-filter') || 'all';
          filterBtns.forEach(function (other) {
            var active = other === btn;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          renderSigns(cat);
        });
      });

      renderSigns('all');
    }

    /* Interactive 5-question LL Mock Test */
    var quizContainer = document.getElementById('ll-quiz-container');
    if (!quizContainer || !Array.isArray(CONFIG.llMockQuiz) || !CONFIG.llMockQuiz.length) {
      return;
    }

    var qIdx = 0;
    var score = 0;
    var selectedOption = null;

    function renderQuizState() {
      quizContainer.innerHTML = '';
      var total = CONFIG.llMockQuiz.length;

      if (qIdx >= total) {
        var result = el('div', 'll-quiz-result');
        result.appendChild(el('p', 'll-quiz-result__kicker', 'LL Practice Test Completed'));
        result.appendChild(el('h4', 'll-quiz-result__score', 'Your Score: ' + score + ' / ' + total));
        var msg = score >= 4
          ? 'Great road-rules awareness! You are building strong familiarity for the Pollachi RTO computer test.'
          : 'Good start! Review the Indian Road Signs tab above and retake anytime to sharpen your rules.';
        result.appendChild(el('p', 'll-quiz-result__msg', msg));

        var actions = el('div', 'll-quiz-result__actions');
        var retake = el('button', 'btn btn--primary btn--sm', 'Retake Practice Test');
        retake.type = 'button';
        retake.addEventListener('click', function () {
          qIdx = 0;
          score = 0;
          selectedOption = null;
          renderQuizState();
        });
        actions.appendChild(retake);

        var waHelp = el('a', 'btn btn--whatsapp btn--sm', 'Ask About LL Prep · 8248054355');
        waHelp.href = CONFIG.buildWhatsAppUrl('Hello Lady Wings, I tried the LL practice quiz and would like to ask about Learner\'s Licence guidance.');
        waHelp.target = '_blank';
        waHelp.rel = 'noopener noreferrer';
        actions.appendChild(waHelp);

        result.appendChild(actions);
        quizContainer.appendChild(result);
        return;
      }

      var item = CONFIG.llMockQuiz[qIdx];
      var header = el('div', 'll-quiz-head');
      header.appendChild(el('span', 'll-quiz-head__step', 'Question ' + (qIdx + 1) + ' of ' + total));
      header.appendChild(el('span', 'll-quiz-head__score', 'Score: ' + score + ' / ' + total));
      quizContainer.appendChild(header);

      quizContainer.appendChild(el('h4', 'll-quiz-question', item.question));

      var optionsWrap = el('div', 'll-quiz-options');
      item.options.forEach(function (optText, optIdx) {
        var optBtn = el('button', 'll-quiz-option', optText);
        optBtn.type = 'button';
        if (selectedOption !== null) {
          optBtn.disabled = true;
          if (optIdx === item.answerIndex) {
            optBtn.classList.add('is-correct');
          } else if (optIdx === selectedOption) {
            optBtn.classList.add('is-wrong');
          }
        }
        optBtn.addEventListener('click', function () {
          if (selectedOption !== null) return;
          selectedOption = optIdx;
          if (optIdx === item.answerIndex) {
            score += 1;
          }
          renderQuizState();
        });
        optionsWrap.appendChild(optBtn);
      });
      quizContainer.appendChild(optionsWrap);

      if (selectedOption !== null) {
        var isRight = selectedOption === item.answerIndex;
        var feedback = el('div', 'll-quiz-feedback ' + (isRight ? 'is-correct' : 'is-wrong'));
        feedback.appendChild(el('strong', '', isRight ? 'Correct Answer — ' : 'Rule Tip — '));
        feedback.appendChild(document.createTextNode(item.explanation));
        quizContainer.appendChild(feedback);

        var nextBtn = el('button', 'btn btn--primary btn--sm ll-quiz-next', qIdx + 1 < total ? 'Next Question' : 'View Final Score');
        nextBtn.type = 'button';
        nextBtn.addEventListener('click', function () {
          qIdx += 1;
          selectedOption = null;
          renderQuizState();
        });
        quizContainer.appendChild(nextBtn);
      }
    }

    renderQuizState();
  }

  /* --------------------------------------------------------------------------
     Scroll-Driven "Your Learning Journey" H-Track Animation
     -------------------------------------------------------------------------- */
  function initLearningJourney() {
    var section = document.getElementById('journey');
    var pathEl = document.getElementById('journey-car-path');
    var carEl = document.getElementById('journey-car');
    if (!section || !pathEl || !carEl || typeof pathEl.getTotalLength !== 'function') {
      return;
    }

    var nodes = Array.prototype.slice.call(section.querySelectorAll('[data-journey-node]'));
    var cards = Array.prototype.slice.call(section.querySelectorAll('[data-journey-card]'));
    var currentNumEl = document.getElementById('journey-current-num');
    var progressFillEl = document.getElementById('journey-progress-fill');

    var totalLength = pathEl.getTotalLength();
    if (!totalLength) return;

    function findClosestLength(targetX, targetY, minLen, maxLen) {
      var bestLen = minLen;
      var bestDistSq = Infinity;
      var step = 2;
      for (var d = minLen; d <= maxLen; d += step) {
        var pt = pathEl.getPointAtLength(d);
        var dx = pt.x - targetX;
        var dy = pt.y - targetY;
        var distSq = dx * dx + dy * dy;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestLen = d;
        }
      }
      return bestLen;
    }

    /* Sequential H-track checkpoints matching 1 -> 2 -> 3 -> 4 -> 5 -> 6 */
    var len1 = 0;
    var len2 = findClosestLength(255, 204, totalLength * 0.14, totalLength * 0.36);
    var len3 = findClosestLength(255, 120, len2 + 20, totalLength * 0.50);
    var len4 = findClosestLength(85, 36, totalLength * 0.64, totalLength * 0.84);
    var len5 = findClosestLength(85, 120, len4 + 20, totalLength * 0.94);
    var len6 = totalLength;
    var stationLens = [len1, len2, len3, len4, len5, len6];

    /* Equal scroll pacing per leg with settle margins at start & end */
    var scrollStops = [0.04, 0.22, 0.40, 0.58, 0.76, 0.94];
    var lastActiveIdx = -1;
    var rafPending = false;

    function getDistanceForProgress(p) {
      if (p <= scrollStops[0]) return stationLens[0];
      if (p >= scrollStops[scrollStops.length - 1]) return stationLens[stationLens.length - 1];

      for (var i = 0; i < scrollStops.length - 1; i++) {
        var s0 = scrollStops[i];
        var s1 = scrollStops[i + 1];
        if (p >= s0 && p <= s1) {
          var localT = (p - s0) / (s1 - s0);
          return stationLens[i] + localT * (stationLens[i + 1] - stationLens[i]);
        }
      }
      return stationLens[0];
    }

    function getActiveStepIndex(p) {
      if (p < 0.13) return 0;
      if (p < 0.31) return 1;
      if (p < 0.49) return 2;
      if (p < 0.67) return 3;
      if (p < 0.85) return 4;
      return 5;
    }

    function updateJourney() {
      rafPending = false;
      var rect = section.getBoundingClientRect();
      var scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      var raw = -rect.top / scrollable;
      var progress = Math.max(0, Math.min(1, raw));

      var dist = getDistanceForProgress(progress);
      var pt = pathEl.getPointAtLength(dist);
      var pA = pathEl.getPointAtLength(Math.max(0, dist - 2.5));
      var pB = pathEl.getPointAtLength(Math.min(totalLength, dist + 2.5));
      var angleDeg = Math.atan2(pB.y - pA.y, pB.x - pA.x) * (180 / Math.PI);

      carEl.setAttribute(
        'transform',
        'translate(' + pt.x.toFixed(2) + ', ' + pt.y.toFixed(2) + ') rotate(' + angleDeg.toFixed(1) + ')'
      );

      if (progressFillEl) {
        var pct = 10 + progress * 90;
        progressFillEl.style.width = pct.toFixed(1) + '%';
      }

      var activeIdx = getActiveStepIndex(progress);
      if (activeIdx !== lastActiveIdx) {
        lastActiveIdx = activeIdx;
        if (currentNumEl) {
          currentNumEl.textContent = String(activeIdx + 1);
        }

        nodes.forEach(function (node, idx) {
          node.classList.toggle('is-active', idx === activeIdx);
          node.classList.toggle('is-done', idx < activeIdx);
        });

        cards.forEach(function (card, idx) {
          var isActive = idx === activeIdx;
          card.classList.toggle('is-active', isActive);
          card.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });
      }
    }

    function requestUpdate() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateJourney);
      }
    }

    function scrollToStep(idx) {
      var rect = section.getBoundingClientRect();
      var sectionTop = rect.top + window.scrollY;
      var scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      var targetY = sectionTop + scrollStops[idx] * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    nodes.forEach(function (node, idx) {
      node.addEventListener('click', function () {
        scrollToStep(idx);
      });
      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          scrollToStep(idx);
        }
      });
    });

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateJourney();
  }

  /* ==========================================================================
     8 Interactive Suite Sections Implementation
     ========================================================================== */

  /* 1. Traffic Signs Game */
  function initTrafficSignsGame() {
    var container = document.getElementById('signs-game-box');
    if (!container) return;
    var signs = (window.LADY_WINGS_CONFIG && window.LADY_WINGS_CONFIG.roadSigns) || [];
    if (!signs.length) return;

    var currentQ = 0;
    var score = 0;
    var answered = false;

    function renderGame() {
      if (currentQ >= Math.min(5, signs.length)) {
        container.innerHTML =
          '<div style="text-align:center; padding: 2rem;">' +
          '<div style="font-size: 3rem; margin-bottom: 0.5rem;">🏆</div>' +
          '<h3 style="font-family:var(--font-heading); font-size:1.5rem; color:var(--color-navy); margin-bottom:0.5rem;">Quiz Complete!</h3>' +
          '<p style="font-size:1.1rem; color:var(--color-rose-text); font-weight:700; margin-bottom:1rem;">Your Score: ' + score + ' / ' + Math.min(5, signs.length) + '</p>' +
          '<button type="button" class="btn btn--primary" id="signs-restart-btn">Play Again</button>' +
          '</div>';
        var restartBtn = document.getElementById('signs-restart-btn');
        if (restartBtn) {
          restartBtn.addEventListener('click', function () {
            currentQ = 0;
            score = 0;
            renderGame();
          });
        }
        return;
      }

      var item = signs[currentQ % signs.length];
      var fakeOptions = [item.name];
      while (fakeOptions.length < 3) {
        var randSign = signs[Math.floor(Math.random() * signs.length)].name;
        if (fakeOptions.indexOf(randSign) === -1) {
          fakeOptions.push(randSign);
        }
      }
      fakeOptions.sort(function () { return 0.5 - Math.random(); });

      var progressPct = ((currentQ) / Math.min(5, signs.length)) * 100;

      container.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; font-family:var(--font-heading); font-size:0.875rem; font-weight:700; color:var(--color-rose-text);">' +
        '<span>Question ' + (currentQ + 1) + ' of ' + Math.min(5, signs.length) + '</span>' +
        '<span>Score: ' + score + '</span>' +
        '</div>' +
        '<div style="width:100%; height:6px; background:#F3D8EC; border-radius:999px; margin-bottom:1.5rem; overflow:hidden;">' +
        '<span style="display:block; height:100%; width:' + progressPct + '%; background:var(--grad-primary); transition:width 300ms ease;"></span>' +
        '</div>' +
        '<div style="display:flex; flex-direction:column; align-items:center; gap:1.25rem;">' +
        '<div style="width:96px; height:96px; border-radius:50%; background:#FFF; border:3px solid var(--color-rose); display:flex; align-items:center; justify-content:center; box-shadow:var(--shadow-card); padding:0.75rem;">' +
        roadSignSvg(item.id) +
        '</div>' +
        '<p style="font-size:0.95rem; color:var(--color-text-muted); text-align:center; max-width:44ch;">Identify this road sign correctly.</p>' +
        '<div style="display:grid; grid-template-columns:1fr; gap:0.75rem; width:100%; max-width:420px;" id="signs-options-wrap"></div>' +
        '</div>';

      var optWrap = document.getElementById('signs-options-wrap');
      answered = false;
      fakeOptions.forEach(function (optText) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn--secondary btn--sm';
        btn.setAttribute('data-option', optText);
        btn.style.width = '100%';
        btn.style.justifyContent = 'flex-start';
        btn.style.paddingLeft = '1.25rem';
        btn.textContent = optText;
        btn.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var allBtns = optWrap.querySelectorAll('button');
          allBtns.forEach(function (b) { b.disabled = true; });
          if (optText === item.name) {
            btn.style.backgroundColor = '#ECFDF5';
            btn.style.borderColor = '#A7F3D0';
            btn.style.color = '#065F46';
            btn.textContent = '✓ ' + optText;
            score++;
          } else {
            btn.style.backgroundColor = '#FEF2F2';
            btn.style.borderColor = '#FECACA';
            btn.style.color = '#991B1B';
            btn.textContent = '✕ ' + optText;
            allBtns.forEach(function (b) {
              if (b.getAttribute('data-option') === item.name) {
                b.style.backgroundColor = '#ECFDF5';
                b.style.borderColor = '#A7F3D0';
                b.style.color = '#065F46';
              }
            });
          }
          var nextDiv = document.createElement('div');
          nextDiv.style.marginTop = '1rem';
          nextDiv.style.textAlign = 'center';
          var nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn--primary';
          nextBtn.textContent = currentQ + 1 < Math.min(5, signs.length) ? 'Next Sign →' : 'View Final Score 🏆';
          nextBtn.addEventListener('click', function () {
            currentQ++;
            renderGame();
          });
          nextDiv.appendChild(nextBtn);
          container.appendChild(nextDiv);
        });
        optWrap.appendChild(btn);
      });
    }
    renderGame();
  }

  /* 2. Course Price Calculator */
  function initCoursePriceCalculator() {
    var box = document.getElementById('price-calculator-box');
    if (!box) return;

    box.innerHTML =
      '<div style="display:grid; grid-template-columns:1fr; gap:1.5rem;">' +
      '<div>' +
      '<label class="field__label" style="margin-bottom:0.5rem; display:block;">Select Vehicle Type</label>' +
      '<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:0.6rem;" id="calc-vehicle-btns">' +
      '<button type="button" class="btn btn--secondary" data-veh="tw" style="justify-content:center;">🛵 2-Wheeler</button>' +
      '<button type="button" class="btn btn--secondary is-calc-active" data-veh="fw" style="justify-content:center;">🚗 4-Wheeler</button>' +
      '<button type="button" class="btn btn--secondary" data-veh="both" style="justify-content:center;">⭐ Both</button>' +
      '</div>' +
      '</div>' +
      '<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:1rem;">' +
      '<div class="field">' +
      '<label class="field__label">Duration / Package</label>' +
      '<select class="field__input" id="calc-package-sel">' +
      '<option value="2500">2-Wheeler — 5 Classes (Rs 2,500)</option>' +
      '<option value="5000">2-Wheeler — 10 Classes (Rs 5,000)</option>' +
      '<option value="8500">4-Wheeler — 10 Days (Rs 8,500)</option>' +
      '<option value="10000" selected>4-Wheeler — 15 Days (Rs 10,000)</option>' +
      '<option value="14250">4-Wheeler — 20 Days (Rs 14,250)</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label">Optional RTO Licence Help</label>' +
      '<select class="field__input" id="calc-llr-sel">' +
      '<option value="0">No LLR / Licence Assistance</option>' +
      '<option value="2000">Two-Wheeler LLR &amp; Licence (Rs 2,000)</option>' +
      '<option value="2750">Four-Wheeler LLR &amp; Licence (Rs 2,750)</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div style="padding:1.25rem; border-radius:var(--radius-lg); background:linear-gradient(135deg, #FFF5FA 0%, #FFE4F0 100%); border:1px solid var(--color-border-blush); display:flex; flex-direction:column; gap:0.75rem; text-align:center;">' +
      '<span style="font-family:var(--font-heading); font-size:0.875rem; font-weight:700; color:var(--color-rose-text); text-transform:uppercase;">Estimated Total Price</span>' +
      '<div style="font-family:var(--font-display); font-size:2.2rem; font-weight:700; color:var(--color-navy);" id="calc-total-display">Rs 10,000</div>' +
      '<p style="font-size:0.85rem; color:var(--color-text-muted);" id="calc-desc-display">Includes 15-day practical training package coordinated with Lady Wings official rates.</p>' +
      '<a href="https://wa.me/918248054355" class="btn btn--whatsapp" id="calc-whatsapp-btn" target="_blank" rel="noopener noreferrer">Send This Price on WhatsApp</a>' +
      '</div>' +
      '</div>';

    var vehBtns = box.querySelectorAll('#calc-vehicle-btns button');
    var pkgSel = box.querySelector('#calc-package-sel');
    var llrSel = document.getElementById('calc-llr-sel');
    var totalDisp = document.getElementById('calc-total-display');
    var descDisp = document.getElementById('calc-desc-display');
    var waBtn = document.getElementById('calc-whatsapp-btn');

    function updateCalc() {
      var base = parseInt(pkgSel.value, 10) || 10000;
      var llr = parseInt(llrSel.value, 10) || 0;
      var total = base + llr;
      totalDisp.textContent = 'Rs ' + total.toLocaleString('en-IN');
      var pkgText = pkgSel.options[pkgSel.selectedIndex].text;
      var llrText = llrSel.selectedIndex > 0 ? ' + ' + llrSel.options[llrSel.selectedIndex].text : '';
      descDisp.textContent = pkgText + llrText + '. Fees co-ordinated with Lady Wings official rates.';

      var msg = 'Hello Lady Wings, I calculated my course plan on your website (' + pkgText + llrText + '). Estimated total: Rs ' + total.toLocaleString('en-IN') + '. Please help me book this slot.';
      if (window.LADY_WINGS_CONFIG && typeof window.LADY_WINGS_CONFIG.buildWhatsAppUrl === 'function') {
        waBtn.href = window.LADY_WINGS_CONFIG.buildWhatsAppUrl(msg);
      }
    }

    vehBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        vehBtns.forEach(function (b) { b.classList.remove('is-calc-active'); b.style.background = 'var(--color-white)'; b.style.color = 'var(--color-navy)'; });
        btn.classList.add('is-calc-active');
        btn.style.background = 'var(--grad-primary)';
        btn.style.color = 'var(--color-white)';
        var v = btn.getAttribute('data-veh');
        if (v === 'tw') {
          pkgSel.value = '2500';
          llrSel.value = '2000';
        } else if (v === 'fw') {
          pkgSel.value = '10000';
          llrSel.value = '2750';
        } else {
          pkgSel.value = '14250';
          llrSel.value = '2750';
        }
        updateCalc();
      });
    });

    if (pkgSel) pkgSel.addEventListener('change', updateCalc);
    if (llrSel) llrSel.addEventListener('change', updateCalc);
    updateCalc();
  }

  /* 3. Licence Test Checklist (synced with full RTO vehicle & document list) */
  function initLicenceTestChecklist() {
    var box = document.getElementById('licence-checklist-box');
    if (!box) return;

    var source = Array.isArray(CONFIG.rtoChecklist) && CONFIG.rtoChecklist.length
      ? CONFIG.rtoChecklist
      : [
          { title: 'Aadhaar Card / Age Proof (18+ years)', detail: '' },
          { title: 'Passport-size photos & signature', detail: '' },
          { title: 'Learner’s Licence (LLR) Approved', detail: '' },
          { title: 'H Track Practice Completed', detail: '' },
          { title: 'Reverse & Parking Practice Mastered', detail: '' },
          { title: 'Real Road Driving Confidence', detail: '' },
          { title: 'Compulsory Helmet for 2-Wheeler Test', detail: '' },
          { title: 'Pollution Certificate (PUC) for Vehicle', detail: '' },
          { title: 'Vehicle Insurance', detail: '' },
          { title: 'Vehicle with Rearview Mirrors', detail: '' },
          { title: 'Vehicle Not Over-Modified', detail: '' }
        ];

    box.innerHTML =
      '<div class="checklist-widget">' +
      '<div class="checklist-widget__head">' +
      '<span class="checklist-widget__score" id="chk-score-label">0 / ' + source.length + ' Completed</span>' +
      '<span class="checklist-widget__pct" id="chk-pct-label">0% Ready</span>' +
      '</div>' +
      '<div class="checklist-widget__bar">' +
      '<span id="chk-bar-fill" class="checklist-widget__fill"></span>' +
      '</div>' +
      '<div class="checklist-widget__list" id="chk-items-list"></div>' +
      '<div id="chk-celebration" class="checklist-widget__done" hidden>' +
      'Congratulations! You are ready for the test. Contact Lady Wings to book your test slot.' +
      '</div>' +
      '</div>';

    var listEl = document.getElementById('chk-items-list');
    var barFill = document.getElementById('chk-bar-fill');
    var scoreLbl = document.getElementById('chk-score-label');
    var pctLbl = document.getElementById('chk-pct-label');
    var celebEl = document.getElementById('chk-celebration');

    source.forEach(function (item, idx) {
      var label = el('label', 'est-check checklist-widget__item');
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.setAttribute('data-chk-idx', String(idx));
      var span = el('span', 'checklist-widget__copy');
      span.appendChild(el('strong', '', item.title));
      if (item.detail) {
        span.appendChild(el('small', 'checklist-widget__detail', item.detail));
      }
      label.appendChild(cb);
      label.appendChild(span);
      listEl.appendChild(label);
    });

    var checkboxes = listEl.querySelectorAll('input[type="checkbox"]');
    function updateChecklist() {
      var checkedCount = 0;
      checkboxes.forEach(function (cb) {
        var row = cb.closest('.checklist-widget__item');
        if (cb.checked) checkedCount++;
        if (row) row.classList.toggle('is-checked', cb.checked);
      });
      var pct = Math.round((checkedCount / source.length) * 100);
      barFill.style.width = pct + '%';
      scoreLbl.textContent = checkedCount + ' / ' + source.length + ' Completed';
      pctLbl.textContent = pct + '% Ready';
      celebEl.hidden = pct !== 100;
    }

    checkboxes.forEach(function (cb) {
      cb.addEventListener('change', updateChecklist);
    });
  }

  /* 4. Success Stories */
  function initSuccessStoriesCarousel() {
    var box = document.getElementById('success-carousel-box');
    if (!box) return;

    var reviews = [
      { name: 'Sridevi M.', course: 'Four-Wheeler 15 Days', text: 'Mrs. K. Kowsalya teaches with incredible patience. I was terrified of city traffic in Pollachi, but now I drive my family with complete confidence!' },
      { name: 'Priya K.', course: 'Gearless Scooter Training', text: 'Never thought I could balance a scooter at 30+. Lady Wings made it so easy and friendly in a safe women-only environment.' },
      { name: 'Divya R.', course: 'Refresher Confident Drive', text: 'Took 4 refresher classes to polish my parking and hill starts. The 1-on-1 attention on Kovai Road was just what I needed.' },
      { name: 'Anitha V.', course: 'Four-Wheeler 20 Days', text: 'From zero knowledge of car pedals to clearing my Pollachi RTO test on the first attempt. Thank you Lady Wings!' }
    ];

    var currentIdx = 0;
    var autoTimer = null;
    var touchStartX = 0;
    var touchEndX = 0;

    function resetAutoSlide() {
      if (autoTimer) window.clearInterval(autoTimer);
      autoTimer = window.setInterval(function () {
        currentIdx = (currentIdx + 1) % reviews.length;
        renderReview();
      }, 6000);
    }

    function renderReview() {
      var r = reviews[currentIdx];
      box.innerHTML =
        '<div class="review-carousel">' +
        '<div class="review-carousel__quote" aria-hidden="true">“</div>' +
        '<p class="review-carousel__text">' + r.text + '</p>' +
        '<div class="review-carousel__stars" aria-label="5 out of 5 stars">★★★★★</div>' +
        '<div class="review-carousel__author">' +
        '<div class="review-carousel__avatar" aria-hidden="true">' + r.name.charAt(0) + '</div>' +
        '<div class="review-carousel__meta">' +
        '<strong class="review-carousel__name">' + r.name + '</strong>' +
        '<span class="review-carousel__course">' + r.course + '</span>' +
        '</div>' +
        '</div>' +
        '<div class="review-carousel__dots" id="success-dots" role="tablist" aria-label="Select student review"></div>' +
        '</div>';

      var dotsWrap = document.getElementById('success-dots');
      if (dotsWrap) {
        reviews.forEach(function (_, i) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'review-dot' + (i === currentIdx ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Show review ' + (i + 1));
          dot.setAttribute('aria-selected', i === currentIdx ? 'true' : 'false');
          dot.addEventListener('click', function () {
            currentIdx = i;
            renderReview();
            resetAutoSlide();
          });
          dotsWrap.appendChild(dot);
        });
      }
    }

    box.addEventListener('touchstart', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].screenX;
      }
    }, { passive: true });

    box.addEventListener('touchend', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            currentIdx = (currentIdx + 1) % reviews.length;
          } else {
            currentIdx = (currentIdx - 1 + reviews.length) % reviews.length;
          }
          renderReview();
          resetAutoSlide();
        }
      }
    }, { passive: true });

    renderReview();
    resetAutoSlide();
  }

  /* 5. Batch Time Selector */
  function initBatchTimeSelector() {
    var box = document.getElementById('batch-selector-box');
    if (!box) return;

    var batches = [
      { title: 'Morning Batch', badge: 'AM', hours: '6:00 AM – 10:00 AM', desc: 'Ideal for working women, early risers, and peaceful low-traffic practice on Pollachi roads.' },
      { title: 'Evening Batch', badge: 'PM', hours: '2:00 PM – 6:00 PM', desc: 'Convenient afternoon and evening slot for college students and flexible schedules.' }
    ];

    box.innerHTML = '';

    batches.forEach(function (b, idx) {
      var card = el('div', 'suite-card batch-card reveal' + (idx === 1 ? ' batch-card--orchid' : ''));
      card.innerHTML =
        '<div class="batch-card__head">' +
        '<span class="batch-card__badge" aria-hidden="true">' + b.badge + '</span>' +
        '<div>' +
        '<h3 class="batch-card__title">' + b.title + '</h3>' +
        '<span class="batch-card__hours">' + b.hours + '</span>' +
        '</div>' +
        '</div>' +
        '<p class="batch-card__desc">' + b.desc + '</p>' +
        '<button type="button" class="btn btn--secondary btn--sm batch-card__btn" data-select-batch="' + b.hours + '">Select This Batch</button>';

      var selectBtn = card.querySelector('button');
      selectBtn.addEventListener('click', function () {
        var msgArea = document.getElementById('message-notes');
        var timeSel = document.getElementById('preferred-time');
        var bookingSec = document.getElementById('enquiry');
        if (timeSel) {
          var targetVal = idx === 0
            ? 'Morning (6:00 AM – 10:00 AM)'
            : 'Afternoon (2:00 PM – 6:00 PM)';
          timeSel.value = targetVal;
        }
        if (msgArea) {
          msgArea.value = 'Hello Lady Wings, I would like to book training in the ' + b.title + ' (' + b.hours + ').';
        }
        if (bookingSec) {
          var headerEl = document.getElementById('site-header');
          var headerH = headerEl ? headerEl.offsetHeight : 64;
          var topY = bookingSec.getBoundingClientRect().top + window.pageYOffset - headerH - 8;
          window.scrollTo({ top: Math.max(0, topY), behavior: 'smooth' });
        }
      });
      box.appendChild(card);
    });
  }

  /* 6. Before / After Confidence Comparison (Interactive draggable slider) */
  function initConfidenceSlider() {
    var box = document.getElementById('confidence-slider-box');
    if (!box) return;

    box.innerHTML =
      '<div class="conf-wrap">' +
      '<div class="conf-compare" id="conf-compare" role="group" aria-label="Before and after confidence slider">' +
      '<div class="conf-compare__pane conf-compare__after">' +
      '<span class="conf-card__label">Last Day · Driving with Freedom</span>' +
      '<p class="conf-card__text">Calm control, smooth turns &amp; solo road confidence.</p>' +
      '</div>' +
      '<div class="conf-compare__pane conf-compare__before" id="conf-before-pane" style="clip-path: inset(0 50% 0 0);">' +
      '<span class="conf-card__label">Day 1 · Nervous to Start</span>' +
      '<p class="conf-card__text">Unsure of pedals, steering &amp; traffic anxiety.</p>' +
      '</div>' +
      '<div class="conf-compare__divider" id="conf-divider" style="left: 50%;" aria-hidden="true">' +
      '<span class="conf-compare__handle">⇄</span>' +
      '</div>' +
      '<input type="range" min="0" max="100" value="50" class="conf-compare__range" id="conf-range" aria-label="Drag to compare Day 1 and Last Day confidence" />' +
      '</div>' +
      '<p class="conf-wrap__note">Drag the slider left or right to compare Day 1 hesitation with Last Day road confidence.</p>' +
      '</div>';

    var range = document.getElementById('conf-range');
    var beforePane = document.getElementById('conf-before-pane');
    var divider = document.getElementById('conf-divider');
    var compareEl = document.getElementById('conf-compare');
    if (!range || !beforePane || !divider || !compareEl) return;

    function applyPercent(pct) {
      var clamped = Math.max(0, Math.min(100, pct));
      range.value = String(Math.round(clamped));
      beforePane.style.clipPath = 'inset(0 ' + (100 - clamped).toFixed(1) + '% 0 0)';
      divider.style.left = clamped.toFixed(1) + '%';
    }

    function updateFromClientX(clientX) {
      var rect = compareEl.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      applyPercent(pct);
    }

    range.addEventListener('input', function () {
      applyPercent(parseFloat(range.value) || 50);
    });

    var dragging = false;
    compareEl.addEventListener('pointerdown', function (e) {
      dragging = true;
      updateFromClientX(e.clientX);
    });
    window.addEventListener('pointermove', function (e) {
      if (dragging) updateFromClientX(e.clientX);
    });
    window.addEventListener('pointerup', function () {
      dragging = false;
    });
    compareEl.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length) {
        updateFromClientX(e.touches[0].clientX);
      }
    }, { passive: true });
    compareEl.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length) {
        updateFromClientX(e.touches[0].clientX);
      }
    }, { passive: true });
  }

  /* 8. FAQ Accordion (strictly one open at a time) */
  function initFaqAccordion() {
    var box = document.getElementById('faq-accordion-box');
    if (!box) return;
    var faqs = (window.LADY_WINGS_CONFIG && window.LADY_WINGS_CONFIG.faqs) || [];
    if (!faqs.length) return;

    box.innerHTML = '<div class="faq-list"></div>';
    var listEl = box.querySelector('.faq-list');

    faqs.forEach(function (f, idx) {
      var item = document.createElement('div');
      item.className = 'faq-item';

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'faq-trigger';
      trigger.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      trigger.innerHTML = '<span>' + f.question + '</span><span style="font-size:1.2rem; font-weight:700; color:var(--color-rose); flex-shrink:0;">' + (idx === 0 ? '−' : '+') + '</span>';

      var panel = document.createElement('div');
      panel.className = 'faq-panel';
      panel.hidden = idx !== 0;
      panel.innerHTML = '<p style="margin:0; font-size:0.95rem; line-height:1.65; color:var(--color-text-muted);">' + f.answer + '</p>';

      trigger.addEventListener('click', function () {
        var isOpen = trigger.getAttribute('aria-expanded') === 'true';
        listEl.querySelectorAll('.faq-trigger').forEach(function (t) {
          t.setAttribute('aria-expanded', 'false');
          t.querySelector('span:last-child').textContent = '+';
        });
        listEl.querySelectorAll('.faq-panel').forEach(function (p) {
          p.hidden = true;
        });
        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          trigger.querySelector('span:last-child').textContent = '−';
          panel.hidden = false;
        }
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      listEl.appendChild(item);
    });
  }

  /* Initialize on DOM ready */
  document.addEventListener('DOMContentLoaded', function () {
    hydrateConfigBindings();
    renderNavigation();
    renderTrustStrip();
    renderCourses();
    initLearningJourney();
    renderWhyChoose();
    renderTrainingSteps();
    initSkillRoadmap();
    initDailyTimeSlots();
    renderTrainingDetailsTabs();
    initRtoGuideAndChecklist();
    initRoadSignsAndMockQuiz();
    renderFees();
    renderFaqs();
    initHeaderAndMenu();
    initScrollReveal();
    initEnquiryForm();
    initCurriculumTabs();
    var enquiryModalApi = initEmailModal();
    initPlanEstimator(enquiryModalApi);
    initCourseQuizModal(enquiryModalApi);

    /* Initialize Interactive Suite Sections */
    initTrafficSignsGame();
    initCoursePriceCalculator();
    initLicenceTestChecklist();
    initSuccessStoriesCarousel();
    initBatchTimeSelector();
    initConfidenceSlider();
    initFaqAccordion();
  });
})();
