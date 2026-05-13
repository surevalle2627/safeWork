

document.addEventListener('DOMContentLoaded', () => {
    // Init all modules
    Dashboard.init();
    Employees.init();
    Alerts.init();
    Cameras.init();
    Reports.init();

    // Default page
    UI.navigate('dashboard');

    // Bind nav items
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        item.addEventListener('click', () => UI.navigate(item.dataset.page));
    });

    // Live clock
    const clockEl = document.getElementById('live-clock');
    const updateClock = () => {
        if (clockEl) {
            const now = new Date();
            clockEl.textContent = now.toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
    };
    updateClock();
    setInterval(updateClock, 1000);

    // Simulate new alert every 45s
    setInterval(() => {
        const newAlert = {
            id: `ALT-${Date.now()}`,
            type: 'warning',
            title: 'Sin guantes detectado — IA',
            employee: 'Marco Salinas',
            camera: 'CAM-02',
            zone: 'Zona B',
            time: new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }),
            ago: 'ahora mismo',
            epp: 'Guantes',
            status: 'active'
        };
        SW_DATA.alerts.unshift(newAlert);
        SW_DATA.kpis.activeAlerts++;
        Dashboard.renderAlertFeed();
        Dashboard.renderStats();
        Alerts.render();
        UI.toast('⚠ Nueva alerta YOLO detectada: Sin guantes — Zona B', 'info');
        // Update badge
        const badge = document.querySelector('[data-page="alerts"] .nav-badge');
        if (badge) badge.textContent = SW_DATA.kpis.activeAlerts;
    }, 45000);

    // Welcome toast
    setTimeout(() => UI.toast('Sistema SafeWork iniciado — YOLO activo', 'ok'), 600);
});