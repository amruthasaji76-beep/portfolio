/* ==========================================================================
   AMRUTHA SAJI — DEVELOPER PORTFOLIO SCRIPT
   Pure Vanilla JavaScript | Zero libraries or frameworks
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. DARK & LIGHT MODE TOGGLE (persisted in localStorage)
  // ------------------------------------------------------------------------
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  function updateThemeLabel(theme) {
    if (!themeToggle) return;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    themeToggle.setAttribute('title', `Switch to ${nextTheme} mode`);
  }

  if (themeToggle) {
    updateThemeLabel(root.getAttribute('data-theme') || 'light');

    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      updateThemeLabel(next);

      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (err) {
        /* Ignore storage errors in restricted browsing modes */
      }
    });
  }

  // ------------------------------------------------------------------------
  // 2. RESPONSIVE HAMBURGER MENU
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!menuToggle || !navLinksContainer) return;
    menuToggle.classList.toggle('open', isOpen);
    navLinksContainer.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = navLinksContainer.classList.contains('open');
      setMenuOpen(!isCurrentlyOpen);
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu when clicking outside on mobile
    document.addEventListener('click', (event) => {
      const clickedInsideNav = navLinksContainer.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);
      if (!clickedInsideNav && !clickedToggle) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });

    // Reset menu when resizing to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 3. STICKY HEADER STATE, SCROLL PROGRESS BAR & BACK-TO-TOP BUTTON
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 12);
    }

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 420);
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------------
  // 4. ACTIVE NAVIGATION HIGHLIGHTING (scroll spy via IntersectionObserver)
  // ------------------------------------------------------------------------
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('active', target === `#${sectionId}`);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // 5. SCROLL REVEAL ANIMATIONS
  // ------------------------------------------------------------------------
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // ------------------------------------------------------------------------
  // 6. SKILLS FILTER TABS
  // ------------------------------------------------------------------------
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;
        card.classList.toggle('is-hidden', !shouldShow);

        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 7. TOAST HELPER (used by Copy Email & placeholder links)
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  // Handle placeholder links gracefully so there are zero broken 404 clicks.
  // Once you add your real URLs in index.html, remove data-placeholder="true".
  const placeholderLinks = Array.from(document.querySelectorAll('[data-placeholder="true"]'));

  placeholderLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = link.getAttribute('data-placeholder-label') || 'link';
      showToast(`Placeholder ${label} — update this URL in index.html.`);
    });
  });

  // ------------------------------------------------------------------------
  // 8. COPY EMAIL BUTTON
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          // Fallback for older browsers / file:// origins
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        showToast(`Copied "${email}" to clipboard.`);

        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 1800);
      } catch (err) {
        showToast('Please copy the email address manually.');
      }
    });
  }

  // ------------------------------------------------------------------------
  // 9. STATIC CONTACT FORM VALIDATION (No backend submission)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const nameError = document.getElementById('error-name');
    const emailError = document.getElementById('error-email');
    const messageError = document.getElementById('error-message');

    function setFieldError(input, errorEl, message) {
      if (!input || !errorEl) return;
      input.classList.toggle('invalid', Boolean(message));
      errorEl.textContent = message;
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Clear inline errors as user types
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [messageInput, messageError],
    ].forEach(([input, errorEl]) => {
      if (input && errorEl) {
        input.addEventListener('input', () => setFieldError(input, errorEl, ''));
      }
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let isValid = true;
      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      if (!nameVal) {
        setFieldError(nameInput, nameError, 'Please enter your name.');
        isValid = false;
      } else {
        setFieldError(nameInput, nameError, '');
      }

      if (!emailVal || !isValidEmail(emailVal)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError(emailInput, emailError, '');
      }

      if (messageVal.length < 10) {
        setFieldError(
          messageInput,
          messageError,
          'Please write a message of at least 10 characters.'
        );
        isValid = false;
      } else {
        setFieldError(messageInput, messageError, '');
      }

      if (!isValid) {
        if (formStatus) formStatus.hidden = true;
        return;
      }

      if (formStatus) {
        formStatus.textContent = `Thanks, ${nameVal}! Your message was validated locally (this is a static demo form with no backend connected).`;
        formStatus.hidden = false;
      }

      contactForm.reset();
      showToast('Message validated — static demo form only.');
    });
  }

  // ------------------------------------------------------------------------
  // 10. DYNAMIC COPYRIGHT YEAR
  // ------------------------------------------------------------------------
  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
});
