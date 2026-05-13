

const SW_DATA = {
    // ─── Employees ─── 
    employees: [
        { id: 'EMP-001', name: 'Carlos Mamani', area: 'Zona A – Fundición', shift: 'Mañana', compliance: 96, status: 'active', helmet: true, vest: true, gloves: true, infractions: 1 },
        { id: 'EMP-002', name: 'Rosa Quispe', area: 'Zona B – Soldadura', shift: 'Tarde', compliance: 82, status: 'active', helmet: true, vest: false, gloves: true, infractions: 4 },
        { id: 'EMP-003', name: 'Juan Torrez', area: 'Zona C – Maquinaria', shift: 'Noche', compliance: 74, status: 'warning', helmet: false, vest: true, gloves: false, infractions: 9 },
        { id: 'EMP-004', name: 'Ana Flores', area: 'Zona A – Fundición', shift: 'Mañana', compliance: 99, status: 'active', helmet: true, vest: true, gloves: true, infractions: 0 },
        { id: 'EMP-005', name: 'Pedro Vargas', area: 'Zona D – Almacén', shift: 'Tarde', compliance: 58, status: 'danger', helmet: false, vest: false, gloves: true, infractions: 17 },
        { id: 'EMP-006', name: 'Lucía Condori', area: 'Zona B – Soldadura', shift: 'Mañana', compliance: 91, status: 'active', helmet: true, vest: true, gloves: true, infractions: 2 },
        { id: 'EMP-007', name: 'Marco Salinas', area: 'Zona C – Maquinaria', shift: 'Noche', compliance: 67, status: 'warning', helmet: true, vest: false, gloves: false, infractions: 11 },
        { id: 'EMP-008', name: 'Elena Reyes', area: 'Zona D – Almacén', shift: 'Tarde', compliance: 88, status: 'active', helmet: true, vest: true, gloves: true, infractions: 3 },
    ],

    // ─── Cameras ───
    cameras: [
        { id: 'CAM-01', name: 'Zona A – Entrada', area: 'Fundición', status: 'online', fps: 30, alerts_today: 2, compliance: 94 },
        { id: 'CAM-02', name: 'Zona B – Norte', area: 'Soldadura', status: 'online', fps: 30, alerts_today: 7, compliance: 78 },
        { id: 'CAM-03', name: 'Zona C – Sur', area: 'Maquinaria', status: 'offline', fps: 0, alerts_today: 0, compliance: 0 },
        { id: 'CAM-04', name: 'Zona D – Almacén', area: 'Almacén', status: 'online', fps: 25, alerts_today: 12, compliance: 63 },
        { id: 'CAM-05', name: 'Pasillo Central', area: 'General', status: 'online', fps: 30, alerts_today: 1, compliance: 97 },
        { id: 'CAM-06', name: 'Zona E – Patio', area: 'Exterior', status: 'warn', fps: 15, alerts_today: 4, compliance: 82 },
    ],

    // ─── Alerts ───
    alerts: [
        { id: 'ALT-001', type: 'critical', title: 'Sin casco detectado', employee: 'Pedro Vargas', camera: 'CAM-04', zone: 'Zona D', time: '14:32', ago: 'hace 3 min', epp: 'Casco', status: 'active' },
        { id: 'ALT-002', type: 'critical', title: 'Sin chaleco reflectante', employee: 'Juan Torrez', camera: 'CAM-03', zone: 'Zona C', time: '14:28', ago: 'hace 7 min', epp: 'Chaleco', status: 'active' },
        { id: 'ALT-003', type: 'warning', title: 'Sin guantes en soldadura', employee: 'Rosa Quispe', camera: 'CAM-02', zone: 'Zona B', time: '14:15', ago: 'hace 20 min', epp: 'Guantes', status: 'active' },
        { id: 'ALT-004', type: 'warning', title: 'Persona en zona restringida', employee: 'Marco Salinas', camera: 'CAM-02', zone: 'Zona B', time: '13:55', ago: 'hace 40 min', epp: '—', status: 'active' },
        { id: 'ALT-005', type: 'info', title: 'Cámara con FPS reducido', employee: '—', camera: 'CAM-06', zone: 'Zona E', time: '13:40', ago: 'hace 55 min', epp: '—', status: 'active' },
        { id: 'ALT-006', type: 'resolved', title: 'Sin casco detectado', employee: 'Carlos Mamani', camera: 'CAM-01', zone: 'Zona A', time: '12:10', ago: 'hace 2h 25m', epp: 'Casco', status: 'resolved' },
        { id: 'ALT-007', type: 'resolved', title: 'Sin guantes', employee: 'Ana Flores', camera: 'CAM-01', zone: 'Zona A', time: '11:45', ago: 'hace 2h 50m', epp: 'Guantes', status: 'resolved' },
    ],

    // ─── Zone heatmap ───
    zones: [
        { id: 'A', name: 'Fundición', risk: 0.06, label: '6%' },
        { id: 'B', name: 'Soldadura', risk: 0.22, label: '22%' },
        { id: 'C', name: 'Maquinaria', risk: 0.37, label: '37%' },
        { id: 'D', name: 'Almacén', risk: 0.42, label: '42%' },
        { id: 'E', name: 'Patio', risk: 0.18, label: '18%' },
        { id: 'F', name: 'Pasillo', risk: 0.04, label: '4%' },
        { id: 'G', name: 'Oficinas', risk: 0.01, label: '1%' },
        { id: 'H', name: 'Entrada', risk: 0.09, label: '9%' },
    ],

    weeklyActivity: [
        { day: 'LUN', ok: 85, fail: 12 },
        { day: 'MAR', ok: 90, fail: 8 },
        { day: 'MIÉ', ok: 78, fail: 19 },
        { day: 'JUE', ok: 88, fail: 10 },
        { day: 'VIE', ok: 72, fail: 22 },
        { day: 'SÁB', ok: 94, fail: 5 },
        { day: 'HOY', ok: 80, fail: 16 },
    ],

    // ─── KPIs ───
    kpis: {
        compliance: 82,
        activeAlerts: 5,
        totalEmployees: 8,
        camerasOnline: 5,
        infractions_day: 26,
        cameras_total: 6,
    },

    getStatusLabel(s) {
        return { active: 'Activo', warning: 'Advertencia', danger: 'Riesgo Alto', offline: 'Desconectado', online: 'En Línea', warn: 'Señal Débil', resolved: 'Resuelto' }[s] || s;
    },
    getInitials(name) {
        return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    },
    riskColor(risk) {
        if (risk < 0.1) return { bg: '#00e67618', text: '#00e676', border: '#00e67640' };
        if (risk < 0.2) return { bg: '#ffd60018', text: '#ffd600', border: '#ffd60040' };
        if (risk < 0.35) return { bg: '#ff6b1a18', text: '#ff6b1a', border: '#ff6b1a40' };
        return { bg: '#ff3d5720', text: '#ff3d57', border: '#ff3d5740' };
    }
};