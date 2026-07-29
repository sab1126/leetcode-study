# ============================================================
# 155. Min Stack（最小堆疊）｜難度：Medium
# https://leetcode.com/problems/min-stack/
# ============================================================
#
# 【題目說明】
# 設計一個 Stack，除了一般的 push / pop / top 之外
# 還要能在 O(1) 時間內取得「目前 stack 裡的最小值」
#
# 【例子】
# push(-2), push(0), push(-3)
# getMin() → -3
# pop()（移除 -3）
# top() → 0
# getMin() → -2
#
# 【用日常生活理解】
# 想像疊盤子的同時，旁邊放一疊「小抄」
# 每疊一個盤子，就在小抄上寫下「目前為止看過最小的數字」
# 拿走盤子時，也把對應的小抄撕掉
# 這樣不管什麼時候，看小抄最上面就是目前最小值
#
# 【解題思路：兩個 Stack 同步進出】
# stack：正常存放所有元素
# min_stack：每個位置存「到目前為止的最小值」
# 兩個 stack 永遠同步 push / pop，所以 min_stack 的頂端永遠是目前最小值
#
# 視覺化：
# push(-2): stack=[-2]       min_stack=[-2]         （-2 是目前最小）
# push(0):  stack=[-2,0]     min_stack=[-2,-2]       （0 比 -2 大，最小值仍是 -2）
# push(-3): stack=[-2,0,-3]  min_stack=[-2,-2,-3]    （-3 更小，更新）
# getMin(): 看 min_stack[-1] → -3 ✓
# pop():    stack=[-2,0]     min_stack=[-2,-2]
# getMin(): 看 min_stack[-1] → -2 ✓
#
# 【模式】：Stack（輔助堆疊同步紀錄狀態）
# 【時間複雜度】：push/pop/top/getMin 皆為 O(1)
# 【空間複雜度】：O(n)   → 需要額外的 min_stack
# ============================================================

class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []  # 同步紀錄「目前為止的最小值」

    def push(self, val):
        self.stack.append(val)
        # 如果 min_stack 是空的，或 val 更小（或相等），就更新最小值
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)
        else:
            # 不是新的最小值，重複疊上目前最小值，保持兩個 stack 同步
            self.min_stack.append(self.min_stack[-1])

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def getMin(self):
        return self.min_stack[-1]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    ms = MinStack()
    ms.push(-2)
    ms.push(0)
    ms.push(-3)
    print(ms.getMin())  # 預期：-3
    ms.pop()
    print(ms.top())      # 預期：0
    print(ms.getMin())   # 預期：-2
