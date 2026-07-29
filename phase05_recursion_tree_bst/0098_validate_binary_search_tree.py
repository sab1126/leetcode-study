# ============================================================
# 98. Validate Binary Search Tree（驗證二元搜尋樹）｜難度：Medium
# https://leetcode.com/problems/validate-binary-search-tree/
# ============================================================
#
# 【題目說明】
# 給你一棵二元樹，判斷它是不是有效的「二元搜尋樹（BST）」
# BST 規則：每個節點的左子樹「所有」節點都 < 它，右子樹「所有」節點都 > 它
# 注意：不是只比較直接的子節點，是整個左/右子樹！
#
# 【例子】
# 輸入：[5,1,4,null,null,3,6] → False
# 解釋：根節點 5 的右子樹有節點 4，但 4 < 5，違反 BST 規則
#
# 【常見陷阱】
# 很多人會誤以為只要「左子節點 < 父節點 < 右子節點」就好
# 但其實要整個左子樹都 < 父節點，整個右子樹都 > 父節點
# 例如 [5,1,4,null,null,3,6]：4 是 5 的右子樹裡的節點，但 4 < 5 → 不合法
#
# 【解題思路：DFS 遞迴 + 傳遞上下界（min, max）】
# 每個節點都有一個「合法範圍」(low, high)
# - 往左走：右邊界收緊為目前節點的值（左子樹都要 < 目前節點）
# - 往右走：左邊界收緊為目前節點的值（右子樹都要 > 目前節點）
# - 目前節點的值如果超出範圍 → 不合法
#
# 視覺化（[5,1,4,null,null,3,6]）：
# dfs(5, low=-∞, high=+∞)：5 在範圍內 ✓
#   dfs(1, low=-∞, high=5)：1 在範圍內 ✓（左子樹沒有子節點了）
#   dfs(4, low=5, high=+∞)：4 不在範圍內（4 < 5）→ False ✗
#
# 【模式】：DFS 遞迴 + 邊界傳遞（Binary Search Tree 特性利用）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(h)   → 遞迴深度 = 樹高
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def isValidBST(root):
    def dfs(node, low, high):
        if not node:
            return True

        # 目前節點的值必須嚴格落在 (low, high) 之間
        if not (low < node.val < high):
            return False

        # 左子樹：右邊界收緊成目前節點的值
        # 右子樹：左邊界收緊成目前節點的值
        return dfs(node.left, low, node.val) and dfs(node.right, node.val, high)

    return dfs(root, float('-inf'), float('inf'))


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 合法 BST：    2
    #             /   \
    #            1     3
    root1 = TreeNode(2, TreeNode(1), TreeNode(3))
    print(isValidBST(root1))  # 預期：True

    # 不合法：      5
    #             /   \
    #            1     4
    #                 / \
    #                3   6
    root2 = TreeNode(5, TreeNode(1), TreeNode(4, TreeNode(3), TreeNode(6)))
    print(isValidBST(root2))  # 預期：False（4 在右子樹卻小於 5）
