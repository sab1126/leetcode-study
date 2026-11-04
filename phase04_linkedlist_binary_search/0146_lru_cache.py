# ============================================================
# 146. LRU Cache（最近最少使用快取）｜難度：Medium
# https://leetcode.com/problems/lru-cache/
# ============================================================
#
# 【題目說明】
# 設計一個容量為 capacity 的快取，支援：
# - get(key)：key 存在就回傳 value，否則回傳 -1
# - put(key, value)：新增或更新；如果超過容量，
#   就把「最久沒被用到」（Least Recently Used）的 key 踢掉
# 要求：get 和 put 都要 O(1)
#
# 【例子】
# capacity = 2
# put(1,1), put(2,2), get(1) → 1（1 變成最近用過）
# put(3,3) → 容量滿了，踢掉最久沒用的 2
# get(2) → -1
#
# 【用日常生活理解】
# 書桌上只能放 2 本書，每次看完的書就放到最上面
# 要放新書但桌子滿了 → 把壓在最下面（最久沒碰）的那本收回書櫃
#
# 【為什麼需要兩種資料結構？】
# - Hash Map：用 key 直接找到東西 → O(1) 查詢
# - 雙向鏈結串列：記錄「使用順序」，可以 O(1) 把任一節點搬到最前面、刪掉最後面
#   （單向串列刪除節點要先找到前一個，做不到 O(1)，所以要雙向）
# Hash Map 存 {key: 節點}，就能 O(1) 找到節點再 O(1) 搬動它
#
# 【小技巧：假的頭尾節點（dummy head / tail）】
# 串列兩端各放一個假節點，就不用處理「串列是空的」「刪的是頭」這些特殊情況
# 約定：head 旁邊 = 最近用過，tail 旁邊 = 最久沒用
#
# 【解題步驟】
# 1. get(key)：不存在 → -1；存在 → 把節點搬到最前面，回傳 value
# 2. put(key, value)：
#    - 已存在 → 更新 value，搬到最前面
#    - 不存在 → 建新節點放最前面，存進 map
#    - 超過容量 → 刪掉 tail 前面那個節點，也從 map 刪除
#
# 【模式】：Hash Map + Doubly Linked List（設計題）
# 【時間複雜度】：get / put 都是 O(1)
# 【空間複雜度】：O(capacity)
# ============================================================

class Node:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}  # {key: Node}
        self.head = Node()  # 假頭：head.next 是最近用過的
        self.tail = Node()  # 假尾：tail.prev 是最久沒用的
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        # 把 node 從串列中拿掉：讓它的前後互相連起來
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        # 把 node 插在 head 後面（= 最近用過）
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_to_front(node)  # 用過了 → 搬到最前面
        return node.val

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, value)
        self.map[key] = node
        self._add_to_front(node)

        if len(self.map) > self.capacity:
            lru = self.tail.prev  # 最久沒用的
            self._remove(lru)
            del self.map[lru.key]  # 節點裡存 key，就是為了這一步


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    cache = LRUCache(2)
    cache.put(1, 1)
    cache.put(2, 2)
    print(cache.get(1))  # 預期：1
    cache.put(3, 3)      # 踢掉 key 2
    print(cache.get(2))  # 預期：-1
    cache.put(4, 4)      # 踢掉 key 1
    print(cache.get(1))  # 預期：-1
    print(cache.get(3))  # 預期：3
    print(cache.get(4))  # 預期：4
