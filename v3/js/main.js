// =============================================
// HEADER SCROLL EFFECT
// =============================================
const header = document.getElementById('header');
const hero   = document.getElementById('hero');

function updateHeader() {
  const threshold = hero ? hero.offsetHeight - 80 : 60;
  if (window.scrollY > threshold) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// =============================================
// SERVICES CAROUSEL DOTS
// =============================================
const servicesCarousel = document.getElementById('servicesCarousel');
const servicesDots = document.querySelectorAll('.services__dot');
if (servicesCarousel && servicesDots.length) {
  servicesCarousel.addEventListener('scroll', () => {
    const card = servicesCarousel.querySelector('.services__card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 24;
    const index = Math.min(Math.round(servicesCarousel.scrollLeft / cardWidth), servicesDots.length - 1);
    servicesDots.forEach((dot, i) => dot.classList.toggle('services__dot--active', i === index));
  }, { passive: true });
}

// =============================================
// REVIEWS CAROUSEL DOTS
// =============================================
const reviewsCarousel = document.getElementById('reviewsCarousel');
const reviewsDots = document.querySelectorAll('.reviews__dot');
if (reviewsCarousel && reviewsDots.length) {
  reviewsCarousel.addEventListener('scroll', () => {
    const card = reviewsCarousel.querySelector('.reviews__card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 16;
    const index = Math.min(Math.round(reviewsCarousel.scrollLeft / cardWidth), reviewsDots.length - 1);
    reviewsDots.forEach((dot, i) => dot.classList.toggle('reviews__dot--active', i === index));
  }, { passive: true });
}

// =============================================
// CONTACT FORM
// =============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalBtnText = btn.innerHTML;

  const formFields = {
    name:    contactForm.querySelector('#fName'),
    email:   contactForm.querySelector('#fEmail'),
    phone:   contactForm.querySelector('#fPhone'),
    service: contactForm.querySelector('#fService'),
    gdpr:    contactForm.querySelector('#fGdpr'),
  };

  const validators = {
    name:  (v) => v.length >= 2 && v.length <= 100,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254,
    phone: (v) => !v || /^[\d\s\-+()]{9,15}$/.test(v.replace(/\s/g, '')),
  };

  const errorMessages = {
    fName:  'Kérjük, adjon meg érvényes nevet (2–100 karakter)',
    fEmail: 'Kérjük, adjon meg érvényes e-mail címet',
    fPhone: 'Kérjük, adjon meg érvényes telefonszámot',
  };

  function setFieldStatus(field, isValid) {
    if (!field) return;
    field.classList.toggle('valid',   isValid);
    field.classList.toggle('invalid', !isValid);
    let err = field.parentElement.querySelector('.field-error');
    if (!isValid && !err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'color:#e31c25;font-size:.82rem;margin-top:.25rem;display:block;';
      field.parentElement.appendChild(err);
    }
    if (err) err.textContent = isValid ? '' : (errorMessages[field.id] || '');
  }

  // Real-time validation
  Object.keys(validators).forEach(key => {
    const field = formFields[key];
    if (!field) return;
    field.addEventListener('blur',  () => setFieldStatus(field, validators[key](field.value.trim())));
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid'))
        setFieldStatus(field, validators[key](field.value.trim()));
    });
  });

  // Hungarian phone auto-format
  if (formFields.phone) {
    formFields.phone.addEventListener('input', (e) => {
      let v = e.target.value.replace(/[^\d\s\-+]/g, '');
      if (v.startsWith('+36') && v.length > 3) {
        const rest = v.substring(3).replace(/\s/g, '');
        const parts = [rest.slice(0, 2)];
        if (rest.length > 2) parts.push(rest.slice(2, 5));
        if (rest.length > 5) parts.push(rest.slice(5, 9));
        v = '+36 ' + parts.join(' ');
      }
      e.target.value = v;
    });
  }

  // Submit
  contactForm.addEventListener('submit', (e) => {
    let valid = true;
    Object.keys(validators).forEach(key => {
      const field = formFields[key];
      if (!field) return;
      const ok = validators[key](field.value.trim());
      setFieldStatus(field, ok);
      if (!ok) valid = false;
    });
    if (!formFields.gdpr.checked) {
      valid = false;
      formFields.gdpr.closest('.contact__check').style.color = '#e31c25';
    } else {
      formFields.gdpr.closest('.contact__check').style.color = '';
    }
    if (!valid) {
      e.preventDefault();
      contactForm.classList.add('shake');
      setTimeout(() => contactForm.classList.remove('shake'), 500);
      return;
    }
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Küldés...';
    btn.style.opacity = '0.8';
  });

  // URL status handling
  const urlParams = new URLSearchParams(window.location.search);
  const status = urlParams.get('status');

  if (status === 'success') {
    showNotification('Siker! Hamarosan felvesszük Önnel a kapcsolatot.', 'success');
    btn.innerHTML = '✓ Elküldve!';
    btn.style.background = '#1b5e20';
    contactForm.reset();
    setTimeout(() => {
      window.history.replaceState({}, document.title, window.location.pathname + '#contact');
      resetButton();
    }, 5000);
  } else if (status === 'error') {
    showNotification('Hiba történt! Kérjük, ellenőrizze az adatokat.', 'error');
    btn.innerHTML = '✕ Hiba történt';
    btn.style.background = '#b71c1c';
    setTimeout(() => {
      window.history.replaceState({}, document.title, window.location.pathname + '#contact');
      resetButton();
    }, 5000);
  } else if (status === 'ratelimit') {
    showNotification('Túl sok kísérlet! Kérjük, várjon egy órát.', 'error');
    btn.disabled = true;
    btn.textContent = 'Túl sok kísérlet';
    setTimeout(() => {
      window.history.replaceState({}, document.title, window.location.pathname + '#contact');
      resetButton();
    }, 5000);
  }

  function resetButton() {
    btn.disabled = false;
    btn.innerHTML = originalBtnText;
    btn.style.background = '';
    btn.style.opacity = '';
  }

  function showNotification(message, type) {
    const existing = document.querySelector('.form-notification');
    if (existing) existing.remove();
    const n = document.createElement('div');
    n.className = `form-notification form-notification--${type}`;
    n.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span><span>${message}</span>`;
    Object.assign(n.style, {
      position: 'fixed', top: '20px', right: '20px',
      padding: '1rem 1.5rem',
      background: type === 'success' ? '#1b5e20' : '#b71c1c',
      color: '#fff',
      borderRadius: '10px',
      zIndex: '10000',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      animation: 'slideInRight 0.35s ease',
    });
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 5000);
  }
}

// =============================================
// SMOOTH SCROLL
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// =============================================
// SCROLL RESTORE
// =============================================
window.addEventListener('load', () => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!window.location.hash) window.scrollTo(0, 0);
});

// =============================================
// BROKEN IMAGE FALLBACK
// =============================================
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function () {
    this.style.display = 'none';
    const p = this.parentElement;
    if (p) { p.style.background = '#1a1a1a'; p.style.minHeight = '100px'; }
  });
});

// =============================================
// INTERSECTION OBSERVER FADE-IN
// =============================================
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { root: null, rootMargin: '0px', threshold: 0.08 });

document.querySelectorAll('.pain__card, .services__card, .reviews__card, .proc-col').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  fadeObserver.observe(el);
});
