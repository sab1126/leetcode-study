const PHASES = [
  { id: 1, topic: 'Arrays',                 color: '#58d68d', categories: ['Arrays'] },
  { id: 2, topic: 'Hash Table & Strings',    color: '#5dade2', categories: ['Hash Table', 'Strings'] },
  { id: 3, topic: 'Matrix & Stack',          color: '#af7ac5', categories: ['Matrix', 'Stack'] },
  { id: 4, topic: 'Linked List & Binary Search', color: '#f0b27a', categories: ['Linked List', 'Binary Search'] },
  { id: 5, topic: 'Recursion & Trees',       color: '#52be80', categories: ['Recursion', 'Binary Tree', 'Binary Search Tree'] },
  { id: 6, topic: 'Heap, Tries & Graphs',    color: '#ec7063', categories: ['Heap', 'Tries', 'Graphs'] },
  { id: 7, topic: 'Dynamic Programming',     color: '#f7dc6f', categories: ['Dynamic Programming'] },
  { id: 8, topic: 'Bit Manipulation',        color: '#85c1e9', categories: ['Bit Manipulation'] },
];

// 8 個 Phase 的手繪 line-style icon（16x16、單一 stroke，取代 emoji）
const PHASE_ICONS = {
  1: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13V9M8 13V5M13 13V2"/></svg>`,
  2: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 6h10M3 10h10M6 2.5L5 13.5M10.5 2.5l-1 11"/></svg>`,
  3: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2" width="10" height="3"/><rect x="3" y="6.5" width="10" height="3"/><rect x="3" y="11" width="10" height="3"/></svg>`,
  4: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="5.5" cy="8" r="3"/><circle cx="10.5" cy="8" r="3"/></svg>`,
  5: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 2v3M8 5L4 9M8 5l4 4M4 9v3M12 9v3"/><circle cx="8" cy="2" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="12.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  6: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 4.3L3.7 10.8M8 4.3l4.3 6.5M4.5 12h7"/><circle cx="8" cy="3" r="1.4" fill="currentColor" stroke="none"/><circle cx="3" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="13" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>`,
  7: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 14h3v-3h3V8h3V5h3V2"/></svg>`,
  8: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1" y="6" width="2.6" height="4" fill="currentColor" stroke="none"/><rect x="5.1" y="6" width="2.6" height="4"/><rect x="9.2" y="6" width="2.6" height="4" fill="currentColor" stroke="none"/><rect x="13.3" y="6" width="1.7" height="4"/></svg>`,
};

const PROBLEMS = [
  // ── Week 1 ──────────────────────────────────────────────
  {
    id: '0001', num: 1, version: 'v1',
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
    id: '0217', num: 217, version: 'v1',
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
    id: '0242', num: 242, version: 'v1',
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
    id: '0121', num: 121, version: 'v1',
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
    id: '0125', num: 125, version: 'v1',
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
    id: '0011', num: 11, version: 'v1',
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
    id: '0015', num: 15, version: 'v1',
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
    id: '0003', num: 3, version: 'v1',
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
    id: '0020', num: 20, version: 'v1',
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
    id: '0021', num: 21, version: 'v1',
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
    id: '0206', num: 206, version: 'v1',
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
    id: '0141', num: 141, version: 'v1',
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
    id: '0704', num: 704, version: 'v1',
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
    id: '0033', num: 33, version: 'v1',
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
    id: '0226', num: 226, version: 'v1',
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
    id: '0104', num: 104, version: 'v1',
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
    id: '0102', num: 102, version: 'v1',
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
    id: '0235', num: 235, version: 'v1',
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
    id: '0200', num: 200, version: 'v1',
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
    id: '0207', num: 207, version: 'v1',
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
    id: '0070', num: 70, version: 'v1',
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
    id: '0322', num: 322, version: 'v1',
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

  // ── v2 新增：22 題（補足 Phase 2 Hash Table / Phase 3 Matrix / Phase 5 Recursion / Phase 6 Heap・Tries / Phase 8 Bit Manipulation 等空白分類）──
  {
    id: '0169', num: 169, version: 'v2',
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
    id: '0383', num: 383, version: 'v2',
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
    id: '0409', num: 409, version: 'v2',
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
    id: '0438', num: 438, version: 'v2',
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
    id: '0054', num: 54, version: 'v2',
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
    id: '0155', num: 155, version: 'v2',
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
    id: '0150', num: 150, version: 'v2',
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
    id: '0876', num: 876, version: 'v2',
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
    id: '0278', num: 278, version: 'v2',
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
    id: '0078', num: 78, version: 'v2',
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
    id: '0017', num: 17, version: 'v2',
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
    id: '0110', num: 110, version: 'v2',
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
    id: '0543', num: 543, version: 'v2',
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
    id: '0098', num: 98, version: 'v2',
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
    id: '0973', num: 973, version: 'v2',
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
    id: '0621', num: 621, version: 'v2',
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
    id: '0208', num: 208, version: 'v2',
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
    id: '0139', num: 139, version: 'v2',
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
    id: '0733', num: 733, version: 'v2',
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
    id: '0133', num: 133, version: 'v2',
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
    id: '0053', num: 53, version: 'v2',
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
    id: '0067', num: 67, version: 'v2',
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
    id: '0039', num: 39, version: 'v1',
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
    id: '0046', num: 46, version: 'v1',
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

  // ── v3 新增：20 題（補齊 Grind 75 官方清單中所有非 Hard 題目）──
  {
    id: '0057', num: 57, version: 'v3',
    title: 'Insert Interval', titleZh: '插入區間',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Intervals（區間掃描 + 合併）',
    url: 'https://leetcode.com/problems/insert-interval/',
    desc: '給一串已依起點排序、彼此不重疊的區間，插入一個新區間；跟新區間重疊的要合併，回傳結果依然排序且不重疊。',
    example: 'intervals=[[1,3],[6,9]], newInterval=[2,5] → [[1,5],[6,9]]\nintervals=[[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval=[4,8] → [[1,2],[3,10],[12,16]]',
    analogy: '行事曆插入新會議：新會議之前就結束的照抄；跟新會議時間重疊的全部併成一個大會議；新會議之後才開始的也照抄。',
    steps: [
      '第 1 段：end < 新區間起點 → 完全在左邊，直接放進結果',
      '第 2 段：start <= 新區間終點 → 重疊，把新區間撐大（起點取 min、終點取 max）',
      '放入撐大後的新區間',
      '第 3 段：剩下的都在右邊，直接放進結果',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def insert(intervals, newInterval):
    result = []
    i, n = 0, len(intervals)
    new_start, new_end = newInterval

    # 第 1 段：完全在新區間左邊
    while i < n and intervals[i][1] < new_start:
        result.append(intervals[i])
        i += 1

    # 第 2 段：重疊 → 合併
    while i < n and intervals[i][0] <= new_end:
        new_start = min(new_start, intervals[i][0])
        new_end = max(new_end, intervals[i][1])
        i += 1
    result.append([new_start, new_end])

    # 第 3 段：剩下的都在右邊
    while i < n:
        result.append(intervals[i])
        i += 1
    return result`,
  },
  {
    id: '0238', num: 238, version: 'v3',
    title: 'Product of Array Except Self', titleZh: '除自身以外陣列的乘積',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Prefix / Suffix Product（前綴積 + 後綴積）',
    url: 'https://leetcode.com/problems/product-of-array-except-self/',
    desc: '回傳陣列 answer，answer[i] 是 nums 中除了 nums[i] 以外所有數字的乘積。不能用除法，而且要 O(n)。',
    example: '[1,2,3,4] → [24,12,8,6]\n[-1,1,0,-3,3] → [0,0,9,0,0]',
    analogy: '排隊時先從隊頭走一趟，告訴每個人「你前面所有人的乘積」；再從隊尾走一趟，乘上「你後面所有人的乘積」。兩者相乘就是除了自己以外的乘積。',
    steps: [
      'answer 全部初始化為 1',
      '由左往右：answer[i] = prefix（左邊乘積），再 prefix *= nums[i]',
      '由右往左：answer[i] *= suffix（右邊乘積），再 suffix *= nums[i]',
      '回傳 answer',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)（不含輸出陣列）',
    code: `def productExceptSelf(nums):
    n = len(nums)
    answer = [1] * n

    prefix = 1
    for i in range(n):
        answer[i] = prefix      # 左邊所有數字的乘積
        prefix *= nums[i]

    suffix = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= suffix     # 再乘上右邊所有數字的乘積
        suffix *= nums[i]

    return answer`,
  },
  {
    id: '0056', num: 56, version: 'v3',
    title: 'Merge Intervals', titleZh: '合併區間',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Intervals（排序 + 合併）',
    url: 'https://leetcode.com/problems/merge-intervals/',
    desc: '給一堆（沒排序的）區間，把所有重疊的區間合併，回傳彼此不重疊的區間清單。',
    example: '[[1,3],[2,6],[8,10],[15,18]] → [[1,6],[8,10],[15,18]]\n[[1,4],[4,5]] → [[1,5]]（端點相接也算重疊）',
    analogy: '把一天的忙碌時段便利貼依開始時間排好，從左到右看：下一張接得上就延長目前這段，接不上就開新的一段。',
    steps: [
      '依起點排序',
      '結果是空的，或 start > 最後一段的 end → 接不上，開新的一段',
      '否則重疊 → 最後一段的 end = max(最後一段的 end, end)',
      '回傳結果',
    ],
    timeComplexity: 'O(n log n)', spaceComplexity: 'O(n)',
    code: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])          # 接不上 → 開新的一段
        else:
            merged[-1][1] = max(merged[-1][1], end)  # 重疊 → 延長
    return merged`,
  },
  {
    id: '0075', num: 75, version: 'v3',
    title: 'Sort Colors', titleZh: '顏色分類',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Three Pointers（荷蘭國旗分區）',
    url: 'https://leetcode.com/problems/sort-colors/',
    desc: '陣列只包含 0、1、2，請原地排成 0 在前、1 在中、2 在後。不能用內建排序，最好只掃一趟。',
    example: '[2,0,2,1,1,0] → [0,0,1,1,2,2]\n[2,0,1] → [0,1,2]',
    analogy: '整理紅白藍三色球：手電筒從左往右照，紅球丟到左邊紅球區，藍球丟到右邊藍球區，白球留在原地。',
    steps: [
      'low = mid = 0，high = n-1（low 左邊全是 0，high 右邊全是 2）',
      'nums[mid] == 0 → 跟 low 交換，low、mid 都 +1',
      'nums[mid] == 1 → mid +1',
      'nums[mid] == 2 → 跟 high 交換，high -1（mid 不動，換過來的還沒檢查）',
      '直到 mid > high',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def sortColors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1   # mid 不前進：換過來的數字還沒檢查`,
  },
  {
    id: '0008', num: 8, version: 'v3',
    title: 'String to Integer (atoi)', titleZh: '字串轉換整數',
    difficulty: 'Medium', phase: 2, category: 'Strings', pattern: 'String Parsing（字串模擬 + 邊界處理）',
    url: 'https://leetcode.com/problems/string-to-integer-atoi/',
    desc: '把字串轉成 32 位元有號整數：跳過開頭空白 → 讀正負號 → 讀數字直到遇到非數字 → 超出 [-2³¹, 2³¹-1] 就夾到邊界。沒讀到數字回傳 0。',
    example: '"42" → 42\n"   -042" → -42\n"1337c0d3" → 1337\n"words and 987" → 0\n"-91283472332" → -2147483648',
    analogy: '櫃台人員看手寫金額單：略過前面空白，看有沒有寫正負號，一個一個數字讀下去，看到不是數字就不讀了，超過系統上限就填上限。',
    steps: [
      '指標 i 跳過開頭空白',
      's[i] 是 + 或 - → 記下 sign，i 前進',
      '當 s[i] 是數字：result = result × 10 + 該數字',
      '每次乘完檢查 sign × result 是否超出範圍，超出就回傳邊界值',
      '回傳 sign × result',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def myAtoi(s):
    INT_MAX, INT_MIN = 2**31 - 1, -2**31
    i, n = 0, len(s)

    while i < n and s[i] == ' ':      # 1. 跳過空白
        i += 1

    sign = 1
    if i < n and s[i] in '+-':        # 2. 正負號
        sign = -1 if s[i] == '-' else 1
        i += 1

    result = 0
    while i < n and s[i].isdigit():   # 3. 讀數字
        result = result * 10 + int(s[i])
        if sign * result > INT_MAX:   # 4. 夾到邊界
            return INT_MAX
        if sign * result < INT_MIN:
            return INT_MIN
        i += 1

    return sign * result`,
  },
  {
    id: '0005', num: 5, version: 'v3',
    title: 'Longest Palindromic Substring', titleZh: '最長回文子字串',
    difficulty: 'Medium', phase: 2, category: 'Strings', pattern: 'Expand Around Center（中心擴展法）',
    url: 'https://leetcode.com/problems/longest-palindromic-substring/',
    desc: '回傳字串 s 中最長的回文子字串（必須連續；回文 = 正讀反讀都一樣）。',
    example: '"babad" → "bab"（"aba" 也對）\n"cbbd" → "bb"',
    analogy: '回文像一面鏡子，從中心往兩邊看永遠對稱。站在每個可能的中心，左右同時伸手，抓到的字一樣就繼續往外伸。',
    steps: [
      'expand(left, right)：左右字元相同就一直往外擴，回傳回文範圍',
      '每個 i 試兩種中心：奇數長度 expand(i, i)、偶數長度 expand(i, i+1)',
      '記錄最長的那段',
      '回傳最長回文',
    ],
    timeComplexity: 'O(n²)', spaceComplexity: 'O(1)',
    code: `def longestPalindrome(s):
    def expand(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return left + 1, right - 1   # 停下時多走了一步

    best_start, best_end = 0, 0
    for i in range(len(s)):
        for l, r in (expand(i, i), expand(i, i + 1)):  # 奇數、偶數中心
            if r - l > best_end - best_start:
                best_start, best_end = l, r
    return s[best_start:best_end + 1]`,
  },
  {
    id: '0232', num: 232, version: 'v3',
    title: 'Implement Queue using Stacks', titleZh: '用堆疊實作佇列',
    difficulty: 'Easy', phase: 3, category: 'Stack', pattern: 'Stack（兩個堆疊反轉順序）',
    url: 'https://leetcode.com/problems/implement-queue-using-stacks/',
    desc: '只用兩個 stack 實作 queue（先進先出），支援 push、pop、peek、empty。',
    example: 'push(1), push(2), peek() → 1, pop() → 1, empty() → False',
    analogy: '一疊盤子只能從最上面拿（後進先出），但把整疊盤子倒扣到另一個位置，順序就反過來了，最早放的跑到最上面 → 變成先進先出。',
    steps: [
      'push：一律放進 in_stack',
      'peek / pop：從 out_stack 拿',
      'out_stack 空了才把 in_stack 整疊倒過去（順序反轉一次）',
      'empty：兩個 stack 都空才是空',
    ],
    timeComplexity: 'push O(1)，pop / peek 攤銷 O(1)', spaceComplexity: 'O(n)',
    code: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def push(self, x):
        self.in_stack.append(x)

    def pop(self):
        self.peek()
        return self.out_stack.pop()

    def peek(self):
        if not self.out_stack:              # 空了才倒
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]

    def empty(self):
        return not self.in_stack and not self.out_stack`,
  },
  {
    id: '0146', num: 146, version: 'v3',
    title: 'LRU Cache', titleZh: '最近最少使用快取',
    difficulty: 'Medium', phase: 4, category: 'Linked List', pattern: 'Hash Map + Doubly Linked List（設計題）',
    url: 'https://leetcode.com/problems/lru-cache/',
    desc: '設計容量為 capacity 的快取：get(key) 取值（沒有回傳 -1）；put(key, value) 新增或更新，超過容量時踢掉最久沒被用到的 key。get、put 都要 O(1)。',
    example: 'capacity=2\nput(1,1), put(2,2), get(1) → 1\nput(3,3)（踢掉 2）, get(2) → -1',
    analogy: '書桌只能放 2 本書，看完的書放到最上面；桌子滿了要放新書，就把壓在最下面（最久沒碰）的那本收回書櫃。',
    steps: [
      'Hash Map 存 {key: 節點} → O(1) 找到節點',
      '雙向鏈結串列記錄使用順序：head 旁邊是最近用過，tail 旁邊是最久沒用',
      'get：找到節點 → 搬到最前面 → 回傳值',
      'put：已存在先移除，再把新節點放最前面',
      '超過容量 → 刪掉 tail 前面的節點，也從 map 刪掉',
    ],
    timeComplexity: 'get / put 都是 O(1)', spaceComplexity: 'O(capacity)',
    code: `class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()   # 假頭、假尾
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, value)
        self.map[key] = node
        self._add_to_front(node)
        if len(self.map) > self.capacity:
            lru = self.tail.prev               # 最久沒用的
            self._remove(lru)
            del self.map[lru.key]`,
  },
  {
    id: '0981', num: 981, version: 'v3',
    title: 'Time Based Key-Value Store', titleZh: '基於時間的鍵值儲存',
    difficulty: 'Medium', phase: 4, category: 'Binary Search', pattern: 'Binary Search（找最後一個 <= target）',
    url: 'https://leetcode.com/problems/time-based-key-value-store/',
    desc: '設計 TimeMap：set(key, value, timestamp) 存值；get(key, timestamp) 回傳 timestamp 當下或之前最後一次存的值，沒有就回傳 ""。同一個 key 的 timestamp 嚴格遞增。',
    example: 'set("foo","bar",1)\nget("foo",1) → "bar"\nget("foo",3) → "bar"\nset("foo","bar2",4)\nget("foo",5) → "bar2"',
    analogy: '查某一天的匯率：匯率表只記有變動的日子，要查 3 號就找「3 號當天或之前最近一次的紀錄」。',
    steps: [
      'Hash Map：{key: [(timestamp, value), ...]}，因 timestamp 遞增，清單天生有序',
      'get 時在清單上二分搜尋',
      '中間的 timestamp <= 目標 → 記為候選答案，往右找更晚的',
      '中間的 timestamp > 目標 → 往左找',
      '回傳最後的候選答案（沒有就是 ""）',
    ],
    timeComplexity: 'set O(1)，get O(log n)', spaceComplexity: 'O(n)',
    code: `from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.store = defaultdict(list)

    def set(self, key, value, timestamp):
        self.store[key].append((timestamp, value))

    def get(self, key, timestamp):
        records = self.store[key]
        result = ""
        left, right = 0, len(records) - 1
        while left <= right:
            mid = (left + right) // 2
            if records[mid][0] <= timestamp:
                result = records[mid][1]   # 候選答案，再往右找更晚的
                left = mid + 1
            else:
                right = mid - 1
        return result`,
  },
  {
    id: '0236', num: 236, version: 'v3',
    title: 'Lowest Common Ancestor of a Binary Tree', titleZh: '二元樹的最近公共祖先',
    difficulty: 'Medium', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴（後序：由下往上回報）',
    url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
    desc: '在一棵普通二元樹（不是 BST）中，找出節點 p、q 的最近公共祖先。一個節點也可以是自己的祖先。',
    example: '        3\n      /   \\\n     5     1\n    / \\   / \\\n   6   2 0   8\n      / \\\n     7   4\np=5, q=1 → 3\np=5, q=4 → 5',
    analogy: '組織圖裡找兩個人最近的共同主管：每個主管問兩個部門「你們那邊有沒有他們？」兩邊都說有 → 我就是答案；只有一邊有 → 把那邊的回報往上傳。',
    steps: [
      '節點是空的 → 回傳 None；節點就是 p 或 q → 回傳自己',
      'left = 往左子樹找，right = 往右子樹找',
      'left、right 都有結果 → p、q 分在兩邊，目前節點就是 LCA',
      '只有一邊有結果 → 回傳那一邊',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(h)',
    code: `def lowestCommonAncestor(root, p, q):
    if not root or root == p or root == q:
        return root

    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)

    if left and right:
        return root      # p、q 分在兩邊 → 我就是 LCA
    return left if left else right`,
  },
  {
    id: '0199', num: 199, version: 'v3',
    title: 'Binary Tree Right Side View', titleZh: '二元樹的右視圖',
    difficulty: 'Medium', phase: 5, category: 'Binary Tree', pattern: 'BFS + Queue（層序遍歷取每層最後一個）',
    url: 'https://leetcode.com/problems/binary-tree-right-side-view/',
    desc: '站在二元樹右邊往左看，由上到下回傳看得到的節點值（也就是每一層最右邊的節點）。',
    example: '     1\n    / \\\n   2   3\n    \\   \\\n     5   4\n→ [1, 3, 4]\n\n   1\n  /\n 2\n→ [1, 2]（右邊沒東西時，左邊的也看得到）',
    analogy: '從大樓右側往裡看，每層樓只看得到最靠右的那間房。不是一直往右走就好，右邊沒房間時左邊的也會被看到。',
    steps: [
      'queue 放入 root',
      '每一輪記下這層有幾個節點 level_size',
      '依序取出這層的節點，把左右子節點加入 queue',
      '取到這層最後一個（i == level_size-1）→ 加入答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(w)（w = 最寬那層）',
    code: `from collections import deque

def rightSideView(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        level_size = len(queue)
        for i in range(level_size):
            node = queue.popleft()
            if i == level_size - 1:
                result.append(node.val)   # 這層最後一個
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return result`,
  },
  {
    id: '0105', num: 105, version: 'v3',
    title: 'Construct Binary Tree from Preorder and Inorder Traversal', titleZh: '從前序與中序遍歷建構二元樹',
    difficulty: 'Medium', phase: 5, category: 'Binary Tree', pattern: 'DFS 遞迴（分治）+ Hash Map',
    url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/',
    desc: '給同一棵樹的前序遍歷 preorder 和中序遍歷 inorder（值不重複），把原本的樹建回來。',
    example: 'preorder=[3,9,20,15,7]\ninorder =[9,3,15,20,7]\n→     3\n     / \\\n    9  20\n      /  \\\n     15   7',
    analogy: '前序告訴你「誰是老大」（第一個就是根），中序告訴你「老大左邊有誰、右邊有誰」。知道左邊有哪些人，就能切出左子樹，再對兩邊重複同樣的事。',
    steps: [
      '建 {值: 在 inorder 的位置}，找根位置變 O(1)',
      '用指標 pre_idx 依序讀 preorder，讀到的就是目前子樹的根',
      '在 inorder 找到根的位置 mid：左邊是左子樹，右邊是右子樹',
      '先遞迴建左子樹、再建右子樹（跟前序順序一致）',
      'inorder 範圍為空 → 回傳 None',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def buildTree(preorder, inorder):
    index_map = {val: i for i, val in enumerate(inorder)}
    pre_idx = 0

    def build(left, right):
        nonlocal pre_idx
        if left > right:
            return None
        root_val = preorder[pre_idx]   # 前序依序取出的就是根
        pre_idx += 1
        root = TreeNode(root_val)
        mid = index_map[root_val]
        root.left = build(left, mid - 1)
        root.right = build(mid + 1, right)
        return root

    return build(0, len(inorder) - 1)`,
  },
  {
    id: '0230', num: 230, version: 'v3',
    title: 'Kth Smallest Element in a BST', titleZh: '二元搜尋樹中第 K 小的元素',
    difficulty: 'Medium', phase: 5, category: 'Binary Search Tree', pattern: 'BST 中序遍歷 = 排序（Stack 迭代）',
    url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/',
    desc: '回傳二元搜尋樹中第 k 小的值（k 從 1 開始）。',
    example: '       5\n      / \\\n     3   6\n    / \\\n   2   4\n  /\n 1\nk=3 → 3（由小到大：1,2,3,4,5,6）',
    analogy: '書櫃已依編號排好，要找第 3 小的書，從最左邊一本一本數，數到第 3 本就停，不用把整排書都拿出來。',
    steps: [
      'BST 的中序遍歷（左 → 根 → 右）剛好由小到大',
      '一路往左走到底，沿路節點放進 stack',
      'pop 出來的就是目前最小的 → k -= 1，k 變 0 就是答案',
      '轉到它的右子樹，重複',
    ],
    timeComplexity: 'O(h + k)', spaceComplexity: 'O(h)',
    code: `def kthSmallest(root, k):
    stack = []
    node = root
    while stack or node:
        while node:                 # 一路往左走到底
            stack.append(node)
            node = node.left
        node = stack.pop()          # 目前最小的
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
  },
  {
    id: '0542', num: 542, version: 'v3',
    title: '01 Matrix', titleZh: '01 矩陣',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'Multi-source BFS（多起點 BFS）',
    url: 'https://leetcode.com/problems/01-matrix/',
    desc: '給一個只有 0 和 1 的矩陣，回傳同樣大小的矩陣：每格填「離它最近的 0 有幾步」（上下左右走）。',
    example: '[[0,0,0],     [[0,0,0],\n [0,1,0],  →   [0,1,0],\n [1,1,1]]       [1,2,1]]',
    analogy: '每個 0 是一個消防站，所有消防站同時派車出發，第 1 分鐘到得了的房子距離 1，第 2 分鐘到的距離 2……先被抵達的那次一定最近。',
    steps: [
      '所有 0 一次放進 queue 當起點；所有 1 先標成 -1（還沒算過）',
      '從 queue 取出一格，看上下左右',
      '鄰居是 -1 → 距離 = 自己 + 1，放進 queue',
      'queue 空了就完成（BFS 保證第一次走到就是最短距離）',
    ],
    timeComplexity: 'O(m × n)', spaceComplexity: 'O(m × n)',
    code: `from collections import deque

def updateMatrix(mat):
    rows, cols = len(mat), len(mat[0])
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                queue.append((r, c))   # 所有 0 都是起點
            else:
                mat[r][c] = -1         # 還沒算過

    while queue:
        r, c = queue.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and mat[nr][nc] == -1:
                mat[nr][nc] = mat[r][c] + 1
                queue.append((nr, nc))
    return mat`,
  },
  {
    id: '0994', num: 994, version: 'v3',
    title: 'Rotting Oranges', titleZh: '腐爛的橘子',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'Multi-source BFS（多起點、按層計時）',
    url: 'https://leetcode.com/problems/rotting-oranges/',
    desc: '格子裡 0 = 空格、1 = 新鮮橘子、2 = 爛橘子。每分鐘爛橘子會讓上下左右的新鮮橘子變爛。回傳全部爛掉最少要幾分鐘；有橘子永遠不會爛就回傳 -1。',
    example: '[[2,1,1],[1,1,0],[0,1,1]] → 4\n[[2,1,1],[0,1,1],[1,0,1]] → -1（左下角被隔開）\n[[0,2]] → 0',
    analogy: '像傳染病擴散：所有感染源同時往外傳，每一輪傳一圈，數總共傳了幾輪，最後檢查還有沒有人沒被傳到。',
    steps: [
      '所有爛橘子放進 queue，同時數 fresh（新鮮橘子數）',
      '當 queue 有東西且 fresh > 0：處理這一層所有爛橘子',
      '相鄰的新鮮橘子 → 變 2、fresh -1、放進 queue',
      '每處理完一層，minutes +1',
      'fresh == 0 → 回傳 minutes；否則回傳 -1',
    ],
    timeComplexity: 'O(m × n)', spaceComplexity: 'O(m × n)',
    code: `from collections import deque

def orangesRotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):        # 這一層 = 這一分鐘
            r, c = queue.popleft()
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1

    return minutes if fresh == 0 else -1`,
  },
  {
    id: '0721', num: 721, version: 'v3',
    title: 'Accounts Merge', titleZh: '帳戶合併',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'Union-Find（並查集，分群合併）',
    url: 'https://leetcode.com/problems/accounts-merge/',
    desc: '每筆帳戶是 [名字, email1, email2, ...]。兩筆帳戶有任何一個相同 email 就是同一個人，要合併（同名不代表同一人）。回傳 [名字, 排序後的所有 email]。',
    example: '[["John","a@m","b@m"],\n ["John","a@m","c@m"],\n ["Mary","m@m"],\n ["John","j@m"]]\n→ [["John","a@m","b@m","c@m"], ["Mary","m@m"], ["John","j@m"]]',
    analogy: '把每個 email 當成一個人，同一筆帳戶裡的 email 互相牽手；牽來牽去手連在一起的，就是同一個人的所有 email。',
    steps: [
      'parent[x]：x 往上的代表；find(x) 找到這群的老大（順便路徑壓縮）',
      '每筆帳戶：每個 email 都跟第一個 email union，並記錄 email → 名字',
      '每個 email 找老大，依老大分組',
      '每組 email 排序，前面加上名字',
    ],
    timeComplexity: 'O(N log N)（N = email 總數，主要是排序）', spaceComplexity: 'O(N)',
    code: `from collections import defaultdict

def accountsMerge(accounts):
    parent = {}

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])   # 路徑壓縮
        return parent[x]

    def union(a, b):
        parent[find(a)] = find(b)

    email_to_name = {}
    for account in accounts:
        name, first_email = account[0], account[1]
        for email in account[1:]:
            if email not in parent:
                parent[email] = email
            email_to_name[email] = name
            union(email, first_email)

    groups = defaultdict(list)
    for email in parent:
        groups[find(email)].append(email)

    return [[email_to_name[root]] + sorted(emails) for root, emails in groups.items()]`,
  },
  {
    id: '0079', num: 79, version: 'v3',
    title: 'Word Search', titleZh: '單詞搜尋',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'DFS on Grid + Backtracking（網格回溯）',
    url: 'https://leetcode.com/problems/word-search/',
    desc: '判斷單字 word 能不能在字母格子裡沿著上下左右相鄰的格子連續拼出來，同一格在同一條路徑上只能用一次。',
    example: 'board = [["A","B","C","E"],\n         ["S","F","C","S"],\n         ["A","D","E","E"]]\n"ABCCED" → True\n"SEE" → True\n"ABCB" → False（B 不能重複用）',
    analogy: '玩字母迷宮：從某格出發，每步只能走上下左右，走錯就退回上一步換方向（回溯），走過的格子做記號避免繞回來。',
    steps: [
      '每一格都試著當起點，呼叫 dfs(r, c, 0)',
      'i == len(word) → 全部拼完，成功',
      '出界 / 字母不對 / 已經走過 → 失敗',
      '把這格暫時改成 #（標記走過）→ 往四個方向找下一個字母',
      '回來時還原這格（回溯）',
    ],
    timeComplexity: 'O(m × n × 3^L)（L = word 長度）', spaceComplexity: 'O(L)',
    code: `def exist(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(r, c, i):
        if i == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:
            return False
        temp = board[r][c]
        board[r][c] = '#'                  # 標記走過
        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or
                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
        board[r][c] = temp                 # 回溯：還原
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
  },
  {
    id: '0310', num: 310, version: 'v3',
    title: 'Minimum Height Trees', titleZh: '最小高度樹',
    difficulty: 'Medium', phase: 6, category: 'Graphs', pattern: 'Topological Sort / BFS 剝洋蔥（剝葉子）',
    url: 'https://leetcode.com/problems/minimum-height-trees/',
    desc: '一棵 n 個節點的樹（無向邊 edges），任何節點都能當根。回傳所有能讓樹高度最小的根（答案只會有 1 或 2 個）。',
    example: 'n=4, edges=[[1,0],[1,2],[1,3]] → [1]\nn=6, edges=[[3,0],[3,1],[3,2],[3,4],[5,4]] → [3,4]',
    analogy: '在村莊之間蓋活動中心，要讓最遠的村莊走過來最近，答案在地圖正中央。從最外圍開始剝洋蔥：每輪拿掉只連一條路的村莊（葉子），剩最後 1～2 個就是中心。',
    steps: [
      'n == 1 → 回傳 [0]',
      '建鄰接表，度數為 1 的節點是葉子',
      '剩下節點數 > 2 時：拿掉這批葉子，鄰居的邊數 -1',
      '鄰居只剩 1 條邊 → 成為下一批葉子',
      '最後剩下的那批葉子就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def findMinHeightTrees(n, edges):
    if n == 1:
        return [0]
    adj = [set() for _ in range(n)]
    for a, b in edges:
        adj[a].add(b)
        adj[b].add(a)

    leaves = [i for i in range(n) if len(adj[i]) == 1]
    remaining = n
    while remaining > 2:
        remaining -= len(leaves)
        new_leaves = []
        for leaf in leaves:
            neighbor = adj[leaf].pop()       # 葉子只有一個鄰居
            adj[neighbor].remove(leaf)
            if len(adj[neighbor]) == 1:
                new_leaves.append(neighbor)
        leaves = new_leaves
    return leaves`,
  },
  {
    id: '0416', num: 416, version: 'v3',
    title: 'Partition Equal Subset Sum', titleZh: '分割等和子集',
    difficulty: 'Medium', phase: 7, category: 'Dynamic Programming', pattern: 'DP（0/1 背包，一維倒序更新）',
    url: 'https://leetcode.com/problems/partition-equal-subset-sum/',
    desc: '判斷正整數陣列 nums 能不能分成兩組總和相等的子集。',
    example: '[1,5,11,5] → True（[1,5,5] 和 [11]）\n[1,2,3,5] → False（總和 11 是奇數）',
    analogy: '一堆行李想平分給兩個人提，等於問「能不能挑出幾件行李剛好是總重的一半」。每件行李只有拿或不拿 → 0/1 背包。',
    steps: [
      '總和是奇數 → False；target = 總和 / 2',
      'dp[s] = 能不能挑出一些數字湊到 s；dp[0] = True',
      '每個 num：s 從 target 倒數到 num，dp[s] = dp[s] or dp[s - num]',
      '倒序是為了確保每個數字只用一次',
      '回傳 dp[target]',
    ],
    timeComplexity: 'O(n × target)', spaceComplexity: 'O(target)',
    code: `def canPartition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2

    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for s in range(target, num - 1, -1):   # 倒序：每個 num 只用一次
            dp[s] = dp[s] or dp[s - num]
    return dp[target]`,
  },
  {
    id: '0062', num: 62, version: 'v3',
    title: 'Unique Paths', titleZh: '不同路徑',
    difficulty: 'Medium', phase: 7, category: 'Dynamic Programming', pattern: 'DP（二維格子路徑，壓縮成一維）',
    url: 'https://leetcode.com/problems/unique-paths/',
    desc: '機器人從 m × n 格子的左上角出發，每次只能往右或往下，走到右下角有幾條不同路徑？',
    example: 'm=3, n=7 → 28\nm=3, n=2 → 3（右下下、下右下、下下右）',
    analogy: '棋盤式街道只能往東或往南。到某個路口的最後一步，不是從上面下來就是從左邊過來，所以走法數 = 上面路口 + 左邊路口。',
    steps: [
      'dp[r][c] = 走到 (r, c) 的走法數',
      '第一列、第一欄都只有 1 種走法',
      '其他格：dp[r][c] = dp[r-1][c] + dp[r][c-1]',
      '空間優化：只留一列 row，row[c] += row[c-1]',
    ],
    timeComplexity: 'O(m × n)', spaceComplexity: 'O(n)',
    code: `def uniquePaths(m, n):
    row = [1] * n                 # 第一列每格都是 1
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]  # 上面（舊 row[c]）+ 左邊
    return row[n - 1]`,
  },
  // ── v4 新增：12 題（v4 題目清單，非 Grind 75 題目；只在 v4 篩選下出現）──
  {
    id: '0209', num: 209, version: 'v4',
    title: 'Minimum Size Subarray Sum', titleZh: '長度最小的子陣列',
    difficulty: 'Medium', phase: 1, category: 'Arrays', pattern: 'Sliding Window（可變長度，找最短）',
    url: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
    desc: '給一個正整數陣列 nums 和目標值 target，找出「總和 ≥ target」的最短連續子陣列長度；找不到就回傳 0。',
    example: 'target = 7，nums = [2,3,1,2,4,3] → 2（[4,3]）\ntarget = 11，nums = [1,1,1,1,1,1,1,1] → 0',
    analogy: '像用一條伸縮繩圈住數字：右端一直往右拉，圈到的總和夠了，就試著把左端往右收，看最短可以收到多短。',
    steps: [
      'left = 0、window_sum = 0、best = 無限大',
      'right 往右走，把 nums[right] 加進 window_sum',
      '只要 window_sum ≥ target：先更新 best = min(best, 視窗長度)，再把 nums[left] 移出、left 右移',
      '全部走完，best 還是無限大就回傳 0，否則回傳 best',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def minSubArrayLen(target, nums):
    left = 0
    window_sum = 0
    best = float('inf')
    for right in range(len(nums)):
        window_sum += nums[right]
        while window_sum >= target:          # 夠了 → 試著縮短
            best = min(best, right - left + 1)
            window_sum -= nums[left]
            left += 1
    return 0 if best == float('inf') else best`,
  },
  {
    id: '0049', num: 49, version: 'v4',
    title: 'Group Anagrams', titleZh: '字母異位詞分組',
    difficulty: 'Medium', phase: 2, category: 'Hash Table', pattern: 'Hash Map 分組（排序後的字串當 key）',
    url: 'https://leetcode.com/problems/group-anagrams/',
    desc: '給一串字串，把「字母異位詞」（用一樣的字母、只是順序不同）分在同一組，回傳所有分組，順序不限。',
    example: '輸入：["eat","tea","tan","ate","nat","bat"]\n輸出：[["eat","tea","ate"],["tan","nat"],["bat"]]',
    analogy: '像分信件：把每個字的字母排好當作「郵遞區號」（"eat" → "aet"），區號一樣的信就丟進同一個信箱。',
    steps: [
      '建立 groups = {}，key 是排序後的字串，value 是這一組的原字串清單',
      '對每個字串 s，把字母排序得到 key',
      '把 s 加進 groups[key]（沒有這個 key 就先建空清單）',
      '最後回傳 groups 的所有 value',
    ],
    timeComplexity: 'O(n × k log k)', spaceComplexity: 'O(n × k)',
    code: `def groupAnagrams(strs):
    groups = {}  # {排序後的字串: [原字串...]}
    for s in strs:
        key = ''.join(sorted(s))   # "eat" → "aet"
        if key not in groups:
            groups[key] = []
        groups[key].append(s)
    return list(groups.values())`,
  },
  {
    id: '0560', num: 560, version: 'v4',
    title: 'Subarray Sum Equals K', titleZh: '和為 K 的子陣列',
    difficulty: 'Medium', phase: 2, category: 'Hash Table', pattern: 'Prefix Sum + Hash Map',
    url: 'https://leetcode.com/problems/subarray-sum-equals-k/',
    desc: '給整數陣列 nums（可能有負數）和整數 k，回傳「總和剛好等於 k」的連續子陣列有幾個。',
    example: 'nums = [1,1,1]，k = 2 → 2\nnums = [1,2,3]，k = 3 → 2（[1,2] 和 [3]）',
    analogy: '像看存摺：某段期間的淨存入 = 期末餘額 − 期初餘額。想找「淨存入剛好 k」的期間，就是問：以前有沒有哪一天的餘額剛好是「現在餘額 − k」？用記事本記下每種餘額出現過幾次。',
    steps: [
      '因為有負數，視窗變大不一定總和變大，不能用滑動視窗',
      'prefix = 目前為止的總和；count = {0: 1}（還沒開始時總和是 0）',
      '每看一個數字：prefix += num',
      '答案加上 count[prefix − k]（之前有幾個起點能湊出 k）',
      '再把 prefix 記進 count',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def subarraySum(nums, k):
    count = {0: 1}  # {前綴和: 出現次數}
    prefix = 0
    result = 0
    for num in nums:
        prefix += num
        result += count.get(prefix - k, 0)   # 有幾個起點能湊出 k
        count[prefix] = count.get(prefix, 0) + 1
    return result`,
  },
  {
    id: '0424', num: 424, version: 'v4',
    title: 'Longest Repeating Character Replacement', titleZh: '替換後的最長重複字元',
    difficulty: 'Medium', phase: 2, category: 'Strings', pattern: 'Sliding Window + 計數（最多次的字母）',
    url: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
    desc: '給一個只有大寫字母的字串 s 和整數 k，最多可以把 k 個字元改成任意大寫字母。回傳改完後「全部是同一個字母」的最長子字串長度。',
    example: 's = "ABAB"，k = 2 → 4（把兩個 A 改成 B）\ns = "AABABBA"，k = 1 → 4（"AABA" 改 1 個 → "AAAA"）',
    analogy: '在一個視窗裡，留下出現最多的那個字母，其他的都要改掉。要改的數量 = 視窗長度 − 最多字母的次數，只要不超過 k，這個視窗就合格。',
    steps: [
      'count 記錄視窗內每個字母出現幾次，max_freq 記錄視窗內最多的次數',
      'right 往右走，更新 count 和 max_freq',
      '如果 視窗長度 − max_freq > k，要改的太多 → 把 s[left] 移出、left 右移一格',
      '每一步更新最長長度 best',
      'max_freq 不必往回修正：只有它變大時，答案才可能變大',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)（最多 26 個字母）',
    code: `def characterReplacement(s, k):
    count = {}
    left = 0
    max_freq = 0   # 視窗內「出現最多的字母」的次數
    best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        max_freq = max(max_freq, count[s[right]])
        # 要改的字元數 = 視窗長度 - max_freq
        if (right - left + 1) - max_freq > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
  },
  {
    id: '0048', num: 48, version: 'v4',
    title: 'Rotate Image', titleZh: '旋轉圖像',
    difficulty: 'Medium', phase: 3, category: 'Matrix', pattern: 'Matrix 轉置 + 左右翻轉（原地）',
    url: 'https://leetcode.com/problems/rotate-image/',
    desc: '給一個 n × n 矩陣，把它順時針旋轉 90 度。必須原地修改，不能另外開一個新矩陣。',
    example: '輸入：[[1,2,3],[4,5,6],[7,8,9]]\n輸出：[[7,4,1],[8,5,2],[9,6,3]]',
    analogy: '把正方形照片轉 90 度，可以拆成兩個簡單動作：先沿著左上到右下的對角線翻過去（轉置），再左右鏡像翻轉。',
    steps: [
      '轉置：對每個 i < j，交換 matrix[i][j] 和 matrix[j][i]',
      '左右翻轉：把每一列 reverse',
      '兩步都是原地交換，不需要額外的矩陣',
    ],
    timeComplexity: 'O(n²)', spaceComplexity: 'O(1)',
    code: `def rotate(matrix):
    n = len(matrix)
    # 1. 轉置：沿對角線交換
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # 2. 每一列左右翻轉
    for row in matrix:
        row.reverse()`,
  },
  {
    id: '0739', num: 739, version: 'v4',
    title: 'Daily Temperatures', titleZh: '每日溫度',
    difficulty: 'Medium', phase: 3, category: 'Stack', pattern: 'Monotonic Stack（單調遞減堆疊）',
    url: 'https://leetcode.com/problems/daily-temperatures/',
    desc: '給每天的溫度 temperatures，對每一天回答：要再等幾天才會遇到更暖的一天？之後都沒有更暖的就填 0。',
    example: '輸入：[73,74,75,71,69,72,76,73]\n輸出：[1,1,4,2,1,1,0,0]',
    analogy: '像排隊等「比自己暖的一天」：還在等的日子站在堆疊裡。新的一天來了，就把堆疊頂端比它冷的日子一個個請出來，告訴它們「等到了，等了幾天」。',
    steps: [
      'answer 先全部填 0；stack 存「還在等更暖天氣」的日子 index',
      '看到第 i 天：只要今天比 stack 頂端那天暖，就彈出那天 j，answer[j] = i − j',
      '把第 i 天放進 stack',
      'stack 裡的溫度由底到頂一定是遞減的，所以叫單調堆疊',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)',
    code: `def dailyTemperatures(temperatures):
    n = len(temperatures)
    answer = [0] * n
    stack = []  # 存 index，對應的溫度由底到頂遞減
    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j      # 第 j 天等了 i - j 天
        stack.append(i)
    return answer`,
  },
  {
    id: '0347', num: 347, version: 'v4',
    title: 'Top K Frequent Elements', titleZh: '前 K 個高頻元素',
    difficulty: 'Medium', phase: 6, category: 'Heap', pattern: 'Hash Map 計數 + Heap（Top-K）',
    url: 'https://leetcode.com/problems/top-k-frequent-elements/',
    desc: '給整數陣列 nums 和整數 k，回傳出現次數最多的前 k 個數字，順序不限。',
    example: 'nums = [1,1,1,2,2,3]，k = 2 → [1, 2]\nnums = [1]，k = 1 → [1]',
    analogy: '像選人氣王：先數每個人得幾票，再準備一個只坐得下 k 人的頒獎台（最小堆）。台上坐滿後，新來的人票數比台上最低的高，就把最低的擠下去。',
    steps: [
      '用 Hash Map 數每個數字出現幾次',
      '建一個最小堆，存 (次數, 數字)',
      '每放進一個，如果堆的大小超過 k，就彈出次數最少的',
      '最後堆裡剩下的就是前 k 名',
    ],
    timeComplexity: 'O(n log k)', spaceComplexity: 'O(n)',
    code: `import heapq

def topKFrequent(nums, k):
    count = {}
    for num in nums:
        count[num] = count.get(num, 0) + 1

    heap = []  # 最小堆：(次數, 數字)，最多留 k 個
    for num, freq in count.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:
            heapq.heappop(heap)   # 踢掉次數最少的
    return [num for freq, num in heap]`,
  },
  {
    id: '0215', num: 215, version: 'v4',
    title: 'Kth Largest Element in an Array', titleZh: '陣列中的第 K 大元素',
    difficulty: 'Medium', phase: 6, category: 'Heap', pattern: 'Heap（最小堆維護前 k 大）',
    url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    desc: '給整數陣列 nums 和整數 k，回傳陣列中第 k 大的元素。是排序後的第 k 大，不是第 k 個不同的數字。',
    example: 'nums = [3,2,1,5,6,4]，k = 2 → 5\nnums = [3,2,3,1,2,4,5,5,6]，k = 4 → 4',
    analogy: '只取前 k 名進決賽：準備一個只坐得下 k 人的區域（最小堆），坐滿後有人比裡面最弱的強，就換掉最弱的。全部比完，區域裡最弱的那位就是第 k 名。',
    steps: [
      '建立空的最小堆',
      '每個數字放進堆',
      '堆的大小超過 k → 彈出最小的',
      '全部看完，堆頂（最小值）就是第 k 大',
    ],
    timeComplexity: 'O(n log k)', spaceComplexity: 'O(k)',
    code: `import heapq

def findKthLargest(nums, k):
    heap = []  # 最小堆，只留最大的 k 個
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)   # 踢掉最小的
    return heap[0]                # 前 k 大裡最小的 = 第 k 大`,
  },
  {
    id: '0997', num: 997, version: 'v4',
    title: 'Find the Town Judge', titleZh: '找到小鎮的法官',
    difficulty: 'Easy', phase: 6, category: 'Graphs', pattern: 'Graph 入度／出度計數',
    url: 'https://leetcode.com/problems/find-the-town-judge/',
    desc: '小鎮有 n 個人（編號 1 到 n），trust[i] = [a, b] 表示 a 信任 b。法官不信任任何人，而且其他 n − 1 人都信任他。找出法官的編號，沒有就回傳 -1。',
    example: 'n = 3，trust = [[1,3],[2,3]] → 3\nn = 3，trust = [[1,3],[2,3],[3,1]] → -1（3 信任了 1，不是法官）',
    analogy: '把每個人當成圖上的點，「a 信任 b」是一條 a → b 的箭頭。法官就是：別人的箭頭全部指向他，而他自己一條箭頭都沒射出去。',
    steps: [
      'score[i] = 被信任的次數 − 信任別人的次數',
      '每條 [a, b]：score[a] −= 1、score[b] += 1',
      '只有「被 n − 1 人信任、又不信任任何人」的人，score 才會剛好等於 n − 1',
      '找到就回傳編號，找不到回傳 -1',
    ],
    timeComplexity: 'O(n + t)', spaceComplexity: 'O(n)',
    code: `def findJudge(n, trust):
    score = [0] * (n + 1)  # 只用 index 1..n
    for a, b in trust:
        score[a] -= 1      # a 信任別人 → 一定不是法官
        score[b] += 1      # b 被信任
    for person in range(1, n + 1):
        if score[person] == n - 1:
            return person
    return -1`,
  },
  {
    id: '0198', num: 198, version: 'v4',
    title: 'House Robber', titleZh: '打家劫舍',
    difficulty: 'Medium', phase: 7, category: 'Dynamic Programming', pattern: 'DP（線性，每步選擇偷或不偷）',
    url: 'https://leetcode.com/problems/house-robber/',
    desc: '一排房子，每間有 nums[i] 元。不能偷相鄰的兩間（會觸發警報），求最多能偷多少錢。',
    example: '[1,2,3,1] → 4（偷第 1、3 間：1 + 3）\n[2,7,9,3,1] → 12（2 + 9 + 1）',
    analogy: '每走到一間房子只有兩個選擇：偷這間，那前一間就不能偷，要加上「到前前一間為止」的最佳；或不偷這間，沿用「到前一間為止」的最佳。兩者取大。',
    steps: [
      'dp[i] = 看到第 i 間為止最多能偷多少',
      'dp[i] = max(dp[i−1], dp[i−2] + nums[i])',
      '只需要記住前兩個值 prev2、prev1，不用整個陣列',
      '最後的 prev1 就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def rob(nums):
    prev2 = 0   # 到前前一間為止的最佳
    prev1 = 0   # 到前一間為止的最佳
    for money in nums:
        current = max(prev1, prev2 + money)  # 不偷 vs 偷
        prev2 = prev1
        prev1 = current
    return prev1`,
  },
  {
    id: '0136', num: 136, version: 'v4',
    title: 'Single Number', titleZh: '只出現一次的數字',
    difficulty: 'Easy', phase: 8, category: 'Bit Manipulation', pattern: 'XOR（相同抵銷）',
    url: 'https://leetcode.com/problems/single-number/',
    desc: '非空整數陣列中，除了某一個數字只出現一次，其他數字都剛好出現兩次。找出只出現一次的數字，要求 O(n) 時間、O(1) 額外空間。',
    example: '[2,2,1] → 1\n[4,1,2,1,2] → 4',
    analogy: 'XOR 像按電燈開關：同一個開關按兩次就回到原狀。所有數字都 XOR 一遍，成對的數字互相抵銷成 0，只剩下落單的那一個。',
    steps: [
      'XOR 規則：a ^ a = 0、a ^ 0 = a，而且順序可以任意交換',
      'result 從 0 開始',
      '把每個數字 XOR 進 result',
      '成對的全部抵銷，最後的 result 就是答案',
    ],
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)',
    code: `def singleNumber(nums):
    result = 0
    for num in nums:
        result ^= num   # 相同的數字 XOR 兩次會抵銷成 0
    return result`,
  },
  {
    id: '0191', num: 191, version: 'v4',
    title: 'Number of 1 Bits', titleZh: '位元 1 的個數',
    difficulty: 'Easy', phase: 8, category: 'Bit Manipulation', pattern: 'n & (n − 1) 消掉最右邊的 1',
    url: 'https://leetcode.com/problems/number-of-1-bits/',
    desc: '給一個正整數 n，回傳它的二進位表示中有幾個 1（也叫 Hamming weight）。',
    example: 'n = 11（二進位 1011）→ 3\nn = 128（二進位 10000000）→ 1',
    analogy: 'n & (n − 1) 像每次撕掉最右邊的一張貼紙：n − 1 會把最右邊的 1 變成 0、它右邊的 0 都變成 1，兩者 AND 起來，剛好只消掉那一個 1。能撕幾次，就有幾個 1。',
    steps: [
      'count = 0',
      '只要 n 不是 0：n = n & (n − 1)，count += 1',
      '每做一次就消掉一個 1',
      'n 變成 0 時，count 就是答案',
    ],
    timeComplexity: 'O(1 的個數)，最多 32 次', spaceComplexity: 'O(1)',
    code: `def hammingWeight(n):
    count = 0
    while n:
        n &= n - 1   # 消掉最右邊的 1
        count += 1
    return count`,
  },
];

// ── v4 題目清單：62 題（依清單原本順序）──────────────────────
// 「全部」與 v1～v3 篩選不含 version: 'v4' 的 12 題；只有 v4 篩選會顯示這份清單
const V4_LIST = [
  '0001','0217','0121','0238','0053','0242','0049','0347','0560','0169','0383',
  '0125','0003','0438','0209','0424','0011','0015','0056','0057','0075','0054',
  '0020','0155','0150','0232','0739','0704','0033','0278','0981','0733','0200',
  '0542','0994','0207','0133','0079','0048','0997','0070','0062','0322','0139',
  '0198','0104','0102','0226','0098','0230','0206','0141','0021','0146','0078',
  '0046','0039','0973','0215','0067','0136','0191',
];

// v4 清單中標記「⭐ 最高優先」的 32 題（只在 v4 篩選下顯示星號）
const V4_PRIORITY = new Set([
  '0001','0217','0121','0238','0053','0242','0049','0347','0125','0003','0438',
  '0209','0424','0056','0020','0155','0704','0033','0733','0200','0542','0994',
  '0207','0070','0062','0322','0104','0102','0206','0141','0078','0067',
]);
