const PHASES = [
  { id: 1, topic: 'Arrays',                 color: '#58d68d', categories: ['Arrays'] },
  { id: 2, topic: 'Hash Table & Strings',    color: '#5dade2', categories: ['Hash Table', 'Strings'] },
  { id: 3, topic: 'Matrix & Stack',          color: '#af7ac5', categories: ['Matrix', 'Stack'] },
  { id: 4, topic: 'Linked List & Binary Search', color: '#f0b27a', categories: ['Linked List', 'Binary Search'] },
  { id: 5, topic: 'Recursion & Trees',       color: '#52be80', categories: ['Recursion', 'Binary Tree', 'Binary Search Tree'] },
  { id: 6, topic: 'Heap, Tries & Graphs',    color: '#ec7063', categories: ['Heap', 'Tries', 'Graphs'] },
  { id: 7, topic: 'Dynamic Programming',     color: '#f7dc6f', categories: ['Dynamic Programming'] },
  { id: 8, topic: 'Bit Manipulation',        color: '#85c1e9', categories: ['Bit Manipulation'] },
  { id: 9, topic: '額外加碼（非 Grind75 正式清單）', color: '#bbbbbb', categories: ['Extra'] },
];

// 9 個 Phase 的手繪 line-style icon（16x16、單一 stroke，取代 emoji）
const PHASE_ICONS = {
  1: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13V9M8 13V5M13 13V2"/></svg>`,
  2: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 6h10M3 10h10M6 2.5L5 13.5M10.5 2.5l-1 11"/></svg>`,
  3: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2" width="10" height="3"/><rect x="3" y="6.5" width="10" height="3"/><rect x="3" y="11" width="10" height="3"/></svg>`,
  4: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="5.5" cy="8" r="3"/><circle cx="10.5" cy="8" r="3"/></svg>`,
  5: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 2v3M8 5L4 9M8 5l4 4M4 9v3M12 9v3"/><circle cx="8" cy="2" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="12.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  6: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 4.3L3.7 10.8M8 4.3l4.3 6.5M4.5 12h7"/><circle cx="8" cy="3" r="1.4" fill="currentColor" stroke="none"/><circle cx="3" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="13" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>`,
  7: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 14h3v-3h3V8h3V5h3V2"/></svg>`,
  8: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1" y="6" width="2.6" height="4" fill="currentColor" stroke="none"/><rect x="5.1" y="6" width="2.6" height="4"/><rect x="9.2" y="6" width="2.6" height="4" fill="currentColor" stroke="none"/><rect x="13.3" y="6" width="1.7" height="4"/></svg>`,
  9: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/></svg>`,
};

const PROBLEMS = [
  // ── Week 1 ──────────────────────────────────────────────
  {
    id: '0001', num: 1,
    title: 'Two Sum', titleZh: '兩數之和',
    difficulty: 'Easy', phase: 1, category: 'Arrays', pattern: 'Hash Map',
    url: 'https://leetcode.com/problems/two-sum/',
    desc: '給你一個數字陣列 nums 和目標值 target，找出兩個數字相加等於 target 的那兩個 index。',
    example: '輸入：nums = [2, 7, 11, 15]，target = 9\n輸出：[0, 1]\n解釋：2 + 7 = 9 ✓',
    analogy: '就像在超市找「兩樣商品加起來剛好 9 元」。與其試每種組合，不如用一本記事本記下看過的價格，每次只查一次。',
    steps: [
      '建立 Hash Map（記事本），存放 {數字: index}',
      '對每個數字，計算「還差多少才能湊到 target」（complement）',
      '查記事本：complement 出現過嗎？',
      '有 → 回傳兩個 index；沒有 → 把目前數字記進去，繼續',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def twoSum(nums, target):
    seen = {}  # {數字: index}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i`,
  },
  {
    id: '0217', num: 217,
    title: 'Contains Duplicate', titleZh: '是否有重複數字',
    difficulty: 'Easy', phase: 1, category: 'Arrays', pattern: 'Hash Set',
    url: 'https://leetcode.com/problems/contains-duplicate/',
    desc: '給你一個整數陣列，判斷是否有任何數字出現超過一次。有重複回傳 True，否則 False。',
    example: '輸入：[1, 2, 3, 1] → True（1 重複了）\n輸入：[1, 2, 3, 4] → False',
    analogy: '像老師點名時在名單上打勾，如果某個名字已經有勾了，代表有人重複出現。',
    steps: [
      '建立一個 Set（出席紀錄本）',
      '對每個數字：如果已在 Set 裡 → 回傳 True（找到重複！）',
      '不在 → 加入 Set，繼續往下',
      '全部看完都沒重複 → 回傳 False',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def containsDuplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
  },
  {
    id: '0242', num: 242,
    title: 'Valid Anagram', titleZh: '有效的字母異位詞',
    difficulty: 'Easy', phase: 2, category: 'Strings', pattern: 'Hash Map 計數',
    url: 'https://leetcode.com/problems/valid-anagram/',
    desc: '給兩個字串 s 和 t，判斷 t 是否是 s 的字母異位詞（用一樣的字母，只是順序不同）。',
    example: '輸入：s = "anagram"，t = "nagaram" → True\n輸入：s = "rat"，t = "car" → False',
    analogy: '"listen" 和 "silent" 用的字母完全一樣，只是重排了——就像把一袋糖果倒出來再重新排列，糖果總數不變。',
    steps: [
      '長度不同 → 直接回傳 False',
      '分別數兩個字串每個字母出現幾次（建兩個計數表）',
      '比較兩個計數表是否完全相同',
      '相同 → True；不同 → False',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)（英文只有 26 個字母）',
    code: `from collections import Counter

def isAnagram(s, t):
    if len(s) != len(t):
        return False
    return Counter(s) == Counter(t)`,
  },
  {
    id: '0121', num: 121,
    title: 'Best Time to Buy and Sell Stock', titleZh: '買賣股票最佳時機',
    difficulty: 'Easy', phase: 1, category: 'Arrays', pattern: '一次遍歷 + 追蹤最小值',
    url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    desc: '給你每天的股票價格陣列，只能買賣各一次，求最大利潤。必須先買再賣；無法獲利回傳 0。',
    example: '輸入：[7, 1, 5, 3, 6, 4] → 5\n解釋：第2天買(1)，第5天賣(6)，利潤 = 6-1 = 5',
    analogy: '每天都問自己：「如果我在歷史最低點買，今天賣能賺多少？」一路記錄最大利潤。',
    steps: [
      '用 min_price 記住到目前為止看到的最低價',
      '每天計算「如果今天賣」的利潤 = 今天價格 − min_price',
      '更新最大利潤',
      '如果今天價格更低，更新 min_price',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def maxProfit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    return max_profit`,
  },
  {
    id: '0125', num: 125,
    title: 'Valid Palindrome', titleZh: '驗證回文串',
    difficulty: 'Easy', phase: 2, category: 'Strings', pattern: 'Two Pointers',
    url: 'https://leetcode.com/problems/valid-palindrome/',
    desc: '只考慮字母和數字、忽略大小寫，判斷字串是否為回文（從前讀和從後讀相同）。',
    example: '輸入："A man, a plan, a canal: Panama" → True\n輸入："race a car" → False',
    analogy: '「上海自來水來自海上」——從兩端往中間夾，兩個人各從一端走，邊走邊比對字元，跳過標點符號。',
    steps: [
      '設左右兩個指針，分別從頭和尾開始',
      '左右指針各自跳過非字母數字的字元',
      '比較兩端字元（忽略大小寫）：不同 → False',
      '兩個指針往中間靠，直到相遇 → True',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def isPalindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
  },

  // ── Week 2 ──────────────────────────────────────────────
  {
    id: '0011', num: 11,
    title: 'Container With Most Water', titleZh: '裝最多水的容器',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Two Pointers（兩端夾）',
    url: 'https://leetcode.com/problems/container-with-most-water/',
    desc: '給一排柱子的高度，選兩根柱子作為容器邊壁，求最大蓄水量。水量 = 兩柱間距 × 較矮柱高。',
    example: '輸入：[1,8,6,2,5,4,8,3,7] → 49\n解釋：選 height[1]=8 和 height[8]=7，面積 = 7×7 = 49',
    analogy: '左右各站一個人，每次讓「比較矮的那個」往中間走一步——因為移動較高的人不可能讓結果更好。',
    steps: [
      '設左右兩個指針，從最兩端開始',
      '計算目前容量 = (right - left) × min(height[left], height[right])',
      '更新最大容量',
      '移動「較矮的那根柱子」對應的指針往中間走',
      '直到兩指針相遇',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def maxArea(height):
    left, right = 0, len(height) - 1
    max_water = 0
    while left < right:
        water = (right - left) * min(height[left], height[right])
        max_water = max(max_water, water)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return max_water`,
  },
  {
    id: '0015', num: 15,
    title: '3Sum', titleZh: '三數之和',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Sort + Two Pointers',
    url: 'https://leetcode.com/problems/3sum/',
    desc: '找出所有三個數相加等於 0 的不重複組合。',
    example: '輸入：[-1,0,1,2,-1,-4] → [[-1,-1,2],[-1,0,1]]',
    analogy: '固定一個人當「基準」，剩下兩個用雙指針在排好序的陣列上找——利用排序讓重複組合可以輕鬆跳過。',
    steps: [
      '先排序陣列',
      '外層迴圈固定第一個數 nums[i]，若 > 0 可直接 break',
      '跳過重複的第一個數，避免重複結果',
      '內層用雙指針找另外兩個數：total < 0 → left++；total > 0 → right--；= 0 → 存入結果',
      '找到答案後也要跳過重複的 left/right 值',
    ],
    timeComplexity: 'O(n²)', spaceComplexity: 'O(1)',
    code: `def threeSum(nums):
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if nums[i] > 0: break
        if i > 0 and nums[i] == nums[i-1]: continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total == 0:
                result.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left+1]: left += 1
                while left < right and nums[right] == nums[right-1]: right -= 1
                left += 1; right -= 1
            elif total < 0: left += 1
            else: right -= 1
    return result`,
  },
  {
    id: '0003', num: 3,
    title: 'Longest Substring Without Repeating Characters', titleZh: '最長不重複字元子字串',
    difficulty: 'Medium', phase: 2, category: 'Strings', pattern: 'Sliding Window',
    url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    desc: '找出一個字串中，不含重複字元的最長子字串的長度。',
    example: '輸入："abcabcbb" → 3（"abc"）\n輸入："bbbbb" → 1\n輸入："pwwkew" → 3（"wke"）',
    analogy: '像一個可以伸縮的框框在字串上滑動：右端一直往右加字元；遇到重複時，左端往右縮，把重複的字元趕出去。',
    steps: [
      '用 Hash Map 記住每個字元「最後一次出現的位置」',
      '右指針 right 一路往右掃',
      '若 right 碰到的字元之前出現過且在視窗內：左邊界 left 跳到重複字元的「下一格」',
      '每次更新最大視窗長度 = right - left + 1',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(min(m,n))（m 為字元集大小）',
    code: `def lengthOfLongestSubstring(s):
    char_index = {}
    max_len = 0
    left = 0
    for right, char in enumerate(s):
        if char in char_index and char_index[char] >= left:
            left = char_index[char] + 1
        char_index[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
  },

  // ── Week 3 ──────────────────────────────────────────────
  {
    id: '0020', num: 20,
    title: 'Valid Parentheses', titleZh: '有效的括號',
    difficulty: 'Easy', phase: 3, category: 'Stack', pattern: 'Stack',
    url: 'https://leetcode.com/problems/valid-parentheses/',
    desc: '給一個只含 ()[]{}  的字串，判斷括號是否全部有效配對且順序正確。',
    example: '"()[]{}" → True\n"([)]" → False（交叉不對）\n"{[]}" → True（正確嵌套）',
    analogy: '像疊盤子：開括號 = 疊上去，閉括號 = 拿走最上面的盤子，但必須是配對的種類。最後盤子要清空才算成功。',
    steps: [
      '建立一個 Stack（空 list）和配對表 {")":"(", "}":"{", "]":"["}',
      '遇到開括號 → push 進 Stack',
      '遇到閉括號 → 從 Stack pop 出最上面的，和配對表比對',
      'Stack 空了卻要 pop，或是種類不配對 → False',
      '最後 Stack 為空 → True；還有東西 → False',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def isValid(s):
    stack = []
    matching = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in matching:
            if not stack or stack.pop() != matching[char]:
                return False
        else:
            stack.append(char)
    return len(stack) == 0`,
  },
  {
    id: '0021', num: 21,
    title: 'Merge Two Sorted Lists', titleZh: '合併兩個有序鏈結串列',
    difficulty: 'Easy', phase: 4, category: 'Linked List', pattern: 'Linked List Merge',
    url: 'https://leetcode.com/problems/merge-two-sorted-lists/',
    desc: '給兩個已排好序的鏈結串列，合併成一個排好序的鏈結串列。',
    example: 'list1 = 1→2→4，list2 = 1→3→4\n輸出：1→1→2→3→4→4',
    analogy: '就像把兩疊已排好序的卡片合併：每次比較兩疊最上面的牌，拿走比較小的那張，重複直到其中一疊用完。',
    steps: [
      '建立假頭節點 dummy，簡化邊界處理',
      '比較兩串列的頭節點，把較小的接到 curr.next',
      '被取走的那個串列往前走一步',
      'curr 也往前走',
      '其中一個串列用完時，把另一個剩下的全部接上',
    ],
    timeComplexity: 'O(n+m)', spaceComplexity: 'O(1)',
    code: `def mergeTwoLists(list1, list2):
    dummy = ListNode(0)
    curr = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            curr.next = list1
            list1 = list1.next
        else:
            curr.next = list2
            list2 = list2.next
        curr = curr.next
    curr.next = list1 or list2
    return dummy.next`,
  },
  {
    id: '0206', num: 206,
    title: 'Reverse Linked List', titleZh: '反轉鏈結串列',
    difficulty: 'Easy', phase: 4, category: 'Linked List', pattern: 'Linked List 指針操作',
    url: 'https://leetcode.com/problems/reverse-linked-list/',
    desc: '給你一個鏈結串列，把它的方向完全反轉。1→2→3→4→5 變成 5→4→3→2→1。',
    example: '輸入：1→2→3→4→5\n輸出：5→4→3→2→1',
    analogy: '像把一列火車的車廂連接方向全部反過來：需要三個變數像接力棒一樣——記住前一個、目前這個、下一個。',
    steps: [
      'prev = None（前一個節點，一開始為 None）',
      'curr = head（目前節點）',
      '迴圈：先記住 next_node = curr.next（不然改了就找不到了）',
      '把 curr.next 改成指向 prev（反轉箭頭）',
      'prev 和 curr 各往前走一步，直到 curr 為 None',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def reverseList(head):
    prev = None
    curr = head
    while curr:
        next_node = curr.next  # 先存起來
        curr.next = prev       # 反轉箭頭
        prev = curr            # 往前走
        curr = next_node
    return prev`,
  },
  {
    id: '0141', num: 141,
    title: 'Linked List Cycle', titleZh: '鏈結串列是否有環',
    difficulty: 'Easy', phase: 4, category: 'Linked List', pattern: 'Fast & Slow Pointers（龜兔賽跑）',
    url: 'https://leetcode.com/problems/linked-list-cycle/',
    desc: '判斷鏈結串列是否有環（某個節點的 next 指回了前面的節點，形成無限循環）。',
    example: '3→2→0→-4→(回到2) → True（有環）\n1→2→None → False',
    analogy: '龜兔賽跑！慢的每次走 1 步，快的每次走 2 步。如果是圓形跑道（有環），快的一定會繞圈追上慢的；直線跑道則快的直接跑到終點。',
    steps: [
      '設慢指針 slow（每次走 1 步）和快指針 fast（每次走 2 步）',
      '快指針能走就繼續走',
      '如果 slow == fast → 相遇了！有環 → True',
      '如果 fast 走到 None → 到終點了，無環 → False',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
  },

  // ── Week 4 ──────────────────────────────────────────────
  {
    id: '0704', num: 704,
    title: 'Binary Search', titleZh: '二元搜尋',
    difficulty: 'Easy', phase: 4, category: 'Binary Search', pattern: 'Binary Search',
    url: 'https://leetcode.com/problems/binary-search/',
    desc: '在一個已排好序的整數陣列中找目標值，回傳 index；找不到回傳 -1。必須用 O(log n)。',
    example: '輸入：nums = [-1,0,3,5,9,12]，target = 9 → 4\n輸入：target = 2 → -1',
    analogy: '猜數字遊戲：每次猜中間的數，聽「太大/太小」的提示，每次把範圍砍半。100 個數字最多猜 7 次（log₂100 ≈ 7）！',
    steps: [
      '設左右邊界 left = 0，right = len - 1',
      '取中間值 mid = (left + right) // 2',
      'nums[mid] == target → 找到！',
      'nums[mid] < target → target 在右半邊，left = mid + 1',
      'nums[mid] > target → target 在左半邊，right = mid - 1',
    ],
    timeComplexity: 'O(log n)', spaceComplexity: 'O(1)',
    code: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
  },
  {
    id: '0033', num: 33,
    title: 'Search in Rotated Sorted Array', titleZh: '旋轉排序陣列中搜尋',
    difficulty: 'Medium', phase: 4, category: 'Binary Search', pattern: 'Modified Binary Search',
    url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    desc: '一個排好序的陣列被旋轉過（如 [0,1,2,4,5,6,7] 變成 [4,5,6,7,0,1,2]），在其中找 target，回傳 index 或 -1。',
    example: '輸入：[4,5,6,7,0,1,2]，target = 0 → 4\n輸入：target = 3 → -1',
    analogy: '雖然整體不是有序的，但每次用 mid 切開後，「左半或右半一定有一邊是有序的」——判斷 target 在哪一邊，就往那邊找。',
    steps: [
      '標準二元搜尋框架，多加一步判斷',
      '若 nums[left] ≤ nums[mid]：左半邊有序',
      '  target 在 [nums[left], nums[mid]) 之間 → right = mid - 1',
      '  否則 → left = mid + 1',
      '若右半邊有序，對稱判斷即可',
    ],
    timeComplexity: 'O(log n)', spaceComplexity: 'O(1)',
    code: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:       # 左半有序
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:                              # 右半有序
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1`,
  },

  // ── Week 5 ──────────────────────────────────────────────
  {
    id: '0226', num: 226,
    title: 'Invert Binary Tree', titleZh: '翻轉二元樹',
    difficulty: 'Easy', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴',
    url: 'https://leetcode.com/problems/invert-binary-tree/',
    desc: '翻轉一棵二元樹（左右鏡像反轉），讓每個節點的左右子樹互換。',
    example: '輸入：[4,2,7,1,3,6,9]\n輸出：[4,7,2,9,6,3,1]（左右鏡像）',
    analogy: '就像把一張樹的照片水平翻轉。方法：對每個節點，先把左右兩個小子樹各自翻好，最後把兩棵子樹的位置對調。',
    steps: [
      '空節點（None）→ 直接回傳 None（基本情況）',
      '遞迴翻轉左子樹',
      '遞迴翻轉右子樹',
      '把目前節點的左右子樹互換（swap）',
      '回傳目前節點',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)（h 為樹高）',
    code: `def invertTree(root):
    if root is None:
        return None
    left  = invertTree(root.left)
    right = invertTree(root.right)
    root.left  = right
    root.right = left
    return root`,
  },
  {
    id: '0104', num: 104,
    title: 'Maximum Depth of Binary Tree', titleZh: '二元樹的最大深度',
    difficulty: 'Easy', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴',
    url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    desc: '求二元樹從根到最遠葉節點的層數（最大深度）。',
    example: '輸入：[3,9,20,null,null,15,7]\n輸出：3（路徑 3→20→15 或 3→20→7）',
    analogy: '量一棵真實的樹有幾層：你的深度 = 1（自己）+ max(左子樹深度, 右子樹深度)。空節點深度為 0。',
    steps: [
      '空節點 → 回傳 0',
      '遞迴求左子樹深度 left_depth',
      '遞迴求右子樹深度 right_depth',
      '回傳 1 + max(left_depth, right_depth)',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)',
    code: `def maxDepth(root):
    if root is None:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
  },
  {
    id: '0102', num: 102,
    title: 'Binary Tree Level Order Traversal', titleZh: '二元樹層次遍歷',
    difficulty: 'Medium', phase: 5, category: 'Binary Tree', pattern: 'BFS + Queue',
    url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    desc: '由上到下、由左到右逐層回傳二元樹每層的所有節點值。',
    example: '輸入：[3,9,20,null,null,15,7]\n輸出：[[3],[9,20],[15,7]]',
    analogy: '像拍畢業大合照，一排一排從前到後拍。Queue（排隊）的特性：先進先出，先處理完這層再處理下層。',
    steps: [
      '把根節點放進 Queue',
      '每次迴圈：記錄 Queue 目前有幾個節點（這一層有多少）',
      '把這一層全部取出，記錄值',
      '同時把這些節點的子節點加入 Queue（下一層）',
      '重複直到 Queue 為空',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `from collections import deque
def levelOrder(root):
    if not root: return []
    result, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:  queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result`,
  },
  {
    id: '0235', num: 235,
    title: 'Lowest Common Ancestor of a BST', titleZh: 'BST 的最近公共祖先',
    difficulty: 'Medium', phase: 5, category: 'Binary Search Tree', pattern: 'BST 特性利用',
    url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
    desc: '在 BST 中找兩個節點 p、q 的最近公共祖先（LCA）——距離兩者最近的共同「上層節點」。',
    example: 'BST root=6，p=2，q=8 → LCA = 6\np=2，q=4 → LCA = 2（2 本身就是 4 的祖先）',
    analogy: '利用 BST 的大小規律：如果 p、q 都比目前節點小 → LCA 在左邊；都比較大 → 在右邊；一個大一個小（或等於）→ 目前節點就是 LCA！',
    steps: [
      '從根節點開始',
      'p、q 都 < 目前節點 → 往左子樹找',
      'p、q 都 > 目前節點 → 往右子樹找',
      '一個小一個大（或其中一個等於目前節點）→ 就是 LCA！',
    ],
    timeComplexity: 'O(h)', spaceComplexity: 'O(1)',
    code: `def lowestCommonAncestor(root, p, q):
    curr = root
    while curr:
        if p.val > curr.val and q.val > curr.val:
            curr = curr.right
        elif p.val < curr.val and q.val < curr.val:
            curr = curr.left
        else:
            return curr`,
  },

  // ── Week 6 ──────────────────────────────────────────────
  {
    id: '0200', num: 200,
    title: 'Number of Islands', titleZh: '島嶼數量',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'DFS on Grid',
    url: 'https://leetcode.com/problems/number-of-islands/',
    desc: "給一個 2D 地圖，'1'=陸地，'0'=水。相連（上下左右）的陸地算一個島嶼，求島嶼總數。",
    example: "輸入：grid = [[1,1,0],[1,0,0],[0,0,1]]\n輸出：2（左上角一個島嶼，右下角一個）",
    analogy: '發現一塊陸地就「淹沒整個島嶼」：從這格出發，用 DFS 把相連的所有陸地標記成已訪問（變成 0），這樣就不會重複計算同一個島嶼。',
    steps: [
      '掃描每一格',
      "遇到 '1' → 島嶼數 +1，並從這裡出發做 DFS",
      "DFS 中：若超出邊界或是 '0' → 直接返回",
      "把目前格子變成 '0'（標記已訪問，等於淹沒）",
      '向上下左右四個方向繼續 DFS',
    ],
    timeComplexity: 'O(m×n)', spaceComplexity: 'O(m×n)',
    code: `def numIslands(grid):
    rows, cols = len(grid), len(grid[0])
    count = 0
    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
  },
  {
    id: '0207', num: 207,
    title: 'Course Schedule', titleZh: '課程安排（有向圖判環）',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'Graph Cycle Detection（DFS）',
    url: 'https://leetcode.com/problems/course-schedule/',
    desc: '修某課前必須先修另一門課。問是否能修完所有課（本質：有向圖中是否有環）。',
    example: 'numCourses=2, [[1,0]] → True（先修0再修1）\n[[1,0],[0,1]] → False（死鎖！互相依賴）',
    analogy: '「A 要先修 B，B 要先修 C，C 要先修 A」→ 永遠無法開始，就像一個環形等待。用三色標記法偵測這種循環。',
    steps: [
      '建立鄰接表（每門課的先修清單）',
      '三種狀態：0=未訪問，1=訪問中（在當前路徑上），2=訪問完成',
      'DFS 時若碰到狀態 1 的節點 → 有環！',
      '把每門課都做一次 DFS',
      '全部通過 → True；有環 → False',
    ],
    timeComplexity: 'O(V+E)', spaceComplexity: 'O(V+E)',
    code: `def canFinish(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    for a, b in prerequisites:
        adj[a].append(b)
    state = [0] * numCourses  # 0=未訪 1=訪問中 2=完成
    def dfs(course):
        if state[course] == 1: return True   # 有環！
        if state[course] == 2: return False
        state[course] = 1
        for pre in adj[course]:
            if dfs(pre): return True
        state[course] = 2
        return False
    return not any(dfs(c) for c in range(numCourses))`,
  },

  // ── Week 7 ──────────────────────────────────────────────
  {
    id: '0070', num: 70,
    title: 'Climbing Stairs', titleZh: '爬樓梯',
    difficulty: 'Easy', phase: 7, category: 'Dynamic Programming', pattern: 'DP（費波那契）',
    url: 'https://leetcode.com/problems/climbing-stairs/',
    desc: '爬 n 階樓梯，每次可以走 1 步或 2 步，求有幾種不同的走法。',
    example: 'n=2 → 2種（1+1 或 2）\nn=3 → 3種（1+1+1、1+2、2+1）',
    analogy: '到達第 n 階，只能從 n-1 或 n-2 跳過來。所以走法數 = f(n-1) + f(n-2)，這就是費波那契數列！只需要記住前兩個值就夠了。',
    steps: [
      'f(1) = 1，f(2) = 2（基本情況）',
      '從第 3 階開始往上計算',
      'f(i) = f(i-1) + f(i-2)',
      '只需要 prev1 和 prev2 兩個變數，不需要整個陣列',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def climbStairs(n):
    if n <= 2: return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        curr = prev1 + prev2
        prev2, prev1 = prev1, curr
    return prev1`,
  },
  {
    id: '0322', num: 322,
    title: 'Coin Change', titleZh: '零錢兌換',
    difficulty: 'Medium', phase: 7, category: 'Dynamic Programming', pattern: 'DP（Bottom-Up）',
    url: 'https://leetcode.com/problems/coin-change/',
    desc: '給一組硬幣面額和目標金額，求湊出目標金額所需的最少硬幣數（每種可用無限次）；無法湊出回傳 -1。',
    example: 'coins=[1,5,10,25], amount=36 → 3（25+10+1）\ncoins=[2], amount=3 → -1',
    analogy: '先解小問題，再解大問題：「湊出 1 元最少幾枚？2 元？3 元？...」每個答案都用前面的結果推導出來。',
    steps: [
      'dp[i] = 湊出金額 i 的最少硬幣數，初始化 dp[0] = 0，其餘為無限大',
      '從金額 1 算到 amount',
      '對每種硬幣：若 coin ≤ i，則 dp[i] = min(dp[i], dp[i-coin] + 1)',
      '最終 dp[amount] 若還是無限大 → 回傳 -1',
    ],
    timeComplexity: 'O(amount × coins)', spaceComplexity: 'O(amount)',
    code: `def coinChange(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] <= amount else -1`,
  },
  {
    id: '0198', num: 198,
    title: 'House Robber', titleZh: '打家劫舍',
    difficulty: 'Medium', phase: 9, category: 'Extra', pattern: 'DP（線性，每步做選擇）',
    url: 'https://leetcode.com/problems/house-robber/',
    desc: '一排房子各有一定金額，不能搶相鄰的兩間。求能搶到的最大金額。',
    example: 'nums=[1,2,3,1] → 4（搶第1和第3間：1+3）\nnums=[2,7,9,3,1] → 12（搶2+9+1）',
    analogy: '對每間房子做選擇：搶這間（nums[i] + 兩間前的最佳）或不搶（上一間的最佳）。兩者取大值就是到目前為止的最佳結果。',
    steps: [
      'dp[i] = 搶到第 i 間為止的最大金額',
      'dp[0] = nums[0]，dp[1] = max(nums[0], nums[1])',
      '從第 3 間起：dp[i] = max(dp[i-1], dp[i-2] + nums[i])',
      '可以壓縮成兩個變數，不需要整個 dp 陣列',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def rob(nums):
    if len(nums) == 1: return nums[0]
    prev2, prev1 = nums[0], max(nums[0], nums[1])
    for i in range(2, len(nums)):
        curr = max(prev1, nums[i] + prev2)
        prev2, prev1 = prev1, curr
    return prev1`,
  },
  {
    id: '0300', num: 300,
    title: 'Longest Increasing Subsequence', titleZh: '最長遞增子序列（LIS）',
    difficulty: 'Medium', phase: 9, category: 'Extra', pattern: 'DP（O(n²)）',
    url: 'https://leetcode.com/problems/longest-increasing-subsequence/',
    desc: '找出整數陣列中「嚴格遞增的子序列」的最長長度（子序列不需連續，但順序要保留）。',
    example: '[10,9,2,5,3,7,101,18] → 4（例如 [2,3,7,101]）',
    analogy: '就像找「持續上漲的股價走勢」，不必連續但必須由左到右越來越大。dp[i] = 以 nums[i] 結尾的最長遞增子序列長度。',
    steps: [
      'dp[i] 初始為 1（每個元素自己就是長度 1 的子序列）',
      '對每個 i，看它前面所有 j（j < i）',
      '如果 nums[j] < nums[i]：dp[i] = max(dp[i], dp[j] + 1)',
      '最終答案是 max(dp)',
    ],
    timeComplexity: 'O(n²)', spaceComplexity: 'O(n)',
    code: `def lengthOfLIS(nums):
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
  },

  // ── v2 新增：22 題（補足 Phase 2 Hash Table / Phase 3 Matrix / Phase 5 Recursion / Phase 6 Heap・Tries / Phase 8 Bit Manipulation 等空白分類）──
  {
    id: '0169', num: 169,
    title: 'Majority Element', titleZh: '多數元素',
    difficulty: 'Easy', phase: 1, category: 'Arrays', pattern: 'Boyer-Moore Voting（投票淘汰法）',
    url: 'https://leetcode.com/problems/majority-element/',
    desc: '給你一個陣列 nums，回傳出現次數超過 n/2 的元素（題目保證一定存在）。',
    example: '輸入：[2,2,1,1,1,2,2] → 輸出：2（出現 4 次 > 7/2）',
    analogy: '像拔河比賽：候選人跟目前數字一樣就加分，不一樣就扣分，分數歸零就換候選人。因為多數元素出現次數過半，它一定撐得到最後。',
    steps: [
      'candidate = None, count = 0',
      '數字等於 candidate → count+1；不等於 → count-1',
      'count 歸零 → candidate 換成目前數字',
      '最終 candidate 就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def majorityElement(nums):
    candidate, count = None, 0
    for num in nums:
        if count == 0:
            candidate = num
        count += 1 if num == candidate else -1
    return candidate`,
  },
  {
    id: '0383', num: 383,
    title: 'Ransom Note', titleZh: '勒索信',
    difficulty: 'Easy', phase: 2, category: 'Hash Table', pattern: 'Hash Map 計數',
    url: 'https://leetcode.com/problems/ransom-note/',
    desc: '判斷能不能用 magazine 裡的字母（每個字母只能用一次）拼出 ransomNote。',
    example: 'ransomNote="aa", magazine="aab" → True\nransomNote="aa", magazine="ab" → False',
    analogy: '像剪報紙拼勒索信：先數清楚雜誌上每個字母有幾個（庫存），再檢查夠不夠用。',
    steps: [
      '用 Counter 數 magazine 每個字母的庫存',
      '對 ransomNote 每個字母：庫存夠就扣 1，繼續',
      '庫存不夠 → 回傳 False',
      '全部扣完還夠 → 回傳 True',
    ],
    timeComplexity: 'O(m+n)', spaceComplexity: 'O(1)',
    code: `def canConstruct(ransomNote, magazine):
    supply = Counter(magazine)
    for ch in ransomNote:
        if supply[ch] <= 0:
            return False
        supply[ch] -= 1
    return True`,
  },
  {
    id: '0409', num: 409,
    title: 'Longest Palindrome', titleZh: '最長回文長度',
    difficulty: 'Easy', phase: 2, category: 'Strings', pattern: 'Hash Map 計數 + 奇偶配對',
    url: 'https://leetcode.com/problems/longest-palindrome/',
    desc: '用字串 s 的字母重新排列，能組出的最長回文字串長度是多少（不用回傳字串本身）。',
    example: '輸入："abccccdd" → 輸出：7（例如 "dccaccd"）',
    analogy: '回文要左右對稱，大部分字母要成雙成對放兩邊，最多只有一個字母能落單放正中間。',
    steps: [
      '數每個字母出現次數',
      '偶數次的字母全部可用（左右對放）',
      '奇數次的字母扣 1 個變偶數可用，記錄「有落單字母」',
      '如果有落單字母，可以放正中間，長度 +1',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def longestPalindrome(s):
    counts = Counter(s)
    length, has_odd = 0, False
    for c in counts.values():
        if c % 2 == 0:
            length += c
        else:
            length += c - 1
            has_odd = True
    return length + 1 if has_odd else length`,
  },
  {
    id: '0438', num: 438,
    title: 'Find All Anagrams in a String', titleZh: '字串中的所有字母異位詞',
    difficulty: 'Medium', phase: 2, category: 'Strings', pattern: 'Sliding Window（固定窗口）+ Hash Map',
    url: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
    desc: '找出 s 中所有 p 的字母異位詞的起始 index（字母相同、數量相同，順序不同）。',
    example: 's="cbaebabacd", p="abc" → 輸出：[0, 6]',
    analogy: 'p 是一張配方表，用長度=len(p) 的窗口在 s 上滑動，每次檢查窗口內容跟配方表是否完全一樣。',
    steps: [
      '算出 p 的字母計數表（need）',
      '建立第一個窗口的字母計數（window）',
      '窗口往右滑：加入新字母、移除最左邊舊字母',
      'window 等於 need → 記錄起始 index',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def findAnagrams(s, p):
    n, m = len(s), len(p)
    result = []
    need = Counter(p)
    window = Counter(s[:m])
    if window == need:
        result.append(0)
    for i in range(m, n):
        window[s[i]] += 1
        window[s[i - m]] -= 1
        if window[s[i - m]] == 0:
            del window[s[i - m]]
        if window == need:
            result.append(i - m + 1)
    return result`,
  },
  {
    id: '0054', num: 54,
    title: 'Spiral Matrix', titleZh: '螺旋矩陣',
    difficulty: 'Medium', phase: 3, category: 'Matrix', pattern: 'Matrix 邊界收縮（模擬）',
    url: 'https://leetcode.com/problems/spiral-matrix/',
    desc: '給一個 m x n 矩陣，依照順時針螺旋順序回傳所有元素。',
    example: '[[1,2,3],[4,5,6],[7,8,9]] → [1,2,3,6,9,8,7,4,5]',
    analogy: '像剝洋蔥一圈一圈往內剝：上排左到右、右排上到下、下排右到左、左排下到上，繞完一圈邊界往內縮。',
    steps: [
      '維護 top/bottom/left/right 四個邊界',
      '依序走完上排、右排、下排、左排',
      '每走完一排，對應邊界往內縮一格',
      'top<=bottom 且 left<=right 才繼續繞圈',
    ],
    timeComplexity: 'O(m×n)', spaceComplexity: 'O(1)',
    code: `def spiralOrder(matrix):
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1
    return result`,
  },
  {
    id: '0155', num: 155,
    title: 'Min Stack', titleZh: '最小堆疊',
    difficulty: 'Medium', phase: 3, category: 'Stack', pattern: 'Stack（輔助堆疊同步紀錄狀態）',
    url: 'https://leetcode.com/problems/min-stack/',
    desc: '設計一個 Stack，除了 push/pop/top，還要能 O(1) 取得目前最小值。',
    example: 'push(-2), push(0), push(-3) → getMin()=-3；pop() → getMin()=-2',
    analogy: '疊盤子的同時，旁邊放一疊小抄，每疊一個就記下「目前為止看過最小的數字」，拿走盤子時小抄也一起撕掉。',
    steps: [
      '維護兩個 stack：正常存放元素、另一個存目前最小值',
      'push 時：min_stack 也 push（新值比較小就更新，否則重複疊上目前最小值）',
      'pop 時：兩個 stack 同步彈出',
      'getMin() 直接看 min_stack 頂端',
    ],
    timeComplexity: 'O(1)（所有操作）', spaceComplexity: 'O(n)',
    code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)
        else:
            self.min_stack.append(self.min_stack[-1])

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def getMin(self):
        return self.min_stack[-1]`,
  },
  {
    id: '0150', num: 150,
    title: 'Evaluate Reverse Polish Notation', titleZh: '逆波蘭表達式求值',
    difficulty: 'Medium', phase: 3, category: 'Stack', pattern: 'Stack（後綴表達式求值）',
    url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
    desc: '給一個逆波蘭表示法（後綴表達式）的 tokens 陣列，計算結果。',
    example: '["2","1","+","3","*"] → (2+1)*3 = 9',
    analogy: '逆波蘭不需要括號：運算子出現時，前面剛好就是它要用的兩個數字，用 stack 暫存數字即可。',
    steps: [
      '是數字 → push 進 stack',
      '是運算子 → 彈出最上面兩個數字做運算',
      '先彈出的是右運算元 b，後彈出的是左運算元 a，計算 a op b',
      '結果 push 回去，最終 stack 剩一個數字就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def evalRPN(tokens):
    stack = []
    ops = {'+', '-', '*', '/'}
    for token in tokens:
        if token in ops:
            b = stack.pop()
            a = stack.pop()
            if token == '+': stack.append(a + b)
            elif token == '-': stack.append(a - b)
            elif token == '*': stack.append(a * b)
            else: stack.append(int(a / b))
        else:
            stack.append(int(token))
    return stack[0]`,
  },
  {
    id: '0876', num: 876,
    title: 'Middle of the Linked List', titleZh: '鏈結串列的中間節點',
    difficulty: 'Easy', phase: 4, category: 'Linked List', pattern: 'Fast & Slow Pointers（快慢指針）',
    url: 'https://leetcode.com/problems/middle-of-the-linked-list/',
    desc: '回傳鏈結串列的中間節點，如果有兩個中間節點，回傳第二個。',
    example: '1→2→3→4→5 → 輸出 3→4→5',
    analogy: '龜兔賽跑：兔子(fast)跑兩步，烏龜(slow)跑一步，兔子跑到終點時烏龜剛好在中間。',
    steps: [
      'slow、fast 都從 head 出發',
      'fast 每次走兩步，slow 每次走一步',
      'fast 走到底（None 或沒有下一步）時停止',
      'slow 此時剛好在中間',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
  },
  {
    id: '0278', num: 278,
    title: 'First Bad Version', titleZh: '第一個錯誤的版本',
    difficulty: 'Easy', phase: 4, category: 'Binary Search', pattern: 'Binary Search（找邊界）',
    url: 'https://leetcode.com/problems/first-bad-version/',
    desc: '有 n 個版本，某版本開始壞掉（之後全壞），用 isBadVersion API 找第一個壞版本，呼叫次數要最少。',
    example: 'n=5, bad=4 → [good,good,good,bad,bad] → 輸出：4',
    analogy: '狀態是「前面全好、從某點開始全壞」的排列，這種左右不同狀態的邊界很適合二分搜尋。',
    steps: [
      'left=1, right=n',
      'mid 是壞的 → 答案在 mid 或更左，right=mid',
      'mid 是好的 → 答案在右邊，left=mid+1',
      'left==right 時，就是第一個壞版本',
    ],
    timeComplexity: 'O(log n)', spaceComplexity: 'O(1)',
    code: `def firstBadVersion(n, isBadVersion):
    left, right = 1, n
    while left < right:
        mid = left + (right - left) // 2
        if isBadVersion(mid):
            right = mid
        else:
            left = mid + 1
    return left`,
  },
  {
    id: '0078', num: 78,
    title: 'Subsets', titleZh: '子集合',
    difficulty: 'Medium', phase: 5, category: 'Recursion', pattern: 'Backtracking（每個節點都是答案）',
    url: 'https://leetcode.com/problems/subsets/',
    desc: '給一個不含重複數字的陣列，回傳所有可能的子集合（含空集合和自己）。',
    example: '[1,2,3] → [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]（共 2³=8 個）',
    analogy: '每個數字只有「放進背包」或「不放」兩種命運，n 個數字共有 2ⁿ 種組合。',
    steps: [
      '遞迴函數 backtrack(start, current)',
      '每次進入函數就先記錄目前的 current（不只葉節點）',
      '從 start 開始嘗試加入後面的數字',
      '選擇 → 遞迴 → 撤銷選擇（pop，回溯）',
    ],
    timeComplexity: 'O(n × 2ⁿ)', spaceComplexity: 'O(n)',
    code: `def subsets(nums):
    result = []
    def backtrack(start, current):
        result.append(list(current))
        for i in range(start, len(nums)):
            current.append(nums[i])
            backtrack(i + 1, current)
            current.pop()
    backtrack(0, [])
    return result`,
  },
  {
    id: '0017', num: 17,
    title: 'Letter Combinations of a Phone Number', titleZh: '電話號碼的字母組合',
    difficulty: 'Medium', phase: 5, category: 'Recursion', pattern: 'Backtracking（多層選擇組合）',
    url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/',
    desc: '給一串數字字串（2-9），依電話鍵盤字母對應，回傳所有可能的字母組合。',
    example: '"23" → ["ad","ae","af","bd","be","bf","cd","ce","cf"]',
    analogy: '像點餐：第一道菜選 a/b/c 之一，第二道菜選 d/e/f 之一，每種第一道菜都要搭配每種第二道菜。',
    steps: [
      '準備每個數字對應的字母表',
      '遞迴決定第 index 位要選哪個字母',
      'index 走到字串尾端 → 一組組合完成，記錄',
      '否則對目前數字每個字母，選一個並遞迴決定下一位',
    ],
    timeComplexity: 'O(4ⁿ × n)', spaceComplexity: 'O(n)',
    code: `def letterCombinations(digits):
    if not digits:
        return []
    phone = {'2':'abc','3':'def','4':'ghi','5':'jkl',
             '6':'mno','7':'pqrs','8':'tuv','9':'wxyz'}
    result = []
    def backtrack(index, current):
        if index == len(digits):
            result.append(current)
            return
        for letter in phone[digits[index]]:
            backtrack(index + 1, current + letter)
    backtrack(0, "")
    return result`,
  },
  {
    id: '0110', num: 110,
    title: 'Balanced Binary Tree', titleZh: '平衡二元樹',
    difficulty: 'Easy', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴（順便計算高度剪枝）',
    url: 'https://leetcode.com/problems/balanced-binary-tree/',
    desc: '判斷二元樹是否高度平衡：每個節點的左右子樹高度差都不超過 1。',
    example: '[3,9,20,null,null,15,7] → True\n[1,2,2,3,3,null,null,4,4] → False',
    analogy: '檢查每個節點左右兩邊樹枝是否對稱，一邊比另一邊高出 2 層以上就不平衡。',
    steps: [
      'dfs(node) 回傳子樹高度，node 為 None → 0',
      '遞迴算左右子樹高度，任一邊已回傳 -1（代表不平衡）就直接往上傳 -1',
      '|左高度-右高度| > 1 → 回傳 -1（不平衡）',
      '否則回傳 max(左, 右) + 1',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)',
    code: `def isBalanced(root):
    def dfs(node):
        if not node:
            return 0
        left = dfs(node.left)
        if left == -1: return -1
        right = dfs(node.right)
        if right == -1: return -1
        if abs(left - right) > 1: return -1
        return max(left, right) + 1
    return dfs(root) != -1`,
  },
  {
    id: '0543', num: 543,
    title: 'Diameter of Binary Tree', titleZh: '二元樹的直徑',
    difficulty: 'Easy', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴（一邊算深度一邊記錄全域最大值）',
    url: 'https://leetcode.com/problems/diameter-of-binary-tree/',
    desc: '回傳二元樹的直徑：任兩節點間最長路徑經過的邊數，不一定經過根節點。',
    example: '樹：1 的左子樹是 2(左右子節點 4、5)，右子樹是 3 → 最長路徑 4→2→1→3，輸出：3',
    analogy: '經過某節點的最長路徑 = 左子樹最大深度 + 右子樹最大深度，整棵樹的直徑就是所有節點中這個值的最大值。',
    steps: [
      'dfs(node) 回傳這個節點的最大深度',
      '過程中每個節點都檢查：左深度+右深度 是否比目前記錄的最大直徑大',
      '是就更新全域最大直徑',
      '遞迴完，全域最大直徑就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)',
    code: `def diameterOfBinaryTree(root):
    diameter = 0
    def dfs(node):
        nonlocal diameter
        if not node:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        diameter = max(diameter, left + right)
        return max(left, right) + 1
    dfs(root)
    return diameter`,
  },
  {
    id: '0098', num: 98,
    title: 'Validate Binary Search Tree', titleZh: '驗證二元搜尋樹',
    difficulty: 'Medium', phase: 5, category: 'Binary Search Tree', pattern: 'DFS 遞迴 + 邊界傳遞',
    url: 'https://leetcode.com/problems/validate-binary-search-tree/',
    desc: '判斷二元樹是否為有效 BST：每個節點的左子樹「整體」都要 < 它，右子樹「整體」都要 > 它。',
    example: '[5,1,4,null,null,3,6] → False（4 在右子樹卻小於 5）',
    analogy: '不是只比較直接的子節點，而是整個左/右子樹都要符合範圍——每個節點都帶著一個「合法範圍」往下傳。',
    steps: [
      'dfs(node, low, high)：node 值要落在 (low, high) 之間',
      '往左走：右邊界收緊成目前節點的值',
      '往右走：左邊界收緊成目前節點的值',
      '任一節點超出範圍 → False',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)',
    code: `def isValidBST(root):
    def dfs(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return dfs(node.left, low, node.val) and dfs(node.right, node.val, high)
    return dfs(root, float('-inf'), float('inf'))`,
  },
  {
    id: '0973', num: 973,
    title: 'K Closest Points to Origin', titleZh: '最接近原點的 K 個點',
    difficulty: 'Medium', phase: 6, category: 'Heap', pattern: 'Heap（維護 Top-K）',
    url: 'https://leetcode.com/problems/k-closest-points-to-origin/',
    desc: '給一堆座標點，回傳離原點最近的 k 個點。',
    example: 'points=[[1,3],[-2,2]], k=1 → [[-2,2]]',
    analogy: '像從一堆包裹挑最近的 k 個送貨：用大小固定為 k 的 max heap 維護「目前最近的 k 個」，堆頂是這 k 個裡最遠的。',
    steps: [
      '計算每個點的距離平方（不用開根號）',
      'heap 未滿 k 個 → 直接放入',
      'heap 已滿 → 新點比堆頂（最遠）更近 → 踢掉堆頂換新點',
      '最終 heap 裡的點就是答案',
    ],
    timeComplexity: 'O(n log k)', spaceComplexity: 'O(k)',
    code: `import heapq
def kClosest(points, k):
    heap = []
    for x, y in points:
        dist = x * x + y * y
        if len(heap) < k:
            heapq.heappush(heap, (-dist, [x, y]))
        elif dist < -heap[0][0]:
            heapq.heapreplace(heap, (-dist, [x, y]))
    return [p for _, p in heap]`,
  },
  {
    id: '0621', num: 621,
    title: 'Task Scheduler', titleZh: '任務排程器',
    difficulty: 'Medium', phase: 6, category: 'Heap', pattern: 'Greedy（找出現次數最多的任務決定骨架）',
    url: 'https://leetcode.com/problems/task-scheduler/',
    desc: '同一種任務兩次執行間必須間隔至少 n 個時間單位，求完成所有任務的最短總時間。',
    example: 'tasks=["A","A","A","B","B","B"], n=2 → 輸出：8',
    analogy: '出現次數最多的任務決定整體要花多久，先把它排好間隔（骨架），其他任務見縫插針塞進去。',
    steps: [
      '數每個任務出現次數，找出最大出現次數 max_count',
      '算有幾種任務並列最多 max_count_tasks',
      '骨架長度 = (max_count-1)×(n+1) + max_count_tasks',
      '答案 = max(骨架長度, 任務總數)',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def leastInterval(tasks, n):
    counts = Counter(tasks)
    max_count = max(counts.values())
    max_count_tasks = sum(1 for c in counts.values() if c == max_count)
    skeleton = (max_count - 1) * (n + 1) + max_count_tasks
    return max(skeleton, len(tasks))`,
  },
  {
    id: '0208', num: 208,
    title: 'Implement Trie (Prefix Tree)', titleZh: '實作字典樹',
    difficulty: 'Medium', phase: 6, category: 'Tries', pattern: 'Trie（前綴樹）',
    url: 'https://leetcode.com/problems/implement-trie-prefix-tree/',
    desc: '實作 Trie：insert(word)、search(word)、startsWith(prefix)。',
    example: 'insert("apple") → search("apple")=True, search("app")=False, startsWith("app")=True',
    analogy: '像字典的分類架構：每層代表一個字母，"app" 和 "apple" 共用前面的路徑，只在末端分岔。',
    steps: [
      '每個節點有 children（{字母: 子節點}）和 is_end 標記',
      'insert：沿字母路徑往下走，沒有節點就新建，最後標記 is_end',
      'search：走完路徑且 is_end 為 True 才算找到',
      'startsWith：只要路徑存在就算有這個前綴，不用檢查 is_end',
    ],
    timeComplexity: 'O(m)（m=單字長度）', spaceComplexity: 'O(total_chars)',
    code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_end = True
    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end
    def startsWith(self, prefix):
        return self._walk(prefix) is not None
    def _walk(self, s):
        node = self.root
        for ch in s:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node`,
  },
  {
    id: '0139', num: 139,
    title: 'Word Break', titleZh: '單字拆分',
    difficulty: 'Medium', phase: 6, category: 'Tries', pattern: 'DP（一維，字串拆分）',
    url: 'https://leetcode.com/problems/word-break/',
    desc: '判斷字串 s 能不能拆成一段一段，每段都剛好是字典 wordDict 裡的單字（可重複使用）。',
    example: 's="leetcode", wordDict=["leet","code"] → True',
    analogy: '像拼字遊戲：把一長串字母切成好幾段，每段都要是合法單字。',
    steps: [
      'dp[i] = True 代表 s[0:i] 可以成功拆分，dp[0]=True',
      '對每個 i，往回看每個切點 j',
      'dp[j] 為 True 且 s[j:i] 在字典裡 → dp[i]=True',
      '答案是 dp[len(s)]',
    ],
    timeComplexity: 'O(n²)', spaceComplexity: 'O(n)',
    code: `def wordBreak(s, wordDict):
    word_set = set(wordDict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]`,
  },
  {
    id: '0733', num: 733,
    title: 'Flood Fill', titleZh: '洪水填充',
    difficulty: 'Easy', phase: 6, category: 'Graphs', pattern: 'DFS on Grid',
    url: 'https://leetcode.com/problems/flood-fill/',
    desc: '從起始座標開始，把跟它顏色相同且相連（上下左右）的所有格子都改成新顏色。',
    example: 'image=[[1,1,1],[1,1,0],[1,0,1]], sr=1, sc=1, color=2 → [[2,2,2],[2,2,0],[2,0,1]]',
    analogy: '像小畫家的油漆桶工具：點一下，跟它顏色相同且相連的整片區域都被染成新顏色，像水一樣往外流。',
    steps: [
      '記住起始點的原始顏色 old_color',
      'old_color 等於新顏色就直接回傳（避免無窮遞迴）',
      'DFS：染色目前格子，往上下左右擴散',
      '只有還是原始顏色的格子才繼續染色擴散',
    ],
    timeComplexity: 'O(m×n)', spaceComplexity: 'O(m×n)',
    code: `def floodFill(image, sr, sc, color):
    old_color = image[sr][sc]
    if old_color == color:
        return image
    rows, cols = len(image), len(image[0])
    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or image[r][c] != old_color:
            return
        image[r][c] = color
        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)
    dfs(sr, sc)
    return image`,
  },
  {
    id: '0133', num: 133,
    title: 'Clone Graph', titleZh: '複製圖',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'DFS + Hash Map（處理有環圖）',
    url: 'https://leetcode.com/problems/clone-graph/',
    desc: '給一個無向連通圖裡的一個節點，回傳整個圖的深拷貝（完整複製）。',
    analogy: '像複製人脈關係圖：每個人都要複製成新的一份，而且複製後的關係要連到新複製出來的人，不能連回舊的人。',
    example: '1 認識 2、4，圖有環 → 複製後的圖結構要完全對應，但節點都是全新的',
    steps: [
      '用 Hash Map（visited）記錄「舊節點 → 新節點」',
      'node 已在 visited → 直接回傳複製版（避免環造成無窮遞迴）',
      '否則先建立新節點並登記進 visited，再遞迴複製每個鄰居',
      '回傳新節點',
    ],
    timeComplexity: 'O(V+E)', spaceComplexity: 'O(V)',
    code: `def cloneGraph(node):
    if not node:
        return None
    visited = {}
    def dfs(n):
        if n in visited:
            return visited[n]
        clone = Node(n.val)
        visited[n] = clone
        for neighbor in n.neighbors:
            clone.neighbors.append(dfs(neighbor))
        return clone
    return dfs(node)`,
  },
  {
    id: '0053', num: 53,
    title: 'Maximum Subarray', titleZh: '最大子陣列和',
    difficulty: 'Medium', phase: 7, category: 'Dynamic Programming', pattern: "DP（Kadane's Algorithm）",
    url: 'https://leetcode.com/problems/maximum-subarray/',
    desc: '找出連續子陣列總和的最大值（子陣列至少 1 個元素）。',
    example: '[-2,1,-3,4,-1,2,1,-5,4] → 輸出：6（[4,-1,2,1]）',
    analogy: '像找股票連續幾天賺最多的區間：如果目前累積和是負的，對未來只會扯後腿，不如直接從現在重新開始算。',
    steps: [
      'cur_sum = max_sum = nums[0]',
      '對後面每個數字：cur_sum = max(num, cur_sum + num)',
      '每一步更新 max_sum = max(max_sum, cur_sum)',
      '最終 max_sum 就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def maxSubArray(nums):
    cur_sum = max_sum = nums[0]
    for num in nums[1:]:
        cur_sum = max(num, cur_sum + num)
        max_sum = max(max_sum, cur_sum)
    return max_sum`,
  },
  {
    id: '0067', num: 67,
    title: 'Add Binary', titleZh: '二進位加法',
    difficulty: 'Easy', phase: 8, category: 'Bit Manipulation', pattern: '模擬進位加法',
    url: 'https://leetcode.com/problems/add-binary/',
    desc: '給兩個二進位字串 a、b，回傳它們相加的結果（二進位字串）。',
    example: 'a="11", b="1" → 輸出："100"',
    analogy: '像國小學的直式加法，只是這裡逢二進一而不是逢十進一，從最右邊往左逐位相加。',
    steps: [
      '兩個指針分別指向 a、b 最後一位，carry=0',
      '每一位：這位的 a + 這位的 b + carry，算出 total',
      'total % 2 是這一位結果，total // 2 是下一輪的 carry',
      '兩字串走完後，若還有 carry，補在最前面',
    ],
    timeComplexity: 'O(max(m,n))', spaceComplexity: 'O(max(m,n))',
    code: `def addBinary(a, b):
    i, j = len(a) - 1, len(b) - 1
    carry, result = 0, []
    while i >= 0 or j >= 0 or carry:
        total = carry
        if i >= 0:
            total += int(a[i]); i -= 1
        if j >= 0:
            total += int(b[j]); j -= 1
        result.append(str(total % 2))
        carry = total // 2
    return ''.join(reversed(result))`,
  },

  // ── 加回 Combination Sum、Permutations：category（分類）跟 pattern（技巧）本來就是分開紀錄，
  // 跟 Subsets/Letter Combinations 同樣是 Backtracking pattern 卻放進 Arrays/Recursion 分類一致 ──
  {
    id: '0039', num: 39,
    title: 'Combination Sum', titleZh: '組合總和',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Backtracking（回溯）',
    url: 'https://leetcode.com/problems/combination-sum/',
    desc: '給一組候選數字和目標 target，找所有總和等於 target 的組合（每個數字可重複使用，組合不重複）。',
    example: 'candidates=[2,3,6,7], target=7 → [[2,2,3],[7]]',
    analogy: '走迷宮：每次選一個數字「走進去」，如果湊到 target 就記錄這條路；超過了就「退回來（回溯）」換另一條路試試。',
    steps: [
      '遞迴函數：backtrack(start, current, remaining)',
      'remaining == 0 → 找到一組！存入結果',
      'remaining < 0 → 超過了，退回',
      '從 start 到末尾逐一嘗試每個候選數字',
      '選擇 → 遞迴 → 撤銷選擇（pop，回溯）',
    ],
    timeComplexity: 'O(n^(T/M))（T=target, M=最小候選值）', spaceComplexity: 'O(T/M)',
    code: `def combinationSum(candidates, target):
    result = []
    def backtrack(start, current, remaining):
        if remaining == 0:
            result.append(list(current))
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining: continue
            current.append(candidates[i])
            backtrack(i, current, remaining - candidates[i])
            current.pop()  # 回溯！
    backtrack(0, [], target)
    return result`,
  },
  {
    id: '0046', num: 46,
    title: 'Permutations', titleZh: '全排列',
    difficulty: 'Medium', phase: 5, category: 'Recursion', pattern: 'Backtracking（回溯）',
    url: 'https://leetcode.com/problems/permutations/',
    desc: '給一個無重複數字的陣列，回傳所有可能的全排列（每種順序都是一個排列）。',
    example: '[1,2,3] → [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]（共 3!=6 種）',
    analogy: '3 個人 A、B、C 坐 3 個位子有幾種坐法？第一個位子 3 選，第二個位子 2 選，第三個 1 選 = 6 種。回溯就是模擬這個過程。',
    steps: [
      '遞迴：每次從「還沒用過的數字」中選一個',
      '加入目前排列',
      '遞迴填下一個位置',
      '填完所有位置 → 存入結果',
      '退出遞迴時撤銷選擇（pop）',
    ],
    timeComplexity: 'O(n × n!)', spaceComplexity: 'O(n)',
    code: `def permute(nums):
    result = []
    def backtrack(current, remaining):
        if not remaining:
            result.append(list(current))
            return
        for i in range(len(remaining)):
            current.append(remaining[i])
            backtrack(current, remaining[:i] + remaining[i+1:])
            current.pop()
    backtrack([], nums)
    return result`,
  },
];
