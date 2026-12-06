/**
 * Ospira Role Switcher Controller
 * Four clear paths:
 * 1. HOTEL OWNERS
 * 2. GENERAL MANAGERS
 * 3. COMMERCIAL / REVENUE
 * 4. OPERATIONS / BANQUETS
 *
 * Dynamically switches both:
 * A. Left-side leadership content (Question, What Ospira Delivers, CTA)
 * B. Right-side Morning Signal executive briefing screen
 *
 * The mockup frame dimensions remain strictly LOCKED to 260px height.
 */

document.addEventListener('DOMContentLoaded', () => {
  const roleData = {
    owner: {
      roleName: 'Hotel Owners',
      understandQuestion: '“Where is portfolio profit slipping, and which property needs help first?”',
      helpsSeeDesc: 'Daily portfolio summary comparing revenue and GOPPAR directly against budget across every property.',
      auditCta: 'BOOK A 30-MIN PORTFOLIO AUDIT',
      visualHtml: `
        <div class="role-ms-screen">
          <div class="role-ms-header">
            <div class="role-ms-eyebrow">
              <span class="role-ms-dot"></span>
              <span class="role-ms-tag">PORTFOLIO MORNING SIGNAL</span>
            </div>
            <div class="role-ms-date">Tuesday &middot; 26 Sep</div>
          </div>

          <div class="role-ms-signals-row">
            <div class="role-ms-sig-col">
              <span class="role-ms-sig-tag">01 &middot; PROPERTY</span>
              <span class="role-ms-sig-val alert">&#8377;9.0L below plan</span>
            </div>
            <div class="role-ms-sig-col">
              <span class="role-ms-sig-tag">02 &middot; PROFITABILITY</span>
              <span class="role-ms-sig-val alert">GOPPAR -12% vs budget</span>
            </div>
            <div class="role-ms-sig-col">
              <span class="role-ms-sig-tag">03 &middot; POSITIVE</span>
              <span class="role-ms-sig-val good">Occupancy ahead of pace</span>
            </div>
          </div>

          <div class="role-ms-ranking-box">
            <div class="role-ms-ranking-head">
              <span>PORTFOLIO &rarr; PROPERTY ATTENTION RANKING</span>
              <span class="role-ms-ranking-badge">1 of 3 Needs Action</span>
            </div>
            <div class="role-ms-ranking-list">
              <div class="role-ms-rank-row attention">
                <div class="role-ms-rank-info">
                  <span class="role-ms-rank-status-dot alert"></span>
                  <span class="role-ms-rank-name">North Property</span>
                  <span class="role-ms-rank-keys">(80k)</span>
                </div>
                <div class="role-ms-rank-bar-wrap">
                  <div class="role-ms-rank-bar alert" style="width: 49.7%;"></div>
                </div>
                <span class="role-ms-rank-metric alert">&#8377;9.0L behind</span>
                <span class="role-ms-rank-action">Needs Help</span>
              </div>
              <div class="role-ms-rank-row">
                <div class="role-ms-rank-info">
                  <span class="role-ms-rank-status-dot neutral"></span>
                  <span class="role-ms-rank-name">Central Heritage</span>
                  <span class="role-ms-rank-keys">(120k)</span>
                </div>
                <div class="role-ms-rank-bar-wrap">
                  <div class="role-ms-rank-bar neutral" style="width: 78%;"></div>
                </div>
                <span class="role-ms-rank-metric neutral">On Budget</span>
                <span class="role-ms-rank-action muted">Normal</span>
              </div>
              <div class="role-ms-rank-row">
                <div class="role-ms-rank-info">
                  <span class="role-ms-rank-status-dot good"></span>
                  <span class="role-ms-rank-name">Coastal Sands</span>
                  <span class="role-ms-rank-keys">(65k)</span>
                </div>
                <div class="role-ms-rank-bar-wrap">
                  <div class="role-ms-rank-bar good" style="width: 88%;"></div>
                </div>
                <span class="role-ms-rank-metric good">+&#8377;2.4L</span>
                <span class="role-ms-rank-action muted">Healthy</span>
              </div>
            </div>
          </div>
        </div>
      `
    },
    gm: {
      roleName: 'General Managers',
      understandQuestion: '“What changed since yesterday, and what needs my attention today?”',
      helpsSeeDesc: 'A daily property brief highlighting the operational and commercial changes that could affect today’s performance.',
      auditCta: 'BOOK A 30-MIN PROPERTY AUDIT',
      visualHtml: `
        <div class="role-ms-screen">
          <div class="role-ms-header">
            <div class="role-ms-eyebrow">
              <span class="role-ms-dot"></span>
              <span class="role-ms-tag">PROPERTY MORNING SIGNAL</span>
            </div>
            <div class="role-ms-date">Tuesday &middot; 26 Sep</div>
          </div>

          <div class="role-ms-gm-grid">
            <div class="role-ms-gm-card">
              <div class="role-ms-sig-tag">01 &middot; REVENUE</div>
              <div class="role-ms-sig-val alert">Revenue pacing behind target</div>
              <div class="role-ms-sig-sub">Pacing 50.3% below budget &middot; 18d left</div>
            </div>

            <div class="role-ms-gm-card">
              <div class="role-ms-sig-tag">02 &middot; BANQUETS</div>
              <div class="role-ms-sig-val alert">12 enquiries waiting</div>
              <div class="role-ms-sig-sub">Avg 9h 40m delay &middot; 4 wedding leads</div>
            </div>

            <div class="role-ms-gm-card">
              <div class="role-ms-sig-tag">03 &middot; OCCUPANCY</div>
              <div class="role-ms-sig-val">Weekend occupancy tightening</div>
              <div class="role-ms-sig-sub">Fri&ndash;Sat at 91% &middot; 8 rooms unassigned</div>
            </div>

            <div class="role-ms-gm-card">
              <div class="role-ms-sig-tag">04 &middot; DISTRIBUTION</div>
              <div class="role-ms-sig-val">OTA mix shifting</div>
              <div class="role-ms-sig-sub">OTA share 68% (+6%) &middot; commission up</div>
            </div>
          </div>

          <div class="role-ms-summary-pill">
            <span class="role-ms-summary-bullet">&bull;</span>
            <span><strong>10:00 AM Stand-up:</strong> Assign 4 banquet leads &amp; review revenue gap.</span>
          </div>
        </div>
      `
    },
    commercial: {
      roleName: 'Commercial / Revenue',
      understandQuestion: '“Where are we losing revenue, and what is moving against the plan?”',
      helpsSeeDesc: 'Daily visibility into revenue pacing, rate position, channel mix, demand and commercial gaps.',
      auditCta: 'BOOK A 30-MIN COMMERCIAL AUDIT',
      visualHtml: `
        <div class="role-ms-screen">
          <div class="role-ms-header">
            <div class="role-ms-eyebrow">
              <span class="role-ms-dot"></span>
              <span class="role-ms-tag">COMMERCIAL MORNING SIGNAL</span>
            </div>
            <div class="role-ms-date">Tuesday &middot; 26 Sep</div>
          </div>

          <div class="role-ms-comm-grid">
            <div class="role-ms-comm-card">
              <div class="role-ms-sig-tag">01 &middot; REVENUE</div>
              <div class="role-ms-sig-val alert">&#8377;9.0L revenue gap</div>
              <div class="role-ms-mini-pacing">
                <div class="role-ms-mini-track">
                  <div class="role-ms-mini-fill" style="width: 49.7%;"></div>
                  <div class="role-ms-mini-target"></div>
                </div>
                <div class="role-ms-mini-labels">
                  <span>Actual: &#8377;8.9L</span>
                  <span class="role-ms-bold">Target: &#8377;17.9L</span>
                </div>
              </div>
            </div>

            <div class="role-ms-comm-card">
              <div class="role-ms-sig-tag">02 &middot; RATE</div>
              <div class="role-ms-sig-val alert">ADR &#8377;420 below target</div>
              <div class="role-ms-mini-rate">
                <div class="role-ms-rate-row">
                  <span>Achieved: <strong>&#8377;6,480</strong></span>
                  <span class="muted">Budget: &#8377;6,900</span>
                </div>
              </div>
            </div>

            <div class="role-ms-comm-card">
              <div class="role-ms-sig-tag">03 &middot; DISTRIBUTION</div>
              <div class="role-ms-sig-val alert">OTA commission exp +6%</div>
              <div class="role-ms-mini-channel">
                <div class="role-ms-cbar">
                  <div class="role-ms-cbar-ota" style="width: 68%;"></div>
                  <div class="role-ms-cbar-dir" style="width: 32%;"></div>
                </div>
                <div class="role-ms-mini-labels">
                  <span>OTA 68% (18% fee)</span>
                  <span>Direct 32%</span>
                </div>
              </div>
            </div>

            <div class="role-ms-comm-card">
              <div class="role-ms-sig-tag">04 &middot; DEMAND</div>
              <div class="role-ms-sig-val">Direct demand softening</div>
              <div class="role-ms-mini-demand">
                <div class="role-ms-rate-row">
                  <span>Window: <strong>4.2 Days</strong></span>
                  <span class="muted">Web: -14%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    banquet: {
      roleName: 'Operations / Banquets',
      understandQuestion: '“Which enquiries, operational signals or delays need action before they become lost business?”',
      helpsSeeDesc: 'A focused brief showing where response times, enquiries, occupancy and operational activity are drifting.',
      auditCta: 'BOOK A 30-MIN OPERATIONS AUDIT',
      visualHtml: `
        <div class="role-ms-screen">
          <div class="role-ms-header">
            <div class="role-ms-eyebrow">
              <span class="role-ms-dot"></span>
              <span class="role-ms-tag">OPERATIONS MORNING SIGNAL</span>
            </div>
            <div class="role-ms-date">Tuesday &middot; 26 Sep</div>
          </div>

          <div class="role-ms-ops-grid">
            <div class="role-ms-ops-item">
              <div class="role-ms-sig-tag">01 &middot; ENQUIRIES</div>
              <div class="role-ms-sig-val alert">12 waiting beyond window</div>
            </div>
            <div class="role-ms-ops-item">
              <div class="role-ms-sig-tag">02 &middot; ASSIGNMENT</div>
              <div class="role-ms-sig-val alert">4 wedding leads unassigned</div>
            </div>
            <div class="role-ms-ops-item">
              <div class="role-ms-sig-tag">03 &middot; OCCUPANCY</div>
              <div class="role-ms-sig-val">Weekend occupancy at 87%</div>
            </div>
            <div class="role-ms-ops-item">
              <div class="role-ms-sig-tag">04 &middot; RESPONSE</div>
              <div class="role-ms-sig-val alert">Avg response time 9h 40m</div>
            </div>
          </div>

          <div class="role-ms-flow-box">
            <div class="role-ms-flow-title">ENQUIRY &rarr; RESPONSE &rarr; ASSIGNMENT DELAY</div>
            <div class="role-ms-flow-diagram">
              <div class="role-ms-flow-step">
                <span class="role-ms-flow-badge">12 INBOUND</span>
              </div>
              <div class="role-ms-flow-arrow">&rarr;</div>
              <div class="role-ms-flow-step alert">
                <span class="role-ms-flow-badge alert">9H 40M DELAY</span>
              </div>
              <div class="role-ms-flow-arrow alert">&rarr;</div>
              <div class="role-ms-flow-step alert">
                <span class="role-ms-flow-badge urgent">4 UNASSIGNED</span>
              </div>
            </div>
            <div class="role-ms-flow-status">
              <span class="role-ms-status-flag">&bull;</span>
              <span>4 wedding enquiries (~&#8377;18.5L) waiting without owner</span>
            </div>
          </div>
        </div>
      `
    }
  };

  const roleButtons = document.querySelectorAll('.role-tab-btn');
  const matrixCards = document.querySelectorAll('.role-matrix-card');

  // Workbench Elements
  const questionEl = document.getElementById('role-question-text');
  const seeDescEl = document.getElementById('role-see-desc');
  const auditBtnEl = document.getElementById('role-audit-btn');
  const visualContainers = document.querySelectorAll('#role-visual-container, .role-ui-artifact');

  function renderRole(roleKey) {
    const data = roleData[roleKey];
    if (!data) return;

    // Update left-side leadership content
    if (questionEl) {
      questionEl.textContent = data.understandQuestion;
    }
    if (seeDescEl) {
      seeDescEl.textContent = data.helpsSeeDesc;
    }
    if (auditBtnEl) {
      auditBtnEl.textContent = data.auditCta;
    }

    // Update right-side Morning Signal executive brief visual
    visualContainers.forEach(container => {
      container.innerHTML = data.visualHtml;
    });

    // Synchronize tab buttons
    roleButtons.forEach(btn => {
      if (btn.dataset.role === roleKey) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    // Synchronize matrix cards if present
    matrixCards.forEach(card => {
      if (card.dataset.role === roleKey) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  // Event Listeners for Tab Buttons
  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      renderRole(role);
    });
  });

  // Event Listeners for Matrix Cards (if present on page)
  matrixCards.forEach(card => {
    card.addEventListener('click', () => {
      const role = card.dataset.role;
      renderRole(role);
      const targetWorkbench = document.getElementById('role-workbench-section') || document.getElementById('roles');
      if (targetWorkbench) {
        targetWorkbench.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Initial render with HOTEL OWNERS
  renderRole('owner');
});
