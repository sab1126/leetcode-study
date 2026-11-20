// 資料結構介紹（讓沒有資工背景的人也能理解）
const DS_INFO = {

  hash_map: {
    name: 'Hash Map（字典／雜湊表）',
    emoji: '📖',
    tagline: '就像一本「通訊錄」——用名字查電話，瞬間找到',
    visual: `
  你想找「王小明」的電話？

  通訊錄（Hash Map）：
  ┌──────────────┬───────────────┐
  │  名字（Key） │  電話（Value）│
  ├──────────────┼───────────────┤
  │  "王小明"    │  "0912-345678"│
  │  "李美玲"    │  "0987-654321"│
  │  "陳大偉"    │  "0933-111222"│
  └──────────────┴───────────────┘

  查詢 "王小明" → 立刻得到 "0912-345678"
  不需要從頭翻到尾，直接跳到答案！`,
    points: [
      '儲存「一對一」的對應關係（Key → Value）',
      '查找速度超快，幾乎是瞬間（O(1)）',
      'Python 裡就是 dict：seen = {}，seen["王小明"] = "0912"',
      '常用來：快速查找、計數（某東西出現幾次）、記錄已看過的東西',
    ],
    python: `seen = {}            # 建立空字典
seen["apple"] = 3    # 存入：蘋果 → 3
seen["apple"]        # 取出：得到 3
"apple" in seen      # 查詢：有沒有這個 key？True`,
  },

  hash_set: {
    name: 'Hash Set（集合）',
    emoji: '✅',
    tagline: '就像「出席名單」——只記「有沒有」，不記其他資訊',
    visual: `
  點名本（Hash Set）：
  ┌─────────────────────────────┐
  │  { 王小明 ✓, 李美玲 ✓,     │
  │    陳大偉 ✓, 林小花 ✓ }    │
  └─────────────────────────────┘

  「張三在裡面嗎？」→ 不在（False）
  「王小明在裡面嗎？」→ 在（True）

  就這樣，只回答「在」或「不在」`,
    points: [
      '只存「有什麼東西」，不存額外資訊（不像字典有 value）',
      '查詢某東西是否存在：瞬間（O(1)）',
      '自動去除重複：同一個東西加兩次，Set 裡還是只有一個',
      'Python 裡：seen = set()，seen.add(1)，1 in seen',
    ],
    python: `seen = set()    # 建立空集合
seen.add(1)     # 加入 1
seen.add(2)     # 加入 2
seen.add(1)     # 再加 1（沒有用，已經在了）
# seen = {1, 2}
1 in seen       # True
3 in seen       # False`,
  },

  stack: {
    name: 'Stack（堆疊）',
    emoji: '🥞',
    tagline: '就像「疊盤子」——最後放上去的，最先被拿走',
    visual: `
  疊盤子（Stack）：

  加盤子（push）  拿盤子（pop）
       ↓                ↑
  ┌─────────┐    ← 最後放的，最先拿
  │  盤子 C │
  ├─────────┤
  │  盤子 B │
  ├─────────┤
  │  盤子 A │    ← 最先放的，最後拿
  └─────────┘

  規則：後進先出（LIFO = Last In, First Out）`,
    points: [
      '只能從「頂端」加入或取出，不能從中間動',
      '後進先出（LIFO）：最晚加入的，最先被拿出來',
      'Python 用 list 模擬：stack.append() 放上去，stack.pop() 取出頂端',
      '用途：括號配對、瀏覽器上一頁、程式呼叫（遞迴的本質就是 stack）',
    ],
    python: `stack = []         # 空的堆疊
stack.append('A')  # 放 A → [A]
stack.append('B')  # 放 B → [A, B]
stack.append('C')  # 放 C → [A, B, C]
stack.pop()        # 取出 C → [A, B]
stack[-1]          # 查看頂端：B（不取出）`,
  },

  queue: {
    name: 'Queue（佇列）',
    emoji: '🎟️',
    tagline: '就像「排隊等候」——先來的人先被服務',
    visual: `
  便利商店結帳排隊（Queue）：

  新客人從這裡加入        先來的從這裡離開
       ↓                        ↑
  [張三] [李四] [王五] [趙六]
   （最新）                 （最舊，先服務）

  規則：先進先出（FIFO = First In, First Out）`,
    points: [
      '從「尾巴」加入，從「頭部」取出',
      '先進先出（FIFO）：先排隊的人先被處理',
      'Python 用 deque：queue.append() 加入尾巴，queue.popleft() 取出頭部',
      '用途：BFS（廣度優先搜尋）、任務排程、印表機列印佇列',
    ],
    python: `from collections import deque
queue = deque()       # 空的佇列
queue.append('張三')  # 加入 → [張三]
queue.append('李四')  # 加入 → [張三, 李四]
queue.popleft()       # 取出 張三 → [李四]
queue.popleft()       # 取出 李四 → []`,
  },

  linked_list: {
    name: 'Linked List（鏈結串列）',
    emoji: '🚂',
    tagline: '就像「火車」——每節車廂都知道下一節在哪裡',
    visual: `
  火車（Linked List）：

  ┌───────┐    ┌───────┐    ┌───────┐    ┌───────┐
  │  1  →─┼───→│  2  →─┼───→│  3  →─┼───→│  4  × │
  └───────┘    └───────┘    └───────┘    └───────┘
   節點1        節點2        節點3        節點4（尾）
   （值=1）      （值=2）      （值=3）     （next=None）

  每個節點有兩個東西：
  - val：這節車廂的乘客（存的值）
  - next：連到下一節車廂的掛鉤（指向下一個節點）`,
    points: [
      '不像陣列有「格子編號」，沒辦法直接跳到第 3 個，必須從頭一路走到那裡',
      '但在中間插入或刪除很快，不需要移動其他元素',
      'Python 通常用 class ListNode 定義：node.val 是值，node.next 是下一個',
      '常考操作：反轉、找中點、偵測環、合併',
    ],
    python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val    # 這節車廂的值
        self.next = next  # 指向下一節

# 建立 1 → 2 → 3
n3 = ListNode(3)
n2 = ListNode(2, n3)
n1 = ListNode(1, n2)
# 走訪：n1.val=1, n1.next.val=2, ...`,
  },

  binary_tree: {
    name: 'Binary Tree（二元樹）',
    emoji: '🌳',
    tagline: '就像「家族族譜」——每個人最多有左、右兩個孩子',
    visual: `
  家族族譜（Binary Tree）：

              [根 Root = 1]          ← 第 1 層
             /              \\
         [2]              [3]        ← 第 2 層
        /   \\            /   \\
      [4]   [5]        [6]   [7]    ← 第 3 層（葉節點）

  名詞解釋：
  - 根節點（Root）：最頂端，沒有父節點
  - 葉節點（Leaf）：最底端，沒有子節點
  - 高度（Height）：從根到最遠葉節點的層數 → 這棵樹高度 = 3`,
    points: [
      '每個節點最多有「左子節點」和「右子節點」兩個孩子',
      'DFS（深度優先）：一路往深處走，走完一條再走另一條（像走迷宮）',
      'BFS（廣度優先）：一層一層走，走完這層再走下一層（像排隊）',
      'Python 通常用 class TreeNode：node.val、node.left、node.right',
    ],
    python: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val   = val    # 這個節點的值
        self.left  = left   # 左子節點
        self.right = right  # 右子節點

# 建立上面的樹
root = TreeNode(1)
root.left  = TreeNode(2)
root.right = TreeNode(3)`,
  },

  bst: {
    name: 'BST（Binary Search Tree，二元搜尋樹）',
    emoji: '🔍',
    tagline: '特殊的二元樹，有「左小右大」的規律，讓搜尋超快',
    visual: `
  BST 的規律：左邊的值 < 自己 < 右邊的值

              [6]                 ← 根
             /    \\
          [2]      [8]
         /   \\    /   \\
       [0]  [4] [7]  [9]

  找數字 4 的過程：
  從根 6 開始 → 4 < 6，往左走
  到達 2 → 4 > 2，往右走
  到達 4 → 找到了！
  只走了 3 步，不需要看所有節點`,
    points: [
      '每個節點：左子樹所有值 < 自己 < 右子樹所有值',
      '搜尋效率高：每次可以排除一半（像二元搜尋）',
      '中序遍歷（左→根→右）得到的是排好序的序列',
      '常考題型：LCA（最近公共祖先）、驗證是否為有效 BST',
    ],
    python: `# 在 BST 裡找值：
def search(root, target):
    if root is None: return None
    if target == root.val: return root
    if target < root.val:
        return search(root.left, target)   # 往左
    else:
        return search(root.right, target)  # 往右`,
  },

  graph: {
    name: 'Graph（圖）',
    emoji: '🗺️',
    tagline: '就像「捷運路線圖」——站點之間有各種連線關係',
    visual: `
  捷運路線（Graph）：

    台北車站 ──── 中山
       │           │
    西門 ──── 善導寺

  節點（Vertex）= 每個捷運站
  邊（Edge）    = 兩站之間的路線

  有向圖（Directed）：路線有方向，像單行道
  A ──→ B ──→ C
  無向圖（Undirected）：雙向通行，像上面的捷運圖

  常見表示法（鄰接表）：
  adj = { 'A': ['B', 'C'], 'B': ['D'], ... }`,
    points: [
      '由「節點（頂點）」和「邊」組成，用來表示任何「關係網絡」',
      'DFS（深度優先）：一條路走到底，再回頭換另一條',
      'BFS（廣度優先）：從起點出發，先走完所有距離 1 的，再走距離 2 的...',
      '必須記錄「已訪問過」的節點，避免無限迴圈',
    ],
    python: `# 用鄰接表建圖
adj = {
    0: [1, 2],   # 節點 0 連到 1 和 2
    1: [3],      # 節點 1 連到 3
    2: [3],      # 節點 2 連到 3
    3: []        # 節點 3 沒有出去的邊
}

visited = set()
def dfs(node):
    visited.add(node)
    for neighbor in adj[node]:
        if neighbor not in visited:
            dfs(neighbor)`,
  },

};

// 每道題對應哪個「主要資料結構」（第一次出現時介紹）
const PROBLEM_DS = {
  '0001': 'hash_map',
  '0217': 'hash_set',
  '0242': 'hash_map',
  '0121': null,
  '0125': null,
  '0011': null,
  '0015': null,
  '0003': 'hash_map',
  '0020': 'stack',
  '0021': 'linked_list',
  '0206': 'linked_list',
  '0141': 'linked_list',
  '0704': null,
  '0033': null,
  '0226': 'binary_tree',
  '0104': 'binary_tree',
  '0102': 'queue',
  '0235': 'bst',
  '0200': 'graph',
  '0207': 'graph',
  '0070': null,
  '0322': null,
  '0169': null,
  '0383': 'hash_map',
  '0409': 'hash_map',
  '0438': 'hash_map',
  '0054': null,
  '0155': 'stack',
  '0150': 'stack',
  '0876': 'linked_list',
  '0278': null,
  '0078': null,
  '0017': null,
  '0110': 'binary_tree',
  '0543': 'binary_tree',
  '0098': 'bst',
  '0973': null,
  '0621': null,
  '0208': null,
  '0139': null,
  '0733': 'graph',
  '0133': 'graph',
  '0053': null,
  '0067': null,
  '0039': null,
  '0046': null,
  '0057': null,
  '0238': null,
  '0056': null,
  '0075': null,
  '0008': null,
  '0005': null,
  '0232': 'stack',
  '0146': 'linked_list',
  '0981': 'hash_map',
  '0236': 'binary_tree',
  '0199': 'queue',
  '0105': 'binary_tree',
  '0230': 'bst',
  '0542': 'queue',
  '0994': 'queue',
  '0721': 'graph',
  '0079': 'graph',
  '0310': 'graph',
  '0416': null,
  '0062': null,
  // v4 新增
  '0209': null,
  '0049': 'hash_map',
  '0560': 'hash_map',
  '0424': 'hash_map',
  '0048': null,
  '0739': 'stack',
  '0347': 'hash_map',
  '0215': null,
  '0997': 'graph',
  '0198': null,
  '0136': null,
  '0191': null,
};
