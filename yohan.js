(() => {
  'use strict';

  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarMenu = document.getElementById('navbar-menu');
  const navbarLinks = Array.from(document.querySelectorAll('.navbar-link'));

  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const submitButton = document.getElementById('btn-submit');
  const formFeedback = document.getElementById('form-feedback');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setMenuState = (forceOpen) => {
    if (!navbarToggle || !navbarMenu) return;

    const shouldOpen =
      typeof forceOpen === 'boolean'
        ? forceOpen
        : !navbarMenu.classList.contains('is-open');

    navbarToggle.classList.toggle('is-active', shouldOpen);
    navbarMenu.classList.toggle('is-open', shouldOpen);
    navbarToggle.setAttribute('aria-expanded', String(shouldOpen));
  };

  if (navbarToggle && navbarMenu) {
    navbarToggle.setAttribute('aria-expanded', 'false');

    navbarToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenuState();
    });

    navbarLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarMenu.classList.contains('is-open')) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!navbarMenu.classList.contains('is-open')) return;
      const target = event.target;
      if (!(target instanceof Node)) return;

      if (!navbarMenu.contains(target) && !navbarToggle.contains(target)) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navbarMenu.classList.contains('is-open')) {
        setMenuState(false);
        navbarToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navbarMenu.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  const showFeedback = (type, message) => {
    if (!formFeedback) return;

    formFeedback.textContent = message;
    formFeedback.classList.remove('is-success', 'is-error');
    formFeedback.classList.add(
      'is-visible',
      type === 'success' ? 'is-success' : 'is-error'
    );
  };

  const resetFeedback = () => {
    if (!formFeedback) return;

    formFeedback.textContent = '';
    formFeedback.classList.remove('is-visible', 'is-success', 'is-error');
  };

  const validateContactForm = () => {
    const nama = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const pesan = messageInput ? messageInput.value.trim() : '';

    if (nama.length < 2) {
      return {
        valid: false,
        message: 'Nama minimal terdiri dari 2 karakter.',
        focusEl: nameInput ?? undefined,
      };
    }

    if (!EMAIL_REGEX.test(email)) {
      return {
        valid: false,
        message: 'Masukkan alamat email yang valid (contoh: nama@domain.com).',
        focusEl: emailInput ?? undefined,
      };
    }

    if (pesan.length < 5) {
      return {
        valid: false,
        message: 'Pesan minimal terdiri dari 5 karakter.',
        focusEl: messageInput ?? undefined,
      };
    }

    return { valid: true, message: '' };
  };

  if (contactForm) {
    [nameInput, emailInput, messageInput].forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => {
        if (formFeedback && formFeedback.classList.contains('is-error')) {
          resetFeedback();
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const check = validateContactForm();
      if (!check.valid) {
        showFeedback('error', check.message);
        if (check.focusEl) {
          check.focusEl.focus();
        }
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
      }

      showFeedback(
        'success',
        'Pesan berhasil divalidasi dan siap dikirim. Terima kasih!'
      );
      contactForm.reset();

      if (submitButton) {
        submitButton.disabled = false;
      }
    });
  }
})();