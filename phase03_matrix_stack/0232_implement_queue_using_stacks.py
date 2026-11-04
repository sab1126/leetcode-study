# ============================================================
# 232. Implement Queue using Stacks（用堆疊實作佇列）｜難度：Easy
# https://leetcode.com/problems/implement-queue-using-stacks/
# ============================================================
#
# 【題目說明】
# 只能用兩個 stack（只允許 push 到頂端、從頂端 pop/peek、看大小、判斷是否為空），
# 實作一個 queue（先進先出），支援：
# - push(x)：放到隊尾
# - pop()：取出並回傳隊頭
# - peek()：回傳隊頭但不取出
# - empty()：是否為空
#
# 【例子】
# push(1), push(2), peek() → 1, pop() → 1, empty() → False
#
# 【用日常生活理解】
# 一疊盤子（stack）只能從最上面拿，最後放的先拿到（後進先出）
# 但如果把整疊盤子「倒扣」到另一個位置，順序就反過來了
# 最早放的盤子跑到最上面 → 變成先進先出！
#
# 【方法：兩個 stack，一個負責進、一個負責出】
# - in_stack：push 時一律放這裡
# - out_stack：pop / peek 時從這裡拿
# - out_stack 空了才把 in_stack 全部倒過去（順序反轉一次）
# 重點：out_stack 還有東西時不要倒，否則順序會亂
#
# 【解題步驟】
# 1. push(x)：in_stack.append(x)
# 2. peek()：如果 out_stack 是空的，把 in_stack 全部 pop 出來 push 進 out_stack
#            回傳 out_stack[-1]
# 3. pop()：先呼叫 peek() 確保 out_stack 有東西，再 out_stack.pop()
# 4. empty()：兩個 stack 都空才是空
#
# 【模式】：Stack（兩個堆疊反轉順序）
# 【時間複雜度】：push O(1)，pop / peek 攤銷 O(1)
#               → 每個元素一輩子只會被倒過去一次
# 【空間複雜度】：O(n)
# ============================================================

class MyQueue:
    def __init__(self):
        self.in_stack = []   # 負責接收新元素
        self.out_stack = []  # 負責出隊（順序已反轉）

    def push(self, x):
        self.in_stack.append(x)

    def pop(self):
        self.peek()  # 確保 out_stack 有東西
        return self.out_stack.pop()

    def peek(self):
        if not self.out_stack:
            # out_stack 空了才倒：把 in_stack 整疊倒過去，順序反轉
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]

    def empty(self):
        return not self.in_stack and not self.out_stack


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    q = MyQueue()
    q.push(1)
    q.push(2)
    print(q.peek())   # 預期：1
    print(q.pop())    # 預期：1
    q.push(3)
    print(q.pop())    # 預期：2（3 雖然後放，但 2 先進來）
    print(q.pop())    # 預期：3
    print(q.empty())  # 預期：True
