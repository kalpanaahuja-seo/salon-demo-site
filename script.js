/**
 * Glow & Co. Salon — Client-side JavaScript
 * Handlers for sticky header, mobile nav drawer, active page detection,
 * scroll reveal animations, category filtering, and booking form.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initActiveNavLink();
  initScrollReveal();
  initCategoryFilter();
  initBookingForm();
});

/* --------------------------------------------------------------------------
   1. Sticky Header Scroll Effect
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   2. Mobile Drawer Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const closeBtn = document.querySelector('.mobile-nav-close');
  const overlay = document.querySelector('.mobile-nav-overlay');

  if (!toggleBtn || !overlay) return;

  const openDrawer = () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeDrawer();
    }
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Link Detection
   -------------------------------------------------------------------------- */
function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  let currentPath = window.location.pathname.split('/').pop();

  if (!currentPath || currentPath === '') {
    currentPath = 'index.html';
  }

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length === 0) return;

  // Check if reduced motion preference is active
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Interactive Category Filter (Services Page)
   -------------------------------------------------------------------------- */
function initCategoryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-item');

  if (filterBtns.length === 0 || serviceCards.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active filter button
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Booking / Contact Form Handler
   -------------------------------------------------------------------------- */
function initBookingForm() {
  const bookingForm = document.getElementById('bookingForm');
  const formFeedback = document.getElementById('formFeedback');

  if (!bookingForm) return;

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullName')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const service = document.getElementById('serviceSelect')?.value;
    const date = document.getElementById('appointmentDate')?.value;
    const notes = document.getElementById('notes')?.value.trim();

    if (!name || !phone || !service || !date) {
      showFeedback('Please fill out all required fields marked with *.', 'error');
      return;
    }

    // Success response UI
    showFeedback(`Thank you, ${name}! Your booking request for ${service} on ${date} has been submitted. Our team will call ${phone} to confirm your slot within 2 hours.`, 'success');
    
    // Clear form
    bookingForm.reset();
  });

  function showFeedback(message, type) {
    if (!formFeedback) return;
    formFeedback.style.display = 'block';
    formFeedback.textContent = message;

    if (type === 'error') {
      formFeedback.style.backgroundColor = '#FFEBEE';
      formFeedback.style.color = '#C62828';
      formFeedback.style.border = '1px solid #EF9A9A';
    } else {
      formFeedback.style.backgroundColor = '#E8F5E9';
      formFeedback.style.color = '#2E7D32';
      formFeedback.style.border = '1px solid #A5D6A7';
    }

    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
