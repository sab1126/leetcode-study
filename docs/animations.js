// 每道題的動畫幀資料
// 每個 frame 描述「這一步的畫面狀態」
const ANIMATIONS = {

  // ── Two Sum ─────────────────────────────────────────────
  '0001': {
    title: 'Two Sum 動畫',
    type: 'hashmap',
    input: 'nums = [2, 7, 11, 15]，target = 9',
    arr: [2, 7, 11, 15],
    frames: [
      {
        desc: '初始狀態：建立空記事本（seen = {}），準備從頭掃描陣列',
        curr: -1, cells: {},
        hashmap: [],
        note: 'target = 9',
      },
      {
        desc: 'i=0，num=2\ncomplement = 9 − 2 = 7\n查記事本：7 在嗎？→ 不在',
        curr: 0, cells: { 0: 'active' },
        hashmap: [],
        note: '記事本空的，先把 2 存進去',
      },
      {
        desc: '把 2 記進記事本，它的位置是 0\nseen = { 2: 0 }',
        curr: 0, cells: { 0: 'saved' },
        hashmap: [{ k: 2, v: 0, fresh: true }],
        note: '',
      },
      {
        desc: 'i=1，num=7\ncomplement = 9 − 7 = 2\n查記事本：2 在嗎？→ 在！seen[2] = 0',
        curr: 1, cells: { 0: 'found', 1: 'found' },
        hashmap: [{ k: 2, v: 0 }],
        note: '找到了！complement 2 在 index 0',
      },
      {
        desc: '🎯 答案：return [0, 1]\nnums[0] + nums[1] = 2 + 7 = 9 ✓',
        curr: -1, cells: { 0: 'found', 1: 'found' },
        hashmap: [{ k: 2, v: 0 }],
        note: '[0, 1]',
      },
    ],
  },

  // ── Contains Duplicate ──────────────────────────────────
  '0217': {
    title: 'Contains Duplicate 動畫',
    type: 'hashmap',
    input: 'nums = [1, 2, 3, 1]',
    arr: [1, 2, 3, 1],
    frames: [
      {
        desc: '初始狀態：建立空集合（seen = {}），準備掃描',
        curr: -1, cells: {},
        hashmap: [],
        note: '集合只記「有沒有」，不記位置',
      },
      {
        desc: 'num=1　查集合：1 在嗎？→ 不在\n把 1 加入集合',
        curr: 0, cells: { 0: 'saved' },
        hashmap: [{ k: 1, v: '✓', fresh: true }],
        note: '',
      },
      {
        desc: 'num=2　查集合：2 在嗎？→ 不在\n把 2 加入集合',
        curr: 1, cells: { 0: 'saved', 1: 'saved' },
        hashmap: [{ k: 1, v: '✓' }, { k: 2, v: '✓', fresh: true }],
        note: '',
      },
      {
        desc: 'num=3　查集合：3 在嗎？→ 不在\n把 3 加入集合',
        curr: 2, cells: { 0: 'saved', 1: 'saved', 2: 'saved' },
        hashmap: [{ k: 1, v: '✓' }, { k: 2, v: '✓' }, { k: 3, v: '✓', fresh: true }],
        note: '',
      },
      {
        desc: 'num=1　查集合：1 在嗎？→ 在！！\n發現重複，直接回傳 True',
        curr: 3, cells: { 0: 'found', 3: 'found' },
        hashmap: [{ k: 1, v: '✓', hit: true }, { k: 2, v: '✓' }, { k: 3, v: '✓' }],
        note: '🎯 答案：True',
      },
    ],
  },

  // ── Best Time to Buy and Sell Stock ─────────────────────
  '0121': {
    title: 'Best Time to Buy Stock 動畫',
    type: 'stock',
    input: 'prices = [7, 1, 5, 3, 6, 4]',
    arr: [7, 1, 5, 3, 6, 4],
    frames: [
      {
        desc: '初始：min_price = ∞，max_profit = 0\n從第一天開始掃',
        curr: -1, cells: {}, minPrice: null, maxProfit: 0, minAt: -1,
        note: '記住最低買入價，每天計算「如果今天賣能賺多少」',
      },
      {
        desc: 'price = 7\nmin_price = min(∞, 7) → 7\nprofit = 7 − 7 = 0',
        curr: 0, cells: { 0: 'active' }, minPrice: 7, maxProfit: 0, minAt: 0,
        note: 'min_price = 7（目前最低）',
      },
      {
        desc: 'price = 1　⬇ 新低點！\nmin_price = min(7, 1) → 1\nprofit = 1 − 1 = 0',
        curr: 1, cells: { 1: 'min' }, minPrice: 1, maxProfit: 0, minAt: 1,
        note: 'min_price 更新為 1 ← 最佳買入點',
      },
      {
        desc: 'price = 5\nmin_price 不變（5 > 1）\nprofit = 5 − 1 = 4　← 更新最大獲利！',
        curr: 2, cells: { 1: 'min', 2: 'active' }, minPrice: 1, maxProfit: 4, minAt: 1,
        note: 'max_profit = 4',
      },
      {
        desc: 'price = 3\nprofit = 3 − 1 = 2　< 4，不更新',
        curr: 3, cells: { 1: 'min', 3: 'active' }, minPrice: 1, maxProfit: 4, minAt: 1,
        note: 'max_profit 維持 4',
      },
      {
        desc: 'price = 6　⬆ 新高獲利！\nprofit = 6 − 1 = 5　← 更新！',
        curr: 4, cells: { 1: 'min', 4: 'found' }, minPrice: 1, maxProfit: 5, minAt: 1,
        note: 'max_profit = 5 ← 最終答案',
      },
      {
        desc: 'price = 4\nprofit = 4 − 1 = 3　< 5，不更新',
        curr: 5, cells: { 1: 'min', 4: 'found', 5: 'active' }, minPrice: 1, maxProfit: 5, minAt: 1,
        note: '🎯 答案：5（第2天買1元，第5天賣6元）',
      },
    ],
  },

  // ── Valid Palindrome ─────────────────────────────────────
  '0125': {
    title: 'Valid Palindrome 動畫',
    type: 'two-pointer',
    input: '"racecar"',
    arr: ['r','a','c','e','c','a','r'],
    frames: [
      {
        desc: '初始：left = 0，right = 6\n兩個指針從兩端往中間走',
        left: 0, right: 6, cells: {},
        note: '只比對字母和數字，忽略大小寫',
      },
      {
        desc: 's[0] = "r"，s[6] = "r"\n"r" == "r" ✓　相同！\nleft++，right--',
        left: 0, right: 6, cells: { 0: 'match', 6: 'match' },
        note: '兩端相同，繼續往中間走',
      },
      {
        desc: 'left = 1，right = 5\ns[1] = "a"，s[5] = "a"\n"a" == "a" ✓',
        left: 1, right: 5, cells: { 0: 'done', 1: 'match', 5: 'match', 6: 'done' },
        note: '',
      },
      {
        desc: 'left = 2，right = 4\ns[2] = "c"，s[4] = "c"\n"c" == "c" ✓',
        left: 2, right: 4, cells: { 0: 'done', 1: 'done', 2: 'match', 4: 'match', 5: 'done', 6: 'done' },
        note: '',
      },
      {
        desc: 'left = 3，right = 3\nleft == right　兩個指針相遇！\n中間那個字元不需要配對，直接停',
        left: 3, right: 3, cells: { 0: 'done', 1: 'done', 2: 'done', 3: 'center', 4: 'done', 5: 'done', 6: 'done' },
        note: '🎯 答案：True（是回文！）',
      },
    ],
  },

  // ── Container With Most Water ────────────────────────────
  '0011': {
    title: 'Container With Most Water 動畫',
    type: 'two-pointer',
    input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
    arr: [1, 8, 6, 2, 5, 4, 8, 3, 7],
    frames: [
      {
        desc: '初始：left = 0，right = 8\n從兩端開始，每次移動較矮的那根',
        left: 0, right: 8, cells: {},
        note: '水量 = 寬度 × min(左高, 右高)',
      },
      {
        desc: 'left=0 (h=1)，right=8 (h=7)\n寬 = 8，高 = min(1,7) = 1\n水量 = 8 × 1 = 8\nh[left]=1 < h[right]=7 → 移動左邊（比較矮）',
        left: 0, right: 8, cells: { 0: 'active', 8: 'active' },
        note: 'max_water = 8',
      },
      {
        desc: 'left=1 (h=8)，right=8 (h=7)\n寬 = 7，高 = min(8,7) = 7\n水量 = 7 × 7 = 49 ⬆ 新高！\nh[right]=7 < h[left]=8 → 移動右邊',
        left: 1, right: 8, cells: { 1: 'found', 8: 'found' },
        note: 'max_water = 49 ← 最佳！',
      },
      {
        desc: 'left=1 (h=8)，right=7 (h=3)\n寬 = 6，高 = min(8,3) = 3\n水量 = 6 × 3 = 18 < 49，不更新\n右邊比較矮 → 繼續移動右邊',
        left: 1, right: 7, cells: { 1: 'saved', 7: 'active' },
        note: 'max_water 維持 49',
      },
      {
        desc: '繼續移動右邊指針...\n後面的水量都沒超過 49\n兩指針相遇，停止！',
        left: 4, right: 5, cells: { 1: 'found', 8: 'found', 4: 'active', 5: 'active' },
        note: '🎯 答案：49（選 h[1]=8 和 h[8]=7）',
      },
    ],
  },

  // ── Longest Substring ───────────────────────────────────
  '0003': {
    title: 'Longest Substring Without Repeating 動畫',
    type: 'sliding-window',
    input: '"abcabcbb"',
    arr: ['a','b','c','a','b','c','b','b'],
    frames: [
      {
        desc: '初始：視窗 = []，max_len = 0\nright 往右走，遇到重複就把 left 往右縮',
        winL: -1, winR: -1, curr: -1, cells: {}, maxLen: 0,
        note: '視窗內的字元要保持不重複',
      },
      {
        desc: 'right=0，char="a"　不重複\n把 a 加入視窗',
        winL: 0, winR: 0, curr: 0, cells: {}, maxLen: 1,
        note: '視窗 [a]，max_len = 1',
      },
      {
        desc: 'right=1，char="b"　不重複\n把 b 加入視窗',
        winL: 0, winR: 1, curr: 1, cells: {}, maxLen: 2,
        note: '視窗 [a,b]，max_len = 2',
      },
      {
        desc: 'right=2，char="c"　不重複\n把 c 加入視窗',
        winL: 0, winR: 2, curr: 2, cells: {}, maxLen: 3,
        note: '視窗 [a,b,c]，max_len = 3 ← 目前最長',
      },
      {
        desc: 'right=3，char="a"　⚠ 重複！\n視窗裡已經有 "a"（index 0）\nleft 跳到 0+1=1，把重複的趕出去',
        winL: 1, winR: 3, curr: 3, cells: { 0: 'excluded' }, maxLen: 3,
        note: '視窗 [b,c,a]，長度 3，max_len 不變',
      },
      {
        desc: 'right=4，char="b"　⚠ 重複！\n視窗裡有 "b"（index 1）\nleft 跳到 1+1=2',
        winL: 2, winR: 4, curr: 4, cells: { 0: 'excluded', 1: 'excluded' }, maxLen: 3,
        note: '視窗 [c,a,b]，長度 3，max_len 不變',
      },
      {
        desc: 'right=5，char="c"　⚠ 重複！\nleft 跳到 3\nright=6,7 遇到 "b" 重複，視窗一直縮',
        winL: 3, winR: 5, curr: 5, cells: { 0: 'excluded', 1: 'excluded', 2: 'excluded' }, maxLen: 3,
        note: '🎯 答案：3（最長不重複子字串 "abc"）',
      },
    ],
  },

  // ── Valid Parentheses ───────────────────────────────────
  '0020': {
    title: 'Valid Parentheses 動畫',
    type: 'stack',
    input: '"{[]}"',
    str: ['{','[',']','}'],
    frames: [
      {
        desc: '初始：stack = []（空的）\n開括號 → 推入 stack\n閉括號 → 從 stack 取出，確認是否配對',
        curr: -1, stack: [], cells: {},
        note: '配對表：) → (，} → {，] → [',
      },
      {
        desc: 'char = "{"　開括號！\n推入 stack',
        curr: 0, stack: ['{'], cells: { 0: 'push' },
        note: 'stack = ["{"]',
      },
      {
        desc: 'char = "["　開括號！\n推入 stack',
        curr: 1, stack: ['{', '['], cells: { 1: 'push' },
        note: 'stack = ["{", "["]',
      },
      {
        desc: 'char = "]"　閉括號！\n從 stack 取出最頂端："\["　\n"]" 對應的是 "["　→ 配對成功 ✓',
        curr: 2, stack: ['{'], cells: { 1: 'match', 2: 'match' },
        note: '"[" 和 "]" 配對 ✓',
      },
      {
        desc: 'char = "}"　閉括號！\n從 stack 取出最頂端："{"　\n"}" 對應的是 "{"　→ 配對成功 ✓',
        curr: 3, stack: [], cells: { 0: 'match', 3: 'match' },
        note: '"{" 和 "}" 配對 ✓',
      },
      {
        desc: '所有字元處理完畢\nstack = []（空的）\n全部配對成功！',
        curr: -1, stack: [], cells: { 0: 'done', 1: 'done', 2: 'done', 3: 'done' },
        note: '🎯 答案：True',
      },
    ],
  },

  // ── Binary Search ───────────────────────────────────────
  '0704': {
    title: 'Binary Search 動畫',
    type: 'binary-search',
    input: 'nums = [-1, 0, 3, 5, 9, 12]，target = 9',
    arr: [-1, 0, 3, 5, 9, 12],
    target: 9,
    frames: [
      {
        desc: '初始：left = 0，right = 5\n整個陣列都是搜尋範圍',
        left: 0, right: 5, mid: -1, cells: {},
        note: 'target = 9',
      },
      {
        desc: '第 1 輪：mid = (0+5)÷2 = 2\nnums[2] = 3\n3 < 9 → target 在右半邊！\nleft = mid + 1 = 3',
        left: 0, right: 5, mid: 2, cells: { 0: 'excluded', 1: 'excluded', 2: 'excluded' },
        note: '左半 [-1,0,3] 全部排除',
      },
      {
        desc: '第 2 輪：left=3，right=5\nmid = (3+5)÷2 = 4\nnums[4] = 9\n9 == 9 ✓　找到了！',
        left: 3, right: 5, mid: 4, cells: { 0: 'excluded', 1: 'excluded', 2: 'excluded', 4: 'found' },
        note: '只搜尋了 2 次！線性搜尋需要 5 次',
      },
      {
        desc: '🎯 答案：return 4（nums[4] = 9）\n\n對比：\n• 線性搜尋：最多要找 6 次\n• 二元搜尋：只找 2 次\nn 越大，差距越驚人！',
        left: 3, right: 5, mid: 4, cells: { 0: 'excluded', 1: 'excluded', 2: 'excluded', 4: 'found' },
        note: '🎯 答案：4',
      },
    ],
  },

  // ── Climbing Stairs ─────────────────────────────────────
  '0070': {
    title: 'Climbing Stairs 動畫',
    type: 'dp-1d',
    input: 'n = 6',
    n: 6,
    // dp[0]=f(1), dp[1]=f(2), ..., dp[5]=f(6)  ← 0-based
    frames: [
      {
        desc: '建立 dp 陣列，f(i) = 爬到第 i 階有幾種走法\n規律：f(i) = f(i-1) + f(i-2)（費波那契！）',
        dp: [null, null, null, null, null, null],
        curr: -1, using: [],
        note: '每次可以走 1 步或 2 步',
      },
      {
        desc: 'f(1) = 1（只有一種走法：走1步）\nf(2) = 2（1+1 或 直接2步）\n這兩個是基本情況，直接設定',
        dp: [1, 2, null, null, null, null],
        curr: -1, using: [],
        note: 'f(1)=1，f(2)=2（手動設定）',
      },
      {
        desc: 'f(3) = f(2) + f(1) = 2 + 1 = 3\n（從第2階走1步，或從第1階走2步）',
        dp: [1, 2, 3, null, null, null],
        curr: 2, using: [0, 1],
        note: '3種走法：1+1+1 / 1+2 / 2+1',
      },
      {
        desc: 'f(4) = f(3) + f(2) = 3 + 2 = 5',
        dp: [1, 2, 3, 5, null, null],
        curr: 3, using: [1, 2],
        note: '5 種走法',
      },
      {
        desc: 'f(5) = f(4) + f(3) = 5 + 3 = 8',
        dp: [1, 2, 3, 5, 8, null],
        curr: 4, using: [2, 3],
        note: '8 種走法',
      },
      {
        desc: 'f(6) = f(5) + f(4) = 8 + 5 = 13\n這就是 n=6 的最終答案！',
        dp: [1, 2, 3, 5, 8, 13],
        curr: 5, using: [3, 4],
        note: '13 種走法',
      },
      {
        desc: '費波那契數列：1, 2, 3, 5, 8, 13, 21...\n每個數 = 前兩個數相加\n只需要記住前兩個值，不用整個陣列！',
        dp: [1, 2, 3, 5, 8, 13],
        curr: -1, using: [],
        note: '🎯 答案：13 種走法（n=6）',
      },
    ],
  },

  // ── Coin Change ─────────────────────────────────────────
  '0322': {
    title: 'Coin Change 動畫',
    type: 'dp-1d',
    input: 'coins = [1, 5]，amount = 6',
    n: 6,
    // dp[i] = 湊出金額 i 的最少硬幣數，所以需要 amount+1 = 7 格
    dpLabels: ['金額0', '金額1', '金額2', '金額3', '金額4', '金額5', '金額6'],
    frames: [
      {
        desc: 'dp[i] = 湊出金額 i 需要的最少硬幣數\ndp[0]=0（湊出0元不需要硬幣）\n其餘先設成「不可能」(7 = amount+1)',
        dp: [0, 7, 7, 7, 7, 7, 7],
        curr: -1, using: [],
        note: 'coins = [1, 5]',
      },
      {
        desc: '金額1：試 coin=1 → dp[0]+1 = 0+1 = 1\n試 coin=5 → 5 > 1，金額不夠，跳過\ndp[1] = 1',
        dp: [0, 1, 7, 7, 7, 7, 7],
        curr: 1, using: [0],
        note: '金額1：用 1 個1元硬幣',
      },
      {
        desc: '金額2 = dp[1]+1 = 2\n金額3 = dp[2]+1 = 3\n金額4 = dp[3]+1 = 4\n（全部只能靠1元硬幣累積）',
        dp: [0, 1, 2, 3, 4, 7, 7],
        curr: 4, using: [],
        note: '',
      },
      {
        desc: '金額5：試 coin=1 → dp[4]+1 = 5\n試 coin=5 → dp[0]+1 = 0+1 = 1　← 更少！\ndp[5] = min(5, 1) = 1',
        dp: [0, 1, 2, 3, 4, 1, 7],
        curr: 5, using: [0],
        note: '金額5：用 1 個5元硬幣，比5個1元少！',
      },
      {
        desc: '金額6：試 coin=1 → dp[5]+1 = 1+1 = 2\n試 coin=5 → dp[1]+1 = 1+1 = 2（一樣）\ndp[6] = 2',
        dp: [0, 1, 2, 3, 4, 1, 2],
        curr: 6, using: [],
        note: '🎯 答案：2（5元 + 1元）',
      },
    ],
  },

};
