// 版本紀錄 v1：記錄版本一（初始 commit 63ce9b4，2026/06/18）納入的全部 26 題
// 這是歷史快照，刻意維持當時的 week1~week8 分類，不隨後續 Phase 重構更動。
const VERSION_LOG_V1 = [
  {
    week: 1, topic: '陣列 & Hash Map',
    rows: [
      { num: '0001', url: 'https://leetcode.com/problems/two-sum/', title: 'Two Sum', titleZh: '兩數之和', difficulty: 'Easy', pattern: 'Hash Map' },
      { num: '0217', url: 'https://leetcode.com/problems/contains-duplicate/', title: 'Contains Duplicate', titleZh: '是否有重複數字', difficulty: 'Easy', pattern: 'Hash Set' },
      { num: '0242', url: 'https://leetcode.com/problems/valid-anagram/', title: 'Valid Anagram', titleZh: '有效的字母異位詞', difficulty: 'Easy', pattern: 'Hash Map 計數' },
      { num: '0121', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', title: 'Best Time to Buy and Sell Stock', titleZh: '買賣股票最佳時機', difficulty: 'Easy', pattern: '一次遍歷 + 追蹤最小值' },
      { num: '0125', url: 'https://leetcode.com/problems/valid-palindrome/', title: 'Valid Palindrome', titleZh: '驗證回文串', difficulty: 'Easy', pattern: 'Two Pointers' },
    ],
  },
  {
    week: 2, topic: '雙指針 & 滑動視窗',
    rows: [
      { num: '0011', url: 'https://leetcode.com/problems/container-with-most-water/', title: 'Container With Most Water', titleZh: '裝最多水的容器', difficulty: 'Medium', pattern: 'Two Pointers（兩端夾）' },
      { num: '0015', url: 'https://leetcode.com/problems/3sum/', title: '3Sum', titleZh: '三數之和', difficulty: 'Medium', pattern: 'Sort + Two Pointers' },
      { num: '0003', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', title: 'Longest Substring Without Repeating Characters', titleZh: '最長不重複字元子字串', difficulty: 'Medium', pattern: 'Sliding Window' },
    ],
  },
  {
    week: 3, topic: 'Stack & 鏈結串列',
    rows: [
      { num: '0020', url: 'https://leetcode.com/problems/valid-parentheses/', title: 'Valid Parentheses', titleZh: '有效的括號', difficulty: 'Easy', pattern: 'Stack' },
      { num: '0021', url: 'https://leetcode.com/problems/merge-two-sorted-lists/', title: 'Merge Two Sorted Lists', titleZh: '合併兩個有序鏈結串列', difficulty: 'Easy', pattern: 'Linked List Merge' },
      { num: '0206', url: 'https://leetcode.com/problems/reverse-linked-list/', title: 'Reverse Linked List', titleZh: '反轉鏈結串列', difficulty: 'Easy', pattern: 'Linked List 指針操作' },
      { num: '0141', url: 'https://leetcode.com/problems/linked-list-cycle/', title: 'Linked List Cycle', titleZh: '鏈結串列是否有環', difficulty: 'Easy', pattern: 'Fast & Slow Pointers（龜兔賽跑）' },
    ],
  },
  {
    week: 4, topic: '二元搜尋',
    rows: [
      { num: '0704', url: 'https://leetcode.com/problems/binary-search/', title: 'Binary Search', titleZh: '二元搜尋', difficulty: 'Easy', pattern: 'Binary Search' },
      { num: '0033', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', title: 'Search in Rotated Sorted Array', titleZh: '旋轉排序陣列中搜尋', difficulty: 'Medium', pattern: 'Modified Binary Search' },
    ],
  },
  {
    week: 5, topic: '樹 DFS / BFS',
    rows: [
      { num: '0226', url: 'https://leetcode.com/problems/invert-binary-tree/', title: 'Invert Binary Tree', titleZh: '翻轉二元樹', difficulty: 'Easy', pattern: 'DFS 遞迴' },
      { num: '0104', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', title: 'Maximum Depth of Binary Tree', titleZh: '二元樹的最大深度', difficulty: 'Easy', pattern: 'DFS 遞迴' },
      { num: '0102', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', title: 'Binary Tree Level Order Traversal', titleZh: '二元樹層次遍歷', difficulty: 'Medium', pattern: 'BFS + Queue' },
      { num: '0235', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', title: 'Lowest Common Ancestor of a BST', titleZh: 'BST 的最近公共祖先', difficulty: 'Medium', pattern: 'BST 特性利用' },
    ],
  },
  {
    week: 6, topic: '圖論',
    rows: [
      { num: '0200', url: 'https://leetcode.com/problems/number-of-islands/', title: 'Number of Islands', titleZh: '島嶼數量', difficulty: 'Medium', pattern: 'DFS on Grid' },
      { num: '0207', url: 'https://leetcode.com/problems/course-schedule/', title: 'Course Schedule', titleZh: '課程安排（有向圖判環）', difficulty: 'Medium', pattern: 'Graph Cycle Detection（DFS）' },
    ],
  },
  {
    week: 7, topic: '動態規劃 DP',
    rows: [
      { num: '0070', url: 'https://leetcode.com/problems/climbing-stairs/', title: 'Climbing Stairs', titleZh: '爬樓梯', difficulty: 'Easy', pattern: 'DP（費波那契）' },
      { num: '0322', url: 'https://leetcode.com/problems/coin-change/', title: 'Coin Change', titleZh: '零錢兌換', difficulty: 'Medium', pattern: 'DP（Bottom-Up）' },
      { num: '0198', url: 'https://leetcode.com/problems/house-robber/', title: 'House Robber', titleZh: '打家劫舍', difficulty: 'Medium', pattern: 'DP（線性，每步做選擇）', note: '⚠️ 不在 Grind 75 預設 75 題' },
      { num: '0300', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', title: 'Longest Increasing Subsequence', titleZh: '最長遞增子序列（LIS）', difficulty: 'Medium', pattern: 'DP（O(n²)）', note: '⚠️ 不在 Grind 75 預設 75 題' },
    ],
  },
  {
    week: 8, topic: 'Backtracking & 複習',
    rows: [
      { num: '0039', url: 'https://leetcode.com/problems/combination-sum/', title: 'Combination Sum', titleZh: '組合總和', difficulty: 'Medium', pattern: 'Backtracking（回溯）' },
      { num: '0046', url: 'https://leetcode.com/problems/permutations/', title: 'Permutations', titleZh: '全排列', difficulty: 'Medium', pattern: 'Backtracking（回溯）' },
    ],
  },
];

function vlogDiffColor(d) {
  return d === 'Easy' ? '#3fb950' : d === 'Medium' ? '#d29922' : '#f85149';
}
function vlogDiffBadge(d) {
  return `<span class="badge" style="background:${vlogDiffColor(d)}22;color:${vlogDiffColor(d)}">${d}</span>`;
}

function renderVersionLogHTML() {
  let seq = 0;
  const weekSections = VERSION_LOG_V1.map(w => {
    const rows = w.rows.map(r => {
      seq++;
      return `
        <tr>
          <td>${seq}</td>
          <td><a href="${r.url}" target="_blank">${r.num}</a></td>
          <td>${r.title}<span class="vlog-zh">${r.titleZh}</span></td>
          <td>${vlogDiffBadge(r.difficulty)}</td>
          <td><span class="pattern-tag">${r.pattern}</span></td>
          <td class="vlog-note">${r.note || ''}</td>
        </tr>`;
    }).join('');

    return `
      <div class="section">
        <div class="section-label">Week ${w.week} — ${w.topic}</div>
        <div class="section-body">
          <table class="vlog-table">
            <thead>
              <tr><th>#</th><th>題號</th><th>題目</th><th>難度</th><th>Pattern</th><th>備註</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }).join('');

  const total = VERSION_LOG_V1.reduce((sum, w) => sum + w.rows.length, 0);
  const easyCount = VERSION_LOG_V1.flatMap(w => w.rows).filter(r => r.difficulty === 'Easy').length;
  const mediumCount = VERSION_LOG_V1.flatMap(w => w.rows).filter(r => r.difficulty === 'Medium').length;
  const nonGrind75 = VERSION_LOG_V1.flatMap(w => w.rows).filter(r => r.note).length;

  return `
<div class="notes-wrap">
  <div class="notes-title">🗂️ 版本紀錄 v1（${total} 題）</div>
  <div class="notes-subtitle">記錄版本一（初始 commit 63ce9b4，2026/06/18）納入的全部題目，供後續版本異動比對。策略：Grind 75 為主，week7（DP）額外補了 2 題非 Grind 75 預設清單的經典題。</div>

  <div class="detail-sections">
    ${weekSections}

    <div class="section">
      <div class="section-label">統計</div>
      <div class="section-body">
        總題數：${total}　｜　難度：Easy ${easyCount} / Medium ${mediumCount} / Hard 0<br>
        屬於 Grind 75 預設 75 題：${total - nonGrind75}　｜　不屬於 Grind 75 預設 75 題：${nonGrind75}（House Robber、Longest Increasing Subsequence）
      </div>
    </div>
  </div>
</div>`;
}
