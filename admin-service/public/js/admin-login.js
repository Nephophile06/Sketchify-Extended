'use strict';

(function () {
  const form = document.querySelector('[data-login-form]');
  const emailInput = document.getElementById('admin-email');
  const passwordInput = document.getElementById('admin-password');
  const rememberInput = document.getElementById('admin-remember');
  const toggleBtn = document.querySelector('[data-toggle-password]');
  const capsHint = document.querySelector('[data-caps-hint]');
  const noticeEl = document.querySelector('[data-notice]');
  const errorEl = document.querySelector('[data-form-error]');
  const submitBtn = document.querySelector('[data-submit-btn]');
  const submitLabel = document.querySelector('[data-submit-label]');

  // 1. Contextual notice when bounced from a direct URL or after sign-out
  function showContextualNotice() {
    if (!noticeEl) return;
    const params = new URLSearchParams(window.location.search);
    const reason = params.get('reason');
    if (!reason) return;

    const messages = {
      restricted: {
        text: 'Direct URL access is closed. Please sign in with your studio credentials to enter.',
        calm: false,
      },
      expired: {
        text: 'Your previous admin session timed out. Please sign in again.',
        calm: false,
      },
      signed_out: {
        text: 'You have signed out cleanly and your session is closed.',
        calm: true,
      },
    };

    const entry = messages[reason];
    if (!entry) return;

    noticeEl.textContent = entry.text;
    noticeEl.classList.toggle('is-calm', entry.calm);
    noticeEl.hidden = false;

    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  // 2. Password visibility toggle
  if (toggleBtn && passwordInput) {
    const eyeOpen = toggleBtn.querySelector('.icon-eye-open');
    const eyeOff = toggleBtn.querySelector('.icon-eye-off');
    toggleBtn.addEventListener('click', () => {
      const showing = passwordInput.type === 'text';
      passwordInput.type = showing ? 'password' : 'text';
      toggleBtn.setAttribute('aria-pressed', String(!showing));
      toggleBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      if (eyeOpen && eyeOff) {
        eyeOpen.hidden = !showing;
        eyeOff.hidden = showing;
      }
      passwordInput.focus();
    });
  }

  // 3. Thoughtful Caps Lock hint
  if (passwordInput && capsHint) {
    const updateCaps = (event) => {
      if (typeof event.getModifierState === 'function') {
        capsHint.hidden = !event.getModifierState('CapsLock');
      }
    };
    passwordInput.addEventListener('keydown', updateCaps);
    passwordInput.addEventListener('keyup', updateCaps);
    passwordInput.addEventListener('blur', () => {
      capsHint.hidden = true;
    });
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  function setLoading(loading) {
    if (!submitBtn || !submitLabel) return;
    submitBtn.disabled = loading;
    submitLabel.textContent = loading ? 'Verifying…' : 'Enter studio';
  }

  // 4. Submit credentials to the Admin Auth Microservice
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearError();

      const email = emailInput ? emailInput.value.trim() : '';
      const password = passwordInput ? passwordInput.value : '';
      const remember = Boolean(rememberInput && rememberInput.checked);

      if (!email || !password) {
        showError('Please enter both your admin email and password.');
        (email ? passwordInput : emailInput)?.focus();
        return;
      }

      setLoading(true);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ email, password, remember }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          showError(data.message || 'Sign-in could not be verified. Please try again.');
          setLoading(false);
          passwordInput?.focus();
          passwordInput?.select();
          return;
        }

        window.location.replace(data.redirect || '/portal');
      } catch (_) {
        showError('Could not reach the studio service right now. Please try again.');
        setLoading(false);
      }
    });
  }

  showContextualNotice();
})();
