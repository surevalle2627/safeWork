

const UI = {
    toastQueue: [],
    toast(msg, type = 'info') {
        const container = document.querySelector('.toast-container');
        const icons = {
            ok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
            err: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
            info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
        };
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.innerHTML = `${icons[type] || icons.info}<span>${msg}</span>`;
        container.appendChild(el);
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 3200);
    },

    // ─── Modal ───
    openModal(id) { document.getElementById(id)?.classList.add('open'); },
    closeModal(id) { document.getElementById(id)?.classList.remove('open'); },

    // ─── Navigate ───
    navigate(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const page = document.getElementById(`page-${pageId}`);
        const nav = document.querySelector(`[data-page="${pageId}"]`);
        if (page) page.classList.add('active');
        if (nav) nav.classList.add('active');
        // Update topbar title
        const titles = {
            dashboard: 'Dashboard', cameras: 'Cámaras CCTV',
            alerts: 'Alertas & Eventos', employees: 'Personal',
            reports: 'Reportes ISO 45001', settings: 'Configuración'
        };
        const subs = {
            dashboard: 'SAFEWORK / INICIO', cameras: 'SAFEWORK / CÁMARAS',
            alerts: 'SAFEWORK / ALERTAS', employees: 'SAFEWORK / PERSONAL',
            reports: 'SAFEWORK / REPORTES', settings: 'SAFEWORK / CONFIG'
        };
        document.getElementById('page-title').textContent = titles[pageId] || pageId;
        document.getElementById('page-sub').textContent = subs[pageId] || '';
        if (pageId === 'dashboard') Dashboard.animateGauge();
    },

    // ─── Confirm ───
    confirm(msg, cb) {
        document.getElementById('confirm-msg').textContent = msg;
        UI.openModal('confirm-modal');
        document.getElementById('confirm-ok').onclick = () => { cb(); UI.closeModal('confirm-modal'); };
    },

    // ─── Format compliance color ───
    complianceColor(pct) {
        if (pct >= 90) return 'var(--status-ok)';
        if (pct >= 75) return 'var(--status-warn)';
        return 'var(--status-danger)';
    },

    complianceBadge(pct) {
        if (pct >= 90) return `<span class="badge badge-ok">${pct}%</span>`;
        if (pct >= 75) return `<span class="badge badge-warn">${pct}%</span>`;
        return `<span class="badge badge-danger">${pct}%</span>`;
    },

    statusBadge(s) {
        const map = {
            active: 'badge-ok',
            online: 'badge-ok',
            resolved: 'badge-ok',
            warning: 'badge-warn',
            warn: 'badge-warn',
            danger: 'badge-danger',
            critical: 'badge-danger',
            offline: 'badge-info',
            info: 'badge-info',
        };
        return `<span class="badge ${map[s] || 'badge-info'}">${SW_DATA.getStatusLabel(s)}</span>`;
    },
};

// Close modal on overlay click
document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('open');
    }
});