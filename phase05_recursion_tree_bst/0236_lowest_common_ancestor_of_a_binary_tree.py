# ============================================================
# 236. Lowest Common Ancestor of a Binary Tree（二元樹的最近公共祖先）｜難度：Medium
# https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
# ============================================================
#
# 【題目說明】
# 給你一棵「普通的」二元樹（不是 BST）和樹中的兩個節點 p、q，
# 找出它們的最近公共祖先（LCA）：
# 同時是 p 和 q 的祖先、而且離它們最近（最深）的節點
# 注意：一個節點也可以是自己的祖先
#
# 【例子】
#           3
#         /   \
#        5     1
#       / \   / \
#      6   2 0   8
#         / \
#        7   4
# p=5, q=1 → 3
# p=5, q=4 → 5（5 是 4 的祖先，也是自己的祖先）
#
# 【跟 235（BST 版）的差別】
# BST 可以靠大小判斷 p、q 在左邊還是右邊；普通二元樹不行，
# 只能真的往左右子樹去「找找看」
#
# 【用日常生活理解】
# 公司組織圖裡找「小明和小華最近的共同主管」：
# 每個主管問自己的兩個部門：「你們那邊有沒有小明或小華？」
# - 兩個部門都說有 → 我就是最近的共同主管
# - 只有一個部門說有 → 把那個部門回報的人往上傳
#
# 【聰明方法：後序 DFS，由下往上回報】
# dfs(node) 回傳「這棵子樹裡找到的 p 或 q（或已經找到的 LCA）」
# - node 是空的 → 回傳 None
# - node 就是 p 或 q → 回傳 node（不用再往下找：另一個要嘛在下面，那 node 就是答案；
#   要嘛在別處，會由上面的節點處理）
# - 左右都找到東西 → p、q 分在兩邊，node 就是 LCA
# - 只有一邊找到 → 回傳那一邊的結果
#
# 【解題步驟】
# 1. 遞迴到底：空節點回傳 None，遇到 p 或 q 回傳自己
# 2. left = 往左找，right = 往右找
# 3. left 和 right 都不是 None → 回傳 node
# 4. 否則回傳不是 None 的那一個
#
# 【模式】：DFS 遞迴（後序：由下往上回報結果）
# 【時間複雜度】：O(n)  → 每個節點最多走一次
# 【空間複雜度】：O(h)  → 遞迴深度 = 樹高
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def lowestCommonAncestor(root, p, q):
    if not root or root == p or root == q:
        return root

    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)

    if left and right:
        return root  # p、q 分別在左右兩邊 → 我就是最近公共祖先
    return left if left else right


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    n7, n4 = TreeNode(7), TreeNode(4)
    n2 = TreeNode(2, n7, n4)
    n6 = TreeNode(6)
    n5 = TreeNode(5, n6, n2)
    n0, n8 = TreeNode(0), TreeNode(8)
    n1 = TreeNode(1, n0, n8)
    root = TreeNode(3, n5, n1)

    print(lowestCommonAncestor(root, n5, n1).val)  # 預期：3
    print(lowestCommonAncestor(root, n5, n4).val)  # 預期：5
    print(lowestCommonAncestor(root, n7, n8).val)  # 預期：3
