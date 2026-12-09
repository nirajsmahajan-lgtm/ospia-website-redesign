/**
 * Ospira Service Levels & Ways to Work Modal Interaction
 * Powers the "See More" detail modal for Platform, Partner, and Complete cards
 * on /ways-to-work.html without navigating away from the page.
 */

const WAYS_MODELS = {
  platform: {
    level: 'Level 01',
    descriptor: 'You Run It.',
    title: 'Platform',
    statement: 'Ospira sends the morning brief. Your team acts on it.',
    audience: 'For hotels with their own commercial team.',
    features: [
      'Daily morning commercial brief.',
      'Overnight data audit and anomaly detection.',
      'No PMS migration or workflow changes.'
    ]
  },
  partner: {
    level: 'Level 02',
    descriptor: 'Partner With Us.',
    title: 'Partner',
    statement: 'A senior revenue specialist works with your team every week.',
    audience: 'For independent hotels that want senior revenue guidance.',
    features: [
      'Weekly strategy sessions and pricing review.',
      'Real-time signal tracking and drift watch.',
      'Senior revenue specialist on call.'
    ]
  },
  complete: {
    level: 'Level 03',
    descriptor: 'We Run It.',
    title: 'Complete',
    statement: 'Ospira runs your rates, distribution and revenue.',
    audience: 'For owners without a revenue director.',
    features: [
      'Dynamic rate distribution across channels.',
      'WhatsApp inquiry and reservation desk.',
      'Weekly owner P&L brief.'
    ]
  }
};

function createModalElements() {
  const backdrop = document.createElement('div');
  backdrop.className = 'ways-modal-backdrop';
  backdrop.id = 'ways-model-modal';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('aria-labelledby', 'ways-modal-title');

  backdrop.innerHTML = `
    <div class="ways-modal-dialog" tabindex="-1">
      <div class="ways-modal-topbar">
        <div class="ways-modal-meta">
          <span class="ways-modal-level" id="ways-modal-level"></span>
          <span aria-hidden="true" style="color: rgba(177, 138, 56, 0.45);">&middot;</span>
          <span class="ways-modal-descriptor" id="ways-modal-descriptor"></span>
        </div>
        <button type="button" class="ways-modal-close" id="ways-modal-close-btn" aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <h3 class="ways-modal-title" id="ways-modal-title"></h3>
      <p class="ways-modal-statement" id="ways-modal-statement"></p>
      <p class="ways-modal-audience" id="ways-modal-audience"></p>
      <ul class="ways-modal-features" id="ways-modal-features"></ul>
      <div class="ways-modal-footer">
        <a href="./#audit" class="btn btn-primary btn-lg" id="ways-modal-audit-cta">Book a 30-min Audit</a>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);
  return backdrop;
}

function initWaysModals() {
  const triggers = document.querySelectorAll('[data-model-modal]');
  if (triggers.length === 0) return;

  const backdrop = createModalElements();
  const dialog = backdrop.querySelector('.ways-modal-dialog');
  const closeBtn = backdrop.querySelector('#ways-modal-close-btn');
  const levelEl = backdrop.querySelector('#ways-modal-level');
  const descriptorEl = backdrop.querySelector('#ways-modal-descriptor');
  const titleEl = backdrop.querySelector('#ways-modal-title');
  const statementEl = backdrop.querySelector('#ways-modal-statement');
  const audienceEl = backdrop.querySelector('#ways-modal-audience');
  const featuresEl = backdrop.querySelector('#ways-modal-features');
  const auditCta = backdrop.querySelector('#ways-modal-audit-cta');

  let lastTrigger = null;

  function openModal(modelKey, triggerEl) {
    const model = WAYS_MODELS[modelKey];
    if (!model) return;

    lastTrigger = triggerEl || null;
    levelEl.textContent = model.level;
    descriptorEl.textContent = model.descriptor;
    titleEl.textContent = model.title;
    statementEl.textContent = model.statement;
    audienceEl.textContent = model.audience;

    featuresEl.innerHTML = '';
    model.features.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      featuresEl.appendChild(li);
    });

    document.body.style.overflow = 'hidden';
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-model-modal'), btn);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  auditCta.addEventListener('click', () => {
    document.body.style.overflow = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWaysModals);
} else {
  initWaysModals();
}
