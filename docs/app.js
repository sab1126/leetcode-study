// ─── State ────────────────────────────────────────────────
const state = {
  phase: 1,
  category: PHASES[0].categories[0],
  problemId: null,
  mode: 'problem',   // 'problem' | 'notes'
  done: new Set(JSON.parse(localStorage.getItem('lc_done') || '[]')),
};

// ─── Helpers ──────────────────────────────────────────────
function byCategory(phaseId, category) {
  return PROBLEMS.filter(p => p.phase === phaseId && p.category === category);
}
function byPhase(phaseId) {
  return PROBLEMS.filter(p => p.phase === phaseId);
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
  if (state.done.has(id)) {
    state.done.delete(id);
  } else {
    state.done.add(id);
  }
  localStorage.setItem('lc_done', JSON.stringify([...state.done]));
  renderAll();
}

// ─── Sidebar ──────────────────────────────────────────────
function renderSidebar() {
  const total = PROBLEMS.length;
  const doneCount = PROBLEMS.filter(p => state.done.has(p.id)).length;
  const pct = Math.round((doneCount / total) * 100);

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
        <div class="week-header phase-header">
          <span>${ph.icon} Phase ${ph.id} · ${ph.topic}</span>
          <span class="week-count">${phaseDone}/${phaseProblems.length}</span>
        </div>
        <div class="category-list" style="border-color:${ph.color}">${categoryItems}</div>
      </div>`;
  }).join('');

  document.getElementById('sidebar').innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-title">LeetCode<br>刷題地圖</div>
      <div class="progress-wrap">
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-label">${doneCount} / ${total} 題完成 (${pct}%)</div>
      </div>
    </div>
    <nav class="week-nav">${phaseNav}</nav>
    <div class="notes-btn ${state.mode === 'notes' ? 'active' : ''}" onclick="selectNotes()">
      📌 指針邊界速查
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
      <div class="problem-card ${active} ${done ? 'done' : ''}" onclick="selectProblem('${p.id}')">
        <div class="problem-card-row">
          <span class="check-circle ${done ? 'checked' : ''}" onclick="event.stopPropagation();toggleDone('${p.id}')">
            ${done ? '✓' : ''}
          </span>
          <span class="problem-num">${p.id}</span>
          <span class="problem-name">${p.title}</span>
        </div>
        <div class="problem-card-meta">
          ${diffBadge(p.difficulty)}
          <span class="pattern-tag">${p.pattern}</span>
        </div>
      </div>`;
  }).join('');

  document.getElementById('problem-list').innerHTML = `
    <div class="list-header" style="border-color:${phase.color}">
      <span style="color:${phase.color}">${phase.icon} Phase ${state.phase} · ${state.category}</span>
      <span class="list-topic">${phase.topic}</span>
    </div>
    ${cards}`;
}

// ─── Problem Detail ───────────────────────────────────────
function renderDetail() {
  const el = document.getElementById('problem-detail');

  // 筆記模式：顯示邊界速查頁
  if (state.mode === 'notes') {
    el.innerHTML = renderNotesHTML();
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
            ${diffBadge(p.difficulty)}
            <span class="pattern-tag">${p.pattern}</span>
            <span class="week-tag" style="color:${phase.color}">${phase.icon} Phase ${p.phase} · ${p.category}</span>
            <a href="${p.url}" target="_blank" class="lc-link">LeetCode ↗</a>
          </div>
        </div>
        <button class="done-btn ${done ? 'done' : ''}" onclick="toggleDone('${p.id}')">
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
