// ============================================================
// VOE AUTOMATION PLATFORM - APPLICATION LOGIC
// ============================================================

// ---- STATE ----
let currentPage = 'dashboard';
let selectedRequest = null;

// ---- INITIALIZATION ----
document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  renderRequestQueue();
  renderDuplicates();
  renderWorkflows();
  renderAutoReply();
  renderSystems();
  populateAIRequestSelect();
  setupNavigation();
  setupSearch();
  updateHeaderTime();
  setInterval(updateHeaderTime, 60000);

  // Live duplicate check on intake form
  ['intakeFirstName','intakeLastName','intakeSSN'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', liveDuplicateCheck);
  });
});

// ---- NAVIGATION ----
function setupNavigation() {
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', () => {
      showPage(item.dataset.page);
    });
  });
}

function showPage(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  const titles = {
    dashboard: 'Dashboard',
    requests: 'Request Queue',
    detail: 'Request Detail',
    intake: 'New Request Intake',
    duplicates: 'Duplicate Detection',
    'ai-agent': 'AI Agent',
    workflows: 'Workflow Templates',
    'auto-reply': 'Auto-Reply Configuration',
    systems: 'Backend Data Systems'
  };
  document.getElementById('pageTitle').textContent = titles[page] || 'Dashboard';
}

function updateHeaderTime() {
  const now = new Date();
  document.getElementById('headerTime').textContent = now.toLocaleString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  });
}

// ---- GLOBAL SEARCH ----
function setupSearch() {
  document.getElementById('globalSearch').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (q.length < 2) return;

    const results = DATA.requests.filter(r =>
      r.id.toLowerCase().includes(q) ||
      r.trackingId.toLowerCase().includes(q) ||
      r.employeeName.toLowerCase().includes(q) ||
      r.employeeSsnLast4.includes(q) ||
      r.requestorName.toLowerCase().includes(q)
    );

    if (results.length > 0) {
      showPage('requests');
      renderRequestQueue(results);
    }
  });
}

// ---- UTILITY FUNCTIONS ----
function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true
  });
}

function getStatusClass(status) {
  const map = {
    'New': 'status-new',
    'In Progress': 'status-inprogress',
    'Completed': 'status-completed',
    'Overdue': 'status-overdue',
    'Duplicate Detected': 'status-duplicate',
    'Pending - Multi-System': 'status-pending'
  };
  return map[status] || 'status-new';
}

function getChannelClass(channel) {
  const map = { 'Email': 'channel-email', 'Fax': 'channel-fax', 'Self-Service Portal': 'channel-portal' };
  return map[channel] || '';
}

function getChannelIcon(channel) {
  const map = { 'Email': '&#9993;', 'Fax': '&#128424;', 'Self-Service Portal': '&#127760;' };
  return map[channel] || '';
}

function getPriorityClass(p) {
  return 'priority-' + p.toLowerCase();
}

// ---- DASHBOARD ----
function renderDashboard() {
  const m = DATA.metrics.thisMonth;

  const kpiGrid = document.getElementById('kpiGrid');
  kpiGrid.innerHTML = `
    <div class="kpi-card highlight-blue">
      <div class="kpi-label">Total Requests (Month)</div>
      <div class="kpi-value">${m.totalRequests}</div>
      <div class="kpi-change up">&#9650; 7% vs last month</div>
    </div>
    <div class="kpi-card highlight-green">
      <div class="kpi-label">Completed</div>
      <div class="kpi-value">${m.completed}</div>
      <div class="kpi-change up">80.8% completion rate</div>
    </div>
    <div class="kpi-card highlight-orange">
      <div class="kpi-label">In Progress</div>
      <div class="kpi-value">${m.inProgress + m.newRequests}</div>
      <div class="kpi-change">${m.newRequests} new today</div>
    </div>
    <div class="kpi-card highlight-red">
      <div class="kpi-label">Overdue</div>
      <div class="kpi-value">${m.overdue}</div>
      <div class="kpi-change down">1 requires immediate attention</div>
    </div>
    <div class="kpi-card highlight-purple">
      <div class="kpi-label">Duplicates Caught</div>
      <div class="kpi-value">${m.duplicatesDetected}</div>
      <div class="kpi-change up">Saved ~${m.duplicatesDetected * 3.5} hrs manual work</div>
    </div>
    <div class="kpi-card highlight-green">
      <div class="kpi-label">AI Auto-Populated</div>
      <div class="kpi-value">${m.aiAutoPopulated}</div>
      <div class="kpi-change up">66% auto-fill rate</div>
    </div>
  `;

  renderTrendChart();
  renderBreakdowns();
  renderRecentRequests();
  renderTeamTable();
  renderSystemStatus();
}

function renderTrendChart() {
  const chart = document.getElementById('trendChart');
  const data = DATA.metrics.weeklyTrend;
  const max = Math.max(...data.map(d => d.count));

  chart.innerHTML = data.map(d => {
    const h = (d.count / max) * 100;
    const isLast = d === data[data.length - 1];
    return `<div class="bar" style="height:${h}%;background:${isLast ? 'var(--primary)' : 'var(--primary-light)'};border:1px solid ${isLast ? 'var(--primary)' : 'var(--primary)'};opacity:${isLast ? 1 : 0.7};">
      <span class="bar-value">${d.count}</span>
      <span class="bar-label">${d.week}</span>
    </div>`;
  }).join('');
}

function renderBreakdowns() {
  const ch = DATA.metrics.channelBreakdown;
  document.getElementById('channelBreakdown').innerHTML = `
    <div class="legend-item"><span class="legend-dot" style="background:#3b82f6;"></span> Email <span class="legend-value">${ch.email}%</span></div>
    <div class="legend-item"><span class="legend-dot" style="background:#ec4899;"></span> Fax <span class="legend-value">${ch.fax}%</span></div>
    <div class="legend-item"><span class="legend-dot" style="background:#10b981;"></span> Portal <span class="legend-value">${ch.portal}%</span></div>
    <div style="display:flex;height:12px;border-radius:6px;overflow:hidden;margin-top:8px;">
      <div style="width:${ch.email}%;background:#3b82f6;"></div>
      <div style="width:${ch.fax}%;background:#ec4899;"></div>
      <div style="width:${ch.portal}%;background:#10b981;"></div>
    </div>
  `;

  const vt = DATA.metrics.verificationTypeBreakdown;
  document.getElementById('typeBreakdown').innerHTML = `
    <div class="legend-item"><span class="legend-dot" style="background:#8b5cf6;"></span> Emp + Income <span class="legend-value">${vt.employmentIncome}%</span></div>
    <div class="legend-item"><span class="legend-dot" style="background:#06b6d4;"></span> Employment Only <span class="legend-value">${vt.employmentOnly}%</span></div>
    <div class="legend-item"><span class="legend-dot" style="background:#f59e0b;"></span> Income Only <span class="legend-value">${vt.incomeOnly}%</span></div>
    <div style="display:flex;height:12px;border-radius:6px;overflow:hidden;margin-top:8px;">
      <div style="width:${vt.employmentIncome}%;background:#8b5cf6;"></div>
      <div style="width:${vt.employmentOnly}%;background:#06b6d4;"></div>
      <div style="width:${vt.incomeOnly}%;background:#f59e0b;"></div>
    </div>
  `;

  const tr = DATA.metrics.topRequestors;
  const maxCount = Math.max(...tr.map(t => t.count));
  document.getElementById('topRequestors').innerHTML = tr.map(t => `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      <span style="font-size:12px;width:160px;color:var(--gray-600);">${t.name}</span>
      <div style="flex:1;height:14px;background:var(--gray-100);border-radius:4px;overflow:hidden;">
        <div style="width:${(t.count/maxCount)*100}%;height:100%;background:var(--primary);border-radius:4px;"></div>
      </div>
      <span style="font-size:12px;font-weight:600;width:24px;text-align:right;">${t.count}</span>
    </div>
  `).join('');
}

function renderRecentRequests() {
  const table = document.getElementById('recentRequestsTable');
  const recent = [...DATA.requests].sort((a, b) => new Date(b.receivedDate) - new Date(a.receivedDate)).slice(0, 5);

  table.innerHTML = `
    <thead><tr>
      <th>Tracking ID</th>
      <th>Employee</th>
      <th>Status</th>
      <th>Channel</th>
      <th>Received</th>
    </tr></thead>
    <tbody>
      ${recent.map(r => `
        <tr class="clickable" onclick="showRequestDetail('${r.id}')">
          <td><strong style="color:var(--primary);font-size:12px;">${r.trackingId}</strong></td>
          <td>${r.employeeName}</td>
          <td><span class="status ${getStatusClass(r.status)}"><span class="status-dot"></span>${r.status}</span></td>
          <td><span class="channel-badge ${getChannelClass(r.channel)}">${getChannelIcon(r.channel)} ${r.channel}</span></td>
          <td style="font-size:12px;color:var(--gray-500);">${formatDateTime(r.receivedDate)}</td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

function renderTeamTable() {
  const table = document.getElementById('teamTable');
  table.innerHTML = `
    <thead><tr><th>Team Member</th><th>Group</th><th>Active</th><th>Done Today</th></tr></thead>
    <tbody>
      ${DATA.team.map(t => `
        <tr>
          <td><strong>${t.name}</strong><br><span style="font-size:11px;color:var(--gray-500);">${t.role}</span></td>
          <td><span style="font-size:12px;">${t.group}</span></td>
          <td><span style="font-weight:600;color:${t.activeRequests > 2 ? 'var(--warning)' : 'var(--gray-700)'};">${t.activeRequests}</span></td>
          <td><span style="font-weight:600;color:var(--success);">${t.completedToday}</span></td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

function renderSystemStatus() {
  const grid = document.getElementById('systemStatusGrid');
  const systems = DATA.systemSources;

  grid.innerHTML = Object.entries(systems).map(([key, sys]) => {
    const statusColor = sys.status === 'Online' ? 'system-online' : 'system-degraded';
    const dsClass = key === 'workday' ? 'ds-workday' : key === 'boe' ? 'ds-boe' : key === 'peopleSoft' ? 'ds-peoplesoft' : 'ds-onbase';
    return `
      <div style="border:1px solid var(--gray-200);border-radius:8px;padding:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="data-source ${dsClass}">${sys.name}</span>
          <span class="system-status ${statusColor}"><span class="system-dot"></span>${sys.status}</span>
        </div>
        <div style="font-size:11px;color:var(--gray-500);margin-bottom:4px;">${sys.type}</div>
        <div style="font-size:12px;color:var(--gray-600);">Data: ${sys.dataRange}</div>
        <div style="font-size:12px;color:var(--gray-600);">Avg Response: ${sys.avgResponseTime}</div>
      </div>
    `;
  }).join('');
}

// ---- REQUEST QUEUE ----
function renderRequestQueue(filteredData) {
  const table = document.getElementById('requestQueueTable');
  let requests = filteredData || DATA.requests;

  if (!filteredData) {
    const statusFilter = document.getElementById('filterStatus').value;
    const channelFilter = document.getElementById('filterChannel').value;
    const priorityFilter = document.getElementById('filterPriority').value;

    if (statusFilter !== 'all') requests = requests.filter(r => r.status === statusFilter);
    if (channelFilter !== 'all') requests = requests.filter(r => r.channel === channelFilter);
    if (priorityFilter !== 'all') requests = requests.filter(r => r.priority === priorityFilter);
  }

  requests = [...requests].sort((a, b) => new Date(b.receivedDate) - new Date(a.receivedDate));

  table.innerHTML = `
    <thead><tr>
      <th>Request ID</th>
      <th>Tracking</th>
      <th>Employee</th>
      <th>Requestor</th>
      <th>Type</th>
      <th>Channel</th>
      <th>Priority</th>
      <th>Status</th>
      <th>Assigned</th>
      <th>Due</th>
      <th>Actions</th>
    </tr></thead>
    <tbody>
      ${requests.map(r => `
        <tr class="clickable" onclick="showRequestDetail('${r.id}')">
          <td style="font-size:12px;font-weight:500;">${r.id}</td>
          <td><strong style="color:var(--primary);font-size:12px;">${r.trackingId}</strong></td>
          <td>
            ${r.employeeName}<br>
            <span style="font-size:11px;color:var(--gray-400);">SSN: ${r.employeeSsnLast4}</span>
          </td>
          <td style="font-size:12px;">
            ${r.requestorName}<br>
            <span style="font-size:11px;color:var(--gray-400);">${r.requestorType}</span>
          </td>
          <td style="font-size:12px;">${r.verificationType}</td>
          <td><span class="channel-badge ${getChannelClass(r.channel)}">${getChannelIcon(r.channel)} ${r.channel}</span></td>
          <td><span class="priority ${getPriorityClass(r.priority)}"><span class="priority-dot"></span>${r.priority}</span></td>
          <td><span class="status ${getStatusClass(r.status)}"><span class="status-dot"></span>${r.status}</span></td>
          <td style="font-size:12px;">${r.assignedTo || '<span style="color:var(--gray-400);">Unassigned</span>'}</td>
          <td style="font-size:12px;${r.status === 'Overdue' ? 'color:var(--danger);font-weight:600;' : ''}">${formatDate(r.dueDate)}</td>
          <td>
            <button class="btn btn-secondary btn-xs" onclick="event.stopPropagation();showRequestDetail('${r.id}')">View</button>
            ${r.isDuplicate ? '<button class="btn btn-warning btn-xs" onclick="event.stopPropagation();">Merge</button>' : ''}
          </td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

// ---- REQUEST DETAIL ----
function showRequestDetail(requestId) {
  selectedRequest = DATA.requests.find(r => r.id === requestId);
  if (!selectedRequest) return;

  const r = selectedRequest;
  const emp = DATA.employees.find(e => e.id === r.employeeId);
  const docs = DATA.onbaseDocuments.filter(d => d.employeeId === r.employeeId);

  showPage('detail');
  document.getElementById('pageTitle').textContent = `Request: ${r.trackingId}`;

  let dupBanner = '';
  if (r.isDuplicate) {
    const orig = DATA.requests.find(x => x.id === r.duplicateOf);
    dupBanner = `
      <div class="duplicate-banner fade-in">
        <div class="dup-icon">&#9888;</div>
        <div class="dup-content" style="flex:1;">
          <h4>Duplicate Request Detected</h4>
          <p>This request has a <span class="match-score high">${r.duplicateScore}% match</span> with <strong>${r.duplicateOf}</strong> (${orig ? orig.trackingId : ''}).
          Same employee (SSN: ${r.employeeSsnLast4}), same requestor (${r.requestorName}).</p>
          <div style="margin-top:8px;display:flex;gap:8px;">
            <button class="btn btn-warning btn-sm" onclick="showRequestDetail('${r.duplicateOf}')">View Original</button>
            <button class="btn btn-secondary btn-sm">Merge Requests</button>
            <button class="btn btn-secondary btn-sm">Dismiss</button>
          </div>
        </div>
      </div>
    `;
  }

  // Workflow progress bar
  let workflowHtml = `<div class="workflow-progress">`;
  r.workflowSteps.forEach((step, i) => {
    const cls = i < r.workflowStep ? 'completed' : i === r.workflowStep ? 'current' : '';
    workflowHtml += `
      <div class="workflow-step ${cls}">
        <div class="workflow-step-line"></div>
        <div class="workflow-step-circle">${i < r.workflowStep ? '&#10003;' : i + 1}</div>
        <div class="workflow-step-label">${step}</div>
      </div>
    `;
  });
  workflowHtml += `</div>`;

  // Extracted data panel
  let extractedHtml = '';
  if (r.extractedData) {
    extractedHtml = `
      <div class="card mb-16">
        <div class="card-header">
          <h3>&#128196; PDF Extracted Data</h3>
          <span style="font-size:11px;color:var(--success);">AI Extraction Complete</span>
        </div>
        <div class="card-body">
          <div class="extracted-data">
            ${Object.entries(r.extractedData).map(([key, val]) => `
              <div class="extracted-field">
                <span class="field-label">${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</span>
                <span class="field-value">${val} <span class="confidence confidence-high">98%</span></span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Multi-system employee data
  let empDataHtml = '';
  if (emp) {
    empDataHtml = `
      <div class="card mb-16">
        <div class="card-header">
          <h3>&#128100; Employee Data (Multi-System View)</h3>
        </div>
        <div class="card-body">
          <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;">
            ${emp.workdayId ? '<span class="data-source ds-workday">Workday: ' + emp.workdayId + '</span>' : ''}
            ${emp.boeId ? '<span class="data-source ds-boe">BOE: ' + emp.boeId + '</span>' : ''}
            ${emp.peopleSoftId ? '<span class="data-source ds-peoplesoft">PeopleSoft: ' + emp.peopleSoftId + '</span>' : ''}
          </div>

          ${emp.workdayId ? `
          <div class="system-data-panel">
            <div class="system-data-header" style="background:#eff6ff;">
              <h4><span class="data-source ds-workday">Workday</span> Current Record</h4>
              <span style="font-size:11px;color:var(--gray-500);">Last updated: ${emp.lastUpdated}</span>
            </div>
            <div class="system-data-body">
              <div class="data-field-row"><span class="label">Employee ID</span><span class="value">${emp.id}</span></div>
              <div class="data-field-row"><span class="label">Full Name</span><span class="value">${emp.firstName} ${emp.lastName}</span></div>
              <div class="data-field-row"><span class="label">SSN</span><span class="value">${emp.ssn}</span></div>
              <div class="data-field-row"><span class="label">Status</span><span class="value"><span class="status ${emp.status === 'Active' ? 'status-completed' : 'status-overdue'}"><span class="status-dot"></span>${emp.status}</span></span></div>
              <div class="data-field-row"><span class="label">Job Title</span><span class="value">${emp.jobTitle}</span></div>
              <div class="data-field-row"><span class="label">Department</span><span class="value">${emp.department}</span></div>
              <div class="data-field-row"><span class="label">Hire Date</span><span class="value">${formatDate(emp.hireDate)}</span></div>
              ${emp.terminationDate ? `<div class="data-field-row"><span class="label">Termination Date</span><span class="value">${formatDate(emp.terminationDate)}</span></div>` : ''}
              <div class="data-field-row"><span class="label">Annual Salary</span><span class="value">$${emp.salary.toLocaleString()}</span></div>
              <div class="data-field-row"><span class="label">Pay Frequency</span><span class="value">${emp.payFrequency}</span></div>
              <div class="data-field-row"><span class="label">Manager</span><span class="value">${emp.manager}</span></div>
              <div class="data-field-row"><span class="label">Location</span><span class="value">${emp.location}</span></div>
            </div>
          </div>` : ''}

          ${emp.boeId ? `
          <div class="system-data-panel">
            <div class="system-data-header" style="background:#fffbeb;">
              <h4><span class="data-source ds-boe">BOE</span> Historical Record</h4>
              <span style="font-size:11px;color:var(--gray-500);">Legacy system</span>
            </div>
            <div class="system-data-body">
              <div class="data-field-row"><span class="label">BOE ID</span><span class="value">${emp.boeId}</span></div>
              <div class="data-field-row"><span class="label">Employee Name</span><span class="value">${emp.firstName} ${emp.lastName}</span></div>
              <div class="data-field-row"><span class="label">Historical Job Title</span><span class="value">${emp.jobTitle}</span></div>
              <div class="data-field-row"><span class="label">Department</span><span class="value">${emp.department}</span></div>
              <div class="data-field-row"><span class="label">Original Hire Date</span><span class="value">${formatDate(emp.hireDate)}</span></div>
              <div class="data-field-row"><span class="label">Salary (at time of record)</span><span class="value">$${emp.salary.toLocaleString()}</span></div>
            </div>
          </div>` : ''}

          ${emp.peopleSoftId ? `
          <div class="system-data-panel">
            <div class="system-data-header" style="background:#fdf2f8;">
              <h4><span class="data-source ds-peoplesoft">PeopleSoft</span> Archive Record</h4>
              <span style="font-size:11px;color:var(--gray-500);">Legacy archive</span>
            </div>
            <div class="system-data-body">
              <div class="data-field-row"><span class="label">PeopleSoft ID</span><span class="value">${emp.peopleSoftId}</span></div>
              <div class="data-field-row"><span class="label">Employee Name</span><span class="value">${emp.firstName} ${emp.lastName}</span></div>
              <div class="data-field-row"><span class="label">Hire Date</span><span class="value">${formatDate(emp.hireDate)}</span></div>
              <div class="data-field-row"><span class="label">Employment Type</span><span class="value">${emp.employmentType}</span></div>
            </div>
          </div>` : ''}

          ${docs.length > 0 ? `
          <div class="system-data-panel">
            <div class="system-data-header" style="background:#ecfdf5;">
              <h4><span class="data-source ds-onbase">Onbase</span> Documents (${docs.length})</h4>
            </div>
            <div class="system-data-body">
              ${docs.map(d => `
                <div class="data-field-row">
                  <span class="label">${d.docId} - ${d.type}</span>
                  <span class="value">${formatDate(d.date)} <button class="btn btn-secondary btn-xs">View</button></span>
                </div>
              `).join('')}
            </div>
          </div>` : ''}
        </div>
      </div>
    `;
  }

  // Timeline / Activity Log
  let timelineHtml = r.notes.map(n => {
    const iconClass = n.author === 'System' ? 'system' : n.author === 'AI Agent' ? 'ai' : 'human';
    const iconChar = n.author === 'System' ? '&#9881;' : n.author === 'AI Agent' ? '&#129302;' : '&#128100;';
    return `
      <div class="timeline-item">
        <div class="timeline-icon ${iconClass}">${iconChar}</div>
        <div class="timeline-content">
          <div class="time">${formatDateTime(n.date)}</div>
          <div class="author">${n.author}</div>
          <div class="text">${n.text}</div>
        </div>
      </div>
    `;
  }).join('');

  const content = document.getElementById('requestDetailContent');
  content.innerHTML = `
    <div class="fade-in">
      <div class="detail-header">
        <div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
            <button class="btn btn-secondary btn-sm" onclick="showPage('requests')">&larr; Back</button>
            <h2>${r.id}</h2>
            <span class="status ${getStatusClass(r.status)}"><span class="status-dot"></span>${r.status}</span>
          </div>
          <div class="detail-meta">
            <span class="detail-meta-item">&#128196; Tracking: <strong>${r.trackingId}</strong></span>
            <span class="detail-meta-item">${getChannelIcon(r.channel)} ${r.channel}</span>
            <span class="detail-meta-item">&#128197; Received: ${formatDateTime(r.receivedDate)}</span>
            <span class="detail-meta-item">&#9200; Due: <strong style="${r.status === 'Overdue' ? 'color:var(--danger);' : ''}">${formatDate(r.dueDate)}</strong></span>
            <span class="detail-meta-item">&#128100; ${r.assignedTo || 'Unassigned'}</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary btn-sm">&#9998; Edit</button>
          <button class="btn btn-success btn-sm" onclick="runAIForRequest('${r.id}')">&#129302; Run AI Agent</button>
        </div>
      </div>

      ${dupBanner}

      <!-- Workflow Progress -->
      <div class="card mb-16">
        <div class="card-header"><h3>Workflow Progress</h3></div>
        <div class="card-body">${workflowHtml}</div>
      </div>

      <div class="grid-2-1 mb-16">
        <div>
          <!-- Request Info -->
          <div class="card mb-16">
            <div class="card-header"><h3>Request Information</h3></div>
            <div class="card-body">
              <div class="data-field-row"><span class="label">Employee</span><span class="value">${r.employeeName} (SSN: ${r.employeeSsnLast4})</span></div>
              <div class="data-field-row"><span class="label">Verification Type</span><span class="value">${r.verificationType}</span></div>
              <div class="data-field-row"><span class="label">Requestor</span><span class="value">${r.requestorName}</span></div>
              <div class="data-field-row"><span class="label">Requestor Type</span><span class="value">${r.requestorType}</span></div>
              <div class="data-field-row"><span class="label">Requestor Email</span><span class="value">${r.requestorEmail || '—'}</span></div>
              <div class="data-field-row"><span class="label">Requestor Fax</span><span class="value">${r.requestorFax || '—'}</span></div>
              <div class="data-field-row"><span class="label">Auto-Reply Status</span><span class="value">${r.autoReplyStatus} ${r.autoReplySentAt ? '(' + formatDateTime(r.autoReplySentAt) + ')' : ''}</span></div>
              <div class="data-field-row"><span class="label">Assignment Group</span><span class="value">${r.assignmentGroup}</span></div>
            </div>
          </div>

          ${extractedHtml}
          ${empDataHtml}
        </div>

        <div>
          <!-- Activity Timeline -->
          <div class="card">
            <div class="card-header"><h3>Activity Timeline</h3></div>
            <div class="card-body">
              <div class="timeline">${timelineHtml}</div>
              <div style="margin-top:16px;">
                <textarea placeholder="Add a note..." style="width:100%;padding:8px;border:1px solid var(--gray-200);border-radius:8px;font-family:var(--font);font-size:13px;resize:vertical;min-height:60px;"></textarea>
                <button class="btn btn-primary btn-sm" style="margin-top:8px;">Add Note</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---- INTAKE / NEW REQUEST ----
function handleChannelChange() {
  const ch = document.getElementById('intakeChannel').value;
  document.getElementById('pdfUploadSection').style.display = (ch === 'Self-Service Portal') ? 'none' : 'block';
}

function simulatePDFExtraction() {
  const resultDiv = document.getElementById('extractionResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <div class="ai-agent-panel fade-in">
      <div class="ai-agent-header">
        <div class="ai-icon">&#129302;</div>
        <h4>AI PDF Extraction in Progress...</h4>
      </div>
      <div class="ai-step"><span class="ai-spinner">&#9696;</span> Scanning document...</div>
    </div>
  `;

  setTimeout(() => {
    resultDiv.innerHTML = `
      <div class="ai-agent-panel fade-in">
        <div class="ai-agent-header">
          <div class="ai-icon">&#129302;</div>
          <h4>AI PDF Extraction Complete</h4>
        </div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> Document type detected: VOE Request Form</div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> Employee name extracted: <strong>Robert Chen</strong></div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> SSN last 4 extracted: <strong>5521</strong></div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> Requestor: <strong>Chase Mortgage</strong></div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> Request type: <strong>Employment + Income</strong></div>
        <div class="ai-step"><span class="ai-check">&#10003;</span> Loan type: <strong>Mortgage Refinance</strong></div>
        <div style="margin-top:12px;">
          <button class="btn btn-primary btn-sm" onclick="autoFillFromExtraction()">Auto-Fill Form</button>
        </div>
      </div>
    `;
  }, 2000);
}

function autoFillFromExtraction() {
  document.getElementById('intakeFirstName').value = 'Robert';
  document.getElementById('intakeLastName').value = 'Chen';
  document.getElementById('intakeSSN').value = '5521';
  document.getElementById('intakeType').value = 'Employment + Income';
  document.getElementById('intakeRequestor').value = 'Chase Mortgage';
  document.getElementById('intakeRequestorEmail').value = 'verify@chase.com';
  document.getElementById('intakeRequestorType').value = 'Bank';

  // Trigger duplicate check
  liveDuplicateCheck();
  showAIPreview('EMP-19001');
}

function liveDuplicateCheck() {
  const firstName = document.getElementById('intakeFirstName').value.trim().toLowerCase();
  const lastName = document.getElementById('intakeLastName').value.trim().toLowerCase();
  const ssn = document.getElementById('intakeSSN').value.trim();

  const panel = document.getElementById('liveDuplicateCheck');

  if (!firstName && !lastName && !ssn) {
    panel.innerHTML = `<div class="empty-state"><div class="empty-icon">&#128270;</div><h4>Enter employee details</h4><p>Duplicate detection will run automatically as you type</p></div>`;
    return;
  }

  const matches = DATA.requests.filter(r => {
    let score = 0;
    if (ssn && r.employeeSsnLast4 === ssn) score += 50;
    if (lastName && r.employeeName.toLowerCase().includes(lastName)) score += 30;
    if (firstName && r.employeeName.toLowerCase().includes(firstName)) score += 20;
    return score > 30;
  });

  if (matches.length === 0) {
    panel.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <div style="font-size:32px;margin-bottom:8px;color:var(--success);">&#10003;</div>
        <h4 style="font-size:14px;color:var(--success);margin-bottom:4px;">No Duplicates Found</h4>
        <p style="font-size:12px;color:var(--gray-500);">No existing requests match the entered criteria</p>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div style="margin-bottom:12px;">
        <span class="status status-duplicate"><span class="status-dot"></span>${matches.length} Potential Match${matches.length > 1 ? 'es' : ''}</span>
      </div>
      ${matches.map(m => `
        <div style="border:1px solid var(--warning);border-radius:8px;padding:12px;margin-bottom:8px;background:#fffbeb;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:13px;">${m.trackingId}</strong> - ${m.employeeName}
              <div style="font-size:11px;color:var(--gray-500);margin-top:2px;">
                ${m.requestorName} | ${m.verificationType} | ${formatDate(m.receivedDate)}
              </div>
            </div>
            <span class="status ${getStatusClass(m.status)}"><span class="status-dot"></span>${m.status}</span>
          </div>
        </div>
      `).join('')}
    `;
  }
}

function showAIPreview(empId) {
  const emp = DATA.employees.find(e => e.id === empId);
  if (!emp) return;

  const panel = document.getElementById('aiPreview');
  panel.innerHTML = `
    <div class="ai-agent-panel fade-in">
      <div class="ai-agent-header">
        <div class="ai-icon">&#129302;</div>
        <h4>AI Agent: Employee Found</h4>
      </div>
      <div class="ai-step"><span class="ai-check">&#10003;</span> Found in <span class="data-source ds-workday">Workday</span> (${emp.workdayId || 'N/A'})</div>
      ${emp.boeId ? `<div class="ai-step"><span class="ai-check">&#10003;</span> Found in <span class="data-source ds-boe">BOE</span> (${emp.boeId})</div>` : `<div class="ai-step"><span class="ai-pending">&#9711;</span> Not in BOE</div>`}
      ${emp.peopleSoftId ? `<div class="ai-step"><span class="ai-check">&#10003;</span> Found in <span class="data-source ds-peoplesoft">PeopleSoft</span> (${emp.peopleSoftId})</div>` : `<div class="ai-step"><span class="ai-pending">&#9711;</span> Not in PeopleSoft</div>`}
      <hr style="margin:12px 0;border:none;border-top:1px solid #86efac;">
      <div style="font-size:12px;">
        <strong>${emp.firstName} ${emp.lastName}</strong> | ${emp.status} | ${emp.jobTitle}<br>
        Hire: ${formatDate(emp.hireDate)} ${emp.terminationDate ? '| Term: ' + formatDate(emp.terminationDate) : ''}<br>
        Salary: $${emp.salary.toLocaleString()} | ${emp.payFrequency}
      </div>
    </div>
  `;
}

function submitNewRequest() {
  const firstName = document.getElementById('intakeFirstName').value;
  const lastName = document.getElementById('intakeLastName').value;

  if (!firstName || !lastName) {
    alert('Please fill in at least the employee name.');
    return;
  }

  openModal('Request Submitted', `
    <div style="text-align:center;padding:20px;">
      <div style="font-size:48px;margin-bottom:12px;">&#9989;</div>
      <h3 style="margin-bottom:8px;">Request Created Successfully</h3>
      <p style="font-size:14px;color:var(--gray-600);margin-bottom:16px;">
        Tracking ID: <strong style="color:var(--primary);font-size:16px;">TRK-X9N3Z7</strong>
      </p>
      <div style="text-align:left;background:var(--gray-50);border-radius:8px;padding:16px;font-size:13px;">
        <div class="data-field-row"><span class="label">Employee</span><span class="value">${firstName} ${lastName}</span></div>
        <div class="data-field-row"><span class="label">Type</span><span class="value">${document.getElementById('intakeType').value}</span></div>
        <div class="data-field-row"><span class="label">Requestor</span><span class="value">${document.getElementById('intakeRequestor').value || 'N/A'}</span></div>
        <div class="data-field-row"><span class="label">Channel</span><span class="value">${document.getElementById('intakeChannel').value}</span></div>
        <div class="data-field-row"><span class="label">Auto-Reply</span><span class="value" style="color:var(--success);">Sent &#10003;</span></div>
        <div class="data-field-row"><span class="label">Duplicate Check</span><span class="value" style="color:var(--success);">Passed &#10003;</span></div>
      </div>
    </div>
  `, '<button class="btn btn-primary" onclick="closeModal()">Done</button>');
}

function clearIntakeForm() {
  ['intakeFirstName','intakeLastName','intakeSSN','intakeDOB','intakeRequestor','intakeRequestorEmail','intakeRequestorFax'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('extractionResult').style.display = 'none';
  liveDuplicateCheck();
}

// ---- DUPLICATES PAGE ----
function renderDuplicates() {
  const dups = DATA.requests.filter(r => r.isDuplicate);
  const container = document.getElementById('duplicatesList');

  container.innerHTML = dups.map(d => {
    const orig = DATA.requests.find(r => r.id === d.duplicateOf);
    return `
      <div class="duplicate-banner fade-in" style="margin-bottom:16px;">
        <div class="dup-icon">&#9888;</div>
        <div class="dup-content" style="flex:1;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <h4>${d.id} (${d.trackingId}) &rarr; Duplicate of ${d.duplicateOf} (${orig ? orig.trackingId : ''})</h4>
              <p style="margin-bottom:8px;">
                <strong>Employee:</strong> ${d.employeeName} (SSN: ${d.employeeSsnLast4})<br>
                <strong>Requestor:</strong> ${d.requestorName} (${d.requestorType})<br>
                <strong>Channel:</strong> ${d.channel} &rarr; received ${formatDateTime(d.receivedDate)}<br>
                <strong>Original Channel:</strong> ${orig ? orig.channel : ''} &rarr; received ${orig ? formatDateTime(orig.receivedDate) : ''}
              </p>
            </div>
            <span class="match-score high">${d.duplicateScore}%</span>
          </div>
          <div style="background:white;border-radius:6px;padding:10px;margin-bottom:8px;">
            <h5 style="font-size:12px;color:var(--gray-600);margin-bottom:6px;">Match Breakdown:</h5>
            <div style="display:flex;gap:16px;font-size:12px;">
              <span>&#10003; SSN Match: <strong>Exact</strong></span>
              <span>&#10003; Employee Name: <strong>Exact</strong></span>
              <span>&#10003; Requestor: <strong>Exact</strong></span>
              <span>&#10003; Request Type: <strong>Match</strong></span>
              <span>&#10003; Timeframe: <strong>Within ${Math.ceil(Math.abs(new Date(d.receivedDate) - new Date(orig?.receivedDate || d.receivedDate)) / (1000*60*60*24))} days</strong></span>
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-warning btn-sm">Merge & Close Duplicate</button>
            <button class="btn btn-secondary btn-sm" onclick="showRequestDetail('${d.id}')">View Duplicate</button>
            <button class="btn btn-secondary btn-sm" onclick="showRequestDetail('${d.duplicateOf}')">View Original</button>
            <button class="btn btn-secondary btn-sm">Mark as Not Duplicate</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ---- AI AGENT PAGE ----
function populateAIRequestSelect() {
  const select = document.getElementById('aiRequestSelect');
  const processable = DATA.requests.filter(r => !r.isDuplicate && r.status !== 'Completed');
  select.innerHTML = '<option value="">-- Select a request --</option>' +
    processable.map(r => `<option value="${r.id}">${r.trackingId} - ${r.employeeName} (${r.status})</option>`).join('');
}

function runAIAgent() {
  const selectVal = document.getElementById('aiRequestSelect').value;
  if (!selectVal) {
    // Default demo
    runAIForRequest('VOE-2026-0344');
    return;
  }
  runAIForRequest(selectVal);
}

function runAIForRequest(requestId) {
  const req = DATA.requests.find(r => r.id === requestId);
  if (!req) return;

  const emp = DATA.employees.find(e => e.id === req.employeeId);
  if (!emp) return;

  const docs = DATA.onbaseDocuments.filter(d => d.employeeId === req.employeeId);
  const output = document.getElementById('aiAgentOutput');

  // Step-by-step animation
  const steps = [
    { text: `Searching Workday for SSN ending in ${req.employeeSsnLast4}...`, delay: 500 },
    { text: emp.workdayId ? `Found in Workday: ${emp.firstName} ${emp.lastName} (${emp.workdayId})` : `Not found in Workday`, delay: 1200, done: true },
    { text: `Searching BOE/Back Office Environment...`, delay: 1800 },
    { text: emp.boeId ? `Found in BOE: ${emp.boeId} - Historical records available` : `Not found in BOE`, delay: 2800, done: true },
    { text: `Searching PeopleSoft...`, delay: 3200 },
    { text: emp.peopleSoftId ? `Found in PeopleSoft: ${emp.peopleSoftId}` : `Not found in PeopleSoft - Not required`, delay: 4500, done: true },
    { text: `Searching Onbase for documents...`, delay: 5000 },
    { text: `Found ${docs.length} document(s) in Onbase`, delay: 5800, done: true },
    { text: `Consolidating data from ${emp.dataSource}...`, delay: 6200 },
    { text: `Checking for data conflicts across systems...`, delay: 7000 },
    { text: `No conflicts detected. Data consolidated successfully.`, delay: 7800, done: true },
    { text: `Auto-populating verification form...`, delay: 8200 },
    { text: `Verification form populated successfully!`, delay: 9000, done: true, final: true }
  ];

  output.innerHTML = `
    <div class="ai-agent-panel">
      <div class="ai-agent-header">
        <div class="ai-icon">&#129302;</div>
        <h4>Processing: ${req.trackingId} - ${req.employeeName}</h4>
      </div>
      <div id="aiStepsContainer"></div>
    </div>
  `;

  const container = document.getElementById('aiStepsContainer');
  steps.forEach((step, i) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'ai-step fade-in';
      div.innerHTML = step.done
        ? `<span class="ai-check">&#10003;</span> ${step.text}`
        : `<span class="ai-spinner">&#9696;</span> ${step.text}`;
      container.appendChild(div);

      if (step.final) {
        setTimeout(() => showAIPopulatedForm(req, emp, docs), 500);
      }
    }, step.delay);
  });
}

function showAIPopulatedForm(req, emp, docs) {
  const formCard = document.getElementById('aiPopulatedFormCard');
  formCard.style.display = 'block';
  formCard.scrollIntoView({ behavior: 'smooth' });

  document.getElementById('aiPopulatedForm').innerHTML = `
    <div class="fade-in">
      <div style="background:var(--success-light);border:1px solid var(--success);border-radius:8px;padding:12px;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
        <span style="font-size:18px;">&#10003;</span>
        <span style="font-size:13px;color:#065f46;"><strong>AI Auto-Population Complete</strong> - All fields populated from ${emp.dataSource}. Please review before sending.</span>
      </div>

      <h4 style="font-size:14px;font-weight:600;margin-bottom:16px;">VERIFICATION OF EMPLOYMENT</h4>

      <div style="background:var(--gray-50);border-radius:8px;padding:16px;margin-bottom:16px;">
        <h5 style="font-size:12px;color:var(--gray-500);margin-bottom:8px;">EMPLOYEE INFORMATION</h5>
        <div class="form-row">
          <div class="form-group">
            <label>Full Name <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="${emp.firstName} ${emp.lastName}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>SSN</label>
            <input type="text" value="${emp.ssn}" readonly style="background:var(--gray-100);">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Date of Birth</label>
            <input type="text" value="${formatDate(emp.dob)}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Employee ID <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="${emp.id}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
      </div>

      <div style="background:var(--gray-50);border-radius:8px;padding:16px;margin-bottom:16px;">
        <h5 style="font-size:12px;color:var(--gray-500);margin-bottom:8px;">EMPLOYMENT DETAILS</h5>
        <div class="form-row">
          <div class="form-group">
            <label>Employment Status <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="${emp.status}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Job Title <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="${emp.jobTitle}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Department <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="${emp.department}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Employment Type</label>
            <input type="text" value="${emp.employmentType}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Original Hire Date ${emp.boeId ? '<span class="data-source ds-boe" style="font-size:9px;">BOE</span>' : '<span class="data-source ds-workday" style="font-size:9px;">Workday</span>'}</label>
            <input type="text" value="${formatDate(emp.hireDate)}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Termination Date</label>
            <input type="text" value="${emp.terminationDate ? formatDate(emp.terminationDate) : 'N/A - Currently Employed'}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Manager</label>
            <input type="text" value="${emp.manager}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Work Location</label>
            <input type="text" value="${emp.location}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
      </div>

      ${req.verificationType.includes('Income') ? `
      <div style="background:var(--gray-50);border-radius:8px;padding:16px;margin-bottom:16px;">
        <h5 style="font-size:12px;color:var(--gray-500);margin-bottom:8px;">INCOME INFORMATION</h5>
        <div class="form-row">
          <div class="form-group">
            <label>Current Annual Salary <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="$${emp.salary.toLocaleString()}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Pay Frequency</label>
            <input type="text" value="${emp.payFrequency}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>YTD Gross Earnings <span class="data-source ds-workday" style="font-size:9px;">Workday</span></label>
            <input type="text" value="$${Math.round(emp.salary / 12 * 2.3).toLocaleString()}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Bonus/Commission</label>
            <input type="text" value="N/A" style="background:var(--gray-100);">
          </div>
        </div>
      </div>` : ''}

      <div style="background:var(--gray-50);border-radius:8px;padding:16px;margin-bottom:16px;">
        <h5 style="font-size:12px;color:var(--gray-500);margin-bottom:8px;">REQUESTOR INFORMATION</h5>
        <div class="form-row">
          <div class="form-group">
            <label>Requestor Company</label>
            <input type="text" value="${req.requestorName}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
          <div class="form-group">
            <label>Contact Email</label>
            <input type="text" value="${req.requestorEmail || ''}" style="background:#f0fdf4;border-color:#86efac;">
          </div>
        </div>
      </div>

      ${docs.length > 0 ? `
      <div style="background:#ecfdf5;border:1px solid #86efac;border-radius:8px;padding:12px;margin-bottom:16px;">
        <h5 style="font-size:12px;color:#065f46;margin-bottom:8px;">&#128196; SUPPORTING DOCUMENTS FROM ONBASE</h5>
        ${docs.map(d => `<div style="font-size:12px;padding:4px 0;">&#10003; ${d.type} (${d.docId}) - ${formatDate(d.date)}</div>`).join('')}
      </div>` : ''}

      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn btn-secondary">Save as Draft</button>
        <button class="btn btn-primary">&#10003; Approve & Send to Requestor</button>
      </div>
    </div>
  `;
}

// ---- WORKFLOWS PAGE ----
function renderWorkflows() {
  const container = document.getElementById('workflowTemplates');
  const wfs = DATA.workflows;

  container.innerHTML = Object.entries(wfs).map(([key, wf]) => `
    <div class="workflow-template">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <h4>${wf.name}</h4>
          <div class="wf-meta">Average Processing Time: <strong>${wf.avgTime}</strong> | ${wf.steps.length} Steps | ${wf.steps.filter(s => s.auto).length} Automated</div>
        </div>
        <div style="display:flex;gap:4px;">
          <span class="auto-badge automated">${wf.steps.filter(s => s.auto).length} Automated</span>
          <span class="auto-badge manual">${wf.steps.filter(s => !s.auto).length} Manual</span>
        </div>
      </div>
      <div class="workflow-step-list">
        ${wf.steps.map(s => `
          <div class="wf-step-item">
            <span class="wf-step-num">${s.step}</span>
            <div>
              <strong>${s.name}</strong>
              <div style="font-size:11px;color:var(--gray-500);">${s.desc}</div>
            </div>
            <span class="auto-badge ${s.auto ? 'automated' : 'manual'}">${s.auto ? 'Automated' : 'Manual'}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// ---- AUTO-REPLY PAGE ----
function renderAutoReply() {
  const container = document.getElementById('autoReplyTemplates');
  const templates = DATA.autoReplyTemplates;

  container.innerHTML = Object.entries(templates).map(([key, t]) => `
    <div style="border:1px solid var(--gray-200);border-radius:8px;padding:16px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h4 style="font-size:13px;font-weight:600;">${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</h4>
        <button class="btn btn-secondary btn-xs">Edit</button>
      </div>
      <div style="font-size:12px;color:var(--gray-500);margin-bottom:8px;">Subject: <strong>${t.subject}</strong></div>
      <pre style="font-size:11px;color:var(--gray-600);background:var(--gray-50);padding:12px;border-radius:6px;white-space:pre-wrap;font-family:var(--font);max-height:120px;overflow-y:auto;">${t.body}</pre>
    </div>
  `).join('');

  // Auto-reply log
  const logTable = document.getElementById('autoReplyLog');
  const replyLogs = DATA.requests
    .filter(r => r.autoReplySentAt)
    .sort((a, b) => new Date(b.autoReplySentAt) - new Date(a.autoReplySentAt));

  logTable.innerHTML = `
    <thead><tr><th>Time</th><th>Request</th><th>Recipient</th><th>Type</th><th>Status</th></tr></thead>
    <tbody>
      ${replyLogs.map(r => `
        <tr>
          <td style="font-size:12px;">${formatDateTime(r.autoReplySentAt)}</td>
          <td><strong style="color:var(--primary);font-size:12px;">${r.trackingId}</strong> - ${r.employeeName}</td>
          <td style="font-size:12px;">${r.requestorEmail || r.requestorFax || '—'}</td>
          <td style="font-size:12px;">${r.isDuplicate ? 'Duplicate Notice' : 'Acknowledgment'}</td>
          <td><span class="status status-completed"><span class="status-dot"></span>Sent</span></td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

// ---- SYSTEMS PAGE ----
function renderSystems() {
  const container = document.getElementById('systemsDetail');
  const systems = DATA.systemSources;

  container.innerHTML = Object.entries(systems).map(([key, sys]) => {
    const dsClass = key === 'workday' ? 'ds-workday' : key === 'boe' ? 'ds-boe' : key === 'peopleSoft' ? 'ds-peoplesoft' : 'ds-onbase';
    const statusClass = sys.status === 'Online' ? 'system-online' : 'system-degraded';
    const bgColor = key === 'workday' ? '#eff6ff' : key === 'boe' ? '#fffbeb' : key === 'peopleSoft' ? '#fdf2f8' : '#ecfdf5';

    return `
      <div class="system-data-panel mb-16">
        <div class="system-data-header" style="background:${bgColor};">
          <h4><span class="data-source ${dsClass}">${sys.name}</span> ${sys.type}</h4>
          <span class="system-status ${statusClass}"><span class="system-dot"></span>${sys.status} | Avg: ${sys.avgResponseTime}</span>
        </div>
        <div class="system-data-body">
          <div class="data-field-row"><span class="label">Data Range</span><span class="value">${sys.dataRange}</span></div>
          <div class="data-field-row"><span class="label">Available Fields</span><span class="value">${sys.fields.join(', ')}</span></div>
          <div class="data-field-row"><span class="label">Integration Type</span><span class="value">${key === 'workday' ? 'REST API' : key === 'onbase' ? 'Document API' : 'JDBC/Legacy'}</span></div>
          <div class="data-field-row"><span class="label">Employee Records</span><span class="value">${key === 'workday' ? '~12,400' : key === 'boe' ? '~45,000' : key === 'peopleSoft' ? '~68,000' : '~125,000 docs'}</span></div>
        </div>
      </div>
    `;
  }).join('');

  // Data Architecture Diagram
  document.getElementById('dataArchDiagram').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:20px;align-items:center;">
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
        <div style="border:2px solid #3b82f6;border-radius:12px;padding:16px 24px;background:#eff6ff;min-width:120px;">
          <div style="font-size:24px;">&#9993;</div>
          <div style="font-size:12px;font-weight:600;">Email</div>
          <div style="font-size:10px;color:var(--gray-500);">45% of requests</div>
        </div>
        <div style="border:2px solid #ec4899;border-radius:12px;padding:16px 24px;background:#fdf2f8;min-width:120px;">
          <div style="font-size:24px;">&#128424;</div>
          <div style="font-size:12px;font-weight:600;">Fax</div>
          <div style="font-size:10px;color:var(--gray-500);">30% of requests</div>
        </div>
        <div style="border:2px solid #10b981;border-radius:12px;padding:16px 24px;background:#ecfdf5;min-width:120px;">
          <div style="font-size:24px;">&#127760;</div>
          <div style="font-size:12px;font-weight:600;">Self-Service Portal</div>
          <div style="font-size:10px;color:var(--gray-500);">25% of requests</div>
        </div>
      </div>

      <div style="font-size:24px;color:var(--gray-400);">&#8595;</div>

      <div style="border:3px solid var(--primary);border-radius:16px;padding:20px 40px;background:var(--primary-light);min-width:300px;">
        <div style="font-size:28px;">&#129302;</div>
        <div style="font-size:14px;font-weight:700;color:var(--primary-dark);">VOE Automation Platform</div>
        <div style="font-size:11px;color:var(--primary);">PDF Extraction | Duplicate Detection | Auto-Reply | AI Agent</div>
      </div>

      <div style="font-size:24px;color:var(--gray-400);">&#8595;</div>

      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
        <div style="border:2px solid #3b82f6;border-radius:12px;padding:12px 20px;background:#eff6ff;min-width:140px;">
          <div style="font-size:12px;font-weight:600;color:#1e40af;">Workday</div>
          <div style="font-size:10px;color:var(--gray-500);">2018 - Present</div>
          <div style="font-size:10px;color:var(--success);">REST API</div>
        </div>
        <div style="border:2px solid #f59e0b;border-radius:12px;padding:12px 20px;background:#fffbeb;min-width:140px;">
          <div style="font-size:12px;font-weight:600;color:#92400e;">BOE</div>
          <div style="font-size:10px;color:var(--gray-500);">2000 - 2018</div>
          <div style="font-size:10px;color:var(--warning);">JDBC</div>
        </div>
        <div style="border:2px solid #ec4899;border-radius:12px;padding:12px 20px;background:#fdf2f8;min-width:140px;">
          <div style="font-size:12px;font-weight:600;color:#9d174d;">PeopleSoft</div>
          <div style="font-size:10px;color:var(--gray-500);">1995 - 2015</div>
          <div style="font-size:10px;color:var(--danger);">Legacy JDBC</div>
        </div>
        <div style="border:2px solid #10b981;border-radius:12px;padding:12px 20px;background:#ecfdf5;min-width:140px;">
          <div style="font-size:12px;font-weight:600;color:#065f46;">Onbase</div>
          <div style="font-size:10px;color:var(--gray-500);">1998 - Present</div>
          <div style="font-size:10px;color:var(--success);">Doc API</div>
        </div>
      </div>
    </div>
  `;
}

// ---- MODAL ----
function openModal(title, body, footer = '') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = body;
  document.getElementById('modalFooter').innerHTML = footer;
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.id === 'modal') closeModal();
});
