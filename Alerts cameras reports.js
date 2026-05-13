
const Alerts = {
    filter: 'all',

    init() {
        this.render();
    },

    setFilter(f) {
        this.filter = f;
        document.querySelectorAll('#alert-filters .filter-chip').forEach(c => {
            c.classList.toggle('active', c.dataset.filter === f);
        });
        this.render();
    },

    render() {
        const list = SW_DATA.alerts.filter(a => this.filter === 'all' || a.type === this.filter || a.status === this.filter);
        const container = document.getElementById('alert-list');
        if (!container) return;

        if (!list.length) {
            container.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No hay alertas para este filtro.</div>`;
            return;
        }

        const icons = {
            critical: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
            warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
            info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
            resolved: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
        };

        container.innerHTML = list.map(a => `
            <div class="alert-item ${a.type}" style="padding: 1rem; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 1rem;">
                <div class="alert-icon-wrap ${a.type}" style="flex-shrink: 0; display:flex; align-items:center; justify-content:center; width: 40px; height: 40px; border-radius: 50%; ${a.type === 'critical' ? 'background: #ff3d5720; color: var(--status-danger)' :
                a.type === 'warning' ? 'background: #ffd60020; color: var(--status-warn)' :
                    a.type === 'resolved' ? 'background: #00e67620; color: var(--status-ok)' :
                        'background: #00d4ff20; color: var(--accent-secondary)'}">
                    ${icons[a.type] || icons.info}
                </div>
                <div style="flex-grow: 1;">
                    <div style="font-weight: 600;">${a.title}</div>
                    <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 1rem; margin-top: 0.25rem;">
                        <span>Empleado: ${a.employee}</span>
                        <span>Cámara: ${a.camera}</span>
                        <span>Zona: ${a.zone}</span>
                    </div>
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); text-align: right;">
                    <div>${a.time}</div>
                    <div>${a.ago}</div>
                </div>
            </div>
        `).join('');
    }
};

const Cameras = {
    init() {
        this.render();
    },

    render() {
        const container = document.getElementById('cameras-grid');
        if (!container) return;

        container.innerHTML = SW_DATA.cameras.map(c => `
            <div class="card" style="display: flex; flex-direction: column; gap: 0.5rem; border: 1px solid ${c.status === 'online' ? 'var(--status-ok)' : c.status === 'warn' ? 'var(--status-warn)' : 'var(--status-danger)'}; padding: 1rem; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-weight: 600;">${c.name}</div>
                    ${UI.statusBadge(c.status)}
                </div>
                <div style="height: 140px; background: #111; border-radius: 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; margin: 0.5rem 0;">
                    ${c.status === 'online' ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e676" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg><div style="margin-top: 8px; font-size: 0.85rem; color: #00e676">ACTIVA (SIMULADA)</div>' :
                c.status === 'warn' ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd600" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg><div style="margin-top: 8px; font-size: 0.85rem; color: #ffd600">SEÑAL DÉBIL</div>' :
                    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff3d57" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/><line x1="2" y1="2" x2="22" y2="22"/></svg><div style="margin-top: 8px; font-size: 0.85rem; color: #ff3d57">SIN CONEXIÓN</div>'}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; justify-content: space-between;">
                    <span>FPS: ${c.fps}</span>
                    <span>Alertas hoy: ${c.alerts_today}</span>
                </div>
            </div>
        `).join('');
    }
};

const Reports = {
    init() {
        this.renderSummary();
    },

    renderSummary() {
        const container = document.getElementById('report-summary');
        if (!container) return;

        container.innerHTML = `
            <div style="padding: 1.5rem; background: var(--bg-secondary); border-radius: 8px; margin-top: 1rem; border: 1px solid var(--border-color);">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 1rem;">
                    <div>
                        <h4 style="margin: 0; color: var(--text-primary);">Cumplimiento Global: ${SW_DATA.kpis.compliance}%</h4>
                        <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Promedio de todas las áreas evaluadas</div>
                    </div>
                    <div style="width: 100px; height: 10px; background: var(--bg-primary); border-radius: 5px; overflow: hidden;">
                        <div style="width: ${SW_DATA.kpis.compliance}%; height: 100%; background: ${UI.complianceColor(SW_DATA.kpis.compliance)}"></div>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div>
                        <div style="font-size: 0.85rem; color: var(--text-muted);">Infracciones hoy</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: var(--status-danger);">${SW_DATA.kpis.infractions_day}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.85rem; color: var(--text-muted);">Alertas Activas</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: var(--status-warn);">${SW_DATA.kpis.activeAlerts}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.85rem; color: var(--text-muted);">Cámaras Monitoreando</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: var(--status-ok);">${SW_DATA.kpis.camerasOnline} / ${SW_DATA.kpis.cameras_total}</div>
                    </div>
                </div>
                <div style="margin-top: 1.5rem; font-size: 0.85rem; color: var(--text-secondary);">
                    Nota: El reporte detallado de ISO 45001 incluye métricas por empleado, desglose de incidentes por zona y tendencias históricas de cumplimiento.
                </div>
            </div>
        `;
    },

    generate() {
        UI.toast('Generando reporte PDF...', 'info');
        setTimeout(() => {
            UI.toast('Reporte ISO 45001 descargado exitosamente.', 'ok');
        }, 1500);
    }
};
