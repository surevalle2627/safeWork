

const Employees = {
  filter: 'all',
  search: '',
  editId: null,

  init() {
    this.render();
    this.bindSearch();
  },

  bindSearch() {
    document.getElementById('emp-search')?.addEventListener('input', e => {
      this.search = e.target.value.toLowerCase();
      this.render();
    });
  },

  filtered() {
    return SW_DATA.employees.filter(e => {
      const matchFilter = this.filter === 'all' || e.status === this.filter;
      const matchSearch = !this.search ||
        e.name.toLowerCase().includes(this.search) ||
        e.area.toLowerCase().includes(this.search) ||
        e.id.toLowerCase().includes(this.search);
      return matchFilter && matchSearch;
    });
  },

  setFilter(f) {
    this.filter = f;
    document.querySelectorAll('#emp-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.filter === f);
    });
    this.render();
  },

  render() {
    const list = this.filtered();
    const tbody = document.getElementById('emp-tbody');
    if (!tbody) return;

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
        <p>No se encontraron empleados</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(e => {
      const eppIcons = [
        { label: 'Casco', ok: e.helmet },
        { label: 'Chaleco', ok: e.vest },
        { label: 'Guantes', ok: e.gloves },
      ].map(ep => `
        <span title="${ep.label}" style="color:${ep.ok ? 'var(--status-ok)' : 'var(--status-danger)'}; font-size:16px;">
          ${ep.ok ? '●' : '○'}
        </span>
      `).join('');

      return `
        <tr>
          <td>
            <div class="employee-cell">
              <div class="employee-avatar">${SW_DATA.getInitials(e.name)}</div>
              <div>
                <div style="font-weight:600;color:var(--text-primary)">${e.name}</div>
                <div style="font-size:11px;color:var(--text-muted);font-family:var(--font-mono)">${e.id}</div>
              </div>
            </div>
          </td>
          <td>${e.area}</td>
          <td>${e.shift}</td>
          <td>
            <div style="display:flex;align-items:center;gap:6px;">
              <div class="progress-bar" style="width:80px">
                <div class="progress-fill" style="width:${e.compliance}%;background:${UI.complianceColor(e.compliance)}"></div>
              </div>
              <span style="font-family:var(--font-mono);font-size:12px;color:${UI.complianceColor(e.compliance)}">${e.compliance}%</span>
            </div>
          </td>
          <td><div style="display:flex;gap:4px;align-items:center;">${eppIcons}</div></td>
          <td>
            <span style="font-family:var(--font-mono);font-size:13px;color:${e.infractions > 5 ? 'var(--status-danger)' : e.infractions > 0 ? 'var(--status-warn)' : 'var(--status-ok)'}">
              ${e.infractions}
            </span>
          </td>
          <td>${UI.statusBadge(e.status)}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-ghost" style="padding:5px 10px;font-size:12px;" onclick="Employees.openEdit('${e.id}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                Editar
              </button>
              <button class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="Employees.remove('${e.id}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  },

  openAdd() {
    this.editId = null;
    document.getElementById('emp-modal-title').textContent = 'Agregar Empleado';
    document.getElementById('emp-form').reset();
    UI.openModal('emp-modal');
  },

  openEdit(id) {
    const emp = SW_DATA.employees.find(e => e.id === id);
    if (!emp) return;
    this.editId = id;
    document.getElementById('emp-modal-title').textContent = 'Editar Empleado';
    document.getElementById('emp-name').value = emp.name;
    document.getElementById('emp-area').value = emp.area;
    document.getElementById('emp-shift').value = emp.shift;
    document.getElementById('emp-status').value = emp.status;
    UI.openModal('emp-modal');
  },

  save() {
    const name = document.getElementById('emp-name').value.trim();
    const area = document.getElementById('emp-area').value;
    const shift = document.getElementById('emp-shift').value;
    const status = document.getElementById('emp-status').value;
    if (!name) { UI.toast('El nombre es obligatorio', 'err'); return; }

    if (this.editId) {
      const emp = SW_DATA.employees.find(e => e.id === this.editId);
      if (emp) { emp.name = name; emp.area = area; emp.shift = shift; emp.status = status; }
      UI.toast(`${name} actualizado correctamente`, 'ok');
    } else {
      const newId = `EMP-${String(SW_DATA.employees.length + 1).padStart(3, '0')}`;
      SW_DATA.employees.push({ id: newId, name, area, shift, status, compliance: 100, helmet: true, vest: true, gloves: true, infractions: 0 });
      UI.toast(`${name} registrado en el sistema`, 'ok');
      SW_DATA.kpis.totalEmployees++;
    }
    UI.closeModal('emp-modal');
    this.render();
    Dashboard.renderStats();
  },

  remove(id) {
    const emp = SW_DATA.employees.find(e => e.id === id);
    if (!emp) return;
    UI.confirm(`¿Eliminar a ${emp.name} del sistema?`, () => {
      SW_DATA.employees = SW_DATA.employees.filter(e => e.id !== id);
      SW_DATA.kpis.totalEmployees = SW_DATA.employees.length;
      this.render();
      Dashboard.renderStats();
      UI.toast(`${emp.name} eliminado`, 'info');
    });
  }
};