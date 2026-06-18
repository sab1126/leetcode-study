// 指針邊界速查：解釋各種 < / <= / == 使用時機
function renderNotesHTML() {
  return `
<div class="notes-wrap">
  <div class="notes-title">📌 指針邊界速查</div>
  <div class="notes-subtitle">搞懂「用 &lt; 還是 &lt;= 」——這是初學者最常卡住的地方</div>

  <!-- ① Two Pointers: left < right -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">①</span>
      <div>
        <div class="note-title">Two Pointers（雙指針）</div>
        <code class="note-code">while left &lt; right:</code>
      </div>
    </div>

    <div class="note-when">
      <b>何時用：</b>左右兩端往中間夾，需要「兩個不同位置」的元素來配對或比較。
    </div>

    <pre class="note-visual">
情境：判斷 "racecar" 是否為回文

索引：  0   1   2   3   2   1   0
      [r] [a] [c] [e] [c] [a] [r]
       ↑                       ↑
     left=0                 right=6

left &lt; right → 兩個人在不同格子 ✓，繼續比較
left = right → 兩個人站在同一格 ✗，只剩一個字，無法配對，停！

比較過程：
  r vs r → 相同，left++, right--  →  left=1, right=5
  a vs a → 相同，left++, right--  →  left=2, right=4
  c vs c → 相同，left++, right--  →  left=3, right=3
  left(3) = right(3) → 停止！中間那格不需要配對

🎯 為什麼用 &lt; 不用 &lt;=？
   因為 left == right 代表「只剩中間一個元素」
   一個元素不需要配對，所以停在這裡就好</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      Valid Palindrome、Container With Most Water、3Sum（內層）
    </div>
  </div>

  <!-- ② Binary Search: left <= right -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">②</span>
      <div>
        <div class="note-title">Binary Search（二元搜尋）</div>
        <code class="note-code">while left &lt;= right:</code>
      </div>
    </div>

    <div class="note-when">
      <b>何時用：</b>在排好序的陣列中找某個「目標值」，每次砍掉一半搜尋範圍。
    </div>

    <pre class="note-visual">
情境：在 [-1, 0, 3, 5, 9, 12] 中找 9

  left=0，right=5
    [-1, 0, 3, 5, 9, 12]
      ↑               ↑

  縮小再縮小...

  left=3，right=5
           [5, 9, 12]
             ↑     ↑

  縮小再縮小...

  left=4，right=4
              [9]
               ↑
              left=right=4   ← 只剩一個元素了！

  nums[4] = 9 == target ✓  這個元素就是答案！

如果用 &lt; 而不是 &lt;=，當 left=right=4 時就直接停了
→ 這個「唯一的候選答案」就被跳過，永遠找不到！

  left=5，right=4  →  left &gt; right → 空了！停止（找不到）

🎯 為什麼用 &lt;= 不用 &lt;？
   因為 left == right 時「還有一個元素沒檢查」
   那個元素可能就是答案，不能跳過它！</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      Binary Search（704）、Search in Rotated Sorted Array（33）
    </div>
  </div>

  <!-- ③ Sliding Window -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">③</span>
      <div>
        <div class="note-title">Sliding Window（滑動視窗）</div>
        <code class="note-code">for right in range(n):  # right 往右跑</code>
      </div>
    </div>

    <div class="note-when">
      <b>何時用：</b>在陣列或字串中找「最長/最短的連續區間」。
      right 固定往右走，left 在需要時往右縮。
    </div>

    <pre class="note-visual">
情境：在 "abcabcbb" 中找最長不重複子字串

  視窗 [left...right]，right 一直往右：

  right=0：視窗=[a]         長度=1
  right=1：視窗=[a,b]       長度=2
  right=2：視窗=[a,b,c]     長度=3
  right=3：碰到重複的 'a'！

  重複了怎麼辦？left 往右縮，把重複的趕出去：
  left 移到 重複字元的「下一格」
  right=3：視窗=[b,c,a]     長度=3（left 從 0 跳到 1）

  right 繼續往右...
  right=4：碰到重複的 'b'！
  left 移到 2
  right=4：視窗=[c,a,b]     長度=3

🎯 關鍵：
   - right 永遠只往右走（用 for 迴圈，不需要 while 判斷）
   - left 只在「視窗裡有重複/不合法時」往右縮
   - 視窗大小 = right - left + 1</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      Longest Substring Without Repeating Characters（3）
    </div>
  </div>

  <!-- ④ Fast & Slow Pointers -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">④</span>
      <div>
        <div class="note-title">Fast &amp; Slow Pointers（快慢指針）</div>
        <code class="note-code">while fast and fast.next:</code>
      </div>
    </div>

    <div class="note-when">
      <b>何時用：</b>快指針每次走 2 步，慢指針每次走 1 步（偵測環、找中點）。
    </div>

    <pre class="note-visual">
為什麼要同時檢查 fast 和 fast.next？

  fast 每次走 2 步的程式碼：
  fast = fast.next.next

  如果只有 fast（不是 None）但 fast.next 是 None：
    1 → 2 → 3 → None
              ↑
             fast（fast.next = None）

  此時執行 fast.next.next
  → fast.next = None
  → None.next → 程式崩潰！

需要兩個條件才安全：
  ① fast 不是 None        → fast 本身存在
  ② fast.next 不是 None   → 走第一步安全，才能走第二步

  換句話說：fast 要「至少還有兩格」，才能安全走兩步

節點數為偶數的情況（安全）：
  1 → 2 → 3 → 4 → None
              ↑
  fast=3，fast.next=4（不是None）✓ 可以走

節點數為奇數的情況（需要保護）：
  1 → 2 → 3 → None
         ↑
  fast=3，fast.next=None ✗ 停止！

🎯 規則：fast and fast.next 同時成立才繼續走</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      Linked List Cycle（141）
    </div>
  </div>

  <!-- ⑤ Loop range -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">⑤</span>
      <div>
        <div class="note-title">迴圈範圍：range(n) vs range(n-1) vs range(n-2)</div>
        <code class="note-code">for i in range(???)</code>
      </div>
    </div>

    <div class="note-when">
      <b>核心原則：</b>你用了幾個「緊鄰的 index」，就要在迴圈結尾少走幾格，避免超出邊界。
    </div>

    <pre class="note-visual">
陣列長度 n=6，index 是 0,1,2,3,4,5

━━━ range(n) = range(6) → 0,1,2,3,4,5 ━━━━━━━━━
只用 nums[i] 一個位置，不需要擔心越界

━━━ range(n-1) = range(5) → 0,1,2,3,4 ━━━━━━━━━
需要同時用 nums[i] 和 nums[i+1]（相鄰兩格）

  nums = [1, 2, 3, 4, 5, 6]
          0  1  2  3  4  5
                           ↑ 不能到這，因為 nums[5+1] 不存在！

  i 最多到 n-2（index 4），這樣 i+1 最多是 5（合法）

━━━ range(n-2) = range(4) → 0,1,2,3 ━━━━━━━━━━━
需要同時用 i, i+1, i+2（相鄰三格）
或像 3Sum：需要 i, left（i 右邊）, right（最右）

  3Sum：
  nums = [-4, -1, -1, 0, 1, 2]
           0   1   2  3  4  5
           i → left → → → → right

  i 最多到 n-3（index 3）：
    left = i+1 = 4
    right = n-1 = 5
    三個位置剛好都合法

  如果 i 到 n-2（index 4）：
    left = 5，right = 5 → left 和 right 同一格，無法配對！
  如果 i 到 n-1（index 5）：
    left = 6 → 超出陣列！程式崩潰

🎯 公式：同時需要幾個緊鄰 index，range 就 -（幾個-1）
   用 1 個 → range(n)
   用 2 個 → range(n-1)
   用 3 個 → range(n-2)</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      3Sum（33）：range(len(nums) - 2)
    </div>
  </div>

  <!-- ⑥ Recursion base case -->
  <div class="note-card">
    <div class="note-header">
      <span class="note-num">⑥</span>
      <div>
        <div class="note-title">遞迴終止條件（Base Case）</div>
        <code class="note-code">if node is None: return</code>
      </div>
    </div>

    <div class="note-when">
      <b>何時用：</b>在樹或遞迴問題裡，每次往下深入之前，要先確認「到底了，該停了」。
    </div>

    <pre class="note-visual">
情境：計算二元樹的最大深度

       3
      / \\
     9  20
       /  \\
      15   7

maxDepth(3) 的遞迴過程：

  maxDepth(3) 呼叫 maxDepth(9) 和 maxDepth(20)
    maxDepth(9) 呼叫 maxDepth(None) 和 maxDepth(None)
      maxDepth(None) → 碰到 None → 停！回傳 0
      maxDepth(None) → 碰到 None → 停！回傳 0
    maxDepth(9) 回傳 1 + max(0,0) = 1
    maxDepth(20) 呼叫 maxDepth(15) 和 maxDepth(7)
      maxDepth(15) → 底部，回傳 1
      maxDepth(7)  → 底部，回傳 1
    maxDepth(20) 回傳 1 + max(1,1) = 2
  maxDepth(3) 回傳 1 + max(1,2) = 3

如果沒有 if node is None: return 0 這行：
  程式會繼續問 None.left → 崩潰！

🎯 遞迴的「底部」（base case）永遠要寫在最前面
   沒有它，函式就會無限往下遞迴直到崩潰

常見的 base case：
  樹：if root is None: return 0（或 None 或 True）
  陣列：if not nums: return []
  字串：if len(s) == 0: return ""
  數字：if n == 0: return 1</pre>

    <div class="note-examples">
      <b>用這個條件的題目：</b>
      Invert Binary Tree（226）、Max Depth（104）、LCA BST（235）
    </div>
  </div>

  <!-- 一張速查總表 -->
  <div class="note-card summary-card">
    <div class="note-header">
      <span class="note-num">📋</span>
      <div>
        <div class="note-title">一張圖速查</div>
        <div style="font-size:0.8rem;color:#8b949e">遇到邊界條件卡住時，先查這裡</div>
      </div>
    </div>
    <pre class="note-visual summary-table">
條件                   用在                    原因
──────────────────────────────────────────────────────────────
while left &lt; right    Two Pointers（配對）    left=right 只有1個，無法配對
while left &lt;= right   Binary Search（找值）   left=right 那個元素可能是答案
while fast            Fast Pointer（安全走）   fast=None 代表到終點
while fast.next       Fast Pointer（走2步）    fast.next=None 不能再走2步
if node is None       遞迴（樹/鏈結串列）      到底了，停止遞迴
range(n)              只用 nums[i]             不需要往後看
range(n-1)            用 nums[i], nums[i+1]   最後一格往後看會越界
range(n-2)            用 i, left, right 三格  需要留空間給後面兩個指針
    </pre>
  </div>

</div>`;
}
