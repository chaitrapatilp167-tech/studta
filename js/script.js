// =========================================================
// MERIDIAN OVERSEAS EDUCATION — shared behaviour
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- mobile nav toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.setAttribute('aria-expanded', String(links.classList.contains('open')));
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('menu-open', isOpen);
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        toggle.focus();
      }
    });
  }

  /* ---- highlight current nav link ---- */
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === here || (here === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---- scroll reveal animation (alternating left, right, bottom entry) ---- */
  const revealElements = document.querySelectorAll(
    'section, .grid-3 > *, .dash-grid-4 > *, .card, .dash-box, .training-banner, .role-view-content > div, .scroll-reveal, .reveal-left, .reveal-right, .reveal-up'
  );

  revealElements.forEach((el, index) => {
    if (!el.classList.contains('reveal-left') && !el.classList.contains('reveal-right') && !el.classList.contains('reveal-up') && !el.classList.contains('scroll-reveal')) {
      if (index % 3 === 0) {
        el.classList.add('reveal-left');
      } else if (index % 3 === 1) {
        el.classList.add('reveal-right');
      } else {
        el.classList.add('reveal-up');
      }
    }
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.scroll-reveal, .reveal-left, .reveal-right, .reveal-up, .reveal, .reveal-stagger').forEach(el => io.observe(el));

  /* ---- back to top ---- */
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('show', window.scrollY > 500);
    });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---- generic filter tabs (destinations / services pages) ---- */
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = group.querySelectorAll('.filter-btn');
    const targetSelector = group.dataset.filterGroup;
    const items = document.querySelectorAll(targetSelector);
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        items.forEach(item => {
          const show = cat === 'all' || item.dataset.category === cat;
          item.classList.toggle('hide', !show);
        });
      });
    });
  });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    q && q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---- Global Strict Form Validation Engine ---- */
  function showError(input, msg) {
    let err = input.parentElement.querySelector('.field-error-msg');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error-msg';
      err.style.color = '#E11D48';
      err.style.fontSize = '11.5px';
      err.style.fontWeight = '600';
      err.style.display = 'block';
      err.style.marginTop = '4px';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
    input.style.borderColor = '#E11D48';
  }

  function clearError(input) {
    const err = input.parentElement.querySelector('.field-error-msg');
    if (err) err.remove();
    input.style.borderColor = 'var(--line)';
  }

  // Real-time input keypress restrictions & formatting
  document.querySelectorAll('form').forEach(form => {
    // 1. Name input validation (Alphabetic characters only)
    form.querySelectorAll('input[type="text"]:not([id*="course"]):not([id*="subject"]), input[data-validate-name]').forEach(input => {
      input.addEventListener('input', () => {
        const cleaned = input.value.replace(/[^a-zA-Z\s]/g, '');
        if (input.value !== cleaned) {
          input.value = cleaned;
          showError(input, 'Only alphabetic characters allowed (letters and spaces).');
        } else {
          clearError(input);
        }
      });
    });

    // 2. Phone number input validation (Numeric values only, max 10 digits)
    form.querySelectorAll('input[type="tel"], input[id*="phone"]').forEach(input => {
      input.addEventListener('input', () => {
        let cleaned = input.value.replace(/\D/g, '');
        if (cleaned.length > 10) cleaned = cleaned.slice(0, 10);
        if (input.value !== cleaned) input.value = cleaned;

        if (cleaned.length > 0 && cleaned.length < 10) {
          showError(input, 'Phone number must be exactly 10 numeric digits.');
        } else {
          clearError(input);
        }
      });
    });
  });

  // Strict Submit Validation Handler
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      let isValid = true;
      
      // Validate Name fields
      form.querySelectorAll('input[type="text"][required]:not([id*="course"]):not([id*="subject"]), input[data-validate-name]').forEach(input => {
        const val = input.value.trim();
        if (!val) {
          showError(input, 'Please enter your name.');
          isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(val)) {
          showError(input, 'Only alphabetic characters allowed.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      // Validate Phone / Number fields
      form.querySelectorAll('input[type="tel"][required]').forEach(input => {
        const val = input.value.trim();
        if (!val) {
          showError(input, 'Please enter your phone number.');
          isValid = false;
        } else if (!/^\d{10}$/.test(val)) {
          showError(input, 'The Number field should accept only numeric values and should not allow more than 10 digits.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      // Validate Email fields (Rejects john@.com format)
      form.querySelectorAll('input[type="email"][required]').forEach(input => {
        const val = input.value.trim();
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!val) {
          showError(input, 'Please enter your email address.');
          isValid = false;
        } else if (!emailPattern.test(val) || val.includes('@.')) {
          showError(input, 'Please enter a valid email address.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      // Validate Password fields (Min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char)
      form.querySelectorAll('input[type="password"][required]').forEach(input => {
        const val = input.value;
        const passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
        if (!val) {
          showError(input, 'Please enter your password.');
          isValid = false;
        } else if (!passPattern.test(val)) {
          showError(input, 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number & 1 special character.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      // Generic Required Fields
      form.querySelectorAll('textarea[required], select[required]').forEach(input => {
        if (!input.value.trim()) {
          showError(input, 'This field is required.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      if (!isValid) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Handle successful submission
      e.preventDefault();
      const success = form.parentElement.querySelector('.form-success');
      if (success) {
        success.style.display = 'block';
        success.classList.add('show');
      }
      form.reset();

      // If submitted from book.html (Book Free Counselling), redirect to login.html
      if (window.location.pathname.includes('book.html')) {
        setTimeout(function() {
          window.location.href = 'login.html';
        }, 1200);
      }
    });
  });

});
