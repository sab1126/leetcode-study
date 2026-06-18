# ============================================================
# 141. Linked List Cycle（鏈結串列是否有環）｜難度：Easy
# https://leetcode.com/problems/linked-list-cycle/
# ============================================================
#
# 【題目說明】
# 給你一個鏈結串列，判斷它是否有「環」（cycle）
# 有環 = 某個節點的 next 指回了之前的某個節點，形成一個圈
#
# 【例子】
# 有環：3 → 2 → 0 → -4 → (回到 2) → 0 → -4 → ...（無限循環）
# 無環：1 → 2 → 3 → None（有終點）
#
# 【用日常生活理解】
# 想像你在跑步：
# - 無環 = 跑直線，最後跑到終點 None 就停了
# - 有環 = 跑跑道（圓形），永遠跑不到終點
#
# 【解題思路：快慢指針（Floyd's Cycle Detection）】
# 叫做「龜兔賽跑演算法」！
# - 慢指針（龜）：每次走 1 步
# - 快指針（兔）：每次走 2 步
#
# 如果有環：
# 兔子跑得快，最終會「追上」龜（在環裡繞圈追到）
# → 快慢指針相遇 → 有環！
#
# 如果沒有環：
# 兔子跑到終點（None）就停了
# → 快指針到達 None → 沒有環！
#
# 為什麼兔子一定會追上烏龜？
# 想像在圓形跑道上，兔子跑得比較快，
# 一定會從後面追上烏龜（差距每次縮小 1）
#
# 【模式】：Two Pointers / Fast & Slow Pointers
# 【時間複雜度】：O(n)   → 最多繞一圈
# 【空間複雜度】：O(1)   → 只用兩個指針
# ============================================================

class ListNode:
    def __init__(self, x):
        self.val = x
        self.next = None

def hasCycle(head):
    slow = head  # 慢指針（龜），每次走 1 步
    fast = head  # 快指針（兔），每次走 2 步

    while fast is not None and fast.next is not None:
        slow = slow.next        # 龜走 1 步
        fast = fast.next.next   # 兔走 2 步

        if slow == fast:
            # 相遇了！代表有環
            return True

    # fast 走到了 None，代表有終點，沒有環
    return False


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 測試 1：有環的串列 3 → 2 → 0 → -4 → (回到 2)
    node1 = ListNode(3)
    node2 = ListNode(2)
    node3 = ListNode(0)
    node4 = ListNode(-4)
    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node2  # 製造環！
    print(hasCycle(node1))  # 預期：True

    # 測試 2：無環的串列 1 → 2
    nodeA = ListNode(1)
    nodeB = ListNode(2)
    nodeA.next = nodeB
    print(hasCycle(nodeA))  # 預期：False

    # 測試 3：只有一個節點
    single = ListNode(1)
    print(hasCycle(single))  # 預期：False
