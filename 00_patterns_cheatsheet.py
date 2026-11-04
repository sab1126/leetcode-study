# ============================================================
# 模式速查表（Patterns Cheat Sheet）
# 複習時用這個來確認自己理解了哪些模式
# ============================================================

"""
=================================================================
【核心模式總覽】
=================================================================

1. Hash Map / Hash Set（雜湊）
   ──────────────────────────────
   用在：快速查找、計數、去重
   時間：O(1) 查找
   例題：Two Sum、Contains Duplicate、Valid Anagram
   關鍵：「我需要快速查找某個東西是否存在？」→ 用 Hash

2. Two Pointers（雙指針）
   ──────────────────────────────
   用在：排好序的陣列、字串回文、需要從兩端往中間夾
   時間：O(n)，只掃一遍
   例題：Valid Palindrome、Container With Most Water、3Sum
   關鍵：「可以從兩端一起處理？」→ 雙指針

3. Sliding Window（滑動視窗）
   ──────────────────────────────
   用在：子陣列/子字串的「最長/最短/最大/最小」
   時間：O(n)
   例題：Longest Substring Without Repeating Chars
   關鍵：「連續的子區間問題」→ 滑動視窗
   框架：
     left = 0
     for right in range(n):
         # 擴張視窗（加入 nums[right]）
         while 視窗不合法:
             # 縮小視窗（移除 nums[left]）
             left += 1
         # 更新答案

4. Stack（堆疊，後進先出）
   ──────────────────────────────
   用在：括號配對、單調遞增/遞減、計算器
   時間：O(n)
   例題：Valid Parentheses、Min Stack
   關鍵：「需要記住最近加入的東西」→ Stack

5. Binary Search（二元搜尋）
   ──────────────────────────────
   用在：有序陣列找目標、找最小/最大值
   時間：O(log n)
   例題：Binary Search、Search in Rotated Sorted Array
   關鍵：「在有序或有單調性的問題裡找答案」→ 二元搜尋
   框架：
     left, right = 0, len(nums) - 1
     while left <= right:
         mid = left + (right - left) // 2
         if nums[mid] == target: return mid
         elif nums[mid] < target: left = mid + 1
         else: right = mid - 1

6. DFS on Tree（樹的深度優先搜尋）
   ──────────────────────────────
   用在：樹的遍歷、計算深度、路徑問題
   時間：O(n)
   例題：Invert Binary Tree、Max Depth、LCA
   關鍵：「處理完子節點再處理自己（後序）」→ DFS 遞迴
   框架：
     def dfs(node):
         if node is None: return 基本值
         left = dfs(node.left)
         right = dfs(node.right)
         return 用 left 和 right 算出的答案

7. BFS on Tree/Graph（廣度優先搜尋）
   ──────────────────────────────
   用在：層次遍歷、最短路徑
   時間：O(n)
   例題：Level Order Traversal、Number of Islands
   關鍵：「需要一層一層處理」→ BFS + Queue
   框架：
     queue = deque([root])
     while queue:
         node = queue.popleft()
         # 處理 node
         if node.left: queue.append(node.left)
         if node.right: queue.append(node.right)

8. DFS on Graph（圖的深度優先搜尋）
   ──────────────────────────────
   用在：連通分量、環偵測、拓撲排序
   時間：O(V+E)
   例題：Number of Islands、Course Schedule
   關鍵：「圖的遍歷，需要標記已訪問」→ DFS + visited

9. Dynamic Programming（動態規劃）
   ──────────────────────────────
   用在：最優化問題、計數問題
   例題：Climbing Stairs、Coin Change、Unique Paths、Partition Equal Subset Sum
   關鍵：「問題可以分解成子問題，子問題有重疊」→ DP
   框架：
     # 定義 dp 含義
     # 找出轉移方程（dp[i] = 怎麼用 dp[i-1] 或 dp[i-2] 算出）
     # 確定初始值（base case）
     # 從小到大計算

10. Backtracking（回溯）
    ──────────────────────────────
    用在：排列、組合、子集、迷宮
    例題：Combination Sum、Permutations
    關鍵：「需要窮舉所有可能」→ 回溯
    框架：
      def backtrack(選擇列表):
          if 滿足終止條件:
              結果.append(目前路徑)
              return
          for 選擇 in 選擇列表:
              做選擇
              backtrack(縮小後的選擇列表)
              撤銷選擇（回溯！）

=================================================================
【複雜度速記】
=================================================================

時間複雜度（由快到慢）：
O(1)      → 常數，直接查找（Hash Map 查找）
O(log n)  → 二元搜尋（每次砍半）
O(n)      → 線性掃描（一次遍歷）
O(n log n) → 排序
O(n²)     → 雙層迴圈
O(2ⁿ)     → 指數（暴力枚舉子集）
O(n!)     → 階乘（全排列）

空間複雜度：
O(1)  → 只用固定幾個變數
O(n)  → 和輸入大小成正比（dp 陣列、hash map）
O(h)  → 樹的高度（遞迴堆疊）

=================================================================
【面試時解題步驟】
=================================================================

1. 重述題目（確認理解）：「所以你是要找...」
2. 討論例子：手動走一遍
3. 說明解法思路（先別寫程式碼）
4. 說複雜度
5. 寫程式碼
6. 測試 edge cases（空陣列、只有一個元素、全部相同...）

Edge cases 必查清單：
□ 空輸入（空陣列、空字串、None）
□ 只有一個元素
□ 全部相同的元素
□ 已排好序
□ 反向排序
□ 負數
"""

print("模式速查表載入完成！")
print("按 Ctrl+F 搜尋你想複習的模式關鍵字")
