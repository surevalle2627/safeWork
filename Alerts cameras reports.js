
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

    resolveAlert(id) {
        const alert = SW_DATA.alerts.find(a => a.id === id);
        if (alert) {
            alert.status = 'resolved';
            alert.type = 'resolved';
            SW_DATA.kpis.activeAlerts = Math.max(0, SW_DATA.kpis.activeAlerts - 1);

            // Re-render modules
            this.render();
            Dashboard.renderStats();
            Dashboard.renderAlertFeed();

            // Update sidebar navigation badge
            const badge = document.querySelector('[data-page="alerts"] .nav-badge');
            if (badge) {
                badge.textContent = SW_DATA.kpis.activeAlerts;
                if (SW_DATA.kpis.activeAlerts === 0) {
                    badge.style.display = 'none';
                }
            }

            UI.toast('Alerta resuelta con éxito', 'ok');
        }
    },

    render() {
        const list = SW_DATA.alerts.filter(a => this.filter === 'all' || a.type === this.filter || a.status === this.filter);
        const container = document.getElementById('alert-list');
        if (!container) return;

        if (!list.length) {
            container.innerHTML = `
                <div class="empty-state" style="padding: 3rem 1.5rem;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5" style="width: 48px; height: 48px; margin: 0 auto 1rem; display: block; opacity: 0.5;">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <p style="color: var(--text-muted); font-size: 14px; font-weight: 500;">No hay alertas en esta categoría</p>
                    <span style="font-size: 12px; color: var(--text-muted); opacity: 0.8;">Todo el personal cumple con los estándares ISO 45001.</span>
                </div>
            `;
            return;
        }

        const icons = {
            critical: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
            warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
            info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
            resolved: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
        };

        container.innerHTML = list.map(a => `
            <div class="alert-item ${a.type}" style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); width: 100%; border-left: 4px solid ${a.type === 'critical' ? 'var(--status-danger)' :
                a.type === 'warning' ? 'var(--status-warn)' :
                    a.type === 'resolved' ? 'var(--status-ok)' : 'var(--status-info)'
            }; background: var(--bg-card); padding: var(--space-md) var(--space-lg); border-radius: var(--radius-md); box-shadow: 0 4px 12px rgba(0,0,0,0.05); margin-bottom: var(--space-sm);">
                
                <!-- Left Details -->
                <div style="display: flex; align-items: center; gap: var(--space-md); flex: 1; min-width: 0;">
                    <div class="alert-icon-wrap ${a.type}" style="width: 40px; height: 40px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        ${icons[a.type] || icons.info}
                    </div>
                    <div class="alert-body" style="display: flex; flex-direction: column; gap: 6px; min-width: 0;">
                        <div style="display: flex; align-items: center; gap: var(--space-sm); flex-wrap: wrap;">
                            <span class="alert-title" style="font-size: 14px; font-weight: 600; color: var(--text-primary);">${a.title}</span>
                            ${UI.statusBadge(a.type)}
                            ${a.epp && a.epp !== '—' ? `<span class="badge badge-active" style="font-size: 10px; padding: 2px 8px; border-radius: 4px; background: var(--accent-glow); border: 1px solid var(--border-accent); color: var(--accent-primary);">EPP: ${a.epp}</span>` : ''}
                        </div>
                        <div class="alert-meta" style="display: flex; gap: var(--space-sm); align-items: center; flex-wrap: wrap; margin-top: 2px;">
                            <span style="display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.03); padding: 3px 10px; border-radius: 6px; border: 1px solid var(--border-subtle); font-size: 12px;">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12" style="opacity: 0.7;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                <strong style="color: var(--text-muted); font-weight: 500;">Empleado:</strong> <span style="color: var(--text-primary); font-weight: 500;">${a.employee}</span>
                            </span>
                            <span style="display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.03); padding: 3px 10px; border-radius: 6px; border: 1px solid var(--border-subtle); font-size: 12px;">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12" style="opacity: 0.7;"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                                <strong style="color: var(--text-muted); font-weight: 500;">Cámara:</strong> <span style="color: var(--text-primary); font-weight: 500;">${a.camera}</span>
                            </span>
                            <span style="display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.03); padding: 3px 10px; border-radius: 6px; border: 1px solid var(--border-subtle); font-size: 12px;">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12" style="opacity: 0.7;"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                                <strong style="color: var(--text-muted); font-weight: 500;">Zona:</strong> <span style="color: var(--text-primary); font-weight: 500;">${a.zone}</span>
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Right Actions & Time -->
                <div style="display: flex; align-items: center; gap: var(--space-lg); flex-shrink: 0; margin-left: var(--space-md);">
                    <div class="alert-time" style="text-align: right; display: flex; flex-direction: column; gap: 2px;">
                        <span style="font-weight: 600; color: var(--text-primary); font-size: 13px; font-family: var(--font-mono);">${a.time}</span>
                        <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">${a.ago}</span>
                    </div>
                    
                    <div style="display: flex; gap: var(--space-xs);">
                        ${a.status !== 'resolved' ? `
                            <button class="btn btn-ghost" style="padding: 6px 12px; font-size: 12px; height: 32px; display: inline-flex; align-items: center; gap: 6px; border-radius: 6px; border: 1px solid rgba(0,230,118,0.3); background: rgba(0,230,118,0.05); color: var(--status-ok);" onclick="Alerts.resolveAlert('${a.id}')">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>
                                Resolver
                            </button>
                        ` : `
                            <span class="badge badge-ok" style="font-size: 11px; height: 32px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; padding: 0 var(--space-md); font-family: var(--font-body); font-weight: 600;">✓ Resuelto</span>
                        `}
                    </div>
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
