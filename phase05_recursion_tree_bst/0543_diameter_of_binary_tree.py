# ============================================================
# 543. Diameter of Binary Tree（二元樹的直徑）｜難度：Easy
# https://leetcode.com/problems/diameter-of-binary-tree/
# ============================================================
#
# 【題目說明】
# 給你一棵二元樹，回傳它的「直徑」
# 直徑：樹中任兩個節點之間「最長路徑」經過的邊數
# 這條路徑不一定要經過根節點
#
# 【例子】
# 輸入：      1
#           /   \
#          2     3
#         / \
#        4   5
# 輸出：3
# 解釋：最長路徑是 4 → 2 → 1 → 3 或 5 → 2 → 1 → 3（都經過 3 條邊）
#
# 【用日常生活理解】
# 想像每個節點是路口，邊是道路
# 直徑就是「整張地圖裡，最遠的兩個路口之間要走幾條路」
# 這條最長路徑不一定經過某個特定路口（不一定經過根節點）
#
# 【關鍵洞察】：
# 「經過某個節點」的最長路徑 = 左子樹的最大深度 + 右子樹的最大深度
# 整棵樹的直徑 = 所有節點中，這個值的最大值
#
# 【解題思路：DFS 遞迴算深度，過程中順便更新全域最大直徑】
# 1. dfs(node) 回傳「這個節點的最大深度」
# 2. 遞迴過程中，每個節點都檢查：
#    左子樹深度 + 右子樹深度 是否比目前記錄的最大直徑還大 → 更新
# 3. 遞迴完後，全域最大直徑就是答案
#
# 視覺化：
# dfs(4)=1, dfs(5)=1
# dfs(2)：左深度=1(來自4), 右深度=1(來自5) → 直徑候選=1+1=2 → 更新 max=2
#         回傳 max(1,1)+1=2
# dfs(3)=1
# dfs(1)：左深度=2(來自2), 右深度=1(來自3) → 直徑候選=2+1=3 → 更新 max=3
#         回傳 max(2,1)+1=3
# 最終答案：max=3 ✓
#
# 【模式】：DFS 遞迴（一邊算深度一邊記錄全域最大值）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(h)   → 遞迴深度 = 樹高
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def diameterOfBinaryTree(root):
    diameter = 0  # 全域最大直徑

    def dfs(node):
        nonlocal diameter
        if not node:
            return 0

        left_depth = dfs(node.left)
        right_depth = dfs(node.right)

        # 經過這個節點的路徑長度 = 左深度 + 右深度
        diameter = max(diameter, left_depth + right_depth)

        # 回傳這個節點的最大深度給上層使用
        return max(left_depth, right_depth) + 1

    dfs(root)
    return diameter


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 樹：      1
    #         /   \
    #        2     3
    #       / \
    #      4   5
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    print(diameterOfBinaryTree(root))  # 預期：3

    # 只有一個節點
    print(diameterOfBinaryTree(TreeNode(1)))  # 預期：0
