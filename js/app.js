// ===== EduOS App JS =====

// ===== Navigation =====
const pageMap = {
  dashboard: 'Overview',
  analytics: 'Analytics',
  communication: 'Communication Hub',
  lms: 'Learning Management',
  classroom: 'Live Classroom',
  coding: 'Coding Engine',
  assessments: 'Assessments',
  certifications: 'Certifications',
  intelligence: 'AI Intelligence'
};

document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const page = item.dataset.page;
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('page-' + page).classList.add('active');
    document.getElementById('pageTitle').textContent = pageMap[page] || page;
    document.getElementById('breadcrumb').textContent = pageMap[page] || page;
    initPageCharts(page);
  });
});

// ===== Counter animation =====
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1200;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// ===== Chart defaults =====
const chartDefaults = {
  font: { family: "'DM Sans', sans-serif", size: 12 },
  color: '#9AA0B0'
};
Chart.defaults.font = chartDefaults.font;
Chart.defaults.color = chartDefaults.color;

// ===== Dashboard Charts =====
let chartsInitialized = {};

function initEnrollmentChart() {
  if (chartsInitialized.enrollment) return;
  chartsInitialized.enrollment = true;
  const ctx = document.getElementById('enrollmentChart');
  if (!ctx) return;
  const months = ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Students',
        data: [5400, 5820, 5950, 6200, 6580, 6900, 7100, 7240, 7600, 7900, 8100, 8420],
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37,99,235,0.06)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#2563EB',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, ticks: { callback: v => v.toLocaleString() } }
      }
    }
  });
}

function initPerformanceChart() {
  if (chartsInitialized.performance) return;
  chartsInitialized.performance = true;
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['CSE', 'ECE', 'Mechanical', 'Civil', 'Chemical', 'Physics'],
      datasets: [
        { label: 'Avg Score', data: [78, 72, 68, 74, 71, 80], backgroundColor: '#2563EB', borderRadius: 5 },
        { label: 'Pass Rate %', data: [91, 85, 82, 87, 84, 93], backgroundColor: '#E2EAFC', borderRadius: 5 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { boxWidth: 10, borderRadius: 3 } } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, max: 100 }
      }
    }
  });
}

// ===== Analytics Charts =====
function initDAUChart() {
  if (chartsInitialized.dau) return;
  chartsInitialized.dau = true;
  const ctx = document.getElementById('dauChart');
  if (!ctx) return;
  const days = Array.from({length: 30}, (_, i) => `Apr ${i+1 > 17 ? 'Mar' : 'Apr'} ${i+1}`).map((_, i) => i+1);
  const data = [1800,2100,1950,2300,2450,1400,1200,2600,2800,2750,2900,3100,3200,2800,2200,1900,3400,3600,3800,3500,3700,3900,4000,3800,4100,4200,3600,3100,4300,4500];
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'DAU',
        data: data,
        backgroundColor: data.map((_, i) => i === 29 ? '#2563EB' : 'rgba(37,99,235,0.15)'),
        borderRadius: 4,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxTicksLimit: 10 } },
        y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, ticks: { callback: v => v.toLocaleString() } }
      }
    }
  });
}

function initRevenueChart() {
  if (chartsInitialized.revenue) return;
  chartsInitialized.revenue = true;
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Phase 1\n(now)', 'Phase 2\n(6mo)', 'Phase 3\n(12mo)'],
      datasets: [{
        data: [67360, 240000, 800000],
        backgroundColor: ['rgba(37,99,235,0.2)', 'rgba(37,99,235,0.5)', '#2563EB'],
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, ticks: { callback: v => '$' + (v >= 1000 ? Math.round(v/1000) + 'k' : v) } }
      }
    }
  });
}

function initCostChart() {
  if (chartsInitialized.cost) return;
  chartsInitialized.cost = true;
  const ctx = document.getElementById('costChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Render', 'AI APIs', 'Vercel', 'Other'],
      datasets: [{
        data: [45, 40, 20, 15],
        backgroundColor: ['#2563EB', '#7C3AED', '#16A34A', '#D97706'],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '68%',
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, borderRadius: 3, padding: 10 } } }
    }
  });
}

function initHeatmap() {
  if (chartsInitialized.heatmap) return;
  chartsInitialized.heatmap = true;
  const grid = document.getElementById('heatmapGrid');
  if (!grid) return;
  const depts = ['CSE', 'ECE', 'ME', 'Civil', 'Chem', 'PHY'];
  const subjects = ['Math', 'Prog', 'Physics', 'Stats', 'ML', 'OS', 'Networks'];
  const colors = ['#DBEAFE','#BFDBFE','#93C5FD','#60A5FA','#3B82F6','#2563EB','#1D4ED8'];

  grid.appendChild(Object.assign(document.createElement('div'), { className: 'heatmap-label' }));
  subjects.forEach(s => {
    const el = document.createElement('div');
    el.className = 'heatmap-label';
    el.style.fontSize = '10px';
    el.style.fontWeight = '500';
    el.textContent = s;
    grid.appendChild(el);
  });

  depts.forEach(d => {
    const label = document.createElement('div');
    label.className = 'heatmap-label';
    label.style.justifyContent = 'flex-end';
    label.style.paddingRight = '6px';
    label.textContent = d;
    grid.appendChild(label);
    subjects.forEach(() => {
      const score = Math.floor(Math.random() * 60) + 40;
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      const idx = Math.floor((score - 40) / 10);
      cell.style.background = colors[Math.min(idx, colors.length - 1)];
      cell.style.color = idx > 3 ? '#fff' : '#1E40AF';
      cell.textContent = score + '%';
      grid.appendChild(cell);
    });
  });
}

// ===== Assessment Charts =====
function initGradeChart() {
  if (chartsInitialized.grade) return;
  chartsInitialized.grade = true;
  const ctx = document.getElementById('gradeChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['F (<40)', 'D (40-49)', 'C (50-59)', 'B (60-74)', 'A (75-89)', 'A+ (90+)'],
      datasets: [{
        data: [4, 8, 18, 42, 38, 20],
        backgroundColor: ['#DC2626','#EF4444','#F97316','#EAB308','#22C55E','#16A34A'],
        borderRadius: 5,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false } }
      }
    }
  });
}

// ===== Page chart initializer =====
function initPageCharts(page) {
  setTimeout(() => {
    if (page === 'dashboard') { initEnrollmentChart(); initPerformanceChart(); }
    if (page === 'analytics') { initDAUChart(); initRevenueChart(); initCostChart(); initHeatmap(); }
    if (page === 'assessments') { initGradeChart(); }
  }, 50);
}

// ===== Chat =====
function sendMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const container = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'chat-msg';
  el.innerHTML = `
    <div class="msg-avatar" style="background:#E8F4FD;color:#1A6FAB">AR</div>
    <div class="msg-body">
      <div class="msg-header"><span class="msg-name">You</span><span class="msg-time">Just now</span></div>
      <div class="msg-text">${escapeHtml(msg)}</div>
    </div>`;
  container.appendChild(el);
  input.value = '';
  container.scrollTop = container.scrollHeight;
}

document.getElementById('chatInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

// ===== AI Chat =====
const aiResponses = [
  "Based on your current progress in Algorithms (72%), I recommend focusing on **dynamic programming** next. You've mastered tree traversals — DP builds directly on that foundation.",
  "Here's a quick summary of backpropagation: it computes gradients by applying the chain rule backwards through the network. Each layer's gradient depends on the layer above it.",
  "I've analyzed your recent assessment performance. Your strongest area is **Python (90%)** and the biggest opportunity is **Systems (41%)**. Want me to suggest resources?",
  "For the Data Structures midterm, I'd focus on: graph algorithms, dynamic programming, and time complexity analysis. Shall I generate some practice questions?",
  "Looking at your submission history, you tend to submit assignments late. Setting up a reminder 48 hours before deadlines could help. Want me to create a study schedule?"
];
let aiIndex = 0;

function sendAI() {
  const input = document.getElementById('aiInput');
  const msg = input.value.trim();
  if (!msg) return;
  const chat = document.getElementById('aiChat');

  const userMsg = document.createElement('div');
  userMsg.className = 'ai-msg user';
  userMsg.innerHTML = `<div class="ai-msg-text">${escapeHtml(msg)}</div>`;
  chat.appendChild(userMsg);

  const loadingMsg = document.createElement('div');
  loadingMsg.className = 'ai-msg assistant';
  loadingMsg.innerHTML = `<div class="ai-msg-text"><div class="loading-dots"><span></span><span></span><span></span></div></div>`;
  chat.appendChild(loadingMsg);
  chat.scrollTop = chat.scrollHeight;
  input.value = '';

  setTimeout(() => {
    const response = aiResponses[aiIndex % aiResponses.length];
    aiIndex++;
    loadingMsg.innerHTML = `<div class="ai-msg-text">${response}</div>`;
    chat.scrollTop = chat.scrollHeight;
  }, 1200);
}

document.getElementById('aiInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendAI();
});

// ===== LMS filter tabs =====
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== CS tabs =====
document.querySelectorAll('.cs-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cs-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== Helper =====
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ===== Init =====
window.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  initEnrollmentChart();
  initPerformanceChart();
});
