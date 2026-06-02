/* =====================================================
   Blooming & Flourishing Florals — Shared JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== Navigation: scroll shadow =====
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ===== Mobile hamburger toggle =====
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
      }
    });
  }

  // ===== Active nav link (match by filename) =====
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== Scroll animations (Intersection Observer) =====
  const animatedEls = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');
  if (animatedEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(el => observer.observe(el));
  }

  // ===== FAQ Accordion =====
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all open items
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      // Toggle clicked item
      if (!isOpen) item.classList.add('open');
    });
  });

  // ===== Gallery Filter =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        galleryItems.forEach(item => {
          if (cat === 'all' || item.dataset.category === cat) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // ===== Contact form: show/hide wedding fields =====
  const eventTypeSelect = document.getElementById('eventType');
  const weddingFields   = document.getElementById('weddingFields');
  if (eventTypeSelect && weddingFields) {
    const toggle = () => {
      weddingFields.style.display =
        eventTypeSelect.value === 'Wedding' ? 'block' : 'none';
    };
    eventTypeSelect.addEventListener('change', toggle);
    toggle(); // init
  }

  // ===== Contact form submission (prevent default, show thank-you) =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const thankyou = document.getElementById('formThankyou');
      if (thankyou) {
        contactForm.style.display = 'none';
        thankyou.style.display = 'block';
        thankyou.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

});
