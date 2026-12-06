/**
 * Ospira Morning Brief Simulator
 * Interactive drift inspection for hoteliers.
 */

document.addEventListener('DOMContentLoaded', () => {
  const briefData = {
    revenue: {
      headline: '₹9.0 L behind plan this month, with 3 weeks left to fix it.',
      summary: 'You are reading this on the 1st. The old way, this gap surfaces on the 8th, after it has already cost you the month. One property is the bigger worry: it is pacing 50% below plan.',
      metrics: [
        { label: 'Revenue to Plan (MTD)', val: '94%', drift: false, sub: '₹1.40 Cr vs ₹1.49 Cr AOP' },
        { label: 'RevPAR (North ~80 keys)', val: '₹1,428', drift: true, sub: 'vs ₹2,876 target (50% gap)' },
        { label: 'Occupancy (North)', val: '39%', drift: true, sub: 'against 76% monthly plan' }
      ],
      alerts: [
        {
          name: 'North property ~80 keys',
          badge: 'SEVERE',
          badgeClass: 'badge-drift',
          desc: 'RevPAR running 50% below plan at ₹1,428 against ₹2,876. Occupancy 39% against a 76% target. Pacing to miss the month unless rate and demand move this week.'
        },
        {
          name: 'South property ~130 keys',
          badge: 'WATCH',
          badgeClass: 'badge-watch',
          desc: 'Net room revenue ₹1.40 Cr against ₹1.49 Cr AOP. Roughly ₹9.0 L behind, but recoverable with three weeks still on the board.'
        },
        {
          name: 'Distribution mix',
          badge: 'WATCH',
          badgeClass: 'badge-watch',
          desc: 'OTA share up to 45.5% from 44.3% last year. Quiet margin leaking to commissions while direct stays flat.'
        }
      ]
    },
    ota: {
      headline: 'OTA share reached 46.2%, leaking ₹3.8 L in preventable commissions.',
      summary: 'Direct bookings are lagging behind seasonal pacing. Weekend leisure traffic is routing through aggregators due to a 4% mobile rate disparity.',
      metrics: [
        { label: 'Direct Booking Share', val: '38.4%', drift: true, sub: 'Target: 48% direct mix' },
        { label: 'Booking Window', val: '14 Days', drift: false, sub: 'Compressed by 6 days' },
        { label: 'Commission Outflow', val: '₹8.4 L', drift: true, sub: '+18% against budgeted commission' }
      ],
      alerts: [
        {
          name: 'OTA Channel Dominance',
          badge: 'SEVERE',
          badgeClass: 'badge-drift',
          desc: 'Weekend leisure bookings flowing 72% via Booking.com and MakeMyTrip while direct website booking engine conversion dropped.'
        },
        {
          name: 'Rate Parity Leak',
          badge: 'WATCH',
          badgeClass: 'badge-watch',
          desc: 'Aggregator mobile app offering an unauthorized 4% undercut on deluxe rooms, siphoning brand searches.'
        },
        {
          name: 'Direct Loyalty Re-engagement',
          badge: 'RECOVERY',
          badgeClass: 'badge-gold',
          desc: '140 repeat corporate guests identified for instant direct WhatsApp campaign with preferential package rates.'
        }
      ]
    },
    banquet: {
      headline: '4 corporate inquiries worth ₹18.5 L uncontacted for over 18 hours.',
      summary: 'High inquiry volume is stalling at the qualification stage. Two prime weekend gala dates in November remain unbooked while proposals wait.',
      metrics: [
        { label: 'Qualified Lead Rate', val: '62%', drift: false, sub: 'Pacing healthy' },
        { label: 'Avg Sales Response Time', val: '4.2 Hrs', drift: true, sub: 'Target: < 15 Minutes' },
        { label: 'Grand Ballroom Yield', val: '41%', drift: true, sub: '3 prime weekend slots open' }
      ],
      alerts: [
        {
          name: '350-Pax Annual Conference',
          badge: 'SEVERE',
          badgeClass: 'badge-drift',
          desc: 'High-value corporate conference inquiry submitted yesterday at 4:15 PM with zero follow-up logged by sales team.'
        },
        {
          name: 'Prime Weekend Dates',
          badge: 'WATCH',
          badgeClass: 'badge-watch',
          desc: 'November 14 and 21 have high search velocity. Rate fence should increase 15% before sending quotes.'
        },
        {
          name: 'AI Speed to Lead',
          badge: 'ACTION',
          badgeClass: 'badge-gold',
          desc: 'WhatsApp concierge ready to qualify guest counts, catering requirements, and budget parameters in under 90 seconds.'
        }
      ]
    }
  };

  const tabButtons = document.querySelectorAll('.brief-tab-btn');
  const headlineEl = document.getElementById('brief-headline');
  const summaryEl = document.getElementById('brief-summary');
  const metricsEl = document.getElementById('brief-metrics');
  const alertsEl = document.getElementById('brief-alerts');

  function renderBrief(scenarioKey) {
    const data = briefData[scenarioKey];
    if (!data || !headlineEl) return;

    headlineEl.textContent = data.headline;
    summaryEl.textContent = data.summary;

    // Render Metrics
    metricsEl.innerHTML = data.metrics.map(m => `
      <div class="brief-metric-card">
        <div class="brief-metric-label">${m.label}</div>
        <div class="brief-metric-val tabular-nums ${m.drift ? 'drift' : ''}">${m.val}</div>
        <div class="brief-metric-sub tabular-nums">${m.sub}</div>
      </div>
    `).join('');

    // Render Alerts
    alertsEl.innerHTML = data.alerts.map(a => `
      <div class="brief-alert-item">
        <div class="brief-alert-top">
          <span class="brief-alert-property">
            <span class="pulse-dot ${a.badge === 'SEVERE' ? 'pulse-red' : 'pulse-gold'}"></span>
            ${a.name}
          </span>
          <span class="badge ${a.badgeClass}">${a.badge}</span>
        </div>
        <div class="brief-alert-desc">${a.desc}</div>
      </div>
    `).join('');
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const scenario = btn.dataset.scenario;
      renderBrief(scenario);
    });
  });

  // Initial render
  renderBrief('revenue');
});
