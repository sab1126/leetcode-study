# ============================================================
# 206. Reverse Linked List（反轉鏈結串列）｜難度：Easy
# https://leetcode.com/problems/reverse-linked-list/
# ============================================================
#
# 【什麼是 Linked List（鏈結串列）？】
# 鏈結串列就像一列火車：
# 每節車廂（節點）有兩個東西：
# 1. 乘客（val，存放資料）
# 2. 連結到下一節車廂的掛鉤（next，指向下一個節點）
#
# 1 → 2 → 3 → 4 → 5 → None
# （None 代表火車到終點了）
#
# 【題目說明】
# 給你一個鏈結串列，把它的方向反轉
# 1 → 2 → 3 → 4 → 5   變成   5 → 4 → 3 → 2 → 1
#
# 【解題思路：三個指針像接力棒】
# 把每個節點的「指向下一個」改成「指向上一個」
# 需要三個變數：
# - prev：目前節點的「前一個」（一開始是 None，因為第一個節點反轉後指向 None）
# - curr：目前正在處理的節點
# - next_node：先記住下一個節點（因為我們要改變 curr 的 next，需要先存起來）
#
# 步驟：
# 1 → 2 → 3 → 4 → 5 → None
# prev=None, curr=1
#
# 每次迴圈做三件事：
# a. 先記住 curr.next（不然改了之後就找不到下一個了）
# b. 把 curr.next 改成 prev（反轉箭頭方向）
# c. prev 和 curr 各往前走一步
#
# 視覺化過程：
# 初始：None ← prev   curr=1 → 2 → 3
# 第1輪：None ← 1    prev=1, curr=2 → 3
# 第2輪：None ← 1 ← 2    prev=2, curr=3
# 第3輪：None ← 1 ← 2 ← 3    prev=3, curr=None
# 結束！prev = 新的頭 = 3
#
# 【模式】：Linked List（指針操作）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(1)   → 只用三個指針變數
# ============================================================

# 定義鏈結串列的節點（面試時通常已給定）
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val    # 這個節點存的值
        self.next = next  # 指向下一個節點

def reverseList(head):
    prev = None   # 前一個節點（一開始為 None）
    curr = head   # 目前節點（從頭開始）

    while curr is not None:
        # Step 1：先把下一個節點存起來（不然等下改了 curr.next 就找不到了）
        next_node = curr.next

        # Step 2：把目前節點的箭頭反轉，指向前一個節點
        curr.next = prev

        # Step 3：往前走（prev 和 curr 各往右移一步）
        prev = curr
        curr = next_node

    # 迴圈結束時，curr 是 None，prev 是原本最後一個節點（現在的頭）
    return prev


# ============================================================
# 【遞迴版本】（更優雅，但比較難理解）
# ============================================================
def reverseList_recursive(head):
    # 基本情況：空串列或只有一個節點
    if head is None or head.next is None:
        return head

    # 先遞迴反轉後面的部分
    new_head = reverseList_recursive(head.next)

    # 把下一個節點的 next 指回來指向自己
    head.next.next = head
    head.next = None  # 自己的 next 設為 None（成為新的尾巴）

    return new_head


# ============================================================
# 【輔助函數：建立和印出鏈結串列（用來測試）】
# ============================================================
def build_list(values):
    if not values:
        return None
    head = ListNode(values[0])
    curr = head
    for val in values[1:]:
        curr.next = ListNode(val)
        curr = curr.next
    return head

def print_list(head):
    result = []
    while head:
        result.append(str(head.val))
        head = head.next
    print(" → ".join(result) if result else "空串列")


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 測試 1 → 2 → 3 → 4 → 5
    head = build_list([1, 2, 3, 4, 5])
    print("原始：", end=""); print_list(head)
    reversed_head = reverseList(head)
    print("反轉：", end=""); print_list(reversed_head)
    # 預期：5 → 4 → 3 → 2 → 1

    # 測試 1 → 2
    head2 = build_list([1, 2])
    reversed_head2 = reverseList(head2)
    print("反轉：", end=""); print_list(reversed_head2)
    # 預期：2 → 1
