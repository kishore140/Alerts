/* ═══════════════════════════════════════════════
   ALERTPULSE — app.js
   All interactivity: nav, modal, CRUD, history, plugins
═══════════════════════════════════════════════ */

// ── DATA STORE ────────────────────────────────
let alerts = [
    { id: 1, name: 'High Error Rate — Orders DB', freq: 'Every 5 min',   plugin: 'MySQL',      status: 'active',  notify: 'Email + WhatsApp' },
    { id: 2, name: 'Low Inventory Threshold',     freq: 'Every 1 hr',    plugin: 'PostgreSQL', status: 'warning', notify: 'WhatsApp' },
    { id: 3, name: 'Failed Login Attempts',       freq: 'Every 15 min',  plugin: 'MySQL',      status: 'active',  notify: 'Email' },
    { id: 4, name: 'Revenue Drop Alert',          freq: 'Every 30 min',  plugin: 'PostgreSQL', status: 'active',  notify: 'Email + WhatsApp' },
    { id: 5, name: 'Slow Query Monitor',          freq: 'Every 2 hr',    plugin: 'MySQL',      status: 'off',     notify: 'Email' },
  ];
  
  const historyData = [
    { ts: '2025-07-14 09:45:02', name: 'High Error Rate — Orders DB', plugin: 'MySQL',      status: 'triggered', rows: 23, notify: '📧 Email, 📱 WA',  dur: '142ms' },
    { ts: '2025-07-14 09:30:01', name: 'High Error Rate — Orders DB', plugin: 'MySQL',      status: 'skipped',   rows: 0,  notify: '—',                dur: '89ms' },
    { ts: '2025-07-14 09:00:00', name: 'Low Inventory Threshold',     plugin: 'PostgreSQL', status: 'triggered', rows: 7,  notify: '📱 WA',            dur: '214ms' },
    { ts: '2025-07-14 08:45:00', name: 'Failed Login Attempts',       plugin: 'MySQL',      status: 'error',     rows: '-', notify: '—',               dur: 'timeout' },
    { ts: '2025-07-14 08:30:01', name: 'Failed Login Attempts',       plugin: 'MySQL',      status: 'triggered', rows: 3,  notify: '📧 Email',         dur: '103ms' },
    { ts: '2025-07-14 08:00:00', name: 'Revenue Drop Alert',          plugin: 'PostgreSQL', status: 'skipped',   rows: 0,  notify: '—',                dur: '97ms' },
    { ts: '2025-07-14 07:30:00', name: 'High Error Rate — Orders DB', plugin: 'MySQL',      status: 'triggered', rows: 11, notify: '📧 Email, 📱 WA',  dur: '138ms' },
    { ts: '2025-07-14 07:00:00', name: 'Revenue Drop Alert',          plugin: 'PostgreSQL', status: 'triggered', rows: 2,  notify: '📧 Email, 📱 WA',  dur: '189ms' },
    { ts: '2025-07-14 06:45:00', name: 'Slow Query Monitor',          plugin: 'MySQL',      status: 'skipped',   rows: 0,  notify: '—',                dur: '201ms' },
    { ts: '2025-07-13 22:00:00', name: 'High Error Rate — Orders DB', plugin: 'MySQL',      status: 'error',     rows: '-', notify: '—',               dur: 'timeout' },
    { ts: '2025-07-13 20:30:00', name: 'Revenue Drop Alert',          plugin: 'PostgreSQL', status: 'triggered', rows: 5,  notify: '📧 Email, 📱 WA',  dur: '177ms' },
    { ts: '2025-07-13 18:00:00', name: 'Failed Login Attempts',       plugin: 'MySQL',      status: 'triggered', rows: 9,  notify: '📧 Email',         dur: '118ms' },
  ];
  
  const pluginPorts = { mysql: '3306', postgres: '5432', mongodb: '27017', redis: '6379', clickhouse: '8123', sqlite: '' };
  let nextId = 6;
  
  // ── NAVIGATION ───────────────────────────────
  function switchNav(viewName) {
    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.view === viewName);
    });
    // Update view
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + viewName);
    if (target) target.classList.add('active');
  }
  
  // ── ALERTS RENDERING ─────────────────────────
  function renderAlerts(list) {
    const container = document.getElementById('alertsList');
    if (!list.length) {
      container.innerHTML = `
        <div style="text-align:center;padding:60px 20px;color:var(--muted)">
          <div style="font-size:32px;margin-bottom:12px">🔔</div>
          <div style="font-size:14px;margin-bottom:6px;color:var(--text-dim)">No alerts found</div>
          <div style="font-size:12px">Try a different search or create a new alert</div>
        </div>`;
      return;
    }
    container.innerHTML = list.map(a => `
      <div class="alert-card" id="card-${a.id}">
        <div class="alert-indicator ${a.status}"></div>
        <div class="alert-info">
          <div class="alert-name">${a.name}</div>
          <div class="alert-meta">
            <span class="alert-meta-item">⏱ ${a.freq}</span>
            <span class="alert-meta-item">🔌 ${a.plugin}</span>
            <span class="alert-meta-item">📣 ${a.notify}</span>
          </div>
        </div>
        <div class="alert-actions">
          <button class="act-btn" onclick="editAlert(${a.id})">Edit</button>
          <button class="act-btn del" onclick="deleteAlert(${a.id})">✕</button>
        </div>
      </div>
    `).join('');
  }
  
  function filterAlerts() {
    const q = document.getElementById('alertSearch').value.toLowerCase();
    const filtered = alerts.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.plugin.toLowerCase().includes(q)
    );
    renderAlerts(filtered);
  }
  
  function deleteAlert(id) {
    const card = document.getElementById('card-' + id);
    if (card) {
      card.style.transition = 'all .25s';
      card.style.opacity = '0';
      card.style.transform = 'translateX(20px)';
      setTimeout(() => {
        alerts = alerts.filter(a => a.id !== id);
        renderAlerts(alerts);
        updateBadge();
        showToast('Alert deleted', 'info');
      }, 250);
    }
  }
  
  function editAlert(id) {
    const a = alerts.find(x => x.id === id);
    if (!a) return;
    openModal();
    document.getElementById('alertName').value = a.name;
    showToast('Edit mode — update fields and save', 'info');
  }
  
  function updateBadge() {
    const active = alerts.filter(a => a.status === 'active' || a.status === 'warning').length;
    const badge = document.getElementById('alertBadge');
    badge.textContent = active;
    badge.style.display = active ? '' : 'none';
  }
  
  // ── MODAL ─────────────────────────────────────
  function openModal() {
    document.getElementById('modalOverlay').classList.add('open');
    resetModal();
  }
  
  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
  }
  
  function handleOverlayClick(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  }
  
  function resetModal() {
    document.getElementById('alertName').value = '';
    document.getElementById('alertFreq').value = '5m';
    document.getElementById('pluginSelect').value = '';
    document.getElementById('alertQuery').value = '';
    document.getElementById('dbHost').value = '';
    document.getElementById('dbPort').value = '';
    document.getElementById('dbUser').value = '';
    document.getElementById('dbPass').value = '';
    document.getElementById('dbName').value = '';
    document.getElementById('notifyEmail').checked = true;
    document.getElementById('notifyWA').checked = false;
    document.getElementById('testResult').textContent = '';
    document.getElementById('testResult').className = 'test-result';
    // Collapse sections
    document.getElementById('section-db').classList.add('collapsed');
    document.getElementById('section-query').classList.add('collapsed');
    document.getElementById('section-notify').classList.add('collapsed');
  }
  
  function onPluginChange() {
    const val = document.getElementById('pluginSelect').value;
    const dbSec     = document.getElementById('section-db');
    const querySec  = document.getElementById('section-query');
    const notifySec = document.getElementById('section-notify');
    const portInput = document.getElementById('dbPort');
    const dbNameGrp = document.getElementById('dbNameGroup');
  
    if (val) {
      dbSec.classList.remove('collapsed');
      querySec.classList.remove('collapsed');
      notifySec.classList.remove('collapsed');
      portInput.placeholder = pluginPorts[val] || '';
      portInput.value = pluginPorts[val] || '';
      // Redis & SQLite don't need a database name
      dbNameGrp.style.display = (val === 'redis') ? 'none' : '';
      // Update query placeholder
      const queryEl = document.getElementById('alertQuery');
      if (val === 'mongodb') {
        queryEl.placeholder = '{ collection: "orders", filter: { status: "failed" } }';
      } else if (val === 'redis') {
        queryEl.placeholder = 'KEY: failed_jobs\nCheck if value > 0';
      } else {
        queryEl.placeholder = "SELECT * FROM orders\nWHERE status = 'failed'\n  AND created_at > NOW() - INTERVAL 5 MINUTE;";
      }
    } else {
      dbSec.classList.add('collapsed');
      querySec.classList.add('collapsed');
      notifySec.classList.add('collapsed');
    }
  }
  
  function saveAlert() {
    const name   = document.getElementById('alertName').value.trim();
    const plugin = document.getElementById('pluginSelect').value;
    const freq   = document.getElementById('alertFreq');
    const freqText = freq.options[freq.selectedIndex].text.replace('Every ', '').replace('ery ', '');
  
    if (!name) { showToast('Please enter an alert name', 'error'); document.getElementById('alertName').focus(); return; }
    if (!plugin) { showToast('Please select a plugin', 'error'); document.getElementById('pluginSelect').focus(); return; }
    if (!document.getElementById('dbHost').value.trim()) { showToast('Please enter the database host', 'error'); return; }
    if (!document.getElementById('alertQuery').value.trim()) { showToast('Please enter a query', 'error'); return; }
  
    const notifyParts = [];
    if (document.getElementById('notifyEmail').checked) notifyParts.push('Email');
    if (document.getElementById('notifyWA').checked) notifyParts.push('WhatsApp');
    if (!notifyParts.length) { showToast('Select at least one notification channel', 'error'); return; }
  
    const pluginLabels = { mysql:'MySQL', postgres:'PostgreSQL', mongodb:'MongoDB', redis:'Redis', clickhouse:'ClickHouse', sqlite:'SQLite' };
  
    alerts.unshift({
      id: nextId++,
      name,
      freq: 'Every ' + freqText,
      plugin: pluginLabels[plugin],
      status: 'active',
      notify: notifyParts.join(' + ')
    });
  
    renderAlerts(alerts);
    updateBadge();
    closeModal();
    showToast(`Alert "${name}" created successfully!`, 'success');
  }
  
  function testConnection() {
    const host = document.getElementById('dbHost').value.trim();
    const user = document.getElementById('dbUser').value.trim();
    const pass = document.getElementById('dbPass').value.trim();
    const resultEl = document.getElementById('testResult');
  
    if (!host || !user || !pass) {
      resultEl.textContent = '⚠ Fill host, username and password first';
      resultEl.className = 'test-result err';
      return;
    }
  
    resultEl.textContent = '⟳ Testing…';
    resultEl.className = 'test-result';
  
    // Simulate async test
    setTimeout(() => {
      const ok = Math.random() > 0.3;
      if (ok) {
        resultEl.textContent = '✓ Connection successful';
        resultEl.className = 'test-result ok';
      } else {
        resultEl.textContent = '✕ Connection refused — check credentials';
        resultEl.className = 'test-result err';
      }
    }, 1400);
  }
  
  function togglePwd(inputId, btn) {
    const inp = document.getElementById(inputId);
    if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
    else { inp.type = 'password'; btn.textContent = '👁'; }
  }
  
  // ── HISTORY ───────────────────────────────────
  function renderHistory(data) {
    const tbody = document.getElementById('historyBody');
    tbody.innerHTML = data.map(r => `
      <tr>
        <td class="ts">${r.ts}</td>
        <td>${r.name}</td>
        <td>${r.plugin}</td>
        <td><span class="status-pill ${r.status}">${
          r.status === 'triggered' ? '● Triggered' :
          r.status === 'skipped'   ? '○ Skipped' : '✕ Error'
        }</span></td>
        <td style="font-family:var(--font-mono);font-size:12px">${r.rows}</td>
        <td style="font-size:12px">${r.notify}</td>
        <td style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim)">${r.dur}</td>
      </tr>
    `).join('');
    updateSummary(data);
  }
  
  function updateSummary(data) {
    document.getElementById('sumTriggered').textContent = data.filter(r => r.status === 'triggered').length;
    document.getElementById('sumSkipped').textContent   = data.filter(r => r.status === 'skipped').length;
    document.getElementById('sumError').textContent     = data.filter(r => r.status === 'error').length;
    document.getElementById('sumNotified').textContent  = data.filter(r => r.notify !== '—').length;
  }
  
  function setTimeRange(btn, range) {
    document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('customRangeInputs').classList.remove('visible');
  
    const now = new Date('2025-07-14');
    let filtered;
    if (range === '1d') {
      filtered = historyData.filter(r => r.ts.startsWith('2025-07-14'));
    } else if (range === '7d') {
      filtered = historyData;
    } else if (range === '1m') {
      filtered = historyData;
    }
    renderHistory(filtered);
  }
  
  function toggleCustomRange() {
    const el = document.getElementById('customRangeInputs');
    const btn = document.getElementById('customRangeBtn');
    const visible = el.classList.toggle('visible');
    btn.classList.toggle('active', visible);
    document.querySelectorAll('.time-btn:not(#customRangeBtn)').forEach(b => b.classList.remove('active'));
  }
  
  function applyCustomRange() {
    const from = document.getElementById('dateFrom').value;
    const to   = document.getElementById('dateTo').value;
    if (!from || !to) { showToast('Select both from and to dates', 'error'); return; }
    if (from > to) { showToast('From date must be before To date', 'error'); return; }
    const filtered = historyData.filter(r => {
      const d = r.ts.split(' ')[0];
      return d >= from && d <= to;
    });
    renderHistory(filtered);
    showToast(`Showing ${filtered.length} entries for selected range`, 'info');
  }
  
  // ── PLUGINS ───────────────────────────────────
  function togglePlugin(checkbox, name) {
    const label = checkbox.closest('.plugin-card');
    if (checkbox.checked) {
      showToast(`${name} plugin enabled`, 'success');
    } else {
      showToast(`${name} plugin disabled`, 'info');
    }
  }
  
  // ── TOAST ─────────────────────────────────────
  let toastTimer;
  function showToast(msg, type = 'info') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `toast ${type} show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove('show'); }, 3200);
  }
  
  // ── KEYBOARD ──────────────────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
  
  // ── INIT ──────────────────────────────────────
  (function init() {
    // Set date defaults for history custom range
    const today = new Date().toISOString().split('T')[0];
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
    document.getElementById('dateTo').value = today;
    document.getElementById('dateFrom').value = weekAgo;
  
    // Render initial data
    renderAlerts(alerts);
    renderHistory(historyData.filter(r => r.ts.startsWith('2025-07-14')));
    updateBadge();
  })();