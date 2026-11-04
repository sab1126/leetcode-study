# Grind 75 完整清單(75 題,官方預設版本)

存查日期:2026/07/20

## 可靠性說明

這份清單經過 **3 個獨立來源交叉比對**，內容(題目、題號、難度、分類)完全一致，可信度高：

1. **[crackr.dev/grind75](https://crackr.dev/grind75)** — 鏡像官方 Grind 75 預設清單，含完整 8 個 Phase 分類與難度標示。
2. **[GitHub Gist（cgjosephlee）](https://gist.github.com/cgjosephlee/c67f3810cf1e7efde0d9a32dd976f400)** — 獨立整理的 75 題清單，用來核對題目是否有遺漏或誤植。
3. **[GitHub 解題 repo（open-minded13/leetcode-grind-75-solutions）](https://github.com/open-minded13/leetcode-grind-75-solutions)** — 用 LeetCode **官方題號**命名資料夾（如 `Easy 1. Two Sum`），不是單純複製清單文章，而是實際刷題者依官方題號建的資料夾結構，可用來驗證題號正確性。

三份來源分屬不同性質（鏡像網站 / 手動整理清單 / 實際刷題 repo），結果卻完全吻合，因此判定這份清單可信。

**唯一沒能直接抓取的是官方原始出處** [techinterviewhandbook.org/grind75](https://www.techinterviewhandbook.org/grind75/)（該網域擋掉自動化抓取工具，回傳 403），上述三個來源都是它的鏡像/衍生版本，建議之後有疑慮可直接用瀏覽器人工核對官方頁面。

「✅ 已收錄」欄位是對照你 repo 現有題目（v3，見 [題目清單_v3.md](題目清單_v3.md)）的結果：v3 補齊了所有非 Hard 題，只剩 9 題 Hard 沒收。以下是 v2 時期的異動背景：v2 一開始移除了 Combination Sum(39)、Permutations(46)，新增 22 題補齊各 Phase 空白分類；後來重新考慮後把這兩題加回來——網站的資料結構本來就是 category（分類）跟 pattern（技巧）分開紀錄，新增的 Subsets、Letter Combinations 同樣是 Backtracking pattern 卻放在 Arrays / Recursion 分類，跟這兩題並無不同，加上兩題都是官方 75 題，移除反而降低了涵蓋率，故予以保留。

---

## Phase 01：Arrays

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 1 | [1](https://leetcode.com/problems/two-sum/) | Two Sum | Easy | ✅ |
| 2 | [121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | Best Time to Buy and Sell Stock | Easy | ✅ |
| 3 | [169](https://leetcode.com/problems/majority-element/) | Majority Element | Easy | ✅ |
| 4 | [217](https://leetcode.com/problems/contains-duplicate/) | Contains Duplicate | Easy | ✅ |
| 5 | [57](https://leetcode.com/problems/insert-interval/) | Insert Interval | Medium | ✅ |
| 6 | [15](https://leetcode.com/problems/3sum/) | 3Sum | Medium | ✅ |
| 7 | [238](https://leetcode.com/problems/product-of-array-except-self/) | Product of Array Except Self | Medium | ✅ |
| 8 | [39](https://leetcode.com/problems/combination-sum/) | Combination Sum | Medium | ✅ |
| 9 | [56](https://leetcode.com/problems/merge-intervals/) | Merge Intervals | Medium | ✅ |
| 10 | [75](https://leetcode.com/problems/sort-colors/) | Sort Colors | Medium | ✅ |
| 11 | [11](https://leetcode.com/problems/container-with-most-water/) | Container With Most Water | Medium | ✅ |

## Phase 02：Hash Table

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 12 | [383](https://leetcode.com/problems/ransom-note/) | Ransom Note | Easy | ✅ |

## Phase 02：Strings

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 13 | [125](https://leetcode.com/problems/valid-palindrome/) | Valid Palindrome | Easy | ✅ |
| 14 | [242](https://leetcode.com/problems/valid-anagram/) | Valid Anagram | Easy | ✅ |
| 15 | [409](https://leetcode.com/problems/longest-palindrome/) | Longest Palindrome | Easy | ✅ |
| 16 | [3](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Longest Substring Without Repeating Characters | Medium | ✅ |
| 17 | [8](https://leetcode.com/problems/string-to-integer-atoi/) | String to Integer (atoi) | Medium | ✅ |
| 18 | [5](https://leetcode.com/problems/longest-palindromic-substring/) | Longest Palindromic Substring | Medium | ✅ |
| 19 | [438](https://leetcode.com/problems/find-all-anagrams-in-a-string/) | Find All Anagrams in a String | Medium | ✅ |
| 20 | [76](https://leetcode.com/problems/minimum-window-substring/) | Minimum Window Substring | Hard | |

## Phase 03：Matrix

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 21 | [54](https://leetcode.com/problems/spiral-matrix/) | Spiral Matrix | Medium | ✅ |

## Phase 03：Stack

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 22 | [20](https://leetcode.com/problems/valid-parentheses/) | Valid Parentheses | Easy | ✅ |
| 23 | [232](https://leetcode.com/problems/implement-queue-using-stacks/) | Implement Queue using Stacks | Easy | ✅ |
| 24 | [155](https://leetcode.com/problems/min-stack/) | Min Stack | Medium | ✅ |
| 25 | [150](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | Evaluate Reverse Polish Notation | Medium | ✅ |
| 26 | [42](https://leetcode.com/problems/trapping-rain-water/) | Trapping Rain Water | Hard | |
| 27 | [224](https://leetcode.com/problems/basic-calculator/) | Basic Calculator | Hard | |
| 28 | [84](https://leetcode.com/problems/largest-rectangle-in-histogram/) | Largest Rectangle in Histogram | Hard | |

## Phase 04：Linked List

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 29 | [21](https://leetcode.com/problems/merge-two-sorted-lists/) | Merge Two Sorted Lists | Easy | ✅ |
| 30 | [141](https://leetcode.com/problems/linked-list-cycle/) | Linked List Cycle | Easy | ✅ |
| 31 | [206](https://leetcode.com/problems/reverse-linked-list/) | Reverse Linked List | Easy | ✅ |
| 32 | [876](https://leetcode.com/problems/middle-of-the-linked-list/) | Middle of the Linked List | Easy | ✅ |
| 33 | [146](https://leetcode.com/problems/lru-cache/) | LRU Cache | Medium | ✅ |

## Phase 04：Binary Search

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 34 | [704](https://leetcode.com/problems/binary-search/) | Binary Search | Easy | ✅ |
| 35 | [278](https://leetcode.com/problems/first-bad-version/) | First Bad Version | Easy | ✅ |
| 36 | [33](https://leetcode.com/problems/search-in-rotated-sorted-array/) | Search in Rotated Sorted Array | Medium | ✅ |
| 37 | [981](https://leetcode.com/problems/time-based-key-value-store/) | Time Based Key-Value Store | Medium | ✅ |

## Phase 05：Recursion

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 38 | [46](https://leetcode.com/problems/permutations/) | Permutations | Medium | ✅ |
| 39 | [78](https://leetcode.com/problems/subsets/) | Subsets | Medium | ✅ |
| 40 | [17](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | Letter Combinations of a Phone Number | Medium | ✅ |

## Phase 05：Binary Tree

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 41 | [226](https://leetcode.com/problems/invert-binary-tree/) | Invert Binary Tree | Easy | ✅ |
| 42 | [110](https://leetcode.com/problems/balanced-binary-tree/) | Balanced Binary Tree | Easy | ✅ |
| 43 | [543](https://leetcode.com/problems/diameter-of-binary-tree/) | Diameter of Binary Tree | Easy | ✅ |
| 44 | [104](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | Maximum Depth of Binary Tree | Easy | ✅ |
| 45 | [102](https://leetcode.com/problems/binary-tree-level-order-traversal/) | Binary Tree Level Order Traversal | Medium | ✅ |
| 46 | [236](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | Lowest Common Ancestor of a Binary Tree | Medium | ✅ |
| 47 | [199](https://leetcode.com/problems/binary-tree-right-side-view/) | Binary Tree Right Side View | Medium | ✅ |
| 48 | [105](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | Construct Binary Tree from Preorder and Inorder Traversal | Medium | ✅ |
| 49 | [297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | Serialize and Deserialize Binary Tree | Hard | |

## Phase 05：Binary Search Tree

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 50 | [235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | Lowest Common Ancestor of a Binary Search Tree | Easy | ✅ |
| 51 | [98](https://leetcode.com/problems/validate-binary-search-tree/) | Validate Binary Search Tree | Medium | ✅ |
| 52 | [230](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | Kth Smallest Element in a BST | Medium | ✅ |

## Phase 06：Heap

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 53 | [973](https://leetcode.com/problems/k-closest-points-to-origin/) | K Closest Points to Origin | Medium | ✅ |
| 54 | [621](https://leetcode.com/problems/task-scheduler/) | Task Scheduler | Medium | ✅ |
| 55 | [295](https://leetcode.com/problems/find-median-from-data-stream/) | Find Median from Data Stream | Hard | |
| 56 | [23](https://leetcode.com/problems/merge-k-sorted-lists/) | Merge k Sorted Lists | Hard | |

## Phase 06：Tries

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 57 | [208](https://leetcode.com/problems/implement-trie-prefix-tree/) | Implement Trie (Prefix Tree) | Medium | ✅ |
| 58 | [139](https://leetcode.com/problems/word-break/) | Word Break | Medium | ✅ |

## Phase 06：Graphs

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 59 | [733](https://leetcode.com/problems/flood-fill/) | Flood Fill | Easy | ✅ |
| 60 | [542](https://leetcode.com/problems/01-matrix/) | 01 Matrix | Medium | ✅ |
| 61 | [133](https://leetcode.com/problems/clone-graph/) | Clone Graph | Medium | ✅ |
| 62 | [207](https://leetcode.com/problems/course-schedule/) | Course Schedule | Medium | ✅ |
| 63 | [200](https://leetcode.com/problems/number-of-islands/) | Number of Islands | Medium | ✅ |
| 64 | [994](https://leetcode.com/problems/rotting-oranges/) | Rotting Oranges | Medium | ✅ |
| 65 | [721](https://leetcode.com/problems/accounts-merge/) | Accounts Merge | Medium | ✅ |
| 66 | [79](https://leetcode.com/problems/word-search/) | Word Search | Medium | ✅ |
| 67 | [310](https://leetcode.com/problems/minimum-height-trees/) | Minimum Height Trees | Medium | ✅ |
| 68 | [127](https://leetcode.com/problems/word-ladder/) | Word Ladder | Hard | |

## Phase 07：Dynamic Programming

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 69 | [70](https://leetcode.com/problems/climbing-stairs/) | Climbing Stairs | Easy | ✅ |
| 70 | [53](https://leetcode.com/problems/maximum-subarray/) | Maximum Subarray | Medium | ✅ |
| 71 | [322](https://leetcode.com/problems/coin-change/) | Coin Change | Medium | ✅ |
| 72 | [416](https://leetcode.com/problems/partition-equal-subset-sum/) | Partition Equal Subset Sum | Medium | ✅ |
| 73 | [62](https://leetcode.com/problems/unique-paths/) | Unique Paths | Medium | ✅ |
| 74 | [1235](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) | Maximum Profit in Job Scheduling | Hard | |

## Phase 08：Bit Manipulation

| # | 題號 | 題目 | 難度 | 已收錄 |
|---|---|---|---|---|
| 75 | [67](https://leetcode.com/problems/add-binary/) | Add Binary | Easy | ✅ |

---

## 統計

- 總題數：75
- 難度：Easy 20 / Medium 46 / Hard 9
- 目前 repo 已收錄：66 / 75（v3 版本，見 [題目清單_v3.md](題目清單_v3.md)）
- 未收錄：9 題，全部是 Hard（v3 決定不收 Hard 題）
