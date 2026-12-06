/**
 * Ospira Operational Audit Form Handler
 * High-trust executive consultation request processing.
 * Accessibility: inline validation errors, aria-invalid, aria-describedby.
 * Strictly zero dashes.
 */

document.addEventListener('DOMContentLoaded', () => {
  const auditForm = document.getElementById('audit-request-form');
  const formSuccess = document.getElementById('audit-form-success');
  const formCard = document.getElementById('audit-form-card');

  if (!auditForm || !formSuccess) return;

  const nameInput = document.getElementById('audit-name');
  const emailInput = document.getElementById('audit-email');
  const phoneInput = document.getElementById('audit-phone');

  // Helper: show an inline error below a field
  function setError(input, message) {
    if (!input) return;
    let errorEl = document.getElementById(input.id + '-error');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.id = input.id + '-error';
      errorEl.className = 'audit-field-error';
      errorEl.setAttribute('role', 'alert');
      input.parentNode.appendChild(errorEl);
    }
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorEl.id);
    input.classList.add('audit-input-error');
  }

  // Helper: clear inline error from a field
  function clearError(input) {
    if (!input) return;
    const errorEl = document.getElementById(input.id + '-error');
    if (errorEl) errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    input.classList.remove('audit-input-error');
  }

  // Clear errors on input so the form feels responsive
  [nameInput, emailInput, phoneInput].forEach((el) => {
    if (el) el.addEventListener('input', () => clearError(el));
  });

  auditForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const emailVal = emailInput ? emailInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';

    let hasError = false;

    if (!nameVal) {
      setError(nameInput, 'Please enter your full name.');
      hasError = true;
    } else {
      clearError(nameInput);
    }

    if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
      setError(emailInput, 'Please enter a valid work email address.');
      hasError = true;
    } else {
      clearError(emailInput);
    }

    if (!phoneVal) {
      setError(phoneInput, 'Please enter your phone or WhatsApp number.');
      hasError = true;
    } else {
      clearError(phoneInput);
    }

    if (hasError) {
      // Focus first invalid field
      const firstInvalid = auditForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // All valid: show executive confirmation panel
    auditForm.style.display = 'none';
    formSuccess.style.display = 'block';
    formSuccess.removeAttribute('hidden');

    const userNameEl = document.getElementById('success-user-name');
    if (userNameEl) userNameEl.textContent = nameVal;

    const userEmailEl = document.getElementById('success-user-email');
    if (userEmailEl) userEmailEl.textContent = emailVal;

    // Move focus to success panel for screen readers
    formSuccess.setAttribute('tabindex', '-1');
    formSuccess.focus();

    // Smooth scroll to confirmation
    if (formCard) {
      formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});
