/**
 * form.js — Contact form client-side validation, Formspree fetch submission,
 * aria-live status messages, and mailto fallback.
 */
(function () {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const submitBtn = form.querySelector('[data-submit-btn]');
  const statusBox = form.querySelector('[data-form-status]');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const fields = {
    name: {
      input: form.querySelector('#contact-name'),
      error: form.querySelector('#error-name'),
      validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
    },
    email: {
      input: form.querySelector('#contact-email'),
      error: form.querySelector('#error-email'),
      validate: (val) => (emailRegex.test(val.trim()) ? '' : 'Please enter a valid email address.')
    },
    subject: {
      input: form.querySelector('#contact-subject'),
      error: form.querySelector('#error-subject'),
      validate: (val) => (val.trim().length >= 3 ? '' : 'Please add a short subject (at least 3 characters).')
    },
    message: {
      input: form.querySelector('#contact-message'),
      error: form.querySelector('#error-message'),
      validate: (val) => (val.trim().length >= 15 ? '' : 'Please write at least 15 characters in your message.')
    }
  };

  function setFieldError(field, message) {
    if (!field.input || !field.error) return;
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.input.removeAttribute('aria-invalid');
    }
  }

  function clearStatus() {
    if (!statusBox) return;
    statusBox.textContent = '';
    statusBox.className = 'form-status';
  }

  function showStatus(type, message, mailtoUrl) {
    if (!statusBox) return;
    statusBox.className = `form-status is-visible form-status--${type}`;
    statusBox.textContent = message;

    if (mailtoUrl) {
      const space = document.createTextNode(' ');
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.textContent = 'Open your email client instead';
      link.style.textDecoration = 'underline';
      link.style.fontWeight = '600';
      statusBox.appendChild(space);
      statusBox.appendChild(link);
    }
  }

  function buildMailtoFallback() {
    const fallbackEmail = form.getAttribute('data-fallback-email') || 'divyansh@example.com';
    const name = fields.name.input ? fields.name.input.value.trim() : '';
    const email = fields.email.input ? fields.email.input.value.trim() : '';
    const subject = fields.subject.input ? fields.subject.input.value.trim() : 'Portfolio Inquiry';
    const message = fields.message.input ? fields.message.input.value.trim() : '';

    const body = `Hi Divyansh,\n\n${message}\n\nFrom: ${name} (${email})`;
    return `mailto:${encodeURIComponent(fallbackEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  // Live validation after initial blur
  Object.values(fields).forEach((field) => {
    if (!field.input) return;
    field.input.addEventListener('blur', () => {
      setFieldError(field, field.validate(field.input.value));
    });
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        setFieldError(field, field.validate(field.input.value));
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    let firstInvalid = null;
    Object.values(fields).forEach((field) => {
      if (!field.input) return;
      const err = field.validate(field.input.value);
      setFieldError(field, err);
      if (err && !firstInvalid) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showStatus('error', 'Please fix the highlighted fields before sending.');
      return;
    }

    const action = form.getAttribute('action') || '';
    const mailtoUrl = buildMailtoFallback();

    // If Formspree endpoint still uses placeholder ID, guide user gracefully with mailto fallback
    if (!action || action.includes('YOUR_ID')) {
      showStatus(
        'error',
        'Formspree endpoint is not configured yet (replace YOUR_ID in contact.html).',
        mailtoUrl
      );
      return;
    }

    const originalText = submitBtn ? submitBtn.textContent : 'Send message';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const response = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        form.reset();
        Object.values(fields).forEach((field) => setFieldError(field, ''));
        showStatus('success', 'Thank you for reaching out. Your message has been sent successfully.');
      } else {
        showStatus(
          'error',
          'Could not submit the form right now. Please try again later.',
          mailtoUrl
        );
      }
    } catch (_err) {
      showStatus(
        'error',
        'Network error while sending your message.',
        mailtoUrl
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
})();
