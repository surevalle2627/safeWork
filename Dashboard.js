

const Dashboard = {
  init() {
    this.renderStats();
    this.renderAlertFeed();
    this.renderBarChart();
    this.renderZoneMap();
    setTimeout(() => this.animateGauge(), 400);
  },

  renderStats() {
    const { kpis } = SW_DATA;
    const cards = [
      {
        label: 'Cumplimiento EPP',
        value: `${kpis.compliance}%`,
        change: '+3% vs ayer',
        dir: 'up',
        accent: 'var(--status-ok)',
        iconBg: '#00e67618',
        iconColor: 'var(--status-ok)',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
      },
      {
        label: 'Alertas Activas',
        value: kpis.activeAlerts,
        change: '+2 esta hora',
        dir: 'down',
        accent: 'var(--status-danger)',
        iconBg: '#ff3d5718',
        iconColor: 'var(--status-danger)',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
      },
      {
        label: 'Cámaras Activas',
        value: `${kpis.camerasOnline}/${kpis.cameras_total}`,
        change: '1 offline',
        dir: 'up',
        accent: 'var(--accent-secondary)',
        iconBg: '#00d4ff18',
        iconColor: 'var(--accent-secondary)',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"></path><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`
      },
      {
        label: 'Personal en Planta',
        value: kpis.totalEmployees,
        change: 'Turno mañana',
        dir: 'up',
        accent: 'var(--accent-primary)',
        iconBg: 'var(--accent-glow)',
        iconColor: 'var(--accent-primary)',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
      },
    ];

    document.getElementById('stats-grid').innerHTML = cards.map(c => `
      <div class="stat-card" style="--card-accent:${c.accent}; --icon-bg:${c.iconBg}; --icon-color:${c.iconColor};">
        <div class="stat-header">
          <div class="stat-icon">${c.icon}</div>
        </div>
        <div class="stat-value">${c.value}</div>
        <div class="stat-label">${c.label}</div>
        <div class="stat-change ${c.dir}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="12" height="12">
            ${c.dir === 'up' ? '<polyline points="18 15 12 9 6 15"></polyline>' : '<polyline points="6 9 12 15 18 9"></polyline>'}
          </svg>
          ${c.change}
        </div>
      </div>
    `).join('');
  },

  renderAlertFeed() {
    const active = SW_DATA.alerts.filter(a => a.status === 'active').slice(0, 4);
    const icons = {
      critical: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
      resolved: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    };
    document.getElementById('alert-feed-dash').innerHTML = active.map(a => `
      <div class="alert-item ${a.type}">
        <div class="alert-icon-wrap ${a.type}">${icons[a.type]}</div>
        <div class="alert-body">
          <div class="alert-title">${a.title}</div>
          <div class="alert-meta">
            <span>${a.employee !== '—' ? a.employee : a.camera}</span>
            <span>${a.zone}</span>
            <span>EPP: ${a.epp}</span>
          </div>
        </div>
        <div class="alert-time">${a.ago}</div>
      </div>
    `).join('');
  },

  renderBarChart() {
    const data = SW_DATA.weeklyActivity;
    const maxOk = Math.max(...data.map(d => d.ok));
    const maxFail = Math.max(...data.map(d => d.fail));
    const scaleH = 70; // px

    document.getElementById('bar-chart').innerHTML = data.map(d => `
      <div class="bar-group">
        <div class="bar bar-ok" title="Conformes: ${d.ok}%" style="height:${Math.round((d.ok / maxOk) * scaleH)}px"></div>
        <div class="bar bar-danger" title="Infracciones: ${d.fail}" style="height:${Math.round((d.fail / maxFail) * scaleH * 0.6)}px"></div>
      </div>
    `).join('');

    document.getElementById('bar-labels').innerHTML = data.map(d =>
      `<div class="bar-label">${d.day}</div>`
    ).join('');
  },

  renderZoneMap() {
    document.getElementById('zone-map').innerHTML = SW_DATA.zones.map(z => {
      const c = SW_DATA.riskColor(z.risk);
      return `
        <div class="zone-cell" style="background:${c.bg}; color:${c.text}; border-color:${c.border};"
             title="Zona ${z.id} — ${z.name}: ${z.label} incumplimiento">
          <strong>${z.label}</strong>
          <span class="zone-name">Zona ${z.id}<br>${z.name}</span>
        </div>
      `;
    }).join('');
  },

  animateGauge() {
    const pct = SW_DATA.kpis.compliance;
    const r = 54;
    const circ = 2 * Math.PI * r;
    const fill = circ * (1 - pct / 100);
    const color = pct >= 90 ? '#00e676' : pct >= 75 ? '#ffd600' : '#ff3d57';

    const track = document.getElementById('gauge-track');
    const arc = document.getElementById('gauge-fill');
    const val = document.getElementById('gauge-value');
    if (!track) return;

    track.setAttribute('stroke-dasharray', circ);
    track.setAttribute('stroke-dashoffset', '0');
    arc.setAttribute('stroke-dasharray', circ);
    arc.setAttribute('stroke-dashoffset', circ);
    arc.style.stroke = color;

    requestAnimationFrame(() => {
      setTimeout(() => {
        arc.setAttribute('stroke-dashoffset', fill);
      }, 50);
    });

    // Animate number
    let current = 0;
    const step = () => {
      current = Math.min(current + 2, pct);
      if (val) val.textContent = current;
      if (current < pct) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
};