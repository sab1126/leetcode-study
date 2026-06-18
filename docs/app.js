// ─── State ────────────────────────────────────────────────
const state = {
  week: 1,
  problemId: null,
  mode: 'problem',   // 'problem' | 'notes'
  done: new Set(JSON.parse(localStorage.getItem('lc_done') || '[]')),
};

// ─── Helpers ──────────────────────────────────────────────
function byWeek(w) {
  return PROBLEMS.filter(p => p.week === w);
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

  const weekNav = WEEKS.map(w => {
    const problems = byWeek(w.id);
    const wDone = problems.filter(p => state.done.has(p.id)).length;
    const active = w.id === state.week ? 'active' : '';
    return `
      <div class="week-item ${active}" onclick="selectWeek(${w.id})">
        <div class="week-header">
          <span>${w.icon} Week ${w.id}</span>
          <span class="week-count">${wDone}/${problems.length}</span>
        </div>
        <div class="week-topic" style="color:${w.color}">${w.topic}</div>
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
    <nav class="week-nav">${weekNav}</nav>
    <div class="notes-btn ${state.mode === 'notes' ? 'active' : ''}" onclick="selectNotes()">
      📌 指針邊界速查
    </div>`;
}

// ─── Problem List (mobile: inside main; desktop: inside sidebar) ──
function renderProblemList() {
  const problems = byWeek(state.week);
  const week = WEEKS.find(w => w.id === state.week);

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
    <div class="list-header" style="border-color:${week.color}">
      <span style="color:${week.color}">${week.icon} Week ${state.week}</span>
      <span class="list-topic">${week.topic}</span>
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
  const week = WEEKS.find(w => w.id === p.week);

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
            <span class="week-tag" style="color:${week.color}">${week.icon} Week ${p.week}</span>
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

function selectWeek(w) {
  state.week = w;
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
    const first = byWeek(state.week)[0];
    if (first) selectProblem(first.id);
  }
});
