/**
 * Ospira Contact Form Logic & Accessible Interaction Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('ospira-contact-form');
  const successPanel = document.getElementById('contact-form-success');
  const resetBtn = document.getElementById('contact-reset-btn');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form || !successPanel) return;

  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    hotel: document.getElementById('contact-hotel'),
    role: document.getElementById('contact-role'),
    topic: document.getElementById('contact-topic'),
    message: document.getElementById('contact-message')
  };

  // Helper to validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Clear error state on interaction
  Object.values(fields).forEach(input => {
    if (!input) return;
    const group = input.closest('.contact-field-group');
    ['input', 'change'].forEach(evt => {
      input.addEventListener(evt, () => {
        if (group && group.classList.contains('has-error')) {
          group.classList.remove('has-error');
          input.removeAttribute('aria-invalid');
        }
      });
    });
  });

  // Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasErrors = false;
    let firstErrorField = null;

    // Validate Name
    if (!fields.name.value.trim()) {
      showError(fields.name);
      hasErrors = true;
      if (!firstErrorField) firstErrorField = fields.name;
    }

    // Validate Email
    if (!fields.email.value.trim() || !isValidEmail(fields.email.value.trim())) {
      showError(fields.email);
      hasErrors = true;
      if (!firstErrorField) firstErrorField = fields.email;
    }

    // Validate Hotel Name
    if (!fields.hotel.value.trim()) {
      showError(fields.hotel);
      hasErrors = true;
      if (!firstErrorField) firstErrorField = fields.hotel;
    }

    // Validate Role
    if (!fields.role.value) {
      showError(fields.role);
      hasErrors = true;
      if (!firstErrorField) firstErrorField = fields.role;
    }

    // Validate Topic
    if (!fields.topic.value) {
      showError(fields.topic);
      hasErrors = true;
      if (!firstErrorField) firstErrorField = fields.topic;
    }

    if (hasErrors) {
      if (firstErrorField) {
        firstErrorField.focus();
      }
      return;
    }

    // Submission animation state
    if (submitBtn) {
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>SENDING INQUIRY...</span>';

      setTimeout(() => {
        // Populate dynamic success values
        const nameVal = fields.name.value.trim();
        const hotelVal = fields.hotel.value.trim();
        const successName = document.getElementById('contact-success-name');
        const successHotel = document.getElementById('contact-success-hotel');

        if (successName) successName.textContent = nameVal;
        if (successHotel) successHotel.textContent = hotelVal;

        // Transition from form to success panel
        form.style.display = 'none';
        successPanel.classList.add('active');

        // Scroll smoothly to top of card if needed
        const card = document.querySelector('.contact-card');
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 550);
    }
  });

  function showError(input) {
    if (!input) return;
    const group = input.closest('.contact-field-group');
    if (group) {
      group.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
    }
  }

  // Reset Button Handler
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      Object.values(fields).forEach(input => {
        if (!input) return;
        const group = input.closest('.contact-field-group');
        if (group) {
          group.classList.remove('has-error');
          input.removeAttribute('aria-invalid');
        }
      });
      successPanel.classList.remove('active');
      form.style.display = 'flex';
      fields.name.focus();
    });
  }
});
