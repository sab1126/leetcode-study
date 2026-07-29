# ============================================================
# 876. Middle of the Linked List（鏈結串列的中間節點）｜難度：Easy
# https://leetcode.com/problems/middle-of-the-linked-list/
# ============================================================
#
# 【題目說明】
# 給你一個單向鏈結串列的頭節點 head，回傳「中間節點」
# 如果有兩個中間節點（長度是偶數），回傳「第二個」中間節點
#
# 【例子】
# 輸入：1→2→3→4→5
# 輸出：3→4→5（節點 3 是中間）
#
# 輸入：1→2→3→4→5→6
# 輸出：4→5→6（節點 4 是第二個中間節點）
#
# 【用日常生活理解】
# 龜兔賽跑：兔子（fast）跑兩步，烏龜（slow）跑一步
# 兔子跑到終點時，烏龜剛好在中間
#
# 【解題思路：快慢指針（Fast & Slow Pointers）】
# slow 每次走 1 步，fast 每次走 2 步
# fast 走到底（None 或沒有下一步）時，slow 剛好在中間
#
# 視覺化（1→2→3→4→5）：
# 初始：slow=1, fast=1
# 第1步：slow=2, fast=3
# 第2步：slow=3, fast=5
# fast.next 是 None，停止 → slow=3 就是中間節點 ✓
#
# 【模式】：Fast & Slow Pointers（快慢指針）
# 【時間複雜度】：O(n)   → fast 走完整個串列
# 【空間複雜度】：O(1)   → 只用兩個指針
# ============================================================

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def middleNode(head):
    slow = fast = head

    # fast 每次走兩步，走到底時 slow 剛好在中間
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    return slow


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
    print_list(middleNode(build_list([1, 2, 3, 4, 5])))       # 預期：3 → 4 → 5
    print_list(middleNode(build_list([1, 2, 3, 4, 5, 6])))    # 預期：4 → 5 → 6
