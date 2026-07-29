# ============================================================
# 110. Balanced Binary Tree（平衡二元樹）｜難度：Easy
# https://leetcode.com/problems/balanced-binary-tree/
# ============================================================
#
# 【題目說明】
# 給你一棵二元樹，判斷它是不是「高度平衡」的
# 高度平衡：每個節點的「左右子樹高度差」不超過 1
#
# 【例子】
# 輸入：[3,9,20,null,null,15,7] → True（平衡）
# 輸入：[1,2,2,3,3,null,null,4,4] → False（左子樹太深）
#
# 【用日常生活理解】
# 像檢查一棵樹「長得對不對稱」
# 如果某一邊的樹枝比另一邊高出 2 層以上，就是不平衡
# 要檢查「每一個節點」，不只是根節點
#
# 【笨方法】：對每個節點都各算一次左右子樹高度 → O(n²)，重複計算太多次
#
# 【聰明方法：DFS 遞迴時「順便」回傳高度，一邊算一邊檢查】
# 遞迴函數回傳「這個子樹的高度」
# 如果過程中發現某處不平衡，直接回傳 -1 當作「壞掉」的訊號，一路往上傳
#
# 【解題步驟】
# 1. dfs(node)：
#    - node 是 None → 高度 0
#    - 遞迴算左子樹高度 left_h，如果 left_h == -1 → 已經不平衡，直接回傳 -1
#    - 遞迴算右子樹高度 right_h，同樣檢查
#    - |left_h - right_h| > 1 → 不平衡，回傳 -1
#    - 否則回傳 max(left_h, right_h) + 1（目前節點的高度）
# 2. 只要 dfs(root) != -1，就是平衡的
#
# 【模式】：DFS 遞迴（一邊計算高度一邊剪枝檢查）
# 【時間複雜度】：O(n)   → 每個節點只訪問一次
# 【空間複雜度】：O(h)   → 遞迴深度 = 樹高
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def isBalanced(root):
    def dfs(node):
        if not node:
            return 0

        left_h = dfs(node.left)
        if left_h == -1:
            return -1  # 左子樹已經不平衡，不用再算下去

        right_h = dfs(node.right)
        if right_h == -1:
            return -1  # 右子樹已經不平衡

        if abs(left_h - right_h) > 1:
            return -1  # 目前這個節點不平衡

        return max(left_h, right_h) + 1

    return dfs(root) != -1


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 平衡樹：      3
    #             /  \
    #            9   20
    #               /  \
    #              15   7
    root1 = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
    print(isBalanced(root1))  # 預期：True

    # 不平衡樹：        1
    #                /   \
    #               2     2
    #              / \
    #             3   3
    #            / \
    #           4   4
    root2 = TreeNode(1,
        TreeNode(2, TreeNode(3, TreeNode(4), TreeNode(4)), TreeNode(3)),
        TreeNode(2))
    print(isBalanced(root2))  # 預期：False
