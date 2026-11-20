// ─── State ────────────────────────────────────────────────
const state = {
  phase: 1,
  category: PHASES[0].categories[0],
  problemId: null,
  mode: 'problem',   // 'problem' | 'notes'
  done: new Set(JSON.parse(localStorage.getItem('lc_done') || '[]')),
  version: localStorage.getItem('lc_version_filter') || 'all',  // 'all' | 'v1' | 'v2' | 'v3' | 'v4'
};

const VERSIONS = ['v1', 'v2', 'v3', 'v4'];
if (!['all', ...VERSIONS].includes(state.version)) state.version = 'all';

// ─── Helpers ──────────────────────────────────────────────
// v1～v3：該版本「加入」的題目，彼此不重疊
// v4：v4 題目清單的 62 題（含 50 題原有題目 + 12 題 v4 新增）
// 全部：只含 v1～v3 的 66 題，不顯示 v4 新增的 12 題
const V4_SET = new Set(V4_LIST);
function inVersion(p, v) {
  if (v === 'all') return p.version !== 'v4';
  if (v === 'v4') return V4_SET.has(p.id);
  return p.version === v;
}
function visibleProblems() {
  return PROBLEMS.filter(p => inVersion(p, state.version));
}
function isPriority(p) {
  return state.version === 'v4' && V4_PRIORITY.has(p.id);
}
function byCategory(phaseId, category) {
  const list = visibleProblems().filter(p => p.phase === phaseId && p.category === category);
  // v4：最高優先的題目排在分類前面（sort 是穩定排序，其餘維持原順序）
  if (state.version === 'v4') list.sort((a, b) => isPriority(b) - isPriority(a));
  return list;
}
function byPhase(phaseId) {
  return visibleProblems().filter(p => p.phase === phaseId);
}
function versionBadge(v) {
  // v4 篩選下，v4 新增的題目改標「新增」
  if (v === 'v4' && state.version === 'v4') {
    return `<span class="new-tag" title="v4 題目清單新增">新增</span>`;
  }
  return `<span class="ver-tag ver-${v}" title="題目清單 ${v} 加入">${v}</span>`;
}
function priorityStar(p) {
  return isPriority(p) ? `<span class="prio-star" title="最高優先">⭐</span>` : '';
}
function diffColor(d) {
  return d === 'Easy' ? '#3fb950' : d === 'Medium' ? '#d29922' : '#f85149';
}
function diffBadge(d) {
  return `<span class="badge" style="background:${diffColor(d)}22;color:${diffColor(d)}">${d}</span>`;
}
function isMobile() {
  return window.innerWidth < 768;
}

// ─── Progress ─────────────────────────────────────────────
function toggleDone(id) {
  const wasDone = state.done.has(id);
  if (wasDone) {
    state.done.delete(id);
  } else {
    state.done.add(id);
  }
  localStorage.setItem('lc_done', JSON.stringify([...state.done]));
  if (!wasDone) recordPracticeToday();
  renderAll();
  if (!wasDone) triggerPulse(id);
}

function triggerPulse(id) {
  document.querySelectorAll(`[data-done-pulse="${id}"]`).forEach(el => {
    el.classList.add('pulse-done');
    el.addEventListener('animationend', () => el.classList.remove('pulse-done'), { once: true });
  });
}

// ─── Streak ───────────────────────────────────────────────
function recordPracticeToday() {
  const today = new Date().toISOString().slice(0, 10);
  const dates = new Set(JSON.parse(localStorage.getItem('lc_practice_dates') || '[]'));
  dates.add(today);
  localStorage.setItem('lc_practice_dates', JSON.stringify([...dates]));
}

function getStreak() {
  const dates = new Set(JSON.parse(localStorage.getItem('lc_practice_dates') || '[]'));
  const toKey = d => d.toISOString().slice(0, 10);
  const cursor = new Date();
  if (!dates.has(toKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dates.has(toKey(cursor))) return 0;
  }
  let streak = 0;
  while (dates.has(toKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// ─── Map Path ─────────────────────────────────────────────
function renderMapPath() {
  const parts = PHASES.map((ph, i) => {
    const total = byPhase(ph.id).length;
    const done = byPhase(ph.id).filter(p => state.done.has(p.id)).length;
    const complete = total > 0 && done === total;
    const hasProgress = done > 0 && !complete;
    const cls = complete ? 'complete' : hasProgress ? 'has-progress' : '';
    const active = ph.id === state.phase ? 'active' : '';
    const glow = complete ? `box-shadow:0 0 0 3px ${ph.color}40;` : '';
    const badge = complete ? `<span class="map-badge">🏅</span>` : '';
    const node = `
      <div class="map-node ${cls} ${active}" style="--c:${ph.color};${glow}"
           title="Phase ${ph.id} · ${ph.topic}（${done}/${total}）"
           onclick="selectCategory(${ph.id}, '${ph.categories[0]}')">
        ${PHASE_ICONS[ph.id]}${badge}
      </div>`;
    if (i === PHASES.length - 1) return node;
    return node + `<div class="map-connector ${complete ? 'filled' : ''}" style="--c:${ph.color}"></div>`;
  }).join('');
  return `<div class="map-path">${parts}</div>`;
}

// ─── Sidebar ──────────────────────────────────────────────
function renderVersionFilter() {
  const btn = (v, label) => {
    const pool = PROBLEMS.filter(p => inVersion(p, v));
    const done = pool.filter(p => state.done.has(p.id)).length;
    return `
      <button class="ver-btn ${state.version === v ? 'active' : ''}" onclick="selectVersion('${v}')">
        <span class="ver-btn-label">${label}</span>
        <span class="ver-btn-count">${done}/${pool.length}</span>
      </button>`;
  };
  return `<div class="ver-filter">${btn('all', '全部')}${VERSIONS.map(v => btn(v, v)).join('')}</div>`;
}

function renderSidebar() {
  const pool = visibleProblems();
  const total = pool.length;
  const doneCount = pool.filter(p => state.done.has(p.id)).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const scope = state.version === 'all' ? '' : `${state.version}：`;
  const streak = getStreak();

  const phaseNav = PHASES.map(ph => {
    const phaseProblems = byPhase(ph.id);
    const phaseDone = phaseProblems.filter(p => state.done.has(p.id)).length;

    const categoryItems = ph.categories.map(cat => {
      const problems = byCategory(ph.id, cat);
      const catDone = problems.filter(p => state.done.has(p.id)).length;
      const active = (ph.id === state.phase && cat === state.category) ? 'active' : '';
      return `
        <div class="category-item ${active}" onclick="selectCategory(${ph.id}, '${cat}')">
          <span class="category-name">${cat}</span>
          <span class="week-count">${catDone}/${problems.length}</span>
        </div>`;
    }).join('');

    return `
      <div class="phase-group">
        <div class="week-header phase-header" style="background:${ph.color}14">
          <span style="color:${ph.color}"><span class="icon-inline">${PHASE_ICONS[ph.id]}</span>Phase ${ph.id} · ${ph.topic}</span>
          <span class="week-count">${phaseDone}/${phaseProblems.length}</span>
        </div>
        <div class="category-list" style="border-color:${ph.color}">${categoryItems}</div>
      </div>`;
  }).join('');

  document.getElementById('sidebar').innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-title">LeetCode Study</div>
      <div class="progress-wrap">
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-label">${scope}${doneCount} / ${total} 題完成 (${pct}%)</div>
      </div>
      <div class="streak-row ${streak > 0 ? 'active' : ''}">${streak > 0 ? `🔥 連續 ${streak} 天` : '刷一題點燃連續紀錄吧'}</div>
    </div>
    ${renderVersionFilter()}
    ${renderMapPath()}
    <nav class="week-nav">${phaseNav}</nav>
    <div class="notes-btn ${state.mode === 'notes' ? 'active' : ''}" onclick="selectNotes()">
      📌 指針邊界速查
    </div>
    <div class="notes-btn ${state.mode === 'version-log' ? 'active' : ''}" onclick="selectVersionLog()">
      🗂️ 版本紀錄 v1
    </div>`;
}

// ─── Problem List (mobile: inside main; desktop: inside sidebar) ──
function renderProblemList() {
  const problems = byCategory(state.phase, state.category);
  const phase = PHASES.find(ph => ph.id === state.phase);

  const cards = problems.map(p => {
    const done = state.done.has(p.id);
    const active = p.id === state.problemId ? 'active' : '';
    return `
      <div class="problem-card ${active} ${done ? 'done' : ''}" style="${active ? `border-left-color:${phase.color}` : ''}" onclick="selectProblem('${p.id}')">
        <div class="problem-card-row">
          <span class="check-circle ${done ? 'checked' : ''}" data-done-pulse="${p.id}" onclick="event.stopPropagation();toggleDone('${p.id}')">
            ${done ? '✓' : ''}
          </span>
          <span class="problem-num">${p.id}</span>
          ${priorityStar(p)}
          <span class="problem-name">${p.title}</span>
        </div>
        <div class="problem-card-meta">
          ${diffBadge(p.difficulty)}
          ${versionBadge(p.version)}
          <span class="pattern-tag">${p.pattern}</span>
        </div>
      </div>`;
  }).join('');

  const empty = problems.length ? '' : `
    <div class="list-empty">${state.version} 在這個分類沒有題目<br>切換到「全部」或其他版本看看</div>`;

  document.getElementById('problem-list').innerHTML = `
    <div class="list-header" style="border-color:${phase.color};background:linear-gradient(${phase.color}0d, ${phase.color}0d), var(--bg)">
      <span style="color:${phase.color}"><span class="icon-inline">${PHASE_ICONS[phase.id]}</span>Phase ${state.phase} · ${state.category}</span>
      <span class="list-topic">${phase.topic}</span>
    </div>
    ${cards}${empty}`;
}

// ─── Problem Detail ───────────────────────────────────────
function renderDetail() {
  const el = document.getElementById('problem-detail');

  // 筆記模式：顯示邊界速查頁
  if (state.mode === 'notes') {
    el.innerHTML = renderNotesHTML();
    return;
  }

  // 版本紀錄模式：顯示 v1 題目清單快照
  if (state.mode === 'version-log') {
    el.innerHTML = renderVersionLogHTML();
    return;
  }

  if (!state.problemId) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">👈</div>
        <div>選一題開始學習</div>
        <div class="empty-sub">先閱讀理解，再自己動手寫</div>
      </div>`;
    return;
  }

  const p = PROBLEMS.find(x => x.id === state.problemId);
  if (!p) return;
  const done = state.done.has(p.id);
  const phase = PHASES.find(ph => ph.id === p.phase);

  // 資料結構介紹卡片（若此題有對應的資料結構）
  const dsKey = PROBLEM_DS[p.id];
  const ds = dsKey ? DS_INFO[dsKey] : null;
  const dsCard = ds ? `
    <div class="ds-card">
      <div class="ds-card-header">
        <span class="ds-emoji">${ds.emoji}</span>
        <div>
          <div class="ds-title">先認識這個工具：${ds.name}</div>
          <div class="ds-tagline">${ds.tagline}</div>
        </div>
      </div>
      <pre class="ds-visual">${ds.visual}</pre>
      <ul class="ds-points">
        ${ds.points.map(pt => `<li>${pt}</li>`).join('')}
      </ul>
      <div class="ds-code-label">Python 怎麼寫：</div>
      <pre class="code-block"><code class="language-python">${escapeHtml(ds.python)}</code></pre>
    </div>` : '';

  el.innerHTML = `
    <div class="detail-wrap">
      ${dsCard}
      <div class="detail-header">
        <div>
          <div class="detail-title">
            <span class="detail-num">${p.id}</span>
            ${p.title}
            <span class="detail-zh">${p.titleZh}</span>
          </div>
          <div class="detail-meta">
            ${isPriority(p) ? `<span class="prio-tag">⭐ 最高優先</span>` : ''}
            ${diffBadge(p.difficulty)}
            ${versionBadge(p.version)}
            <span class="pattern-tag">${p.pattern}</span>
            <span class="week-tag" style="color:${phase.color}"><span class="icon-inline">${PHASE_ICONS[phase.id]}</span>Phase ${p.phase} · ${p.category}</span>
            <a href="${p.url}" target="_blank" class="lc-link">LeetCode ↗</a>
          </div>
        </div>
        <button class="done-btn ${done ? 'done' : ''}" data-done-pulse="${p.id}" onclick="toggleDone('${p.id}')">
          ${done ? '✓ 完成' : '○ 標記完成'}
        </button>
      </div>

      <div class="detail-sections">
        <div class="section">
          <div class="section-label">📋 題目說明</div>
          <div class="section-body">${p.desc}</div>
        </div>

        <div class="section">
          <div class="section-label">📌 範例</div>
          <pre class="example-block">${p.example}</pre>
        </div>

        <div class="section">
          <div class="section-label">💡 用生活理解</div>
          <div class="section-body analogy">${p.analogy}</div>
        </div>

        <div class="section">
          <div class="section-label">🗺️ 解題步驟</div>
          <ol class="steps-list">
            ${p.steps.map(s => `<li>${s}</li>`).join('')}
          </ol>
        </div>

        ${ANIMATIONS[p.id] ? `
        <div class="section anim-section">
          <div class="section-label">🎬 動畫演示</div>
          <div id="anim-stage" class="anim-box"></div>
        </div>` : ''}

        <div class="section">
          <div class="section-label">▶ 執行過程（逐步追蹤）</div>
          <pre class="trace-block">${TRACES[p.id] || '（追蹤內容準備中）'}</pre>
        </div>

        <div class="section">
          <div class="section-label code-label">
            <span>💻 Python 程式碼</span>
            <button class="copy-btn" onclick="copyCode('${p.id}')">複製</button>
          </div>
          <pre class="code-block"><code class="language-python" id="code-${p.id}">${escapeHtml(p.code)}</code></pre>
        </div>

        <div class="complexity-row">
          <div class="complexity-item">
            <span class="complexity-label">⏱ 時間複雜度</span>
            <span class="complexity-val">${p.timeComplexity}</span>
          </div>
          <div class="complexity-item">
            <span class="complexity-label">💾 空間複雜度</span>
            <span class="complexity-val">${p.spaceComplexity}</span>
          </div>
        </div>
      </div>
    </div>`;

  // Syntax highlight
  document.querySelectorAll('pre code').forEach(el => hljs.highlightElement(el));

  // 初始化動畫
  if (ANIMATIONS[p.id]) initAnim(p.id);
}

// ─── Actions ──────────────────────────────────────────────
function selectNotes() {
  state.mode = 'notes';
  state.problemId = null;
  renderAll();
  if (isMobile()) {
    document.getElementById('problem-detail').scrollIntoView({ behavior: 'smooth' });
  }
}

function selectVersionLog() {
  state.mode = 'version-log';
  state.problemId = null;
  renderAll();
  if (isMobile()) {
    document.getElementById('problem-detail').scrollIntoView({ behavior: 'smooth' });
  }
}

function selectCategory(phaseId, category) {
  state.phase = phaseId;
  state.category = category;
  state.mode = 'problem';
  state.problemId = null;
  renderAll();
  if (isMobile()) {
    document.getElementById('problem-list').scrollIntoView({ behavior: 'smooth' });
  }
}

function selectVersion(v) {
  state.version = v;
  localStorage.setItem('lc_version_filter', v);
  // 目前這題不在篩選範圍內 → 取消選取，桌機版自動選這個分類的第一題
  const current = PROBLEMS.find(x => x.id === state.problemId);
  if (current && !inVersion(current, v)) state.problemId = null;
  renderAll();
  if (!isMobile() && state.mode === 'problem' && !state.problemId) {
    const first = byCategory(state.phase, state.category)[0];
    if (first) selectProblem(first.id);
  }
}

function selectProblem(id) {
  state.mode = 'problem';
  state.problemId = id;
  renderProblemList();
  renderDetail();
  if (isMobile()) {
    document.getElementById('problem-detail').scrollIntoView({ behavior: 'smooth' });
  }
}

function copyCode(id) {
  const p = PROBLEMS.find(x => x.id === id);
  if (!p) return;
  navigator.clipboard.writeText(p.code).then(() => {
    const btn = document.querySelector('.copy-btn');
    if (btn) { btn.textContent = '已複製！'; setTimeout(() => btn.textContent = '複製', 1500); }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ─── Init ─────────────────────────────────────────────────
function renderAll() {
  renderSidebar();
  renderProblemList();
  renderDetail();
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  // Auto-select first problem on desktop
  if (!isMobile() && !state.problemId) {
    const first = byCategory(state.phase, state.category)[0];
    if (first) selectProblem(first.id);
  }
});
