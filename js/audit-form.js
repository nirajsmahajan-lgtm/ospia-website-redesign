/**
 * Ospira Shared Audit Form Component & Frontend Configuration
 * Single source of truth rendered identically on Homepage (#audit) and Contact (/contact.html).
 * Handles shared field structure, validation rules, error states, and submission confirmation.
 * Ready for future backend endpoint integration via submitEndpoint or ospira:auditSubmitted hook.
 */

export const AUDIT_FORM_CONFIG = {
  formId: 'audit-request-form',
  successId: 'audit-form-success',
  title: 'Book a 30-min Audit',
  subtitle: 'Confidential diagnostic \u00B7 Confirmed within 1 business day',
  submitLabel: 'Book a 30-min Audit \u2192',
  reassurance: 'Confidential \u00B7 Read-only access \u00B7 We reply within one business day',
  successEyebrow: 'Request Confirmed',
  roleOptions: [
    { value: 'owner', label: 'Hotel Owner / Asset Manager' },
    { value: 'gm', label: 'General Manager' },
    { value: 'commercial', label: 'Commercial / Revenue' },
    { value: 'operations', label: 'Operations / Banquets' },
    { value: 'corporate', label: 'Corporate Leadership' },
    { value: 'other', label: 'Other' }
  ],
  topicOptions: [
    { value: 'See what Ospira would find', label: 'See what Ospira would find' },
    { value: 'Hotel Marketing', label: 'Hotel Marketing' },
    { value: 'Revenue & commercial', label: 'Revenue & commercial' },
    { value: 'Operations', label: 'Operations' },
    { value: 'Banquets', label: 'Banquets' },
    { value: 'Ways to Work (Platform / Partner / Complete)', label: 'Ways to Work (Platform / Partner / Complete)' },
    { value: 'Something else', label: 'Something else' }
  ]
};

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildOptionsMarkup(placeholder, options) {
  const placeholderOpt = `<option value="" disabled selected>${escapeAttr(placeholder)}</option>`;
  const items = options
    .map((opt) => `<option value="${escapeAttr(opt.value)}">${escapeAttr(opt.label)}</option>`)
    .join('\n                      ');
  return `${placeholderOpt}\n                      ${items}`;
}

export function renderAuditFormMarkup(config = AUDIT_FORM_CONFIG) {
  return `
              <div class="final-cta-card-header">
                <h3 class="final-cta-card-title">${escapeAttr(config.title)}</h3>
                <p class="final-cta-card-subtitle">${escapeAttr(config.subtitle)}</p>
              </div>

              <form id="${escapeAttr(config.formId)}" class="final-cta-form" novalidate>
                <div class="form-group">
                  <label class="form-label" for="audit-name">Full Name</label>
                  <input type="text" id="audit-name" name="name" class="input-field" placeholder="e.g. Vikram Singhania" autocomplete="name" required>
                </div>

                <div class="final-cta-fields-row two-cols">
                  <div class="form-group">
                    <label class="form-label" for="audit-email">Work Email</label>
                    <input type="email" id="audit-email" name="email" class="input-field" placeholder="name@hotelgroup.com" autocomplete="email" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="audit-phone">Phone / WhatsApp</label>
                    <input type="tel" id="audit-phone" name="phone" class="input-field" placeholder="+91 98765 43210" autocomplete="tel" required>
                  </div>
                </div>

                <div class="final-cta-fields-row two-cols">
                  <div class="form-group">
                    <label class="form-label" for="audit-hotel">Hotel or Group Name</label>
                    <input type="text" id="audit-hotel" name="hotel" class="input-field" placeholder="e.g. Grand Heritage Hotel" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="audit-role">Role / Position</label>
                    <select id="audit-role" name="role" class="select-field" required>
                      ${buildOptionsMarkup('Select role', config.roleOptions)}
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="audit-topic">Discussion Focus</label>
                  <select id="audit-topic" name="topic" class="select-field" required>
                    ${buildOptionsMarkup('Select focus area', config.topicOptions)}
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="audit-message">Anything you'd like us to know? <span style="font-weight: 400; opacity: 0.6; text-transform: none;">(Optional)</span></label>
                  <textarea id="audit-message" name="message" class="input-field" rows="3" placeholder="Share any key priorities, systems, or questions for the team..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-lg final-cta-btn" style="width: 100%;">
                  ${escapeAttr(config.submitLabel)}
                </button>

                <div class="final-cta-reassurance">
                  ${escapeAttr(config.reassurance)}
                </div>
              </form>

              <div id="${escapeAttr(config.successId)}" hidden role="status" aria-live="polite" style="display: none; padding: var(--space-xl); background-color: var(--ospira-navy); border: 1px solid var(--ospira-accent-gold); border-radius: var(--radius-sm); text-align: center;">
                <div class="eyebrow" style="color: var(--ospira-accent-gold);">${escapeAttr(config.successEyebrow)}</div>
                <p id="audit-success-message" style="font-size: var(--text-base); color: #F7F5F0; line-height: 1.65; margin: 0;">
                  Thank you, <span id="success-user-name"></span>. We have your request for <strong id="success-user-hotel" style="color: var(--ospira-accent-gold);"></strong>. Our team will reply within one business day.
                </p>
              </div>
  `.trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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

function clearError(input) {
  if (!input) return;
  const errorEl = document.getElementById(input.id + '-error');
  if (errorEl) errorEl.textContent = '';
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
  input.classList.remove('audit-input-error');
}

export function bindAuditFormBehavior(formCard, config = AUDIT_FORM_CONFIG) {
  if (!formCard) return;

  const auditForm = formCard.querySelector(`#${config.formId}`);
  const formSuccess = formCard.querySelector(`#${config.successId}`);
  if (!auditForm || !formSuccess) return;

  const nameInput = formCard.querySelector('#audit-name');
  const emailInput = formCard.querySelector('#audit-email');
  const phoneInput = formCard.querySelector('#audit-phone');
  const hotelInput = formCard.querySelector('#audit-hotel');
  const roleInput = formCard.querySelector('#audit-role');
  const topicInput = formCard.querySelector('#audit-topic');
  const messageInput = formCard.querySelector('#audit-message');

  [nameInput, emailInput, phoneInput, hotelInput, roleInput, topicInput].forEach((el) => {
    if (!el) return;
    ['input', 'change'].forEach((evt) => {
      el.addEventListener(evt, () => clearError(el));
    });
  });

  auditForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = nameInput ? nameInput.value.trim() : '';
    const emailVal = emailInput ? emailInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const hotelVal = hotelInput ? hotelInput.value.trim() : '';
    const roleVal = roleInput ? roleInput.value.trim() : '';
    const topicVal = topicInput ? topicInput.value.trim() : '';
    const messageVal = messageInput ? messageInput.value.trim() : '';

    let hasError = false;

    if (!nameVal) {
      setError(nameInput, 'Please enter your full name.');
      hasError = true;
    } else {
      clearError(nameInput);
    }

    if (!emailVal || !isValidEmail(emailVal)) {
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

    if (!hotelVal) {
      setError(hotelInput, 'Please enter your hotel or group name.');
      hasError = true;
    } else {
      clearError(hotelInput);
    }

    if (!roleVal) {
      setError(roleInput, 'Please select your role or position.');
      hasError = true;
    } else {
      clearError(roleInput);
    }

    if (!topicVal) {
      setError(topicInput, 'Please select a discussion focus.');
      hasError = true;
    } else {
      clearError(topicInput);
    }

    if (hasError) {
      const firstInvalid = auditForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    auditForm.dispatchEvent(new CustomEvent('ospira:auditSubmitted', {
      bubbles: true,
      detail: {
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        hotel: hotelVal,
        role: roleVal,
        topic: topicVal,
        message: messageVal
      }
    }));

    auditForm.style.display = 'none';
    formSuccess.style.display = 'block';
    formSuccess.removeAttribute('hidden');

    const userNameEl = formCard.querySelector('#success-user-name');
    if (userNameEl) userNameEl.textContent = nameVal;

    const userHotelEl = formCard.querySelector('#success-user-hotel');
    if (userHotelEl) userHotelEl.textContent = hotelVal;

    formSuccess.setAttribute('tabindex', '-1');
    formSuccess.focus();

    formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

export function mountAuditFormComponent(container, config = AUDIT_FORM_CONFIG) {
  if (!container) return;
  container.innerHTML = renderAuditFormMarkup(config);
  bindAuditFormBehavior(container, config);
}

function initAuditForms() {
  const containers = document.querySelectorAll('[data-ospira-audit-form]');
  if (containers.length > 0) {
    containers.forEach((container) => mountAuditFormComponent(container));
    return;
  }
  const legacyCard = document.getElementById('audit-form-card');
  if (legacyCard) {
    bindAuditFormBehavior(legacyCard);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAuditForms);
} else {
  initAuditForms();
}
