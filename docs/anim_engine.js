// 動畫引擎：負責渲染各種動畫類型、管理播放狀態

// ─── 全域狀態 ────────────────────────────────────────────
let _anim = { data: null, idx: 0, playing: false, timer: null };

// ─── 對外 API（給 app.js 和 onclick 用）────────────────
function initAnim(problemId) {
  if (_anim.timer) clearInterval(_anim.timer);
  _anim = { data: ANIMATIONS[problemId] || null, idx: 0, playing: false, timer: null };
  _renderAnim();
}

function animNext() {
  if (!_anim.data) return;
  if (_anim.idx < _anim.data.frames.length - 1) {
    _anim.idx++;
    _renderAnim();
  } else {
    animPause();
  }
}

function animPrev() {
  if (!_anim.data) return;
  if (_anim.idx > 0) { _anim.idx--; _renderAnim(); }
}

function animTogglePlay() {
  _anim.playing ? animPause() : animPlay();
}

function animPlay() {
  _anim.playing = true;
  _renderAnim();
  _anim.timer = setInterval(() => {
    if (_anim.idx < _anim.data.frames.length - 1) {
      _anim.idx++;
      _renderAnim();
    } else {
      animPause();
    }
  }, 1400);
}

function animPause() {
  _anim.playing = false;
  if (_anim.timer) { clearInterval(_anim.timer); _anim.timer = null; }
  _renderAnim();
}

// ─── 主渲染函式 ──────────────────────────────────────────
function _renderAnim() {
  const el = document.getElementById('anim-stage');
  if (!el || !_anim.data) return;

  const { data, idx } = _anim;
  const frame = data.frames[idx];
  const total = data.frames.length;

  const stageHTML = _renderStage(data, frame);

  el.innerHTML = `
    <div class="anim-desc">${frame.desc.replace(/\n/g, '<br>')}</div>
    ${stageHTML}
    ${frame.note ? `<div class="anim-note">${frame.note}</div>` : ''}
    <div class="anim-controls">
      <button class="anim-btn" onclick="animPrev()" ${idx === 0 ? 'disabled' : ''}>◀</button>
      <span class="anim-progress">${idx + 1} / ${total}</span>
      <button class="anim-btn" onclick="animNext()" ${idx === total - 1 ? 'disabled' : ''}>▶</button>
      <button class="anim-btn anim-play-btn ${_anim.playing ? 'playing' : ''}" onclick="animTogglePlay()">
        ${_anim.playing ? '⏸ 暫停' : '⏵ 自動播放'}
      </button>
    </div>`;
}

// ─── 根據 type 分派到對應渲染器 ─────────────────────────
function _renderStage(data, frame) {
  switch (data.type) {
    case 'hashmap':        return _renderHashmap(data, frame);
    case 'two-pointer':    return _renderTwoPointer(data, frame);
    case 'sliding-window': return _renderSlidingWindow(data, frame);
    case 'stock':          return _renderStock(data, frame);
    case 'stack':          return _renderStack(data, frame);
    case 'binary-search':  return _renderBinarySearch(data, frame);
    case 'dp-1d':          return _renderDP1D(data, frame);
    default:               return '';
  }
}

// ─── 共用：渲染陣列格子 ──────────────────────────────────
function _cellClass(idx, cells) {
  return cells[idx] || '';
}

function _renderArrayRow(arr, cells, extraLabels) {
  const cellsHTML = arr.map((v, i) => {
    const cls = _cellClass(i, cells);
    return `<div class="ac-cell ${cls}">${v}</div>`;
  }).join('');
  const idxHTML = arr.map((_, i) =>
    `<div class="ac-idx ${_cellClass(i, cells)}">${extraLabels ? extraLabels[i] : i}</div>`
  ).join('');
  return `
    <div class="ac-row">${cellsHTML}</div>
    <div class="ac-idx-row">${idxHTML}</div>`;
}

// ─── 渲染器 1：Hashmap（Two Sum、Contains Duplicate）────
function _renderHashmap(data, frame) {
  const { arr, frames } = data;
  const { curr, cells, hashmap } = frame;

  const cellCls = {};
  arr.forEach((_, i) => {
    if (i === curr) cellCls[i] = cells[i] || 'active';
    else cellCls[i] = cells[i] || '';
  });

  // 指針箭頭
  const ptrHTML = curr >= 0
    ? `<div class="ac-ptr-row">
        <div class="ac-ptr curr" style="left:${_ptrLeft(curr, arr.length)}">↑<br>curr</div>
      </div>`
    : '<div class="ac-ptr-row"></div>';

  // Hashmap 表格
  const hmRows = hashmap.map(({ k, v, fresh, hit }) => `
    <div class="hm-row ${fresh ? 'fresh' : ''} ${hit ? 'hit' : ''}">
      <span class="hm-k">${k}</span>
      <span class="hm-arrow">→</span>
      <span class="hm-v">${v}</span>
    </div>`).join('') || '<div class="hm-empty">（空的）</div>';

  const isSet = frames.some(f => f.hashmap && f.hashmap.some(e => e.v === '✓'));
  const hmLabel = isSet ? 'seen（集合）' : 'seen（字典）';

  return `
    <div class="ac-wrap" style="${_wrapMaxW(arr.length)}">
      ${_renderArrayRow(arr, cellCls)}
      ${ptrHTML}
    </div>
    <div class="hm-box">
      <div class="hm-title">${hmLabel}</div>
      ${hmRows}
    </div>`;
}

// ─── 渲染器 2：Two Pointer ───────────────────────────────
function _renderTwoPointer(data, frame) {
  const { arr } = data;
  const { left, right, cells } = frame;

  const cellCls = {};
  arr.forEach((_, i) => { cellCls[i] = cells[i] || ''; });

  const ptrs = [];
  if (left !== null && left !== undefined) {
    if (left === right) {
      ptrs.push(`<div class="ac-ptr both" style="left:${_ptrLeft(left, arr.length)}">↑<br>L=R</div>`);
    } else {
      ptrs.push(`<div class="ac-ptr left" style="left:${_ptrLeft(left, arr.length)}">↑<br>L</div>`);
      ptrs.push(`<div class="ac-ptr right" style="left:${_ptrLeft(right, arr.length)}">↑<br>R</div>`);
    }
  }

  return `
    <div class="ac-wrap" style="${_wrapMaxW(arr.length)}">
      ${_renderArrayRow(arr, cellCls)}
      <div class="ac-ptr-row">${ptrs.join('')}</div>
    </div>`;
}

// ─── 渲染器 3：Sliding Window ────────────────────────────
function _renderSlidingWindow(data, frame) {
  const { arr } = data;
  const { winL, winR, cells, maxLen } = frame;

  const cellCls = {};
  arr.forEach((_, i) => {
    if (cells[i]) { cellCls[i] = cells[i]; return; }
    if (winL >= 0 && i >= winL && i <= winR) cellCls[i] = 'window';
    else cellCls[i] = '';
  });

  const winLen = winL >= 0 ? winR - winL + 1 : 0;

  return `
    <div class="ac-wrap" style="${_wrapMaxW(arr.length)}">
      ${_renderArrayRow(arr, cellCls)}
      <div class="ac-ptr-row">
        ${winL >= 0 ? `<div class="ac-ptr left" style="left:${_ptrLeft(winL, arr.length)}">↑<br>left</div>` : ''}
        ${winR >= 0 ? `<div class="ac-ptr right" style="left:${_ptrLeft(winR, arr.length)}">↑<br>right</div>` : ''}
      </div>
    </div>
    <div class="sw-info">
      <span>視窗長度 <b>${winLen}</b></span>
      <span class="sw-max">最長記錄：<b>${maxLen}</b></span>
    </div>`;
}

// ─── 渲染器 4：Stock ─────────────────────────────────────
function _renderStock(data, frame) {
  const { arr } = data;
  const { curr, cells, minPrice, maxProfit, minAt } = frame;

  const cellCls = {};
  arr.forEach((_, i) => {
    cellCls[i] = cells[i] || (i === curr ? 'active' : '');
  });

  // 簡單長條圖
  const maxVal = Math.max(...arr);
  const barsHTML = arr.map((v, i) => {
    const h = Math.round((v / maxVal) * 60);
    const cls = cellCls[i];
    return `
      <div class="stock-col">
        <div class="stock-bar ${cls}" style="height:${h}px">
          <span class="stock-val">${v}</span>
        </div>
        <div class="stock-idx ${cls}">${i}</div>
      </div>`;
  }).join('');

  return `
    <div class="stock-chart">${barsHTML}</div>
    <div class="stock-info">
      <div class="stock-stat">
        <span class="stat-label">最低買入價</span>
        <span class="stat-val min">${minPrice !== null ? minPrice : '—'}</span>
      </div>
      <div class="stock-stat">
        <span class="stat-label">最大獲利</span>
        <span class="stat-val profit">${maxProfit}</span>
      </div>
    </div>`;
}

// ─── 渲染器 5：Stack ─────────────────────────────────────
function _renderStack(data, frame) {
  const { str } = data;
  const { curr, stack, cells } = frame;

  // 輸入字串格子
  const strCells = str.map((ch, i) => {
    const cls = cells[i] || (i === curr ? 'active' : i < (curr >= 0 ? curr : 0) && curr >= 0 ? 'done' : '');
    return `<div class="ac-cell ${cls}">${ch}</div>`;
  }).join('');
  const strIdx = str.map((_, i) =>
    `<div class="ac-idx">${i}</div>`
  ).join('');

  // 目前處理箭頭
  const ptrHTML = curr >= 0
    ? `<div class="ac-ptr-row">
        <div class="ac-ptr curr" style="left:${_ptrLeft(curr, str.length)}">↑<br>curr</div>
      </div>`
    : '<div class="ac-ptr-row"></div>';

  // Stack 視覺
  const stackItems = [...stack].reverse().map((item, i) => {
    const isTop = i === 0;
    return `<div class="stack-item ${isTop ? 'stack-top' : ''}">${item}</div>`;
  }).join('');
  const stackHTML = stack.length
    ? `<div class="stack-items">${stackItems}</div>`
    : `<div class="stack-empty">（空）</div>`;

  return `
    <div class="ac-wrap" style="${_wrapMaxW(str.length)};margin-bottom:16px">
      <div class="ac-label">輸入字串</div>
      <div class="ac-row">${strCells}</div>
      <div class="ac-idx-row">${strIdx}</div>
      ${ptrHTML}
    </div>
    <div class="stack-box">
      <div class="stack-title">Stack（堆疊）</div>
      <div class="stack-visual">
        ${stackHTML}
        <div class="stack-base">─── 底部 ───</div>
      </div>
    </div>`;
}

// ─── 渲染器 6：Binary Search ─────────────────────────────
function _renderBinarySearch(data, frame) {
  const { arr, target } = data;
  const { left, right, mid, cells } = frame;

  const cellCls = {};
  arr.forEach((v, i) => {
    if (cells[i]) { cellCls[i] = cells[i]; return; }
    if (i === mid) { cellCls[i] = 'mid'; return; }
    if (i < left || i > right) { cellCls[i] = 'excluded'; return; }
    cellCls[i] = 'in-range';
  });

  const ptrs = [];
  if (left >= 0 && right >= 0) {
    if (mid >= 0 && mid !== left && mid !== right) {
      ptrs.push(`<div class="ac-ptr mid" style="left:${_ptrLeft(mid, arr.length)}">↑<br>mid</div>`);
    }
    if (left <= right) {
      ptrs.push(`<div class="ac-ptr left" style="left:${_ptrLeft(left, arr.length)}">↑<br>L</div>`);
      ptrs.push(`<div class="ac-ptr right" style="left:${_ptrLeft(right, arr.length)}">↑<br>R</div>`);
    }
  }

  const inRange = arr.filter((_, i) => i >= left && i <= right).length;

  return `
    <div class="ac-wrap" style="${_wrapMaxW(arr.length)}">
      ${_renderArrayRow(arr, cellCls)}
      <div class="ac-ptr-row">${ptrs.join('')}</div>
    </div>
    <div class="bs-info">
      <span>搜尋範圍還剩 <b>${Math.max(0, inRange)}</b> 個</span>
      <span>target = <b>${target}</b></span>
    </div>`;
}

// ─── 渲染器 7：DP 1D ─────────────────────────────────────
function _renderDP1D(data, frame) {
  const { dp, curr, using } = frame;
  // 支援自訂標籤（如 Coin Change 用「金額0、金額1...」）
  const labels = data.dpLabels || dp.map((_, i) => `f(${i + 1})`);

  const cellCls = {};
  dp.forEach((v, i) => {
    if (v === null) cellCls[i] = 'dp-empty';
    else if (i === curr) cellCls[i] = 'dp-curr';
    else if (using && using.includes(i)) cellCls[i] = 'dp-using';
    else cellCls[i] = 'dp-filled';
  });

  const cellsHTML = dp.map((v, i) =>
    `<div class="dp-cell ${cellCls[i]}">${v !== null ? v : '?'}</div>`
  ).join('');
  const labelsHTML = labels.map((lbl, i) =>
    `<div class="dp-label" style="${labels[i].length > 3 ? 'font-size:0.55rem' : ''}">${lbl}</div>`
  ).join('');

  // 公式：只在 Climbing Stairs（using 有兩個值）時顯示
  let arrowHTML = '';
  if (curr >= 0 && using && using.length === 2) {
    const a = using[0], b = using[1];
    const lCurr = labels[curr];
    const lA    = labels[a];
    const lB    = labels[b];
    arrowHTML = `
      <div class="dp-formula">
        ${lCurr} = ${lA} <span class="dp-plus">+</span> ${lB}
        = ${dp[a]} + ${dp[b]} = ${dp[curr]}
      </div>`;
  }

  return `
    <div class="dp-wrap">
      <div class="dp-cells">${cellsHTML}</div>
      <div class="dp-labels">${labelsHTML}</div>
      ${arrowHTML}
    </div>`;
}

// ─── 工具：計算指針的水平百分比位置 ────────────────────
function _ptrLeft(idx, len) {
  return `calc(${(idx / len) * 100}% + ${100 / len / 2}%)`;
}

// ─── 工具：給 .ac-wrap 的 max-width，讓格子剛好填滿
// 格子寬 54px + 間距 4px，確保 flex:1 不會讓格子縮在左邊
function _wrapMaxW(n) {
  return `max-width:${n * 54 + (n - 1) * 4}px`;
}
