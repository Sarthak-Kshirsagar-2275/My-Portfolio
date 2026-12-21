
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initializePortfolio);

  function initializePortfolio() {
    initHeadFaviconAndSchema();
    initHeaderScroll();
    initMobileNavigation();
    initScrollSpy();
    initEmailClipboard();
    initHeroScrollExit();
    initSkillCardsScrollScale();
    initKineticSkillPills();
    initProjectDetailModal();
    initProjectsHorizontalCarousel();
    initCustomPortfolioChatbot();
    initWaterCubeTiles();
    initValuesFanOutAndTilt();
    initContactFormConsole();
    initGlobalMagneticAndSpotlight();
    initFooterYear();
    initUnderwaterPebblesScene();
    initFramerScrollReveals();
  }

  function initLiveClock() {
    const clockElement = document.getElementById('live-clock');
    if (!clockElement) return;

    function renderTime() {
      try {
        const options = {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        };
        const formatter = new Intl.DateTimeFormat('en-IN', options);
        clockElement.textContent = formatter.format(new Date()) + ' IST';
      } catch (err) {
        const fallback = new Date();
        clockElement.textContent = fallback.toLocaleTimeString() + ' Local';
      }
    }

    renderTime();
    setInterval(renderTime, 1000);
  }

  let syncLiquidIndicator = null;

  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    const spineTrack = document.getElementById('dock-spine-track');
    const spineFill = document.getElementById('dock-spine-fill');
    const spineThumb = document.getElementById('dock-spine-thumb');
    const scrollPctEl = document.getElementById('dock-scroll-pct');
    const spineContainer = document.getElementById('dock-telemetry-spine');
    const topLaserFill = document.getElementById('top-laser-fill');

    if (!header) return;

    let wasDocked = false;

    function updateDockAndTelemetry() {
      const scrollY = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, scrollY / docHeight));
      const pctNum = Math.round(pct * 100);

      if (topLaserFill) topLaserFill.style.width = (pct * 100).toFixed(2) + '%';
      if (spineFill) spineFill.style.height = (pct * 100).toFixed(2) + '%';
      if (spineThumb) spineThumb.style.top = (pct * 100).toFixed(2) + '%';
      if (spineContainer) spineContainer.setAttribute('aria-valuenow', String(pctNum));
      if (scrollPctEl) {
        scrollPctEl.textContent = String(pctNum).padStart(3, '0') + '%';
      }

      const shouldDock = scrollY > 90 && window.innerWidth > 960;
      if (shouldDock) {
        header.classList.add('is-scrolled', 'is-docked-left');
      } else {
        header.classList.remove('is-docked-left');
        if (scrollY > 20) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }

      if (shouldDock !== wasDocked) {
        wasDocked = shouldDock;
        if (typeof syncLiquidIndicator === 'function') {
          setTimeout(syncLiquidIndicator, 40);
          setTimeout(syncLiquidIndicator, 340);
        }
      }
    }

    window.addEventListener('scroll', updateDockAndTelemetry, { passive: true });
    window.addEventListener('resize', updateDockAndTelemetry);
    header.addEventListener('mouseenter', function () {
      if (typeof syncLiquidIndicator === 'function') {
        setTimeout(syncLiquidIndicator, 60);
        setTimeout(syncLiquidIndicator, 280);
      }
    });
    header.addEventListener('mouseleave', function () {
      if (typeof syncLiquidIndicator === 'function') {
        setTimeout(syncLiquidIndicator, 60);
        setTimeout(syncLiquidIndicator, 280);
      }
    });
    updateDockAndTelemetry();

    if (spineContainer && spineTrack) {
      let isScrubbing = false;

      function scrubToClientY(clientY) {
        const rect = spineTrack.getBoundingClientRect();
        if (rect.height <= 0) return;
        const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({
          top: ratio * maxScroll,
          behavior: 'auto'
        });
      }

      spineContainer.addEventListener('mousedown', function (e) {
        isScrubbing = true;
        scrubToClientY(e.clientY);
      });

      window.addEventListener('mousemove', function (e) {
        if (!isScrubbing) return;
        scrubToClientY(e.clientY);
      });

      window.addEventListener('mouseup', function () {
        isScrubbing = false;
      });

      spineContainer.addEventListener('keydown', function (e) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
          e.preventDefault();
          window.scrollBy({ top: window.innerHeight * 0.35, behavior: 'smooth' });
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          window.scrollBy({ top: -window.innerHeight * 0.35, behavior: 'smooth' });
        } else if (e.key === 'Home') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'End') {
          e.preventDefault();
          window.scrollTo({ top: maxScroll, behavior: 'smooth' });
        }
      });
    }
  }

  function initMobileNavigation() {
    const trigger = document.getElementById('mobile-menu-trigger');
    const nav = document.getElementById('primary-nav');
    if (!trigger || !nav) return;

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = nav.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      trigger.classList.toggle('is-active', isOpen);
    });

    nav.querySelectorAll('.nav-anchor').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.classList.remove('is-active');
      });
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open')) {
        if (!nav.contains(e.target) && !trigger.contains(e.target)) {
          nav.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.classList.remove('is-active');
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.classList.remove('is-active');
        trigger.focus();
      }
    });
  }

  function initScrollSpy() {
    const navList = document.getElementById('nav-list');
    const indicator = document.getElementById('nav-liquid-indicator');
    const navAnchors = Array.from(document.querySelectorAll('.nav-anchor'));
    const observedSections = Array.from(document.querySelectorAll('section[id]'));
    if (!navAnchors.length || !observedSections.length) return;

    let activeAnchor = navAnchors[0];
    let hoveredAnchor = null;

    const spring = {
      x: 0,
      y: 0,
      w: 0,
      h: 0,
      tx: 0,
      ty: 0,
      tw: 0,
      th: 0,
      vx: 0,
      vy: 0,
      vw: 0,
      vh: 0,
      initialized: false
    };

    function measureTargetAnchor() {
      const target = hoveredAnchor || activeAnchor;
      if (!target || !navList || !indicator) return;

      const listRect = navList.getBoundingClientRect();
      const itemRect = target.getBoundingClientRect();

      spring.tx = itemRect.left - listRect.left;
      spring.ty = itemRect.top - listRect.top;
      spring.tw = itemRect.width;
      spring.th = itemRect.height;

      if (!spring.initialized && spring.tw > 0) {
        spring.x = spring.tx;
        spring.y = spring.ty;
        spring.w = spring.tw;
        spring.h = spring.th;
        spring.initialized = true;
        indicator.style.opacity = '1';
      }
    }

    syncLiquidIndicator = measureTargetAnchor;

    function animateLiquidPill() {
      measureTargetAnchor();

      const stiffness = 0.18;
      const damping = 0.76;

      spring.vx = (spring.vx + (spring.tx - spring.x) * stiffness) * damping;
      spring.vy = (spring.vy + (spring.ty - spring.y) * stiffness) * damping;
      spring.vw = (spring.vw + (spring.tw - spring.w) * stiffness) * damping;
      spring.vh = (spring.vh + (spring.th - spring.h) * stiffness) * damping;

      spring.x += spring.vx;
      spring.y += spring.vy;
      spring.w += spring.vw;
      spring.h += spring.vh;

      if (indicator && spring.initialized) {
        indicator.style.transform =
          'translate3d(' + spring.x.toFixed(2) + 'px, ' + spring.y.toFixed(2) + 'px, 0)';
        indicator.style.width = Math.max(0, spring.w).toFixed(2) + 'px';
        indicator.style.height = Math.max(0, spring.h).toFixed(2) + 'px';
      }

      window.requestAnimationFrame(animateLiquidPill);
    }

    navAnchors.forEach(function (anchor) {
      anchor.addEventListener('mouseenter', function () {
        hoveredAnchor = anchor;
        measureTargetAnchor();
      });
      anchor.addEventListener('mouseleave', function () {
        hoveredAnchor = null;
        measureTargetAnchor();
      });
      anchor.addEventListener('click', function () {
        const secId = anchor.getAttribute('data-section');
        const targetSec = secId ? document.getElementById(secId) : null;
        const eyebrow = targetSec ? targetSec.querySelector('.section-eyebrow') : null;
        if (eyebrow) {
          eyebrow.classList.remove('is-section-arriving');
          void eyebrow.offsetWidth;
          eyebrow.classList.add('is-section-arriving');
          setTimeout(function () {
            eyebrow.classList.remove('is-section-arriving');
          }, 1150);
        }
      });
    });

    function updateActiveSectionByScroll() {
      const checkY = window.innerHeight * 0.36;
      let currentSectionId = observedSections[0].id;

      for (let i = 0; i < observedSections.length; i++) {
        const sec = observedSections[i];
        const rect = sec.getBoundingClientRect();
        if (rect.top <= checkY) {
          currentSectionId = sec.id;
        }
      }

      if (currentSectionId === 'overview') {
        currentSectionId = 'projects';
      }

      navAnchors.forEach(function (anchor) {
        const href = anchor.getAttribute('href');
        if (href === '#' + currentSectionId) {
          anchor.classList.add('is-active');
          activeAnchor = anchor;
        } else {
          anchor.classList.remove('is-active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveSectionByScroll, { passive: true });
    window.addEventListener('resize', measureTargetAnchor);
    updateActiveSectionByScroll();
    window.requestAnimationFrame(animateLiquidPill);
  }

  function initEmailClipboard() {
    const repoUrl = ['https:', '', 'github.com', 'Sarthak-Kshirsagar-2275', 'My-Portfolio'].join('/');
    ['telemetry-portfolio-repo-link', 'hero-portfolio-repo-link', 'footer-portfolio-repo-link'].forEach(function (id) {
      const linkEl = document.getElementById(id);
      if (linkEl) linkEl.setAttribute('href', repoUrl);
    });

    const copyBtns = [
      document.getElementById('header-copy-email'),
      document.getElementById('inline-copy-email')
    ];
    const emailToCopy = 'Sarthak.v.k.2275@gmail.com';

    copyBtns.forEach(function (btn) {
      if (!btn) return;

      btn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(emailToCopy)
            .then(function () {
              showToast('Email address copied to clipboard!');
            })
            .catch(function () {
              fallbackCopyText(emailToCopy);
            });
        } else {
          fallbackCopyText(emailToCopy);
        }
      });
    });

    function fallbackCopyText(text) {
      const tempTextArea = document.createElement('textarea');
      tempTextArea.value = text;
      tempTextArea.style.position = 'fixed';
      tempTextArea.style.top = '0';
      tempTextArea.style.left = '0';
      tempTextArea.style.opacity = '0';
      document.body.appendChild(tempTextArea);
      tempTextArea.focus();
      tempTextArea.select();
      try {
        document.execCommand('copy');
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast('Email: ' + text);
      }
      document.body.removeChild(tempTextArea);
    }
  }

  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById('floating-toast');
    if (!toast) return;

    const messageEl = toast.querySelector('.toast-message');
    if (messageEl) messageEl.textContent = message;

    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  let openSkillPopupForCard = null;
  let openAllSkillsRollupPopup = null;

  function initSkillRollupPopup() {
    const overlay = document.getElementById('skill-popup-overlay');
    const popupCard = document.getElementById('skill-popup-card');
    const popupContent = document.getElementById('skill-popup-content');
    const closeBtn = document.getElementById('skill-popup-close');
    const cards = document.querySelectorAll('.stack-card');

    if (!overlay || !popupCard || !popupContent || !closeBtn) return;

    overlay.setAttribute('hidden', '');
    overlay.classList.remove('is-active', 'is-opening', 'is-closing');

    let lastFocusedElement = null;
    let isClosing = false;

    function setBackgroundInert(makeInert) {
      const topLevelNodes = document.querySelectorAll(
        '.telemetry-bar, .site-header, .site-footer, main > section:not(#stack), #stack > .section-container'
      );
      topLevelNodes.forEach(function (node) {
        if (makeInert) {
          node.setAttribute('inert', '');
          node.setAttribute('aria-hidden', 'true');
        } else {
          node.removeAttribute('inert');
          node.removeAttribute('aria-hidden');
        }
      });
    }

    function triggerModalOpenAnimation() {
      overlay.removeAttribute('hidden');
      document.body.classList.add('skill-modal-open');
      setBackgroundInert(true);

      overlay.classList.remove('is-closing');
      overlay.classList.add('is-active', 'is-opening');
      popupCard.scrollTop = 0;

      setTimeout(function () {
        closeBtn.focus();
      }, 60);
    }

    function openPopup(card, highlightedSkillText) {
      if (!card || isClosing) return;

      lastFocusedElement = document.activeElement;

      const badgeStrip = card.querySelector('.stack-badge-strip');
      const titleEl = card.querySelector('.stack-domain-title');
      const descEl = card.querySelector('.stack-domain-desc');
      const chipsEl = card.querySelector('.prominent-chips');
      const trayInner = card.querySelector('.tray-inner');

      popupContent.innerHTML = '';

      if (badgeStrip) {
        popupContent.appendChild(badgeStrip.cloneNode(true));
      }
      if (titleEl) {
        const clonedTitle = titleEl.cloneNode(true);
        clonedTitle.id = 'popup-domain-title';
        popupContent.appendChild(clonedTitle);
      }
      if (descEl) {
        popupContent.appendChild(descEl.cloneNode(true));
      }
      if (chipsEl) {
        const clonedChips = chipsEl.cloneNode(true);
        if (highlightedSkillText) {
          clonedChips.querySelectorAll('.tech-chip').forEach(function (chip) {
            if (chip.textContent.trim().toLowerCase() === highlightedSkillText.trim().toLowerCase()) {
              chip.classList.add('is-selected-skill');
            }
          });
        }
        popupContent.appendChild(clonedChips);
      }
      if (trayInner) {
        popupContent.appendChild(trayInner.cloneNode(true));
      }

      triggerModalOpenAnimation();
    }

    function openAllSkillsPopup() {
      if (isClosing) return;
      lastFocusedElement = document.activeElement;

      popupContent.innerHTML = '';

      const headerStrip = document.createElement('div');
      headerStrip.className = 'stack-badge-strip';
      headerStrip.innerHTML =
        '<span class="domain-tag">ALL 04 DOMAINS</span>' +
        '<span class="item-count-pill">23 Core Technologies</span>';
      popupContent.appendChild(headerStrip);

      const masterTitle = document.createElement('h3');
      masterTitle.className = 'stack-domain-title';
      masterTitle.id = 'popup-domain-title';
      masterTitle.textContent = 'Complete Technical Stack & Engineering Index';
      popupContent.appendChild(masterTitle);

      const masterDesc = document.createElement('p');
      masterDesc.className = 'stack-domain-desc';
      masterDesc.textContent =
        'All 23 production technologies across Frontend & 3D, Backend & Databases, AI/ML & Computer Vision (rPPG), and Developer Workflows.';
      popupContent.appendChild(masterDesc);

      const allChipsWrap = document.createElement('div');
      allChipsWrap.className = 'prominent-chips';
      document.querySelectorAll('.skills-all-pills-grid .master-skill-pill').forEach(function (pill) {
        const chip = document.createElement('span');
        chip.className = 'tech-chip';
        chip.textContent = pill.textContent.trim();
        allChipsWrap.appendChild(chip);
      });
      popupContent.appendChild(allChipsWrap);

      cards.forEach(function (card) {
        const trayInner = card.querySelector('.tray-inner');
        if (trayInner) {
          const clone = trayInner.cloneNode(true);
          clone.style.marginBottom = '20px';
          popupContent.appendChild(clone);
        }
      });

      triggerModalOpenAnimation();
    }

    function closePopup() {
      if (overlay.hasAttribute('hidden') || isClosing) return;
      isClosing = true;

      overlay.classList.remove('is-opening');
      overlay.classList.add('is-closing');
      overlay.classList.remove('is-active');

      setTimeout(function () {
        overlay.setAttribute('hidden', '');
        overlay.classList.remove('is-closing');
        document.body.classList.remove('skill-modal-open');
        setBackgroundInert(false);
        isClosing = false;

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
          lastFocusedElement.focus();
        }
      }, 360);
    }

    openSkillPopupForCard = openPopup;
    openAllSkillsRollupPopup = openAllSkillsPopup;

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        openPopup(card);
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPopup(card);
        }
      });
    });

    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closePopup();
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        closePopup();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (overlay.hasAttribute('hidden')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closePopup();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = popupCard.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initSkillMasterDirectory() {
    const filterBtns = document.querySelectorAll('.skill-filter-btn');
    const pillsGrid = document.querySelector('.skills-all-pills-grid');
    const skillPills = document.querySelectorAll('.master-skill-pill');
    const stackCards = document.querySelectorAll('.stack-card');
    const mobileViewMoreBtn = document.getElementById('mobile-skills-view-more-btn');

    if (mobileViewMoreBtn) {
      mobileViewMoreBtn.addEventListener('click', function () {
        if (typeof openAllSkillsRollupPopup === 'function') {
          openAllSkillsRollupPopup();
        }
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetFilter = btn.getAttribute('data-skill-filter');

        filterBtns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        if (pillsGrid) {
          pillsGrid.classList.toggle('is-filtered', targetFilter !== 'all');
        }

        skillPills.forEach(function (pill) {
          const pillCard = pill.getAttribute('data-target-card');
          if (targetFilter === 'all' || pillCard === targetFilter) {
            pill.removeAttribute('hidden');
          } else {
            pill.setAttribute('hidden', '');
          }
        });

        stackCards.forEach(function (card) {
          if (targetFilter === 'all' || card.id === targetFilter) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });
      });
    });

    skillPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const targetCardId = pill.getAttribute('data-target-card');
        const targetCard = document.getElementById(targetCardId);
        if (!targetCard) return;

        skillPills.forEach(function (p) {
          p.classList.remove('is-highlighted');
        });
        pill.classList.add('is-highlighted');

        if (typeof openSkillPopupForCard === 'function') {
          openSkillPopupForCard(targetCard, pill.textContent);
        }
      });
    });
  }

  function initProjectFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.exhibition-card');
    if (!filterTabs.length || !projectCards.length) return;

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const filterValue = tab.getAttribute('data-filter');

        filterTabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        projectCards.forEach(function (card) {
          const cardCategory = card.getAttribute('data-category');
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'block';
            setTimeout(function () {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(8px)';
            setTimeout(function () {
              card.style.display = 'none';
            }, 200);
          }
        });
      });
    });
  }

  function initProjectBlueprintToggles() {
    const toggleButtons = document.querySelectorAll('.specs-toggle-btn');

    toggleButtons.forEach(function (btn) {
      const targetId = btn.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      btn.addEventListener('click', function () {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const sign = btn.querySelector('.toggle-sign');

        if (isExpanded) {
          btn.setAttribute('aria-expanded', 'false');
          targetEl.setAttribute('hidden', '');
          if (sign) {
            sign.textContent = '+';
            sign.style.transform = 'rotate(0deg)';
          }
        } else {
          btn.setAttribute('aria-expanded', 'true');
          targetEl.removeAttribute('hidden');
          if (sign) {
            sign.textContent = '−';
            sign.style.transform = 'rotate(180deg)';
          }
        }
      });
    });
  }

  function initProjectLiveSandboxes() {
    const sandboxUrls = {
      syllabus: ['https:', '', 'syllabus-explainer.vercel.app', ''].join('/'),
      elanor: ['https:', '', 'elanorofficial.netlify.app', ''].join('/')
    };

    const projectsSection = document.getElementById('projects');
    const modalOverlay = document.getElementById('sandbox-modal-overlay');
    const modalIframe = document.getElementById('sandbox-modal-iframe');
    const modalTitle = document.getElementById('sandbox-modal-title');
    const modalUrl = document.getElementById('sandbox-modal-url');
    const modalExternal = document.getElementById('sandbox-modal-external');
    const modalClose = document.getElementById('sandbox-modal-close');

    let iframesHydrated = false;

    function hydrateSandboxIframes() {
      if (iframesHydrated) return;
      iframesHydrated = true;
      Object.keys(sandboxUrls).forEach(function (key) {
        const iframe = document.getElementById('sandbox-iframe-' + key);
        if (iframe && !iframe.getAttribute('src')) {
          iframe.setAttribute('src', sandboxUrls[key]);
        }
      });
    }

    if (projectsSection && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              hydrateSandboxIframes();
              obs.disconnect();
            }
          });
        },
        { root: null, rootMargin: '500px 0px 500px 0px', threshold: 0.01 }
      );
      obs.observe(projectsSection);
    } else {
      hydrateSandboxIframes();
    }

    function updateSandboxScales() {
      const isMobileViewport = window.innerWidth <= 768;
      const frameW = isMobileViewport ? 412 : 1280;
      const frameH = isMobileViewport ? 600 : 800;

      Object.keys(sandboxUrls).forEach(function (key) {
        const viewport = document.getElementById('sandbox-viewport-' + key);
        const scaleStage = document.getElementById('sandbox-scale-' + key);
        if (!viewport || !scaleStage) return;

        const vw = viewport.clientWidth || (isMobileViewport ? 300 : 460);
        const scale = Math.max(0.2, Math.min(1, vw / frameW));
        const scaledHeight = Math.round(frameH * scale);

        scaleStage.style.setProperty('--sandbox-frame-w', frameW + 'px');
        scaleStage.style.setProperty('--sandbox-frame-h', frameH + 'px');
        scaleStage.style.setProperty('--sandbox-scale', scale.toFixed(4));
        viewport.style.height = scaledHeight + 'px';
        viewport.style.minHeight = scaledHeight + 'px';
      });
    }

    window.addEventListener('resize', updateSandboxScales);
    setTimeout(updateSandboxScales, 60);
    updateSandboxScales();

    function setSandboxInteracting(key, active) {
      const stageCard = document.querySelector('[data-sandbox-card="' + key + '"]');
      const toggleBtn = document.querySelector('.sandbox-toggle-interact[data-sandbox-target="' + key + '"]');
      if (!stageCard) return;

      hydrateSandboxIframes();
      stageCard.classList.toggle('is-interacting', active);
      if (toggleBtn) {
        toggleBtn.classList.toggle('is-active', active);
        toggleBtn.setAttribute('aria-pressed', String(active));
        toggleBtn.textContent = active ? 'Lock Scroll' : 'Interact';
      }
    }

    document.querySelectorAll('.sandbox-click-shield').forEach(function (shield) {
      shield.addEventListener('click', function () {
        const key = shield.getAttribute('data-sandbox-target');
        setSandboxInteracting(key, true);
      });
    });

    document.querySelectorAll('.sandbox-toggle-interact').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-sandbox-target');
        const stageCard = document.querySelector('[data-sandbox-card="' + key + '"]');
        const isCurrentlyActive = stageCard && stageCard.classList.contains('is-interacting');
        setSandboxInteracting(key, !isCurrentlyActive);
      });
    });

    document.querySelectorAll('.card-visual-stage.is-live-sandbox').forEach(function (stageCard) {
      stageCard.addEventListener('mouseleave', function () {
        const key = stageCard.getAttribute('data-sandbox-card');
        if (key && stageCard.classList.contains('is-interacting')) {
          setSandboxInteracting(key, false);
        }
      });
    });

    document.querySelectorAll('.sandbox-reload-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-sandbox-target');
        const iframe = document.getElementById('sandbox-iframe-' + key);
        if (iframe && sandboxUrls[key]) {
          iframe.setAttribute('src', sandboxUrls[key]);
        }
      });
    });

    document.querySelectorAll('.sandbox-expand-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-sandbox-target');
        const title = btn.getAttribute('data-sandbox-title') || 'Live Project Sandbox';
        const url = sandboxUrls[key];
        if (!modalOverlay || !modalIframe || !url) return;

        if (modalTitle) modalTitle.textContent = title;
        if (modalUrl) modalUrl.textContent = url;
        if (modalExternal) modalExternal.setAttribute('href', url);
        modalIframe.setAttribute('src', url);
        modalOverlay.removeAttribute('hidden');
        document.body.classList.add('skill-modal-open');
        if (modalClose) modalClose.focus();
      });
    });

    function closeSandboxModal() {
      if (!modalOverlay || modalOverlay.hasAttribute('hidden')) return;
      modalOverlay.setAttribute('hidden', '');
      if (modalIframe) modalIframe.setAttribute('src', 'about:blank');
      document.body.classList.remove('skill-modal-open');
    }

    if (modalClose) {
      modalClose.addEventListener('click', closeSandboxModal);
    }
    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) closeSandboxModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalOverlay && !modalOverlay.hasAttribute('hidden')) {
        closeSandboxModal();
      }
    });
  }

  function initContactFormConsole() {
    const form = document.getElementById('portfolio-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const topicInput = document.getElementById('contact-topic');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');
    const feedbackBanner = document.getElementById('form-feedback-banner');
    const formSurfaceCard = form.closest('.form-surface-card');

    const envelopeStage = document.getElementById('envelope-3d-stage');
    const envelope3D = document.getElementById('interactive-envelope-3d');
    const envStateText = document.getElementById('envelope-stage-state');
    const envName = document.getElementById('env-preview-name');
    const envEmail = document.getElementById('env-preview-email');
    const envTopic = document.getElementById('env-preview-topic');
    const envMsg = document.getElementById('env-preview-msg');

    const errName = document.getElementById('error-name');
    const errEmail = document.getElementById('error-email');
    const errMessage = document.getElementById('error-message');

    if (feedbackBanner) {
      feedbackBanner.classList.remove('is-visible');
      feedbackBanner.setAttribute('hidden', '');
    }

    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    }

    function syncEnvelopePreview() {
      if (envName && nameInput) {
        envName.textContent = nameInput.value.trim() || 'Awaiting Sender...';
      }
      if (envEmail && emailInput) {
        envEmail.textContent = emailInput.value.trim() || 'awaiting@domain.com';
      }
      if (envTopic && topicInput) {
        const selectedOption = topicInput.options[topicInput.selectedIndex];
        envTopic.textContent = selectedOption
          ? selectedOption.textContent.toUpperCase()
          : 'WEB APPLICATION';
      }
      if (envMsg && messageInput) {
        envMsg.textContent =
          messageInput.value.trim() ||
          'Start typing in the console on the right to draft your live blueprint packet...';
      }
      if (envelope3D && !envelope3D.classList.contains('is-sealing')) {
        envelope3D.classList.add('is-open');
        if (envStateText) envStateText.textContent = 'Drafting live packet inside envelope...';
      }
    }

    if (envelope3D) {
      envelope3D.addEventListener('click', function () {
        if (envelope3D.classList.contains('is-sealing') || envelope3D.classList.contains('is-launching')) return;

        if (window.innerWidth <= 1024) {
          envelope3D.classList.add('is-open');
          if (envStateText) {
            envStateText.textContent = 'Flap open • Jumping to message console ↓';
          }
          const formTarget = formSurfaceCard || form;
          if (formTarget) {
            const headerOffset = 74;
            const targetTop = formTarget.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({
              top: Math.max(0, targetTop),
              behavior: 'smooth'
            });
            setTimeout(function () {
              if (nameInput) nameInput.focus({ preventScroll: true });
            }, 520);
          }
          return;
        }

        const isOpen = envelope3D.classList.toggle('is-open');
        if (envStateText) {
          envStateText.textContent = isOpen ? 'Flap open • Ready for drafting' : 'Flap sealed • Click to open';
        }
      });

      envelope3D.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          envelope3D.click();
        }
      });
    }

    if (envelopeStage && envelope3D) {
      envelopeStage.addEventListener('mousemove', function (e) {
        const rect = envelopeStage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        envelope3D.style.setProperty('--env-rot-x', (-ny * 12).toFixed(2) + 'deg');
        envelope3D.style.setProperty('--env-rot-y', (nx * 14).toFixed(2) + 'deg');
      });

      envelopeStage.addEventListener('mouseleave', function () {
        envelope3D.style.setProperty('--env-rot-x', '4deg');
        envelope3D.style.setProperty('--env-rot-y', '-6deg');
      });
    }

    [nameInput, emailInput, messageInput, topicInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        const errorEl = document.getElementById('error-' + input.name);
        if (errorEl) errorEl.textContent = '';
        syncEnvelopePreview();
        if (feedbackBanner && feedbackBanner.classList.contains('is-visible')) {
          feedbackBanner.classList.remove('is-visible');
          feedbackBanner.setAttribute('hidden', '');
        }
      });
      input.addEventListener('change', syncEnvelopePreview);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (feedbackBanner) {
        feedbackBanner.classList.remove('is-visible');
        feedbackBanner.setAttribute('hidden', '');
      }

      let isValid = true;

      if (!nameInput.value.trim()) {
        errName.textContent = 'Please provide your name or organization.';
        isValid = false;
      } else if (nameInput.value.trim().length < 2) {
        errName.textContent = 'Name should be at least 2 characters long.';
        isValid = false;
      } else {
        errName.textContent = '';
      }

      if (!emailInput.value.trim()) {
        errEmail.textContent = 'An email address is required for follow-up.';
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        errEmail.textContent = 'Please enter a valid email format (e.g. name@domain.com).';
        isValid = false;
      } else {
        errEmail.textContent = '';
      }

      if (!messageInput.value.trim()) {
        errMessage.textContent = 'Please enter a brief project overview or message.';
        isValid = false;
      } else if (messageInput.value.trim().length < 8) {
        errMessage.textContent = 'Message is too brief. Please provide a little more context.';
        isValid = false;
      } else {
        errMessage.textContent = '';
      }

      if (!isValid) return;

      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sealing 3D Packet...</span>';

      if (envelope3D) {
        envelope3D.classList.remove('is-open');
        envelope3D.classList.add('is-sealing');
      }
      if (envStateText) {
        envStateText.textContent = 'Sealing packet with SK verification stamp...';
      }
      if (formSurfaceCard) {
        formSurfaceCard.classList.add('is-dispatching');
      }

      setTimeout(function () {
        submitBtn.innerHTML = '<span>Launching Packet...</span>';
        if (envelope3D) {
          envelope3D.classList.add('is-launching');
        }
        if (envStateText) {
          envStateText.textContent = 'Packet transmitted ✓';
        }
      }, 520);

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const selectedTopic = topicInput && topicInput.options[topicInput.selectedIndex]
        ? topicInput.options[topicInput.selectedIndex].textContent.trim()
        : 'Web Application';
      const senderMsg = messageInput.value.trim();
      const targetEmail = 'Sarthak.v.k.2275@gmail.com';
      const subjectLine = '[' + selectedTopic + '] Inquiry from ' + senderName;
      const packetText =
        'From: ' + senderName + ' <' + senderEmail + '>\n' +
        'Scope: ' + selectedTopic + '\n\n' +
        senderMsg;
      const mailtoHref =
        'mailto:' + targetEmail +
        '?subject=' + encodeURIComponent(subjectLine) +
        '&body=' + encodeURIComponent(packetText);

      const mailtoBtn = document.getElementById('feedback-mailto-link');
      const copyPacketBtn = document.getElementById('feedback-copy-packet-btn');
      if (mailtoBtn) {
        mailtoBtn.setAttribute('href', mailtoHref);
      }
      if (copyPacketBtn) {
        copyPacketBtn.onclick = function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(packetText);
          }
          showToast('Formatted inquiry packet copied to clipboard!');
        };
      }

      setTimeout(function () {
        submitBtn.innerHTML = '<span>Packet Sealed &amp; Ready ✓</span>';
        if (feedbackBanner) {
          feedbackBanner.removeAttribute('hidden');
          feedbackBanner.classList.add('is-visible');
        }
        if (formSurfaceCard) {
          formSurfaceCard.classList.remove('is-dispatching');
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(packetText).catch(function () {});
        }

        form.reset();
        showToast('Packet sealed! Click "Open in Mail App" or paste from clipboard.');

        setTimeout(function () {
          submitBtn.innerHTML = originalBtnHTML;
          submitBtn.disabled = false;
          if (envelope3D) {
            envelope3D.classList.remove('is-sealing', 'is-launching');
            envelope3D.classList.add('is-open');
          }
          syncEnvelopePreview();
          if (envStateText) {
            envStateText.textContent = 'Click envelope or type to preview';
          }
        }, 3200);
      }, 1220);
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  function startVisibilityGatedLoop(targetElement, stepCallback, rootMargin) {
    let isNearViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = null;

    function tick() {
      if (!isNearViewport || !isTabVisible) {
        rafId = null;
        return;
      }
      stepCallback();
      rafId = window.requestAnimationFrame(tick);
    }

    function ensureRunning() {
      if (isNearViewport && isTabVisible && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    if (targetElement && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isNearViewport = entry.isIntersecting;
            ensureRunning();
          });
        },
        { root: null, rootMargin: rootMargin || '240px 0px 240px 0px', threshold: 0 }
      );
      obs.observe(targetElement);
    }

    document.addEventListener('visibilitychange', function () {
      isTabVisible = !document.hidden;
      ensureRunning();
    });

    ensureRunning();
  }

  function initUnderwaterPebblesScene() {
    const canvas = document.getElementById('ambient-bg-canvas');
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stoneTones = [
      { hi: '#e2e8f0', mid: '#94a3b8', lo: '#475569' },
      { hi: '#ccfbf1', mid: '#5eead4', lo: '#0f766e' },
      { hi: '#e0f2fe', mid: '#7dd3fc', lo: '#0369a1' },
      { hi: '#e7e5e4', mid: '#a8a29e', lo: '#57534e' },
      { hi: '#f1f5f9', mid: '#cbd5e1', lo: '#64748b' }
    ];

    const stones = [];
    const fishes = [];
    const bubbles = [];
    const ripples = [];
    const bedRocks = [];
    const corals = [];
    const sandSpecks = [];
    const pointer = { x: width * 0.5, y: height * 0.5, normX: 0, normY: 0, lastX: -999, lastY: -999, lastTime: 0 };
    let prevScrollY = window.scrollY;

    function wrapCoord(val, span, pad) {
      const total = span + pad * 2;
      return (((val + pad) % total) + total) % total - pad;
    }

    function seedScene() {
      stones.length = 0;
      bubbles.length = 0;
      fishes.length = 0;
      bedRocks.length = 0;
      corals.length = 0;
      sandSpecks.length = 0;

      // 26 underwater pebbles & stones distributed through a deep vertical water column
      for (let i = 0; i < 26; i++) {
        const isEdge = i % 3 !== 2;
        const sideLeft = i % 2 === 0;
        const baseX = isEdge
          ? (sideLeft ? 0.03 + Math.random() * 0.22 : 0.75 + Math.random() * 0.22)
          : 0.26 + Math.random() * 0.48;
        const depth = 0.26 + Math.random() * 0.68;
        const sizeScale = depth < 0.45 ? 1.35 : (depth < 0.72 ? 0.92 : 0.65);

        stones.push({
          baseX: baseX,
          baseY: i / 26 + (Math.random() - 0.5) * 0.04,
          x: baseX * width,
          y: 0,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          rx: (20 + Math.random() * 24) * sizeScale,
          ry: (14 + Math.random() * 17) * sizeScale,
          rot: (Math.random() - 0.5) * 1.4,
          depth: depth,
          tone: stoneTones[i % stoneTones.length],
          phase: i * 1.15,
          shimmer: 0,
          skewA: 0.86 + (i % 3) * 0.07,
          skewB: 0.90 + ((i + 1) % 3) * 0.06
        });
      }

      // 20 rising micro-bubbles
      for (let i = 0; i < 20; i++) {
        bubbles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.5 + Math.random() * 2.8,
          vy: 0.16 + Math.random() * 0.26,
          depth: 0.35 + Math.random() * 0.65,
          sway: Math.random() * Math.PI * 2,
          alpha: 0.20 + Math.random() * 0.24
        });
      }

      // 10 swimming fish across depth layers
      const fishTones = [
        { body: '#bae6fd', fin: '#38bdf8' },
        { body: '#99f6e4', fin: '#2dd4bf' },
        { body: '#cbd5e1', fin: '#7dd3fc' },
        { body: '#fecdd3', fin: '#fb7185' }
      ];
      for (let i = 0; i < 10; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const baseSpeed = 0.42 + Math.random() * 0.38;
        fishes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          angle: dir > 0 ? (Math.random() - 0.5) * 0.32 : Math.PI + (Math.random() - 0.5) * 0.32,
          baseSpeed: baseSpeed,
          speed: baseSpeed,
          size: 16 + Math.random() * 14,
          depth: 0.40 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          tone: fishTones[i % fishTones.length],
          wakeTimer: Math.random() * 40
        });
      }

      // Riverbed rocks anchored along bottom sand ridge
      const rockCount = 14;
      for (let i = 0; i < rockCount; i++) {
        bedRocks.push({
          nx: (i + 0.3 + Math.random() * 0.4) / rockCount,
          rx: 28 + Math.random() * 44,
          ry: 16 + Math.random() * 24,
          dy: -18 + Math.random() * 26,
          rot: (Math.random() - 0.5) * 0.35,
          tone: stoneTones[i % stoneTones.length],
          skewA: 0.88 + (i % 3) * 0.06,
          skewB: 0.90 + ((i + 1) % 3) * 0.05
        });
      }

      // Underwater corals along the riverbed
      const coralColors = [
        { stem: '#fb7185', tip: '#fecdd3' },
        { stem: '#2dd4bf', tip: '#99f6e4' },
        { stem: '#f59e0b', tip: '#fde68a' },
        { stem: '#a78bfa', tip: '#ddd6fe' },
        { stem: '#38bdf8', tip: '#bae6fd' }
      ];
      const coralSpots = [0.05, 0.12, 0.21, 0.34, 0.46, 0.58, 0.71, 0.81, 0.89, 0.95];
      coralSpots.forEach(function (nx, idx) {
        corals.push({
          nx: nx,
          h: 48 + (idx % 3) * 26 + Math.random() * 22,
          branches: 3 + (idx % 2),
          phase: idx * 0.9,
          swaySpeed: 0.8 + Math.random() * 0.5,
          color: coralColors[idx % coralColors.length]
        });
      });

      // Subtle sand grain speckles
      for (let i = 0; i < 60; i++) {
        sandSpecks.push({
          nx: Math.random(),
          ny: Math.random(),
          r: 0.8 + Math.random() * 1.4,
          alpha: 0.10 + Math.random() * 0.18
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stones.forEach(function (s) {
        s.x = s.baseX * width;
      });
    }

    seedScene();
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function drawOrganicPebblePath(rx, ry, skewA, skewB) {
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.bezierCurveTo(rx * 0.72 * skewA, -ry * 0.96, rx * 1.04, -ry * 0.36, rx, 0);
      ctx.bezierCurveTo(rx * 0.98, ry * 0.56, rx * 0.55 * skewB, ry * 1.02, 0, ry);
      ctx.bezierCurveTo(-rx * 0.62 * skewA, ry * 0.98, -rx * 1.02, ry * 0.44, -rx, 0);
      ctx.bezierCurveTo(-rx * 0.96, -ry * 0.52, -rx * 0.58 * skewB, -ry * 0.98, 0, -ry);
      ctx.closePath();
    }

    function drawStone(s, timeSec, scrollOffset) {
      const parallaxX = pointer.normX * (18 * s.depth);
      const parallaxY = pointer.normY * (14 * s.depth);
      const columnH = height * 2.2;
      const scrolledY = s.baseY * columnH - scrollOffset * (0.28 + s.depth * 0.55);
      const wy = wrapCoord(scrolledY, height, 90);
      s.y = wy;

      const bobY = Math.sin(timeSec * 0.75 + s.phase) * (3.2 * s.depth);
      const cx = s.x + s.ox + parallaxX;
      const cy = wy + s.oy + parallaxY + bobY;

      const baseOpacity = 0.28 + s.depth * 0.34;
      const scale = width < 640 ? 0.68 : 1;
      const rx = s.rx * scale;
      const ry = s.ry * scale;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(s.rot + Math.sin(timeSec * 0.4 + s.phase) * 0.03);

      // Soft underwater stream-bed shadow
      ctx.save();
      ctx.translate(6 * s.depth, 11 * s.depth);
      ctx.globalAlpha = baseOpacity * 0.7;
      drawOrganicPebblePath(rx * 1.08, ry * 1.08, s.skewA, s.skewB);
      const shadowGrad = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx * 1.18);
      shadowGrad.addColorStop(0, 'rgba(2, 6, 23, 0.55)');
      shadowGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.fill();
      ctx.restore();

      // 3D studio-lit underwater stone body
      ctx.globalAlpha = baseOpacity;
      drawOrganicPebblePath(rx, ry, s.skewA, s.skewB);
      const bodyGrad = ctx.createRadialGradient(-rx * 0.36, -ry * 0.38, rx * 0.06, rx * 0.15, ry * 0.2, rx * 1.25);
      bodyGrad.addColorStop(0, s.tone.hi);
      bodyGrad.addColorStop(0.5, s.tone.mid);
      bodyGrad.addColorStop(1, s.tone.lo);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Luminous underwater rim-light + interactive caustic shimmer
      const shimmerAlpha = Math.min(0.95, 0.42 + s.shimmer * 0.5);
      ctx.globalAlpha = baseOpacity * shimmerAlpha * 1.4;
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
      ctx.lineWidth = s.depth > 0.6 ? 1.5 : 1.0;
      ctx.stroke();

      // Glossy top-left specular shine
      ctx.beginPath();
      ctx.ellipse(-rx * 0.30, -ry * 0.30, rx * 0.34, ry * 0.17, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.42 + s.shimmer * 0.45).toFixed(2) + ')';
      ctx.fill();

      ctx.restore();
    }

    function drawCaustics(timeSec) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const shift = Math.sin(timeSec * 0.22 + i * 2.1) * (width * 0.06);
        const x = width * (0.22 + i * 0.3) + shift;
        const grad = ctx.createLinearGradient(x - 160, 0, x + 160, height * 0.78);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
        grad.addColorStop(0.5, 'rgba(186, 230, 253, 0.05)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x - 110, 0);
        ctx.lineTo(x + 90, 0);
        ctx.lineTo(x + 260, height * 0.78);
        ctx.lineTo(x - 40, height * 0.78);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawCoralBranch(x, y, angle, len, widthPx, color, sway, depth) {
      if (depth <= 0 || len < 7) return;
      const tipX = x + Math.sin(angle + sway) * len;
      const tipY = y - Math.cos(angle + sway) * len;
      const ctrlX = x + Math.sin(angle + sway * 0.5) * len * 0.55;
      const ctrlY = y - Math.cos(angle + sway * 0.5) * len * 0.55;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      ctx.strokeStyle = depth === 1 ? color.tip : color.stem;
      ctx.lineWidth = widthPx;
      ctx.lineCap = 'round';
      ctx.stroke();

      if (depth === 1) {
        ctx.beginPath();
        ctx.arc(tipX, tipY, Math.max(2, widthPx * 0.7), 0, Math.PI * 2);
        ctx.fillStyle = color.tip;
        ctx.fill();
      }

      drawCoralBranch(tipX, tipY, angle - 0.42, len * 0.68, widthPx * 0.7, color, sway * 1.15, depth - 1);
      drawCoralBranch(tipX, tipY, angle + 0.38, len * 0.72, widthPx * 0.7, color, sway * 1.15, depth - 1);
    }

    function drawRiverBed(timeSec, scrollOffset) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const distFromBottom = maxScroll - scrollOffset;
      const revealZone = Math.min(480, height * 0.7);
      const progress = Math.max(0, Math.min(1, 1 - distFromBottom / revealZone));
      if (progress <= 0.01) return;

      const bedHeight = Math.min(250, Math.max(165, height * 0.28));
      const baseTop = height - bedHeight * progress;

      ctx.save();
      ctx.globalAlpha = 0.25 + progress * 0.75;

      // Back sand ridge
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, baseTop + 26);
      ctx.bezierCurveTo(width * 0.28, baseTop - 18, width * 0.62, baseTop + 44, width, baseTop + 6);
      ctx.lineTo(width, height);
      ctx.closePath();
      const backSandGrad = ctx.createLinearGradient(0, baseTop - 20, 0, height);
      backSandGrad.addColorStop(0, 'rgba(71, 85, 105, 0.55)');
      backSandGrad.addColorStop(0.5, 'rgba(51, 65, 85, 0.80)');
      backSandGrad.addColorStop(1, 'rgba(30, 41, 59, 0.96)');
      ctx.fillStyle = backSandGrad;
      ctx.fill();

      // Branching corals rising behind front sand bank
      ctx.save();
      ctx.globalAlpha = (0.35 + progress * 0.65) * 0.72;
      corals.forEach(function (c) {
        const cx = c.nx * width;
        const cy = baseTop + 48 + Math.sin(c.nx * Math.PI * 2.2) * 14;
        const sway = Math.sin(timeSec * c.swaySpeed + c.phase) * 0.08;
        const cScale = width < 640 ? 0.72 : 1;
        drawCoralBranch(cx, cy, -0.05, c.h * 0.48 * cScale, 5.5 * cScale, c.color, sway, 3);
      });
      ctx.restore();

      // Front warm twilight sand bed
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, baseTop + 56);
      ctx.bezierCurveTo(width * 0.34, baseTop + 28, width * 0.70, baseTop + 80, width, baseTop + 48);
      ctx.lineTo(width, height);
      ctx.closePath();
      const frontSandGrad = ctx.createLinearGradient(0, baseTop + 20, 0, height);
      frontSandGrad.addColorStop(0, 'rgba(120, 113, 108, 0.58)');
      frontSandGrad.addColorStop(0.28, 'rgba(87, 83, 78, 0.76)');
      frontSandGrad.addColorStop(1, 'rgba(28, 36, 48, 0.96)');
      ctx.fillStyle = frontSandGrad;
      ctx.fill();

      // Subtle sunlit sand-ridge edge highlight
      ctx.beginPath();
      ctx.moveTo(0, baseTop + 56);
      ctx.bezierCurveTo(width * 0.34, baseTop + 28, width * 0.70, baseTop + 80, width, baseTop + 48);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Fine sand grain speckles
      sandSpecks.forEach(function (sp) {
        const sx = sp.nx * width;
        const sy = baseTop + 50 + sp.ny * (height - (baseTop + 40));
        if (sy > height) return;
        ctx.beginPath();
        ctx.arc(sx, sy, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(226, 232, 240, ' + (sp.alpha * progress).toFixed(2) + ')';
        ctx.fill();
      });

      // Grounded riverbed rocks & boulders
      const rockScale = width < 640 ? 0.65 : 1;
      bedRocks.forEach(function (r) {
        const rx = r.rx * rockScale;
        const ry = r.ry * rockScale;
        const x = r.nx * width;
        const y = height - 18 + r.dy * 0.55;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(r.rot);

        // Contact shadow into sand
        ctx.beginPath();
        ctx.ellipse(4, ry * 0.5, rx * 1.1, ry * 0.55, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
        ctx.fill();

        // Boulder body
        drawOrganicPebblePath(rx, ry, r.skewA, r.skewB);
        const grad = ctx.createRadialGradient(-rx * 0.35, -ry * 0.4, rx * 0.1, rx * 0.1, ry * 0.2, rx * 1.25);
        grad.addColorStop(0, r.tone.hi);
        grad.addColorStop(0.55, r.tone.mid);
        grad.addColorStop(1, r.tone.lo);
        ctx.globalAlpha = 0.72 * progress;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      });

      ctx.restore();
    }

    function spawnWakeRipple(x, y, strength) {
      if (ripples.length > 34) ripples.shift();
      ripples.push({
        x: x,
        y: y,
        radius: 3,
        maxRadius: strength > 1 ? 52 : 34,
        alpha: strength > 1 ? 0.13 : 0.08,
        speed: strength > 1 ? 1.25 : 0.9
      });

      stones.forEach(function (s) {
        const dx = s.x + s.ox - x;
        const dy = s.y + s.oy - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (1 - dist / 110) * 0.22 * s.depth;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
          s.shimmer = Math.min(1, s.shimmer + force * 0.6);
        }
      });
    }

    function drawFish(f, timeSec) {
      const wag = Math.sin(timeSec * (4.5 + f.speed * 3.2) + f.phase) * 0.35;
      const len = f.size;
      const wid = f.size * 0.38;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.globalAlpha = 0.30 + f.depth * 0.28;

      // Tail fin
      ctx.beginPath();
      ctx.moveTo(-len * 0.72, 0);
      ctx.lineTo(-len * 1.28, -wid * 0.85 + wag * wid);
      ctx.lineTo(-len * 1.15, wag * wid * 0.5);
      ctx.lineTo(-len * 1.28, wid * 0.85 + wag * wid);
      ctx.closePath();
      ctx.fillStyle = f.tone.fin;
      ctx.fill();

      // Streamlined body
      ctx.beginPath();
      ctx.moveTo(len * 0.85, 0);
      ctx.bezierCurveTo(len * 0.45, -wid, -len * 0.35, -wid * 0.75, -len * 0.82, 0);
      ctx.bezierCurveTo(-len * 0.35, wid * 0.75, len * 0.45, wid, len * 0.85, 0);
      ctx.closePath();
      const grad = ctx.createLinearGradient(len * 0.8, -wid, -len * 0.8, wid);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.45, f.tone.body);
      grad.addColorStop(1, f.tone.fin);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.restore();
    }

    function spawnRipple(x, y, strength) {
      if (ripples.length > 34) ripples.shift();
      ripples.push({
        x: x,
        y: y,
        radius: 8,
        maxRadius: strength > 1 ? 140 : 88,
        alpha: strength > 1 ? 0.24 : 0.16,
        speed: strength > 1 ? 2.1 : 1.55
      });

      stones.forEach(function (s) {
        const dx = s.x + s.ox - x;
        const dy = s.y + s.oy - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          const force = (1 - dist / 220) * (strength > 1 ? 1.8 : 0.75) * s.depth;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
          s.shimmer = Math.min(1, s.shimmer + force * 0.8);
        }
      });

      fishes.forEach(function (f) {
        const dx = f.x - x;
        const dy = f.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 190 && dist > 1) {
          const awayAngle = Math.atan2(dy, dx);
          const diff = Math.atan2(Math.sin(awayAngle - f.angle), Math.cos(awayAngle - f.angle));
          f.angle += diff * 0.28;
          f.speed = Math.min(2.6, f.speed + (1 - dist / 190) * (strength > 1 ? 1.5 : 0.85));
        }
      });
    }

    window.addEventListener('pointermove', function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.normX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointer.normY = (e.clientY / Math.max(1, height) - 0.5) * 2;

      const now = performance.now();
      const dist = Math.hypot(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
      if (now - pointer.lastTime >= 50 && dist >= 22) {
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        pointer.lastTime = now;
        spawnRipple(e.clientX, e.clientY, 1);
      }
    }, { passive: true });

    window.addEventListener('pointerdown', function (e) {
      spawnRipple(e.clientX, e.clientY, 2);
    }, { passive: true });

    function render(nowMs) {
      const timeSec = nowMs * 0.001;
      const scrollOffset = window.scrollY;
      const scrollDelta = scrollOffset - prevScrollY;
      prevScrollY = scrollOffset;

      ctx.clearRect(0, 0, width, height);

      drawCaustics(timeSec);

      // Update and draw underwater stones moving through scroll depth
      for (let i = 0; i < stones.length; i++) {
        const s = stones[i];
        s.vx += -s.ox * 0.035;
        s.vy += -s.oy * 0.035;
        s.vx *= 0.90;
        s.vy *= 0.90;
        s.ox += s.vx;
        s.oy += s.vy;
        s.shimmer *= 0.95;
        drawStone(s, timeSec, scrollOffset);
      }

      // Draw riverbed (sand, rocks, corals) as user scrolls to footer
      drawRiverBed(timeSec, scrollOffset);

      // Update and draw swimming fish responding to scroll depth
      for (let i = 0; i < fishes.length; i++) {
        const f = fishes[i];
        f.speed += (f.baseSpeed - f.speed) * 0.03;
        f.angle += Math.sin(timeSec * 0.9 + f.phase) * 0.008;
        f.x += Math.cos(f.angle) * f.speed;
        f.y += Math.sin(f.angle) * f.speed - scrollDelta * (0.28 + f.depth * 0.48);

        if (f.x < -50) f.x = width + 44;
        if (f.x > width + 50) f.x = -44;
        f.y = wrapCoord(f.y, height, 48);

        f.wakeTimer += f.speed;
        if (f.wakeTimer >= 36) {
          f.wakeTimer = 0;
          const tailX = f.x - Math.cos(f.angle) * f.size;
          const tailY = f.y - Math.sin(f.angle) * f.size;
          spawnWakeRipple(tailX, tailY, f.speed > f.baseSpeed * 1.4 ? 2 : 1);
        }

        drawFish(f, timeSec);
      }

      // Draw sunlit micro-bubbles shifting with scroll depth
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.vy + scrollDelta * (0.22 + b.depth * 0.35);
        b.x += Math.sin(timeSec * 1.2 + b.sway) * 0.15;
        b.y = wrapCoord(b.y, height, 16);
        if (b.x < -10) b.x = width + 10;
        if (b.x > width + 10) b.x = -10;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (b.alpha * 1.4).toFixed(2) + ')';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, ' + b.alpha.toFixed(2) + ')';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Draw interactive water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += rp.speed;
        const progress = rp.radius / rp.maxRadius;
        const alpha = rp.alpha * (1 - progress);
        if (progress >= 1 || alpha <= 0.002) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, ' + (alpha * 1.4).toFixed(3) + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (rp.radius > 14) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(224, 242, 254, ' + (alpha * 1.1).toFixed(3) + ')';
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(render);
      }
    }

    if (prefersReducedMotion) {
      render(0);
    } else {
      window.requestAnimationFrame(render);
    }
  }

  function initFramerScrollReveals() {
    if (!('IntersectionObserver' in window)) return;

    const textSelectors = [
      '.section-eyebrow',
      '.section-title',
      '.section-description',
      '.skills-overview-header',
      '.footer-col-left',
      '.footer-col-nav',
      '.footer-col-links'
    ];

    const blockSelectors = [
      '.github-live-telemetry-bar',
      '.project-filter-bar',
      '.skills-master-overview',
      '.values-blueprint-rail',
      '.lusion-sub-card',
      '.lusion-stat-pill',
      '.connect-info-panel',
      '.connect-form-panel'
    ];

    const allTargets = [];

    textSelectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        el.classList.add('fm-text-rise');
        allTargets.push(el);
      });
    });

    blockSelectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        el.classList.add('fm-reveal');
        allTargets.push(el);
      });
    });

    const staggerContainers = document.querySelectorAll(
      '.lusion-sub-sections-grid, .connect-split-layout, .footer-container'
    );
    staggerContainers.forEach(function (container) {
      Array.from(container.children).forEach(function (child, index) {
        child.style.setProperty('--fm-delay', index * 95 + 'ms');
      });
    });

    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          } else if (entry.boundingClientRect.top > 0) {

            entry.target.classList.remove('is-inview');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    allTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  function initSkillCardsScrollScale() {
    const matrix = document.querySelector('.skills-card-matrix');
    const cards = Array.from(document.querySelectorAll('.stack-card'));
    if (!matrix || !cards.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      cards.forEach(function (c) {
        c.style.setProperty('--skill-card-scale', '1');
        c.style.setProperty('--skill-card-opacity', '1');
      });
      return;
    }

    const cardStates = cards.map(function () {
      return { current: 0, target: 0 };
    });

    function computeTargets() {
      const viewH = window.innerHeight;
      const isMobile = window.innerWidth <= 768;
      const matrixRect = matrix.getBoundingClientRect();

      cards.forEach(function (card, idx) {
        if (card.hasAttribute('hidden')) {
          cardStates[idx].target = 1;
          return;
        }

        const unscaledTop = matrixRect.top + card.offsetTop;

        const startY = isMobile ? viewH * 0.98 : viewH * 0.96;
        const endY = isMobile ? viewH * 0.72 : viewH * 0.50;
        const rawProgress = (startY - unscaledTop) / Math.max(1, startY - endY);
        cardStates[idx].target = Math.max(0, Math.min(1, rawProgress));
      });
    }

    window.addEventListener('scroll', computeTargets, { passive: true });
    window.addEventListener('resize', computeTargets);
    computeTargets();

    function animateSkillScale() {
      for (let i = 0; i < cards.length; i++) {
        const state = cardStates[i];
        state.current += (state.target - state.current) * 0.14;
        const p = state.current;

        const scale = 0.10 + p * 0.90;
        const opacity = 0.20 + p * 0.80;

        cards[i].style.setProperty('--skill-card-scale', scale.toFixed(4));
        cards[i].style.setProperty('--skill-card-opacity', opacity.toFixed(4));
      }
    }

    startVisibilityGatedLoop(matrix, animateSkillScale);
  }

  function initStickyProjectStack() {
    const cards = Array.from(document.querySelectorAll('.exhibition-card'));
    if (!cards.length) return;

    let ticking = false;

    function updateStickyTopOffsets() {
      const isMobile = window.innerWidth <= 768;
      const baseHeaderOffset = isMobile ? 64 : 88;
      const stepOffset = isMobile ? 14 : 28;
      const viewH = window.innerHeight;

      cards.forEach(function (card, idx) {
        const desiredTop = baseHeaderOffset + idx * stepOffset;
        const cardH = card.offsetHeight;

        if (cardH + desiredTop + 16 > viewH) {
          const adjustedTop = Math.min(desiredTop, viewH - cardH - 16);
          card.style.top = adjustedTop + 'px';
        } else {
          card.style.top = desiredTop + 'px';
        }
      });
    }

    function updateStackDepth() {
      const visibleCards = cards.filter(function (c) {
        return c.style.display !== 'none';
      });

      for (let i = 0; i < visibleCards.length; i++) {
        const card = visibleCards[i];
        const nextCard = visibleCards[i + 1];
        if (!nextCard) {
          card.style.setProperty('--stack-scale', '1');
          card.style.setProperty('--stack-brightness', '1');
          continue;
        }

        const cardRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const distance = nextRect.bottom - cardRect.bottom;
        const threshold = Math.max(240, cardRect.height * 0.75);

        if (nextRect.top < cardRect.bottom && distance > 0) {
          const overlap = Math.min(1, (cardRect.bottom - nextRect.top) / threshold);
          const scale = 1 - overlap * 0.045;
          const brightness = 1 - overlap * 0.06;
          card.style.setProperty('--stack-scale', scale.toFixed(4));
          card.style.setProperty('--stack-brightness', brightness.toFixed(4));
        } else if (distance <= 0) {
          card.style.setProperty('--stack-scale', '0.955');
          card.style.setProperty('--stack-brightness', '0.94');
        } else {
          card.style.setProperty('--stack-scale', '1');
          card.style.setProperty('--stack-brightness', '1');
        }
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateStackDepth);
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', function () {
      updateStickyTopOffsets();
      updateStackDepth();
    });

    setTimeout(updateStickyTopOffsets, 120);
    setTimeout(updateStickyTopOffsets, 600);
    updateStickyTopOffsets();
    updateStackDepth();
  }

  function initHeroScrollExit() {
    const heroSection = document.getElementById('overview');
    const projectsSection = document.getElementById('projects');
    const leftBlock = document.querySelector('.hero-primary-block');
    const rightCard = document.querySelector('.hero-bench-card');

    if (!heroSection || !leftBlock || !rightCard) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetPLeft = 0;
    let currentPLeft = 0;
    let targetPRight = 0;
    let currentPRight = 0;

    function updateHeroScroll() {
      const scrollY = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const isStackedMobile = window.innerWidth <= 1024;

      if (!isStackedMobile) {

        const startScrollY = Math.max(90, docHeight * 0.01);
        const projectsTop = projectsSection
          ? projectsSection.offsetTop - window.innerHeight * 0.22
          : heroSection.offsetHeight;
        const fadeSpan = Math.max(260, projectsTop - startScrollY);
        const sharedP = scrollY <= startScrollY
          ? 0
          : Math.max(0, Math.min(1, (scrollY - startScrollY) / fadeSpan));
        targetPLeft = sharedP;
        targetPRight = sharedP;
      } else {

        const mobileStartY = Math.max(48, docHeight * 0.01);
        const leftExitSpan = Math.max(180, leftBlock.offsetHeight * 0.62);
        targetPLeft = scrollY <= mobileStartY
          ? 0
          : Math.max(0, Math.min(1, (scrollY - mobileStartY) / leftExitSpan));

        targetPRight = 0;
      }
    }

    window.addEventListener('scroll', updateHeroScroll, { passive: true });
    window.addEventListener('resize', updateHeroScroll);
    updateHeroScroll();

    function renderHeroExit() {
      currentPLeft += (targetPLeft - currentPLeft) * 0.15;
      currentPRight += (targetPRight - currentPRight) * 0.15;

      const pL = currentPLeft;
      const pR = currentPRight;
      const isMobile = window.innerWidth <= 1024;

      if (pL < 0.003) {
        leftBlock.style.transform = '';
        leftBlock.style.opacity = '';
        leftBlock.style.filter = '';
      } else {
        const popBell = Math.sin(Math.min(1, pL * 1.35) * Math.PI);
        const leftScale = 1 + popBell * (isMobile ? 0.08 : 0.14) - pL * (isMobile ? 0.32 : 0.18);
        const leftX = Math.pow(pL, 1.1) * (window.innerWidth * (isMobile ? 0.52 : 0.42));
        const leftY = -Math.pow(pL, 1.08) * (window.innerHeight * (isMobile ? 0.36 : 0.44));
        const leftZ = popBell * (isMobile ? 55 : 90);
        const leftRotZ = pL * (isMobile ? 5 : 5.5);
        const leftOpacity = Math.max(0, 1 - Math.pow(pL, 1.2) * 1.32);

        leftBlock.style.transform =
          'translate3d(' + leftX.toFixed(1) + 'px, ' + leftY.toFixed(1) + 'px, ' + leftZ.toFixed(1) + 'px) ' +
          'scale(' + leftScale.toFixed(3) + ') rotateZ(' + leftRotZ.toFixed(2) + 'deg)';
        leftBlock.style.opacity = leftOpacity.toFixed(3);
        leftBlock.style.filter = 'blur(' + (Math.max(0, pL - 0.3) * 6).toFixed(2) + 'px)';
      }

      if (pR < 0.003) {
        rightCard.style.transform = '';
        rightCard.style.opacity = '';
        rightCard.style.filter = '';
      } else {
        const rightScale = Math.max(0.28, 1 - pR * 0.72);
        const rightX = Math.pow(pR, 1.05) * (window.innerWidth * (isMobile ? 0.38 : 0.24));
        const rightY = -Math.pow(pR, 1.12) * (window.innerHeight * (isMobile ? 0.36 : 0.48));
        const rightRot = pR * (isMobile ? 6 : 8);
        const rightOpacity = Math.max(0, 1 - Math.pow(pR, 1.22) * 1.28);

        rightCard.style.transform =
          'translate3d(' + rightX.toFixed(1) + 'px, ' + rightY.toFixed(1) + 'px, 0) ' +
          'scale(' + rightScale.toFixed(3) + ') rotateZ(' + rightRot.toFixed(2) + 'deg)';
        rightCard.style.opacity = rightOpacity.toFixed(3);
        rightCard.style.filter = 'blur(' + (Math.max(0, pR - 0.35) * 5).toFixed(2) + 'px)';
      }
    }

    startVisibilityGatedLoop(heroSection, renderHeroExit, '400px 0px 400px 0px');
  }

  function initLusionSection4Stage() {
    const section = document.getElementById('academic');
    const path = document.getElementById('lusion-guiding-path');
    const secondaryPath = document.getElementById('lusion-secondary-path');
    const introHeader = document.getElementById('lusion-intro-header');
    const expandingWindow = document.getElementById('lusion-expanding-window');
    const windowInner = document.getElementById('lusion-window-inner');
    const topCrosshairs = document.getElementById('lusion-crosshair-top');
    const bottomCrosshairs = document.getElementById('lusion-crosshair-bottom');
    const portalCanvas = document.getElementById('lusion-portal-canvas');

    if (!section || !expandingWindow || !path) return;

    const pathLength = path.getTotalLength ? path.getTotalLength() : 2800;
    path.style.strokeDasharray = String(pathLength);
    path.style.strokeDashoffset = String(pathLength * 0.72);

    let targetProgress = 0;
    let currentProgress = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    window.addEventListener(
      'mousemove',
      function (e) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        pointerOffsetX = nx * 32;
        pointerOffsetY = ny * 24;
      },
      { passive: true }
    );

    function computeScrollProgress() {
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      const totalScrollable = Math.max(1, rect.height - viewH * 0.85);
      const scrolled = -rect.top + viewH * 0.18;
      targetProgress = Math.max(0, Math.min(1, scrolled / totalScrollable));
    }

    window.addEventListener('scroll', computeScrollProgress, { passive: true });
    window.addEventListener('resize', computeScrollProgress);
    computeScrollProgress();

    let pCtx = null;
    let pW = 0;
    let pH = 0;
    let portalMouseX = -9999;
    let portalMouseY = -9999;
    const shards = [];

    section.querySelectorAll('.lusion-lab-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const cardId = chip.getAttribute('data-open-skill-card');
        const skillName = chip.getAttribute('data-skill-highlight');
        const targetCard = cardId ? document.getElementById(cardId) : null;
        if (targetCard && typeof openSkillPopupForCard === 'function') {
          openSkillPopupForCard(targetCard, skillName);
        }
      });
    });

    section.querySelectorAll('.lusion-sub-card, .lusion-stat-pill').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', (e.clientX - rect.left).toFixed(1) + 'px');
        card.style.setProperty('--spot-y', (e.clientY - rect.top).toFixed(1) + 'px');
      });
    });

    expandingWindow.addEventListener('mousemove', function (e) {
      const rect = expandingWindow.getBoundingClientRect();
      portalMouseX = e.clientX - rect.left;
      portalMouseY = e.clientY - rect.top;
    });

    expandingWindow.addEventListener('mouseleave', function () {
      portalMouseX = -9999;
      portalMouseY = -9999;
    });

    if (portalCanvas) {
      pCtx = portalCanvas.getContext('2d');
      function resizePortal() {
        const rect = expandingWindow.getBoundingClientRect();
        pW = Math.max(300, rect.width);
        pH = Math.max(260, rect.height);
        portalCanvas.width = pW;
        portalCanvas.height = pH;
      }
      resizePortal();
      window.addEventListener('resize', resizePortal);

      for (let i = 0; i < 42; i++) {
        shards.push({
          angle: (Math.PI * 2 * i) / 42,
          radius: 28 + (i % 7) * 26,
          speed: 0.008 + (i % 5) * 0.003,
          size: 3.5 + (i % 4) * 3.8,
          x: 0,
          y: 0,
          hue: i % 2 === 0 ? 'rgba(212, 155, 106, 0.42)' : 'rgba(63, 123, 73, 0.34)'
        });
      }
    }

    let time = 0;
    function animateStage() {
      time += 0.018;
      currentProgress += (targetProgress - currentProgress) * 0.11;
      const p = currentProgress;

      const drawFraction = Math.min(1, 0.22 + p * 0.78);
      path.style.strokeDashoffset = String(pathLength * (1 - drawFraction));

      const flexX = Math.sin(time * 1.35 + p * 4.2) * 28 + pointerOffsetX;
      const flexY = Math.cos(time * 1.15 + p * 3.4) * 22 + pointerOffsetY;
      const dString =
        'M 1490 60 ' +
        'C ' + (1140 - flexX * 0.6).toFixed(1) + ' ' + (90 + flexY * 0.5).toFixed(1) + ', ' +
        (960 + flexX * 0.5).toFixed(1) + ' ' + (280 - flexY * 0.7).toFixed(1) + ', ' +
        (680 + flexX * 0.35).toFixed(1) + ' ' + (310 + flexY * 0.4).toFixed(1) + ' ' +
        'C ' + (390 - flexX * 0.5).toFixed(1) + ' ' + (340 + flexY).toFixed(1) + ', ' +
        (140 + flexX * 0.4).toFixed(1) + ' ' + (460 - flexY * 0.5).toFixed(1) + ', ' +
        (70 + flexX * 0.25).toFixed(1) + ' 670 ' +
        'C 20 820, ' + (340 - flexX * 0.6).toFixed(1) + ' ' + (910 + flexY * 0.6).toFixed(1) + ', ' +
        (760 + flexX * 0.4).toFixed(1) + ' ' + (860 - flexY * 0.5).toFixed(1) + ' ' +
        'C 1120 815, 1310 920, 1510 980';
      path.setAttribute('d', dString);

      if (secondaryPath) {
        const secString =
          'M -60 220 ' +
          'C ' + (240 + flexX * 0.5).toFixed(1) + ' ' + (180 - flexY * 0.5).toFixed(1) + ', ' +
          (510 - flexX * 0.4).toFixed(1) + ' ' + (380 + flexY * 0.6).toFixed(1) + ', ' +
          (820 + flexX * 0.3).toFixed(1) + ' 340 ' +
          'C 1120 300, ' + (1290 - flexX * 0.5).toFixed(1) + ' ' + (520 + flexY * 0.5).toFixed(1) + ', ' +
          '1040 710 C 790 900, 380 780, -40 920';
        secondaryPath.setAttribute('d', secString);
        secondaryPath.style.strokeDashoffset = String(-time * 40 - p * 180);
      }

      if (window.innerWidth > 900) {
        const widthPct = 44 + p * 56;
        const warpBell = Math.sin(p * Math.PI);
        const rotX = warpBell * 11;
        const rotY = warpBell * -9;
        const rotZ = warpBell * -2.8;
        const skewX = warpBell * -4.5;
        const translateY = (1 - p) * 14 - warpBell * 10;

        expandingWindow.style.width = widthPct.toFixed(2) + '%';
        expandingWindow.style.transform =
          'translate3d(0, ' + translateY.toFixed(1) + 'px, 0) ' +
          'rotateX(' + rotX.toFixed(2) + 'deg) ' +
          'rotateY(' + rotY.toFixed(2) + 'deg) ' +
          'rotateZ(' + rotZ.toFixed(2) + 'deg) ' +
          'skewX(' + skewX.toFixed(2) + 'deg)';

        if (introHeader) {
          const headerShift = Math.max(0, (p - 0.35) / 0.65);
          introHeader.style.transform = 'translate3d(0, ' + (-headerShift * 18).toFixed(1) + 'px, 0)';
          introHeader.style.opacity = String((1 - headerShift * 0.22).toFixed(3));
        }

        if (windowInner) {
          const contentAlpha = Math.max(0.22, Math.min(1, (p - 0.15) / 0.6));
          const contentY = (1 - contentAlpha) * 20;
          const contentScale = 0.95 + contentAlpha * 0.05;
          windowInner.style.opacity = contentAlpha.toFixed(3);
          windowInner.style.transform =
            'translate3d(0, ' + contentY.toFixed(1) + 'px, 0) scale(' + contentScale.toFixed(3) + ')';
        }
      }

      if (topCrosshairs && bottomCrosshairs) {
        if (p > 0.62) {
          topCrosshairs.classList.add('is-visible');
          bottomCrosshairs.classList.add('is-visible');
        } else {
          topCrosshairs.classList.remove('is-visible');
          bottomCrosshairs.classList.remove('is-visible');
        }
      }

      if (pCtx && pW > 0 && pH > 0) {
        pCtx.clearRect(0, 0, pW, pH);
        const cx = pW * 0.5;
        const cy = pH * 0.5;

        for (let r = 1; r <= 4; r++) {
          pCtx.save();
          pCtx.translate(cx, cy);
          pCtx.rotate(time * 0.4 * (r % 2 === 0 ? 1 : -1) + p * 2.2);
          pCtx.strokeStyle = 'rgba(212, 155, 106, ' + (0.22 - r * 0.035).toFixed(3) + ')';
          pCtx.lineWidth = 2;
          pCtx.beginPath();
          pCtx.ellipse(0, 0, 55 * r + p * 35, 28 * r + p * 18, 0.35, 0, Math.PI * 2);
          pCtx.stroke();
          pCtx.restore();
        }

        for (let i = 0; i < shards.length; i++) {
          const s = shards[i];
          s.angle += s.speed;
          const rad = s.radius + p * 65;
          s.x = cx + Math.cos(s.angle) * rad * 1.35;
          s.y = cy + Math.sin(s.angle) * rad * 0.72;

          if (portalMouseX > 0) {
            const dx = portalMouseX - s.x;
            const dy = portalMouseY - s.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180 && dist > 1) {
              const pull = (1 - dist / 180) * 18;
              s.x += (dx / dist) * pull;
              s.y += (dy / dist) * pull;
            }
          }

          pCtx.save();
          pCtx.translate(s.x, s.y);
          pCtx.rotate(s.angle * 1.8);
          pCtx.fillStyle = s.hue;
          pCtx.beginPath();
          pCtx.moveTo(0, -s.size);
          pCtx.lineTo(s.size * 0.85, 0);
          pCtx.lineTo(0, s.size);
          pCtx.lineTo(-s.size * 0.85, 0);
          pCtx.closePath();
          pCtx.fill();
          pCtx.restore();
        }

        for (let i = 0; i < shards.length; i++) {
          for (let j = i + 1; j < shards.length; j++) {
            const dx = shards[i].x - shards[j].x;
            const dy = shards[i].y - shards[j].y;
            const dSq = dx * dx + dy * dy;
            if (dSq < 95 * 95) {
              const alpha = (1 - Math.sqrt(dSq) / 95) * 0.16;
              pCtx.strokeStyle = 'rgba(212, 155, 106, ' + alpha.toFixed(3) + ')';
              pCtx.lineWidth = 1;
              pCtx.beginPath();
              pCtx.moveTo(shards[i].x, shards[i].y);
              pCtx.lineTo(shards[j].x, shards[j].y);
              pCtx.stroke();
            }
          }
        }
      }
    }

    startVisibilityGatedLoop(section, animateStage);
  }

  function initValuesFanOutAndTilt() {
    const section = document.getElementById('values');
    const grid = document.getElementById('values-grid');
    const cards = Array.from(document.querySelectorAll('.value-block'));
    const railFill = document.getElementById('blueprint-rail-fill');
    const railNodes = Array.from(document.querySelectorAll('.rail-node'));

    if (!section || !grid || !cards.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dealOffsets = [
      { x: 160, y: 95, rot: -9 },
      { x: 0,   y: 105, rot: 0 },
      { x: -160, y: 95, rot: 9 },
      { x: 160, y: -45, rot: 7 },
      { x: 0,   y: -55, rot: 0 },
      { x: -160, y: -45, rot: -7 }
    ];

    let targetScrollP = prefersReducedMotion ? 1 : 0;
    let currentScrollP = prefersReducedMotion ? 1 : 0;
    let hoveredCardIdx = -1;

    function updateValuesScroll() {
      if (prefersReducedMotion) return;
      const rect = grid.getBoundingClientRect();
      const viewH = window.innerHeight;
      const startY = viewH * 0.96;
      const endY = viewH * 0.36;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      targetScrollP = Math.max(0, Math.min(1, raw));
    }

    window.addEventListener('scroll', updateValuesScroll, { passive: true });
    window.addEventListener('resize', updateValuesScroll);
    updateValuesScroll();

    cards.forEach(function (card, idx) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const nx = (x / Math.max(1, rect.width) - 0.5) * 2;
        const ny = (y / Math.max(1, rect.height) - 0.5) * 2;

        card.style.setProperty('--spot-x', x.toFixed(1) + 'px');
        card.style.setProperty('--spot-y', y.toFixed(1) + 'px');
        card.style.setProperty('--tilt-x', (-ny * 6.5).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (nx * 6.5).toFixed(2) + 'deg');
        hoveredCardIdx = idx;
        syncRailHighlight();
      });

      card.addEventListener('mouseleave', function () {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        hoveredCardIdx = -1;
        syncRailHighlight();
      });
    });

    railNodes.forEach(function (node, idx) {
      node.addEventListener('mouseenter', function () {
        hoveredCardIdx = idx;
        cards.forEach(function (c, cIdx) {
          c.classList.toggle('is-spotlighted', cIdx === idx);
        });
        syncRailHighlight();
      });
      node.addEventListener('mouseleave', function () {
        hoveredCardIdx = -1;
        cards.forEach(function (c) {
          c.classList.remove('is-spotlighted');
        });
        syncRailHighlight();
      });
      node.addEventListener('click', function () {
        if (cards[idx]) {
          cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    function syncRailHighlight() {
      const activeCount = hoveredCardIdx >= 0
        ? hoveredCardIdx + 1
        : Math.max(1, Math.min(6, Math.ceil(currentScrollP * 6)));

      if (railFill) {
        railFill.style.width = ((activeCount / 6) * 100).toFixed(2) + '%';
      }
      railNodes.forEach(function (n, idx) {
        const isActive = hoveredCardIdx >= 0 ? idx === hoveredCardIdx : idx < activeCount;
        n.classList.toggle('is-active', isActive);
        n.setAttribute('aria-selected', String(isActive));
      });
    }

    function animateValuesDeck() {
      currentScrollP += (targetScrollP - currentScrollP) * 0.12;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const offset = dealOffsets[i] || { x: 0, y: 0, rot: 0 };

        const staggerStart = i * 0.06;
        const localP = Math.max(0, Math.min(1, (currentScrollP - staggerStart) / (1 - staggerStart)));
        const inv = 1 - localP;

        const fx = window.innerWidth > 900 ? offset.x * inv : 0;
        const fy = offset.y * inv;
        const frot = window.innerWidth > 900 ? offset.rot * inv : 0;
        const fscale = 0.76 + localP * 0.24;
        const fop = 0.18 + localP * 0.82;

        card.style.setProperty('--fan-x', fx.toFixed(1) + 'px');
        card.style.setProperty('--fan-y', fy.toFixed(1) + 'px');
        card.style.setProperty('--fan-rot', frot.toFixed(2) + 'deg');
        card.style.setProperty('--fan-scale', fscale.toFixed(3));
        card.style.setProperty('--fan-opacity', fop.toFixed(3));
      }

      syncRailHighlight();
    }

    startVisibilityGatedLoop(section, animateValuesDeck);
  }

  function initKineticSkillPills() {
    const container = document.querySelector('.skills-all-pills-grid');
    const pills = Array.from(document.querySelectorAll('.master-skill-pill'));
    if (!container || !pills.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let isContainerHovered = false;
    container.addEventListener('mouseenter', function () {
      isContainerHovered = true;
    });
    container.addEventListener('mouseleave', function () {
      isContainerHovered = false;
    });

    let waveTime = 0;
    function animatePillWave() {
      if (!isContainerHovered) {
        waveTime += 0.032;
      }
      for (let i = 0; i < pills.length; i++) {
        const pill = pills[i];
        if (pill.hasAttribute('hidden')) continue;
        const floatY = isContainerHovered ? 0 : Math.sin(waveTime + i * 0.55) * 3.2;
        pill.style.setProperty('--pill-float-y', floatY.toFixed(2) + 'px');
      }
    }

    startVisibilityGatedLoop(container, animatePillWave);
  }

  function initContactSignalWaveform() {
    const canvas = document.getElementById('contact-waveform-canvas');
    const statusDot = document.getElementById('signal-status-dot');
    const statusText = document.getElementById('signal-status-text');
    const form = document.getElementById('portfolio-contact-form');
    if (!canvas || !form) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let energy = 0;
    let targetEnergy = 0;
    let phase = 0;
    let statusResetTimer = null;

    function triggerSignalSpike(label) {
      targetEnergy = Math.min(1, targetEnergy + 0.45);
      if (statusDot) statusDot.classList.add('is-spiking');
      if (statusText && label) statusText.textContent = label;

      clearTimeout(statusResetTimer);
      statusResetTimer = setTimeout(function () {
        if (statusDot) statusDot.classList.remove('is-spiking');
        if (statusText) statusText.textContent = 'SIGNAL // STANDBY';
      }, 900);
    }

    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('input', function () {
        triggerSignalSpike('SIGNAL // MODULATING INPUT');
      });
      field.addEventListener('focus', function () {
        triggerSignalSpike('SIGNAL // CHANNEL LOCKED');
      });
    });

    form.addEventListener('submit', function () {
      targetEnergy = 1;
      triggerSignalSpike('SIGNAL // DISPATCHING PACKET');
    });

    function renderWaveform() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      targetEnergy *= 0.94;
      energy += (targetEnergy - energy) * 0.18;
      phase += 0.08 + energy * 0.22;

      const midY = h * 0.5;
      const baseAmp = 3.2 + energy * 10.5;
      const freq = 0.055 + energy * 0.045;

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(63, 123, 73, 0.35)';
      ctx.lineWidth = 1.3;
      for (let x = 0; x <= w; x += 2) {
        const env = Math.sin((x / w) * Math.PI);
        const y = midY + Math.cos(x * freq * 0.85 - phase * 0.7) * (baseAmp * 0.65) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = '#a86c3b';
      ctx.lineWidth = 1.9;
      for (let x = 0; x <= w; x += 2) {
        const env = Math.sin((x / w) * Math.PI);
        const y = midY + Math.sin(x * freq - phase) * baseAmp * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    startVisibilityGatedLoop(canvas, renderWaveform);
  }

  function initKineticFooterWordmark() {
    const wordmark = document.getElementById('kinetic-wordmark');
    const stage = document.getElementById('footer-kinetic-stage');
    if (!wordmark || !stage) return;

    const rawText = wordmark.getAttribute('data-text') || 'SARTHAK KSHIRSAGAR';
    wordmark.innerHTML = '';

    const charSpans = [];
    for (let i = 0; i < rawText.length; i++) {
      const ch = rawText[i];
      const span = document.createElement('span');
      if (ch === ' ') {
        span.className = 'kinetic-space';
        span.innerHTML = '&nbsp;';
      } else {
        span.className = 'kinetic-char';
        span.textContent = ch;
        charSpans.push({ el: span, y: 0, scale: 1, rot: 0, ty: 0, tscale: 1, trot: 0 });
      }
      wordmark.appendChild(span);
    }

    let pointerX = -9999;
    let isHoveringStage = false;

    stage.addEventListener('mousemove', function (e) {
      pointerX = e.clientX;
      isHoveringStage = true;
    });

    stage.addEventListener('mouseleave', function () {
      isHoveringStage = false;
      pointerX = -9999;
    });

    function animateKineticChars() {
      for (let i = 0; i < charSpans.length; i++) {
        const item = charSpans[i];
        if (isHoveringStage) {
          const rect = item.el.getBoundingClientRect();
          const centerX = rect.left + rect.width * 0.5;
          const dist = Math.abs(pointerX - centerX);
          const radius = 175;
          if (dist < radius) {
            const weight = Math.cos((dist / radius) * (Math.PI * 0.5));
            item.ty = -weight * 18;
            item.tscale = 1 + weight * 0.18;
            item.trot = ((pointerX - centerX) / radius) * -5;
            item.el.style.setProperty('--char-color', weight > 0.35 ? 'var(--accent-caramel)' : 'var(--text-main)');
          } else {
            item.ty = 0;
            item.tscale = 1;
            item.trot = 0;
            item.el.style.setProperty('--char-color', 'var(--text-main)');
          }
        } else {
          item.ty = 0;
          item.tscale = 1;
          item.trot = 0;
          item.el.style.setProperty('--char-color', 'var(--text-main)');
        }

        item.y += (item.ty - item.y) * 0.18;
        item.scale += (item.tscale - item.scale) * 0.18;
        item.rot += (item.trot - item.rot) * 0.18;

        item.el.style.setProperty('--char-y', item.y.toFixed(2) + 'px');
        item.el.style.setProperty('--char-scale', item.scale.toFixed(3));
        item.el.style.setProperty('--char-rot', item.rot.toFixed(2) + 'deg');
      }
    }

    startVisibilityGatedLoop(stage, animateKineticChars);
  }

  function initGlobalMagneticAndSpotlight() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const magneticTargets = document.querySelectorAll(
      '.primary-pill-btn, .secondary-pill-btn, .lusion-approach-pill, .project-action-link, .submit-action-btn, .channel-card, .master-skill-pill'
    );

    magneticTargets.forEach(function (el) {
      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      let vx = 0;
      let vy = 0;
      let rafId = null;

      function stepSpring() {
        vx = (vx + (tx - mx) * 0.2) * 0.74;
        vy = (vy + (ty - my) * 0.2) * 0.74;
        mx += vx;
        my += vy;

        el.style.setProperty('--mag-x', mx.toFixed(2) + 'px');
        el.style.setProperty('--mag-y', my.toFixed(2) + 'px');

        if (Math.abs(tx - mx) > 0.08 || Math.abs(ty - my) > 0.08 || Math.abs(vx) > 0.08 || Math.abs(vy) > 0.08) {
          rafId = window.requestAnimationFrame(stepSpring);
        } else {
          rafId = null;
        }
      }

      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width * 0.5);
        const dy = e.clientY - (rect.top + rect.height * 0.5);
        const strength = el.classList.contains('channel-card') ? 0.12 : 0.26;
        tx = Math.max(-10, Math.min(10, dx * strength));
        ty = Math.max(-8, Math.min(8, dy * strength));
        if (!rafId) {
          rafId = window.requestAnimationFrame(stepSpring);
        }
      });

      el.addEventListener('mouseleave', function () {
        tx = 0;
        ty = 0;
        if (!rafId) {
          rafId = window.requestAnimationFrame(stepSpring);
        }
      });
    });

    document.querySelectorAll('.stack-card, .channel-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', (e.clientX - rect.left).toFixed(1) + 'px');
        card.style.setProperty('--spot-y', (e.clientY - rect.top).toFixed(1) + 'px');
      });
    });
  }

  function initConnectSplitCurtain() {
    const connectSection = document.getElementById('connect');
    const curtain = document.getElementById('connect-split-curtain');
    const tzReadout = document.getElementById('timezone-sync-readout');

    if (!connectSection) return;

    function updateTimezoneSync() {
      if (!tzReadout) return;
      try {
        const now = new Date();
        const visitorTimeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const istTimeStr = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(now);

        const visitorOffsetMins = -now.getTimezoneOffset();
        const istOffsetMins = 330;
        const diffMins = istOffsetMins - visitorOffsetMins;

        let diffLabel = 'Same timezone as Sarthak (IST)';
        if (diffMins !== 0) {
          const absHours = Math.floor(Math.abs(diffMins) / 60);
          const absRemMins = Math.abs(diffMins) % 60;
          const aheadBehind = diffMins > 0 ? 'ahead of you' : 'behind you';
          diffLabel =
            'Sarthak is ' +
            (absHours > 0 ? absHours + 'h ' : '') +
            (absRemMins > 0 ? absRemMins + 'm ' : '') +
            aheadBehind;
        }

        tzReadout.textContent =
          'Your Local: ' + visitorTimeStr + '  ↔  Sarthak: ' + istTimeStr + ' IST (' + diffLabel + ')';
      } catch (e) {
        tzReadout.textContent = 'Sarthak operates in IST (UTC+5:30) • Active for global collaborations';
      }
    }
    updateTimezoneSync();
    setInterval(updateTimezoneSync, 30000);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !curtain) {
      connectSection.style.setProperty('--curtain-split', '1');
      return;
    }

    let targetSplit = 0;
    let currentSplit = 0;

    function computeCurtainProgress() {
      const rect = connectSection.getBoundingClientRect();
      const viewH = window.innerHeight;

      const startY = viewH * 0.92;
      const endY = viewH * 0.38;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      targetSplit = Math.max(0, Math.min(1, raw));
    }

    window.addEventListener('scroll', computeCurtainProgress, { passive: true });
    window.addEventListener('resize', computeCurtainProgress);
    computeCurtainProgress();

    function animateCurtain() {
      currentSplit += (targetSplit - currentSplit) * 0.13;
      connectSection.style.setProperty('--curtain-split', currentSplit.toFixed(4));
    }

    startVisibilityGatedLoop(connectSection, animateCurtain);
  }

  function initHeroHudInteractivity() {
    const hudCard = document.getElementById('hero-bench-card') || document.querySelector('.hero-bench-card');
    if (!hudCard) return;

    hudCard.addEventListener('mousemove', function (e) {
      const rect = hudCard.getBoundingClientRect();
      hudCard.style.setProperty('--spot-x', (e.clientX - rect.left).toFixed(1) + 'px');
      hudCard.style.setProperty('--spot-y', (e.clientY - rect.top).toFixed(1) + 'px');
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const countEls = hudCard.querySelectorAll('.metric-count-val[data-count-target]');
    if (!prefersReducedMotion && countEls.length) {
      countEls.forEach(function (el) {
        const targetVal = parseInt(el.getAttribute('data-count-target'), 10) || 0;
        const duration = 1150;
        const startTime = performance.now();
        el.textContent = '0';

        function stepCount(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(eased * targetVal));
          if (progress < 1) {
            window.requestAnimationFrame(stepCount);
          } else {
            el.textContent = String(targetVal);
          }
        }
        window.requestAnimationFrame(stepCount);
      });
    }

    const calloutBox = document.getElementById('bench-callout-box');
    const calloutTag = document.getElementById('bench-callout-tag');
    const calloutText = document.getElementById('bench-callout-text');
    const defaultTag = 'TELEMETRY // HOVER OR TAP ANY SPEC';
    const defaultText =
      'Committed to zero framework bloat when vanilla browser APIs deliver superior performance and lower maintenance.';

    const interactiveItems = hudCard.querySelectorAll('[data-hud-spec]');
    interactiveItems.forEach(function (item) {
      function activateSpec() {
        interactiveItems.forEach(function (el) {
          el.classList.toggle('is-spec-active', el === item);
        });
        if (calloutBox) calloutBox.classList.add('is-active-spec');
        if (calloutTag) {
          calloutTag.textContent = item.getAttribute('data-hud-tag') || defaultTag;
        }
        if (calloutText) {
          calloutText.textContent = item.getAttribute('data-hud-spec') || defaultText;
        }
      }

      function resetSpec() {
        item.classList.remove('is-spec-active');
        if (calloutBox) calloutBox.classList.remove('is-active-spec');
        if (calloutTag) calloutTag.textContent = defaultTag;
        if (calloutText) calloutText.textContent = defaultText;
      }

      item.addEventListener('mouseenter', activateSpec);
      item.addEventListener('focus', activateSpec);
      item.addEventListener('click', activateSpec);
      item.addEventListener('mouseleave', resetSpec);
      item.addEventListener('blur', resetSpec);
    });
  }

  function initHeadFaviconAndSchema() {
    const vHost = ['sarthakkshirsagar', 'vercel', 'app'].join('.');
    const nHost = ['sarthakkshirsagar', 'netlify', 'app'].join('.');
    const gHost = ['sarthak-kshirsagar-2275', 'github', 'io'].join('.');
    const proto = ['https:', ''].join('/');
    const primaryOrigin = proto + '/' + vHost;
    const isVercelLive = window.location && window.location.hostname && window.location.hostname === vHost;
    const activeOrigin = isVercelLive ? window.location.origin : primaryOrigin;

    const canonicalEl = document.getElementById('canonical-url-link');
    if (canonicalEl) canonicalEl.setAttribute('href', primaryOrigin + '/');
    const ogUrlEl = document.getElementById('og-url-meta');
    if (ogUrlEl) ogUrlEl.setAttribute('content', activeOrigin + '/');
    const ogImgEl = document.getElementById('og-image-meta');
    if (ogImgEl) ogImgEl.setAttribute('content', activeOrigin + '/og-image.svg');
    const twImgEl = document.getElementById('twitter-image-meta');
    if (twImgEl) twImgEl.setAttribute('content', activeOrigin + '/og-image.svg');

    const faviconLink = document.getElementById('dynamic-svg-favicon');
    if (faviconLink && !faviconLink.getAttribute('href')) {
      const svgMarkup =
        '<svg viewBox="0 0 64 64" width="64" height="64">' +
        '<rect width="64" height="64" rx="16" fill="#251e18"/>' +
        '<rect x="3" y="3" width="58" height="58" rx="13" fill="none" stroke="#a86c3b" stroke-width="2.5"/>' +
        '<text x="31" y="41" text-anchor="middle" font-family="monospace" font-weight="700" font-size="24" fill="#fbf8f3">SK</text>' +
        '<circle cx="51" cy="14" r="5" fill="#3f7b49" stroke="#fbf8f3" stroke-width="1.5"/>' +
        '</svg>';
      faviconLink.setAttribute('href', 'data:image/svg+xml;utf8,' + encodeURIComponent(svgMarkup));
    }

    if (!document.getElementById('portfolio-jsonld-schema')) {
      const schemaObj = {
        '@context': proto + '/schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            '@id': primaryOrigin + '/#profilepage',
            url: primaryOrigin + '/',
            name: 'Sarthak Kshirsagar | CS & AI/ML Undergraduate & Full-Stack Web Engineer',
            mainEntity: { '@id': primaryOrigin + '/#person' }
          },
          {
            '@type': 'Person',
            '@id': primaryOrigin + '/#person',
            name: 'Sarthak Kshirsagar',
            jobTitle: 'CS & AI/ML Undergraduate & Full-Stack Web Engineer',
            url: primaryOrigin + '/',
            email: 'mailto:Sarthak.v.k.2275@gmail.com',
            affiliation: {
              '@type': 'CollegeOrUniversity',
              name: 'Newton School of Technology'
            },
            sameAs: [
              proto + '/github.com/Sarthak-Kshirsagar-2275',
              proto + '/github.com/Sarthak-Kshirsagar-2275/My-Portfolio',
              primaryOrigin + '/',
              proto + '/' + nHost + '/',
              proto + '/' + gHost + '/My-Portfolio/'
            ],
            knowsAbout: [
              'HTML5',
              'CSS3',
              'Tailwind CSS',
              'Vanilla JavaScript (ES6+)',
              'Next.js',
              'Three.js',
              'Node.js',
              'Express.js',
              'Redis',
              'SQLite',
              'Python',
              'NumPy',
              'PyTorch',
              'OpenCV',
              'Remote Photoplethysmography (rPPG)',
              'CHROM',
              'Plane-Orthogonal-to-Skin (POM)',
              'AI API Integration'
            ]
          },
          {
            '@type': 'SoftwareSourceCode',
            name: 'Sarthak Kshirsagar Portfolio',
            url: primaryOrigin + '/',
            programmingLanguage: ['HTML5', 'CSS3', 'JavaScript'],
            codeRepository: proto + '/github.com/Sarthak-Kshirsagar-2275/My-Portfolio'
          }
        ]
      };
      const scriptEl = document.createElement('script');
      scriptEl.id = 'portfolio-jsonld-schema';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(scriptEl);
    }
  }

  function initContextualMagneticCursor() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const layer = document.getElementById('custom-cursor-layer');
    const coreDot = document.getElementById('cursor-core-dot');
    const ring = document.getElementById('cursor-magnetic-ring');
    const ringLabel = document.getElementById('cursor-ring-label');
    if (!layer || !coreDot || !ring || !ringLabel) return;

    layer.classList.add('is-desktop-ready');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isPointerVisible = false;
    let isInsideIframeZone = false;
    let rafId = null;

    function updateCursorFrame() {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      coreDot.style.transform = 'translate3d(' + mouseX.toFixed(1) + 'px, ' + mouseY.toFixed(1) + 'px, 0)';
      ring.style.transform = 'translate3d(' + ringX.toFixed(1) + 'px, ' + ringY.toFixed(1) + 'px, 0)';

      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        rafId = window.requestAnimationFrame(updateCursorFrame);
      } else {
        rafId = null;
      }
    }

    function detectContextLabel(target) {
      if (!target || typeof target.closest !== 'function') return '';
      if (target.closest('.card-visual-stage.is-live-sandbox.is-interacting')) {
        return '__HIDE__';
      }
      if (target.closest('.sandbox-click-shield, .sandbox-expand-btn')) {
        return 'SANDBOX';
      }
      if (target.closest('.stack-card, .master-skill-pill, .lusion-lab-chip')) {
        return 'INSPECT';
      }
      if (target.closest('#interactive-envelope-3d')) {
        return '3D FLAP';
      }
      if (target.closest('#dock-telemetry-spine')) {
        return 'SCRUB';
      }
      if (target.closest('[data-hud-spec]')) {
        return 'SPEC HUD';
      }
      return '';
    }

    window.addEventListener(
      'mousemove',
      function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isPointerVisible) {
          isPointerVisible = true;
          ringX = mouseX;
          ringY = mouseY;
        }

        const label = detectContextLabel(e.target);
        if (label === '__HIDE__') {
          isInsideIframeZone = true;
          coreDot.style.opacity = '0';
          ring.style.opacity = '0';
        } else {
          isInsideIframeZone = false;
          coreDot.style.opacity = '0.9';
          ring.style.opacity = '1';

          if (label) {
            ringLabel.textContent = label;
            ring.classList.add('is-labeled-badge');
            ring.classList.remove('is-link-hover');
          } else {
            ring.classList.remove('is-labeled-badge');
            const isInteractive =
              e.target &&
              typeof e.target.closest === 'function' &&
              e.target.closest('a, button, input, select, textarea, [role="button"]');
            ring.classList.toggle('is-link-hover', Boolean(isInteractive));
          }
        }

        if (!rafId) {
          rafId = window.requestAnimationFrame(updateCursorFrame);
        }
      },
      { passive: true }
    );

    window.addEventListener('mousedown', function () {
      if (!isInsideIframeZone) {
        ring.classList.add('is-clicking');
      }
    });

    window.addEventListener('mouseup', function () {
      ring.classList.remove('is-clicking');
    });

    document.addEventListener('mouseleave', function () {
      isPointerVisible = false;
      coreDot.style.opacity = '0';
      ring.style.opacity = '0';
    });
  }

  function initLiveGitHubTelemetry() {
    const ghUser = 'Sarthak-Kshirsagar-2275';
    const profileUrl = ['https:', '', 'github.com', ghUser].join('/');
    const apiBase = ['https:', '', 'api.github.com'].join('/');

    const stripProfileLink = document.getElementById('gh-strip-profile-link');
    if (stripProfileLink) {
      stripProfileLink.setAttribute('href', profileUrl);
    }

    const topReadout = document.getElementById('telemetry-gh-readout');
    const statRepos = document.getElementById('gh-stat-repos');
    const statLatest = document.getElementById('gh-stat-latest');
    const statLangs = document.getElementById('gh-stat-langs');
    const syncPill = document.getElementById('gh-sync-pill');
    const repoPills = document.querySelectorAll('.gh-repo-commit-pill[data-gh-repo]');

    function formatRelativeDays(isoDateStr) {
      if (!isoDateStr) return 'Active';
      const pushedMs = Date.parse(isoDateStr);
      if (isNaN(pushedMs)) return 'Active';
      const diffHours = Math.max(0, (Date.now() - pushedMs) / (1000 * 60 * 60));
      if (diffHours < 1) return 'Just now';
      if (diffHours < 24) return Math.round(diffHours) + 'h ago';
      const diffDays = Math.round(diffHours / 24);
      if (diffDays <= 30) return diffDays + 'd ago';
      const pushedDate = new Date(pushedMs);
      return pushedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }

    function applyGitHubTelemetry(data) {
      if (!data) return;

      if (typeof data.publicRepos === 'number' && data.publicRepos > 0) {
        if (statRepos) {
          statRepos.textContent = data.publicRepos + ' Public Repos • 20+ Builds';
        }
        if (topReadout) {
          topReadout.textContent = data.publicRepos + ' Repos • Live';
        }
      }

      if (data.latestRepoName) {
        const relTime = formatRelativeDays(data.latestPushAt);
        if (statLatest) {
          statLatest.textContent = data.latestRepoName + ' (' + relTime + ')';
        }
      }

      if (Array.isArray(data.topLanguages) && data.topLanguages.length > 0 && statLangs) {
        statLangs.textContent = data.topLanguages.slice(0, 3).join(' • ');
      }

      if (syncPill) {
        syncPill.textContent = 'LIVE // GITHUB API';
      }

      if (data.repoMap && repoPills.length) {
        repoPills.forEach(function (pill) {
          const repoKey = (pill.getAttribute('data-gh-repo') || '').toLowerCase();
          const info = data.repoMap[repoKey];
          if (info) {
            const branch = info.branch || 'main';
            const lang = info.language || 'Web';
            const pushedLabel = formatRelativeDays(info.pushedAt);
            pill.textContent = branch + ' • ' + lang + ' • ' + pushedLabel;
            pill.classList.add('is-live-synced');
          }
        });
      }
    }

    const cacheKey = 'sk_gh_telemetry_v1';
    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.timestamp && Date.now() - parsed.timestamp < 15 * 60 * 1000) {
          applyGitHubTelemetry(parsed.payload);
          return;
        }
      }
    } catch (e) {}

    if (typeof window.fetch !== 'function') return;

    Promise.all([
      fetch(apiBase + '/users/' + ghUser, { headers: { Accept: 'application/vnd.github.v3+json' } }).then(function (r) {
        return r.ok ? r.json() : null;
      }),
      fetch(apiBase + '/users/' + ghUser + '/repos?sort=pushed&per_page=15', {
        headers: { Accept: 'application/vnd.github.v3+json' }
      }).then(function (r) {
        return r.ok ? r.json() : null;
      })
    ])
      .then(function (results) {
        const userObj = results[0];
        const reposArr = Array.isArray(results[1]) ? results[1] : [];
        if (!userObj && !reposArr.length) return;

        const langSet = [];
        const repoMap = {};

        reposArr.forEach(function (repo) {
          if (!repo || !repo.name) return;
          if (repo.language && langSet.indexOf(repo.language) === -1) {
            langSet.push(repo.language);
          }
          repoMap[repo.name.toLowerCase()] = {
            branch: repo.default_branch || 'main',
            language: repo.language || 'JavaScript',
            pushedAt: repo.pushed_at
          };
        });

        const payload = {
          publicRepos: userObj && typeof userObj.public_repos === 'number' ? userObj.public_repos : reposArr.length,
          latestRepoName: reposArr[0] ? reposArr[0].name : 'My-Portfolio',
          latestPushAt: reposArr[0] ? reposArr[0].pushed_at : null,
          topLanguages: langSet.length ? langSet : ['JavaScript', 'Python', 'HTML/CSS'],
          repoMap: repoMap
        };

        applyGitHubTelemetry(payload);

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), payload: payload }));
        } catch (e) {}
      })
      .catch(function () {

      });
  }

  function initTactileWebAudio() {
    const toggleBtn = document.getElementById('sound-fx-toggle');
    const labelEl = document.getElementById('sound-fx-label');
    if (!toggleBtn) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;
    let isSoundEnabled = false;
    let lastHoverTickMs = 0;

    function syncButtonUI() {
      toggleBtn.classList.toggle('is-sound-on', isSoundEnabled);
      toggleBtn.setAttribute('aria-pressed', String(isSoundEnabled));
      if (labelEl) {
        labelEl.textContent = isSoundEnabled ? 'SFX: ON' : 'SFX: OFF';
      }
    }

    function ensureAudioContext() {
      if (!AudioCtx) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }

    function playTone(kind) {
      if (!isSoundEnabled) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      if (kind === 'hover') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.016);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.015, now + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.02);
      } else if (kind === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.028);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.035);
      } else if (kind === 'modal' || kind === 'enable') {
        const freqs = kind === 'enable' ? [523.25, 659.25] : [440, 659.25];
        freqs.forEach(function (f, idx) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = now + idx * 0.035;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, start);

          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.026, start + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.095);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.1);
        });
      }
    }

    toggleBtn.addEventListener('click', function () {
      isSoundEnabled = !isSoundEnabled;
      syncButtonUI();
      if (isSoundEnabled) {
        playTone('enable');
        showToast('Tactile UI audio ticks enabled');
      } else {
        showToast('Tactile UI audio muted');
      }
    });

    document.addEventListener(
      'mouseover',
      function (e) {
        if (!isSoundEnabled || !e.target || typeof e.target.closest !== 'function') return;
        const interactive = e.target.closest(
          '.nav-anchor, .filter-tab, .skill-filter-btn, .master-skill-pill, .stack-card, .rail-node, .lusion-lab-chip, [data-hud-spec], .primary-pill-btn, .secondary-pill-btn, .project-action-link, .specs-toggle-btn'
        );
        if (!interactive) return;
        const nowMs = performance.now();
        if (nowMs - lastHoverTickMs < 65) return;
        lastHoverTickMs = nowMs;
        playTone('hover');
      },
      { passive: true }
    );

    document.addEventListener('click', function (e) {
      if (!isSoundEnabled || !e.target || typeof e.target.closest !== 'function') return;
      if (e.target.closest('#sound-fx-toggle')) return;

      if (
        e.target.closest('.stack-card, .master-skill-pill, .lusion-lab-chip, .sandbox-expand-btn, #interactive-envelope-3d')
      ) {
        playTone('modal');
      } else if (e.target.closest('a, button, [role="button"], [role="tab"]')) {
        playTone('click');
      }
    });
  }

  function initProjectDetailModal() {
    const modal = document.getElementById('project-detail-modal');
    const titleEl = document.getElementById('pdm-title');
    const badgeEl = document.getElementById('pdm-badge');
    const githubEl = document.getElementById('pdm-github-link');
    const liveBtn = document.getElementById('pdm-live-btn');
    const shotLink = document.getElementById('pdm-shot-link');
    const liveHoverPill = document.getElementById('pdm-live-hover-pill');
    const mainImg = document.getElementById('pdm-main-img');
    const prevBtn = document.getElementById('pdm-prev-btn');
    const nextBtn = document.getElementById('pdm-next-btn');
    const thumbsRow = document.getElementById('pdm-thumbs-row');
    const mindmapWrap = document.getElementById('pdm-mindmap-wrap');
    const chartWrap = document.getElementById('pdm-chart-wrap');
    const closeBtn = document.getElementById('pdm-close-btn');
    if (!modal || !titleEl || !mainImg || !thumbsRow || !mindmapWrap || !chartWrap) return;

    const projectData = {
      kanapath: {
        title: 'KanaPath',
        badge: 'Android • Kotlin & Compose',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/KanaPath',
        shots: [
          { label: 'Learning Path', src: 'assets/screenshots/kanapath-home.png', alt: 'KanaPath 20-unit learning path' },
          { label: 'Characters', src: 'assets/screenshots/kanapath-characters.png', alt: 'KanaPath Hiragana, Katakana, and Kanji grid' },
          { label: 'Practice Hub', src: 'assets/screenshots/kanapath-practice.png', alt: 'KanaPath Leitner SRS and practice modes' }
        ],
        mindmap: {
          root: 'KanaPath',
          branches: [
            { title: 'Curriculum', color: '#38bdf8', items: ['20 Units / 43 Lessons', 'JLPT N5 Progression'] },
            { title: 'Exercises', color: '#2dd4bf', items: ['KanjiVG Stroke Trace', 'Audio & Word Bank'] },
            { title: 'UX & Launch', color: '#a78bfa', items: ['PenguinLaunchSplash', 'Leitner Spaced Rep'] },
            { title: 'Offline Core', color: '#38bdf8', items: ['DataStore + JSON', 'Native TTS + PCM'] }
          ]
        },
        chart: [
          { name: 'Jetpack Compose UI', value: 92, label: 'Material 3' },
          { name: 'Curriculum Assets', value: 86, label: '43 Lessons' },
          { name: 'Offline Persistence', value: 100, label: 'DataStore' },
          { name: 'KanjiVG Tracing', value: 78, label: 'Vector Path' }
        ]
      },
      syllabus: {
        title: 'Syllabus Explainer',
        badge: 'Live Web • Node + Three.js',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Syllabus-Explainer',
        liveUrl: 'https://syllabus-explainer.vercel.app/',
        shots: [
          { label: 'Overview', src: 'assets/screenshots/syllabus-1.png', alt: 'Syllabus Explainer main interface' },
          { label: '3D Concept Graph', src: 'assets/screenshots/syllabus-2.png', alt: 'Syllabus Explainer 3D prerequisite graph' }
        ],
        mindmap: {
          root: 'Syllabus',
          branches: [
            { title: 'AI Synthesis', color: '#38bdf8', items: ['Context Hydration', 'JSON Study Roadmap'] },
            { title: '3D WebGL', color: '#2dd4bf', items: ['Three.js Graph', 'Prerequisite Links'] },
            { title: 'Serverless API', color: '#a78bfa', items: ['Express + Redis TTL', 'node:test Unit Suite'] },
            { title: 'Editorial UI', color: '#fbbf24', items: ['Academic Typography', 'Vercel Live App'] }
          ]
        },
        chart: [
          { name: 'AI Roadmap Engine', value: 94, label: 'Structured' },
          { name: 'Three.js 3D Scene', value: 88, label: '60 FPS' },
          { name: 'Redis + Rate Limit', value: 92, label: 'Serverless' },
          { name: 'Test & Coverage', value: 86, label: 'node:test' }
        ]
      },
      vibeclean: {
        title: 'VibeClean',
        badge: 'Android • Kotlin & MediaStore',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/vibeclean',
        shots: [
          { label: 'Swipe Deck', src: 'assets/screenshots/vibeclean-swipe.png', alt: 'VibeClean photo swipe deck' },
          { label: 'Albums & Filters', src: 'assets/screenshots/vibeclean-home.png', alt: 'VibeClean album and date range filters' },
          { label: 'Trash Review', src: 'assets/screenshots/vibeclean-trash.png', alt: 'VibeClean safe trash review bin' }
        ],
        mindmap: {
          root: 'VibeClean',
          branches: [
            { title: 'Swipe Deck', color: '#38bdf8', items: ['Right Keep / Left Trash', 'Instant Undo & Fav'] },
            { title: 'Smart Filters', color: '#2dd4bf', items: ['Album & Month/Year', 'Custom Date Range'] },
            { title: 'Safe Trash', color: '#fb7185', items: ['Full-Size Preview', 'MediaStore Delete API'] },
            { title: 'Zero Network', color: '#38bdf8', items: ['No INTERNET Perm', '100% On-Device'] }
          ]
        },
        chart: [
          { name: 'On-Device Privacy', value: 100, label: '0 Network' },
          { name: 'Compose Gesture Deck', value: 90, label: '60 FPS' },
          { name: 'MediaStore Sync', value: 88, label: 'Scoped API' },
          { name: 'Safe Trash Flow', value: 95, label: '2-Step' }
        ]
      },
      elanor: {
        title: 'Elanor',
        badge: 'Live Web • Design System',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Elanor',
        liveUrl: 'https://elanorofficial.netlify.app/',
        shots: [
          { label: 'Hero Experience', src: 'assets/screenshots/elanor-1.png', alt: 'Elanor editorial landing page' },
          { label: 'Interactive Flow', src: 'assets/screenshots/elanor-2.png', alt: 'Elanor interactive showcase section' }
        ],
        mindmap: {
          root: 'Elanor',
          branches: [
            { title: 'Design Tokens', color: '#fbbf24', items: ['CSS3 Custom Props', 'Warm Editorial Palette'] },
            { title: 'Motion Physics', color: '#38bdf8', items: ['GPU Transforms', '60 FPS Spring Curves'] },
            { title: 'Accessibility', color: '#2dd4bf', items: ['WCAG AA+ Contrast', 'Semantic Landmarks'] },
            { title: 'Delivery', color: '#a78bfa', items: ['Zero Bundle Bloat', 'Netlify Edge CDN'] }
          ]
        },
        chart: [
          { name: 'GPU Motion Physics', value: 96, label: '60 FPS' },
          { name: 'Contrast Compliance', value: 95, label: 'WCAG AA+' },
          { name: 'Token Architecture', value: 92, label: 'CSS3' },
          { name: 'Live Availability', value: 100, label: 'Netlify' }
        ]
      },
      chatbot: {
        title: 'Chatbot Project',
        badge: 'Live Web • AI Chat API',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Chatbot-project',
        liveUrl: 'https://project-chatbot-ten.vercel.app/',
        shots: [
          { label: 'Chat Console', src: 'assets/screenshots/chatbot-1.png', alt: 'Chatbot Project main conversation UI' },
          { label: 'Response View', src: 'assets/screenshots/chatbot-2.png', alt: 'Chatbot Project scrolled interface' }
        ],
        mindmap: {
          root: 'Chatbot',
          branches: [
            { title: 'Serverless API', color: '#38bdf8', items: ['Vercel /api Route', 'Async Prompt Proxy'] },
            { title: 'Chat Engine', color: '#2dd4bf', items: ['Vanilla JS State', 'Message History'] },
            { title: 'UI Layer', color: '#a78bfa', items: ['Responsive Bubbles', 'Fast Input Flow'] },
            { title: 'Deployment', color: '#fbbf24', items: ['vercel.json Config', 'Zero Framework'] }
          ]
        },
        chart: [
          { name: 'Serverless API', value: 92, label: 'Vercel' },
          { name: 'Vanilla JS Client', value: 95, label: 'Lightweight' },
          { name: 'Response Latency', value: 88, label: 'Async' },
          { name: 'Live Availability', value: 100, label: 'Deployed' }
        ]
      },
      aivocab: {
        title: 'AI-Vocabulary',
        badge: 'Live Web • 3D Embeddings',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/AI-Vocabulary',
        liveUrl: 'https://ai-vocabulary-beige.vercel.app',
        shots: [
          { label: '3D Word Space', src: 'assets/screenshots/aivocab-1.png', alt: 'AI-Vocabulary 3D semantic embeddings space' },
          { label: 'Cluster View', src: 'assets/screenshots/aivocab-2.png', alt: 'AI-Vocabulary word vector exploration' }
        ],
        mindmap: {
          root: 'AI-Vocab',
          branches: [
            { title: 'Embeddings', color: '#38bdf8', items: ['embeddings.js Vectors', 'Cosine Similarity'] },
            { title: '3D Graph', color: '#2dd4bf', items: ['graph3d.js Engine', 'Interactive Orbit'] },
            { title: 'Architecture', color: '#a78bfa', items: ['ES Modules + store.js', 'Unit Test Suite'] },
            { title: 'Deployment', color: '#fbbf24', items: ['Zero-Bloat Client', 'Vercel Live App'] }
          ]
        },
        chart: [
          { name: '3D Graph Engine', value: 94, label: 'graph3d.js' },
          { name: 'State & Modules', value: 92, label: 'store.js' },
          { name: 'Automated Tests', value: 88, label: 'tests/' },
          { name: 'Live Availability', value: 100, label: 'Vercel' }
        ]
      },
      careerforge: {
        title: 'CareerForge',
        badge: 'Full-Stack • Node.js',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/CareerForge',
        shots: [
          { label: 'Home & Matcher', src: 'assets/screenshots/careerforge-1.png', alt: 'CareerForge home and AI career matcher' },
          { label: 'Resources Hub', src: 'assets/screenshots/careerforge-2.png', alt: 'CareerForge curated learning resources' },
          { label: 'About & Team', src: 'assets/screenshots/careerforge-3.png', alt: 'CareerForge about page' }
        ],
        mindmap: {
          root: 'CareerForge',
          branches: [
            { title: 'AI Guidance', color: '#38bdf8', items: ['Skill & Goal Profiling', 'Path Recommendations'] },
            { title: 'Backend', color: '#2dd4bf', items: ['Node.js server.js', 'REST Endpoints'] },
            { title: 'Multi-Page UI', color: '#a78bfa', items: ['Home / Resources', 'About & Roadmaps'] },
            { title: 'Student Focus', color: '#fbbf24', items: ['Curated Tracks', 'Actionable Steps'] }
          ]
        },
        chart: [
          { name: 'Node.js Backend', value: 90, label: 'server.js' },
          { name: 'Career Matching', value: 92, label: 'AI Guided' },
          { name: 'Multi-View Flows', value: 88, label: '3 Pages' },
          { name: 'Resource Curation', value: 86, label: 'Structured' }
        ]
      },
      margsync: {
        title: 'MargSync',
        badge: 'Transit Tech • Full-Stack',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/MargSync',
        shots: [
          { label: 'Landing Portal', src: 'assets/screenshots/margsync-1.png', alt: 'MargSync urban mobility home' },
          { label: 'Control Dashboard', src: 'assets/screenshots/margsync-2.png', alt: 'MargSync live transit dashboard' },
          { label: 'Live Tracking', src: 'assets/screenshots/margsync-3.png', alt: 'MargSync route and bus tracking view' }
        ],
        mindmap: {
          root: 'MargSync',
          branches: [
            { title: 'GTFS & Routing', color: '#38bdf8', items: ['Streamed stop_times', 'Parallel ORS Calls'] },
            { title: 'Role Portals', color: '#2dd4bf', items: ['Passenger & Driver', 'Admin Dashboard'] },
            { title: 'Security & A11y', color: '#fb7185', items: ['XSS-Safe Planner', 'Debounce & Abort'] },
            { title: 'Quality & DX', color: '#a78bfa', items: ['Unit Test Suite', 'Low-Memory Realtime'] }
          ]
        },
        chart: [
          { name: 'GTFS Memory Trim', value: 95, label: 'Streamed' },
          { name: 'Route Planner UX', value: 92, label: 'XSS-Safe' },
          { name: 'Parallel Routing', value: 90, label: 'ORS API' },
          { name: 'Unit Tests & A11y', value: 88, label: 'Phase 4' }
        ]
      },
      localeiq: {
        title: 'LocaleIQ',
        badge: 'Python + Vanilla JS',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/LocaleIQ',
        shots: [
          { label: 'Geo-Intel UI', src: 'assets/screenshots/localeiq-1.png', alt: 'LocaleIQ main interface' },
          { label: 'Analysis View', src: 'assets/screenshots/localeiq-2.png', alt: 'LocaleIQ scrolled analytics view' }
        ],
        mindmap: {
          root: 'LocaleIQ',
          branches: [
            { title: 'Backend', color: '#38bdf8', items: ['Python app.py', 'Geo Data Pipeline'] },
            { title: 'DOM Engine', color: '#2dd4bf', items: ['DocumentFragment', 'Single-Pass Paint'] },
            { title: 'Responsive', color: '#a78bfa', items: ['CSS Grid + clamp()', '320px to 4K'] },
            { title: 'Zero Bloat', color: '#fbbf24', items: ['0 KB Frontend Deps', 'Fast Local Render'] }
          ]
        },
        chart: [
          { name: 'Zero Frontend Deps', value: 100, label: '0 KB JS' },
          { name: 'Batch DOM Speed', value: 96, label: '0.4 ms' },
          { name: 'Python Backend', value: 90, label: 'app.py' },
          { name: 'Viewport Coverage', value: 94, label: '320px-4K' }
        ]
      },
      spatial: {
        title: 'Spatial File Explorer',
        badge: 'Live Web • 3D Dependency Graph',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/spatial-file-explorer',
        liveUrl: 'https://spatial-file-explorer.vercel.app',
        shots: [
          { label: '3D Workspace', src: 'assets/screenshots/spatial-1.png', alt: 'Spatial File Explorer 3D dependency map' },
          { label: 'Graph Explorer', src: 'assets/screenshots/spatial-2.png', alt: 'Spatial File Explorer interactive codebase view' }
        ],
        mindmap: {
          root: 'Spatial',
          branches: [
            { title: '3D Graph', color: '#38bdf8', items: ['Navigable 3D Space', 'Topmost Guide Label'] },
            { title: 'Inputs', color: '#2dd4bf', items: ['Local Folder Picker', 'Public GitHub Repos'] },
            { title: 'Parser', color: '#a78bfa', items: ['TypeScript + Vite', 'Import Tree Analysis'] },
            { title: 'Deployment', color: '#fbbf24', items: ['Vercel Install Cfg', 'Updated README'] }
          ]
        },
        chart: [
          { name: '3D Dependency Map', value: 95, label: 'Interactive' },
          { name: 'GitHub + Local Sync', value: 92, label: 'Dual Input' },
          { name: 'TypeScript Core', value: 90, label: 'Vite Build' },
          { name: 'Live Availability', value: 100, label: 'Vercel' }
        ]
      }
    };

    function renderMindmapSvg(mm) {
      const w = 600;
      const h = 250;
      const ys = [36, 96, 156, 216];
      let paths = '';
      let nodes = '';

      mm.branches.forEach(function (b, idx) {
        const y = ys[idx];
        paths += '<path d="M 118 125 C 165 125, 165 ' + y + ', 210 ' + y + '" fill="none" stroke="' + b.color + '" stroke-width="2" stroke-opacity="0.75"/>';
        paths += '<path d="M 340 ' + y + ' C 365 ' + y + ', 365 ' + (y - 12) + ', 390 ' + (y - 12) + '" fill="none" stroke="#4b6587" stroke-width="1.5"/>';
        paths += '<path d="M 340 ' + y + ' C 365 ' + y + ', 365 ' + (y + 12) + ', 390 ' + (y + 12) + '" fill="none" stroke="#4b6587" stroke-width="1.5"/>';

        nodes += '<rect x="210" y="' + (y - 16) + '" width="130" height="32" rx="8" fill="#1b283d" stroke="' + b.color + '" stroke-width="1.8"/>';
        nodes += '<text x="275" y="' + (y + 4) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#f8fafc">' + b.title + '</text>';

        nodes += '<rect x="390" y="' + (y - 23) + '" width="195" height="20" rx="5" fill="#203048"/>';
        nodes += '<text x="400" y="' + (y - 9) + '" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#e2e8f0">' + b.items[0] + '</text>';

        nodes += '<rect x="390" y="' + (y + 3) + '" width="195" height="20" rx="5" fill="#203048"/>';
        nodes += '<text x="400" y="' + (y + 17) + '" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#e2e8f0">' + b.items[1] + '</text>';
      });

      const rootNode =
        '<rect x="12" y="103" width="106" height="44" rx="10" fill="#38bdf8"/>' +
        '<text x="65" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0f172a">' + mm.root + '</text>';

      const desktopSvg = '<div class="pdm-mindmap-desktop"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + mm.root + ' architecture mind map">' + paths + nodes + rootNode + '</svg></div>';

      const mobileTree =
        '<div class="pdm-mindmap-mobile" aria-label="' + mm.root + ' architecture mind map">' +
        '<div class="pdm-mm-root">' + mm.root + '</div>' +
        '<div class="pdm-mm-branches">' +
        mm.branches.map(function (b) {
          return '<div class="pdm-mm-branch" style="border-left-color:' + b.color + '">' +
            '<span class="pdm-mm-branch-title">' + b.title + '</span>' +
            '<div class="pdm-mm-items">' +
            b.items.map(function (it) { return '<span class="pdm-mm-leaf">' + it + '</span>'; }).join('') +
            '</div>' +
            '</div>';
        }).join('') +
        '</div>' +
        '</div>';

      return desktopSvg + mobileTree;
    }

    function renderChart(items) {
      return '<div class="pdm-chart-list">' + items.map(function (item) {
        return '<div class="pdm-chart-row">' +
          '<span class="pdm-chart-name">' + item.name + '</span>' +
          '<div class="pdm-chart-track"><div class="pdm-chart-fill" style="width:' + item.value + '%"></div></div>' +
          '<span class="pdm-chart-val">' + item.label + '</span>' +
          '</div>';
      }).join('') + '</div>';
    }

    let currentData = null;
    let currentIndex = 0;

    function showShot(idx) {
      if (!currentData || !currentData.shots.length) return;
      const total = currentData.shots.length;
      currentIndex = ((idx % total) + total) % total;
      const shot = currentData.shots[currentIndex];
      mainImg.src = shot.src;
      mainImg.alt = shot.alt;
      thumbsRow.querySelectorAll('.pdm-thumb-btn').forEach(function (b, i) {
        b.classList.toggle('is-active', i === currentIndex);
      });
    }

    function openProjectModal(key) {
      const data = projectData[key];
      if (!data) return;
      currentData = data;
      currentIndex = 0;

      titleEl.textContent = data.title;
      badgeEl.textContent = data.badge;
      githubEl.setAttribute('href', data.github);

      if (data.liveUrl) {
        if (liveBtn) {
          liveBtn.setAttribute('href', data.liveUrl);
          liveBtn.hidden = false;
        }
        if (shotLink) {
          shotLink.setAttribute('href', data.liveUrl);
          shotLink.setAttribute('target', '_blank');
          shotLink.setAttribute('rel', 'noopener noreferrer');
          shotLink.classList.add('is-live-link');
        }
        if (liveHoverPill) liveHoverPill.hidden = false;
      } else {
        if (liveBtn) liveBtn.hidden = true;
        if (shotLink) {
          shotLink.removeAttribute('href');
          shotLink.removeAttribute('target');
          shotLink.removeAttribute('rel');
          shotLink.classList.remove('is-live-link');
        }
        if (liveHoverPill) liveHoverPill.hidden = true;
      }

      thumbsRow.innerHTML = '';
      data.shots.forEach(function (shot, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pdm-thumb-btn' + (idx === 0 ? ' is-active' : '');
        btn.textContent = shot.label;
        btn.addEventListener('click', function () { showShot(idx); });
        thumbsRow.appendChild(btn);
      });

      const hasMulti = data.shots.length > 1;
      if (prevBtn) prevBtn.hidden = !hasMulti;
      if (nextBtn) nextBtn.hidden = !hasMulti;

      showShot(0);
      mindmapWrap.innerHTML = renderMindmapSvg(data.mindmap);
      chartWrap.innerHTML = renderChart(data.chart);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeProjectModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { showShot(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showShot(currentIndex + 1); });
    if (shotLink) {
      shotLink.addEventListener('click', function (e) {
        if (!currentData || !currentData.liveUrl) e.preventDefault();
      });
    }

    document.querySelectorAll('[data-project-modal]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openProjectModal(trigger.getAttribute('data-project-modal'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    window.openPortfolioProjectModal = openProjectModal;
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') closeProjectModal();
      if (e.key === 'ArrowLeft') showShot(currentIndex - 1);
      if (e.key === 'ArrowRight') showShot(currentIndex + 1);
    });
  }

  function initProjectsHorizontalCarousel() {
    const rail = document.getElementById('projects-carousel-rail');
    const prevBtn = document.getElementById('projects-prev-btn');
    const nextBtn = document.getElementById('projects-next-btn');
    const progressFill = document.getElementById('projects-progress-fill');
    const scrollHint = document.getElementById('projects-scroll-hint');
    if (!rail) return;

    function getStep() {
      const firstTile = rail.querySelector('.project-square-tile');
      const gap = parseFloat(window.getComputedStyle(rail).columnGap || '24') || 24;
      return firstTile ? firstTile.getBoundingClientRect().width + gap : 300;
    }

    function updateControls() {
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const x = Math.max(0, rail.scrollLeft);
      const ratio = maxScroll > 0 ? x / maxScroll : 1;

      if (prevBtn) prevBtn.disabled = x <= 2;
      if (nextBtn) nextBtn.disabled = x >= maxScroll - 2 || maxScroll <= 2;

      if (progressFill) {
        const thumbRatio = rail.scrollWidth > 0
          ? Math.max(0.22, Math.min(1, rail.clientWidth / rail.scrollWidth))
          : 1;
        const pct = thumbRatio * 100;
        const maxShift = 100 - pct;
        progressFill.style.width = pct.toFixed(1) + '%';
        progressFill.style.transform = 'translateX(' + (ratio * (maxShift / Math.max(0.01, pct)) * 100).toFixed(1) + '%)';
      }

      if (scrollHint) {
        if (maxScroll <= 2) {
          scrollHint.textContent = '10 projects';
        } else if (x <= 8) {
          scrollHint.textContent = '10 projects • Scroll sideways →';
        } else if (x >= maxScroll - 8) {
          scrollHint.textContent = '← End of projects';
        } else {
          scrollHint.textContent = '← Drag or use arrows →';
        }
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        rail.scrollBy({ left: -getStep(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        rail.scrollBy({ left: getStep(), behavior: 'smooth' });
      });
    }

    rail.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls, { passive: true });

    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        rail.scrollBy({ left: getStep(), behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rail.scrollBy({ left: -getStep(), behavior: 'smooth' });
      }
    });

    // Smooth click-and-drag scrolling for desktop mouse users
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let moved = false;

    rail.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      isPointerDown = true;
      moved = false;
      startX = e.pageX;
      startScrollLeft = rail.scrollLeft;
    });

    window.addEventListener('mousemove', function (e) {
      if (!isPointerDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) {
        moved = true;
        rail.classList.add('is-dragging');
        rail.scrollLeft = startScrollLeft - dx;
      }
    });

    window.addEventListener('mouseup', function () {
      if (!isPointerDown) return;
      isPointerDown = false;
      rail.classList.remove('is-dragging');
      if (moved) {
        setTimeout(function () { moved = false; }, 50);
      }
    });

    rail.addEventListener('click', function (e) {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    updateControls();
  }

  function initCustomPortfolioChatbot() {
    const launcher = document.getElementById('pchat-launcher');
    const panel = document.getElementById('pchat-panel');
    const closeBtn = document.getElementById('pchat-close-btn');
    const statusEl = document.getElementById('pchat-status');
    const messagesEl = document.getElementById('pchat-messages');
    const chipsEl = document.getElementById('pchat-quick-chips');
    const form = document.getElementById('pchat-form');
    const input = document.getElementById('pchat-input');
    if (!launcher || !panel || !messagesEl || !form || !input) return;

    const ghUser = 'Sarthak-Kshirsagar-2275';
    let ghRepos = null;
    let ghFetching = false;
    let greeted = false;

    const projects = [
      {
        key: 'spatial',
        name: 'Spatial File Explorer',
        tags: ['spatial', 'file', 'explorer', 'codebase', '3d', 'live', 'typescript', 'vite'],
        summary: 'Interactive 3D codebase visualizer turning any local folder or public GitHub repo into a navigable 3D dependency map.',
        live: 'https://spatial-file-explorer.vercel.app',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/spatial-file-explorer'
      },
      {
        key: 'kanapath',
        name: 'KanaPath',
        tags: ['kanapath', 'kana', 'japanese', 'jlpt', 'android', 'kotlin', 'compose', 'offline', 'mobile', 'penguin'],
        summary: 'Offline-first Android app (Kotlin & Jetpack Compose) for JLPT N5 Japanese with 20 units, 43 lessons, KanjiVG tracing, and PenguinLaunchSplash.',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/KanaPath'
      },
      {
        key: 'vibeclean',
        name: 'VibeClean',
        tags: ['vibeclean', 'vibe', 'clean', 'photo', 'camera', 'android', 'kotlin', 'compose', 'offline', 'mobile'],
        summary: '100% offline Android camera roll cleaner (Kotlin & Compose) with swipe gestures, smart date/album filters, and safe Trash review.',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/vibeclean'
      },
      {
        key: 'syllabus',
        name: 'Syllabus Explainer',
        tags: ['syllabus', 'explainer', 'ai', '3d', 'three', 'webgl', 'redis', 'node', 'express', 'live'],
        summary: 'Full-stack AI academic tool turning syllabi into study roadmaps and 3D Three.js prerequisite graphs, with Redis caching and node:test suite.',
        live: 'https://syllabus-explainer.vercel.app',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Syllabus-Explainer'
      },
      {
        key: 'aivocab',
        name: 'AI-Vocabulary',
        tags: ['vocab', 'vocabulary', 'ai', 'embedding', '3d', 'graph', 'live', 'js'],
        summary: 'Live 3D word embedding explorer built with ES modules, extracted store.js state, cosine similarity search, and unit tests.',
        live: 'https://ai-vocabulary-beige.vercel.app',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/AI-Vocabulary'
      },
      {
        key: 'chatbot',
        name: 'Chatbot Project',
        tags: ['chatbot', 'chat', 'bot', 'ai', 'vercel', 'serverless', 'live'],
        summary: 'Conversational AI web assistant powered by serverless Vercel API routes and a lightweight Vanilla JS client.',
        live: 'https://project-chatbot-ten.vercel.app',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Chatbot-project'
      },
      {
        key: 'elanor',
        name: 'Elanor',
        tags: ['elanor', 'design', 'ui', 'ux', 'css', 'editorial', 'live', 'netlify'],
        summary: 'Interactive web showcase built with CSS3 design tokens, WCAG AA+ contrast, and 60fps GPU-composited motion.',
        live: 'https://elanorofficial.netlify.app',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/Elanor'
      },
      {
        key: 'careerforge',
        name: 'CareerForge',
        tags: ['careerforge', 'career', 'ai', 'node', 'guidance', 'student'],
        summary: 'AI-powered career guidance platform built with Node.js matching skills, interests, and goals to curated paths.',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/CareerForge'
      },
      {
        key: 'margsync',
        name: 'MargSync',
        tags: ['margsync', 'marg', 'transit', 'transport', 'gtfs', 'map', 'track', 'bus', 'mobility'],
        summary: 'Smart public transport platform with streamed GTFS parsing, parallel ORS routing, XSS-safe trip planner, and multi-role portals.',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/MargSync'
      },
      {
        key: 'localeiq',
        name: 'LocaleIQ',
        tags: ['localeiq', 'locale', 'python', 'geo', 'dom', 'vanilla'],
        summary: 'Geo-intelligence web app with a Python backend and fast, zero-dependency Vanilla JS frontend.',
        github: 'https://github.com/Sarthak-Kshirsagar-2275/LocaleIQ'
      }
    ];

    function syncGitHub() {
      if (ghRepos || ghFetching) return;
      ghFetching = true;
      fetch('https://api.github.com/users/' + ghUser + '/repos?sort=updated&per_page=15')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (Array.isArray(data) && data.length) {
            ghRepos = data.filter(function (repo) { return !repo.fork; });
            if (statusEl) statusEl.textContent = 'Live • GitHub synced (' + ghRepos.length + ' repos)';
          }
        })
        .catch(function () {
          if (statusEl) statusEl.textContent = 'Ready • Local portfolio data';
        })
        .finally(function () {
          ghFetching = false;
        });
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildActionsRow(actions) {
      const row = document.createElement('div');
      row.className = 'pchat-actions';
      actions.forEach(function (act) {
        if (act.href) {
          const a = document.createElement('a');
          a.className = 'pchat-action-btn';
          a.href = act.href;
          if (/^https?:/.test(act.href)) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          a.textContent = act.label;
          if (act.onClick) a.addEventListener('click', act.onClick);
          row.appendChild(a);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pchat-action-btn';
          btn.textContent = act.label;
          btn.addEventListener('click', act.onClick);
          row.appendChild(btn);
        }
      });
      return row;
    }

    function appendMsg(text, sender, actions) {
      const div = document.createElement('div');
      div.className = 'pchat-msg ' + (sender === 'user' ? 'pchat-msg-user' : 'pchat-msg-bot');

      if (sender === 'user' || reduceMotion) {
        div.textContent = text;
        if (actions && actions.length) div.appendChild(buildActionsRow(actions));
        messagesEl.appendChild(div);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return;
      }

      // Show pulsing 3-dot typing indicator briefly, then type out response
      const dots = document.createElement('div');
      dots.className = 'pchat-typing-dots';
      dots.innerHTML = '<span></span><span></span><span></span>';
      div.appendChild(dots);
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      const textSpan = document.createElement('span');
      textSpan.className = 'pchat-msg-text is-typing';

      let idx = 0;
      const thinkDelay = Math.min(420, 240 + Math.round(Math.random() * 140));
      const charDelay = 14;

      function typeNext() {
        if (idx < text.length) {
          const step = text.length > 160 ? 2 : 1;
          idx = Math.min(text.length, idx + step);
          textSpan.textContent = text.slice(0, idx);
          messagesEl.scrollTop = messagesEl.scrollHeight;
          const lastChar = text.charAt(idx - 1);
          const pause = lastChar === '.' || lastChar === '!' || lastChar === '?' ? 70 : (lastChar === ',' ? 35 : charDelay);
          setTimeout(typeNext, pause);
        } else {
          textSpan.classList.remove('is-typing');
          if (actions && actions.length) {
            div.appendChild(buildActionsRow(actions));
            messagesEl.scrollTop = messagesEl.scrollHeight;
          }
        }
      }

      setTimeout(function () {
        div.innerHTML = '';
        div.appendChild(textSpan);
        typeNext();
      }, thinkDelay);
    }

    function projectActions(p) {
      const acts = [{
        label: 'Inspect',
        onClick: function () {
          if (typeof window.openPortfolioProjectModal === 'function') {
            window.openPortfolioProjectModal(p.key);
          }
        }
      }];
      if (p.live) acts.push({ label: 'Live ↗', href: p.live });
      acts.push({ label: 'GitHub ↗', href: p.github });
      return acts;
    }

    function answer(rawQuery) {
      const q = (rawQuery || '').toLowerCase().trim();
      if (!q) return;

      // Check direct project match first
      const direct = projects.find(function (p) {
        return q.indexOf(p.name.toLowerCase()) !== -1 || q.indexOf(p.key) !== -1 ||
          (p.key === 'aivocab' && q.indexOf('vocab') !== -1) ||
          (p.key === 'spatial' && q.indexOf('spatial') !== -1) ||
          (p.key === 'margsync' && q.indexOf('marg') !== -1) ||
          (p.key === 'syllabus' && q.indexOf('syllabus') !== -1) ||
          (p.key === 'careerforge' && q.indexOf('career') !== -1);
      });
      if (direct) {
        appendMsg(direct.name + ' — ' + direct.summary, 'bot', projectActions(direct));
        return;
      }

      if (/hi|hello|hey|yo\b/.test(q)) {
        appendMsg("Hey! I'm Sarthak's portfolio assistant. Ask me about any of the 10 projects, live demos, Android apps, tech stack, education, latest GitHub pushes, or how to get in touch.", 'bot');
        return;
      }

      if (/latest|recent|github|push|repo|update/.test(q)) {
        if (ghRepos && ghRepos.length) {
          const top = ghRepos.slice(0, 4).map(function (r) {
            const d = r.pushed_at ? r.pushed_at.slice(0, 10) : '';
            return r.name + (d ? ' (' + d + ')' : '');
          }).join(', ');
          appendMsg('Most recently updated repos on GitHub: ' + top + '.', 'bot', [
            { label: 'GitHub Profile ↗', href: 'https://github.com/' + ghUser }
          ]);
        } else {
          appendMsg('Most active recent repos: MargSync, AI-Vocabulary (live on Vercel), Syllabus Explainer, KanaPath, and Spatial File Explorer.', 'bot', [
            { label: 'GitHub Profile ↗', href: 'https://github.com/' + ghUser }
          ]);
        }
        return;
      }

      if (/android|kotlin|compose|mobile|phone/.test(q)) {
        appendMsg('Sarthak has built 2 offline-first Kotlin & Jetpack Compose Android apps: KanaPath (JLPT N5 Japanese) and VibeClean (camera roll cleaner).', 'bot', [
          { label: 'Open KanaPath', onClick: function () { window.openPortfolioProjectModal && window.openPortfolioProjectModal('kanapath'); } },
          { label: 'Open VibeClean', onClick: function () { window.openPortfolioProjectModal && window.openPortfolioProjectModal('vibeclean'); } }
        ]);
        return;
      }

      if (/live|demo|website|url|deploy|vercel|netlify/.test(q)) {
        const live = projects.filter(function (p) { return !!p.live; });
        appendMsg(
          live.length + ' projects have live websites: ' + live.map(function (p) { return p.name; }).join(', ') + '.',
          'bot',
          live.map(function (p) { return { label: p.name + ' ↗', href: p.live }; })
        );
        return;
      }

      if (/3d|three|webgl|ai|ml|vision|rppg|embedding/.test(q)) {
        appendMsg('For 3D & AI, check out Spatial File Explorer (3D repo dependency map), Syllabus Explainer (AI roadmaps + Three.js graph), AI-Vocabulary (3D word embeddings), CareerForge, and Chatbot Project.', 'bot', [
          { label: 'Spatial Explorer', onClick: function () { window.openPortfolioProjectModal && window.openPortfolioProjectModal('spatial'); } },
          { label: 'AI-Vocabulary', onClick: function () { window.openPortfolioProjectModal && window.openPortfolioProjectModal('aivocab'); } },
          { label: 'Syllabus Explainer', onClick: function () { window.openPortfolioProjectModal && window.openPortfolioProjectModal('syllabus'); } }
        ]);
        return;
      }

      if (/stack|skill|tech|language|tool|know|use/.test(q)) {
        appendMsg('Core stack: HTML5, CSS3, Tailwind, Vanilla JS, Next.js, Three.js • Kotlin & Jetpack Compose • Node.js, Express, Redis, SQLite • Python, NumPy, PyTorch, OpenCV, rPPG & AI APIs.', 'bot', [
          { label: 'Jump to Stack', href: '#stack', onClick: function () { togglePanel(false); } }
        ]);
        return;
      }

      if (/who|about|sarthak|edu|college|school|newton|study|degree|year|2026|2030/.test(q)) {
        appendMsg("Sarthak Kshirsagar is a B.Tech CS & AI/ML student at Newton School of Technology (2026–2030), based in India. He builds web apps, offline Android apps, and 3D/AI tools end-to-end.", 'bot', [
          { label: 'Academic Section', href: '#academic', onClick: function () { togglePanel(false); } }
        ]);
        return;
      }

      if (/contact|email|hire|intern|reach|mail|connect|collab/.test(q)) {
        appendMsg('Sarthak is open to 2026 internships and collaborations. Email: sarthak.v.k.2275@gmail.com (IST, UTC+5:30).', 'bot', [
          {
            label: 'Copy Email',
            onClick: function () {
              if (navigator.clipboard) navigator.clipboard.writeText('sarthak.v.k.2275@gmail.com').catch(function () {});
              appendMsg('Copied sarthak.v.k.2275@gmail.com to your clipboard!', 'bot');
            }
          },
          { label: 'Contact Form', href: '#connect', onClick: function () { togglePanel(false); } }
        ]);
        return;
      }

      if (/project|work|build|portfolio|all/.test(q)) {
        appendMsg('There are 10 featured projects in the 2-row gallery: ' + projects.map(function (p) { return p.name; }).join(', ') + '. Scroll sideways or ask about any one of them!', 'bot', [
          { label: 'View Projects', href: '#projects', onClick: function () { togglePanel(false); } }
        ]);
        return;
      }

      appendMsg('I can help with Sarthak\'s projects (like KanaPath, Spatial File Explorer, MargSync, AI-Vocabulary), live demos, Android apps, tech stack, latest GitHub updates, or contact info. Try one of the quick chips below!', 'bot');
    }

    function togglePanel(forceOpen) {
      const isOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.hidden;
      panel.hidden = !isOpen;
      launcher.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        syncGitHub();
        if (!greeted) {
          greeted = true;
          appendMsg("Hi! Ask me anything about Sarthak's 10 projects, live demos, Android apps, tech stack, or latest GitHub activity.", 'bot');
        }
        setTimeout(function () { input.focus(); }, 60);
      }
    }

    launcher.addEventListener('click', function () { togglePanel(); });
    if (closeBtn) closeBtn.addEventListener('click', function () { togglePanel(false); });

    if (chipsEl) {
      chipsEl.addEventListener('click', function (e) {
        const chip = e.target.closest('.pchat-chip');
        if (!chip) return;
        const q = chip.getAttribute('data-q');
        appendMsg(q, 'user');
        answer(q);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      appendMsg(val, 'user');
      answer(val);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) togglePanel(false);
    });
  }

  function initWaterCubeTiles() {
    const cubeContainers = document.querySelectorAll('.tile-water-cubes');
    if (!cubeContainers.length) return;

    const cols = 6;
    const rows = 6;

    cubeContainers.forEach(function (container) {
      const frag = document.createDocumentFragment();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cube = document.createElement('span');
          cube.className = 'water-cube';
          cube.dataset.row = String(r);
          cube.dataset.col = String(c);
          cube.style.setProperty('--cube-delay', ((r + c) * 28) + 'ms');
          frag.appendChild(cube);
        }
      }
      container.appendChild(frag);

      const tile = container.closest('.project-square-tile');
      if (!tile) return;

      tile.addEventListener('mouseenter', function (e) {
        const rect = tile.getBoundingClientRect();
        const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
        const originCol = relX * (cols - 1);
        const originRow = relY * (rows - 1);

        container.querySelectorAll('.water-cube').forEach(function (cube) {
          const r = Number(cube.dataset.row);
          const c = Number(cube.dataset.col);
          const dist = Math.hypot(c - originCol, r - originRow);
          cube.style.setProperty('--cube-delay', Math.round(dist * 38) + 'ms');
        });
      });
    });
  }

})();
