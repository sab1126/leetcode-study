# ============================================================
# 21. Merge Two Sorted Lists（合併兩個有序鏈結串列）｜難度：Easy
# https://leetcode.com/problems/merge-two-sorted-lists/
# ============================================================
#
# 【題目說明】
# 給你兩個「已排好序」的鏈結串列 list1 和 list2
# 把它們合併成一個排好序的鏈結串列
#
# 【例子】
# 輸入：list1 = 1→2→4，list2 = 1→3→4
# 輸出：1→1→2→3→4→4
#
# 【用日常生活理解】
# 你有兩疊已排好序的卡片（從小到大）：
# 疊1：[1, 2, 4]
# 疊2：[1, 3, 4]
#
# 每次比較兩疊最上面的牌，拿走比較小的那張
# 重複直到其中一疊用完，再把另一疊剩下的全加上去
#
# 比較過程：
# 比 1 vs 1 → 取 list1 的 1（任選一個）→ 合併: [1]
# 比 2 vs 1 → 取 list2 的 1            → 合併: [1, 1]
# 比 2 vs 3 → 取 list1 的 2            → 合併: [1, 1, 2]
# 比 4 vs 3 → 取 list2 的 3            → 合併: [1, 1, 2, 3]
# 比 4 vs 4 → 取 list1 的 4            → 合併: [1, 1, 2, 3, 4]
# list1 用完，把 list2 剩下的 [4] 接上 → 合併: [1, 1, 2, 3, 4, 4]
#
# 【技巧：Dummy Node（假頭節點）】
# 建一個假的頭節點，這樣不需要特別處理「第一個節點」的邏輯
# 最後回傳 dummy.next（假頭的下一個，才是真正的頭）
#
# 【模式】：Linked List Merge（合併有序串列）
# 【時間複雜度】：O(n+m)  → n 和 m 是兩個串列的長度
# 【空間複雜度】：O(1)    → 只改指針，不建新節點
# ============================================================

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def mergeTwoLists(list1, list2):
    # 建一個假頭節點，方便統一處理邏輯
    dummy = ListNode(0)
    curr = dummy  # curr 是目前要接到哪裡

    # 只要兩個串列都還有節點就繼續比較
    while list1 and list2:
        if list1.val <= list2.val:
            # list1 的頭比較小，接上 list1 的頭
            curr.next = list1
            list1 = list1.next  # list1 往前走一步
        else:
            # list2 的頭比較小，接上 list2 的頭
            curr.next = list2
            list2 = list2.next  # list2 往前走一步

        curr = curr.next  # curr 也往前走

    # 有一個串列已經用完，把另一個剩下的全部接上
    if list1:
        curr.next = list1
    else:
        curr.next = list2

    # dummy.next 才是真正的頭節點
    return dummy.next


# ============================================================
# 【遞迴版本】（更簡潔，但需要對遞迴有感）
# ============================================================
def mergeTwoLists_recursive(list1, list2):
    # 如果其中一個是空的，直接回傳另一個
    if not list1:
        return list2
    if not list2:
        return list1

    # 誰的頭比較小，就用誰當頭，再遞迴處理剩下的
    if list1.val <= list2.val:
        list1.next = mergeTwoLists_recursive(list1.next, list2)
        return list1
    else:
        list2.next = mergeTwoLists_recursive(list1, list2.next)
        return list2


# ============================================================
# 【輔助函數】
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
    l1 = build_list([1, 2, 4])
    l2 = build_list([1, 3, 4])
    merged = mergeTwoLists(l1, l2)
    print_list(merged)  # 預期：1 → 1 → 2 → 3 → 4 → 4

    l3 = build_list([])
    l4 = build_list([])
    print_list(mergeTwoLists(l3, l4))  # 預期：空串列

    l5 = build_list([])
    l6 = build_list([0])
    print_list(mergeTwoLists(l5, l6))  # 預期：0
