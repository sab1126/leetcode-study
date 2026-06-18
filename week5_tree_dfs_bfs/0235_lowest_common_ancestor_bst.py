# ============================================================
# 235. Lowest Common Ancestor of a BST（BST 的最近公共祖先）｜難度：Medium
# https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
# ============================================================
#
# 【什麼是 BST（Binary Search Tree，二元搜尋樹）？】
# 特殊的二元樹，有個重要規則：
# - 左子節點的值 < 根節點的值
# - 右子節點的值 > 根節點的值
# - 這個規則對每個子樹都成立
#
# 例子：
#       6
#      / \
#     2   8
#    / \ / \
#   0  4 7  9
#     / \
#    3   5
#
# 【題目說明】
# 給你一棵 BST 和兩個節點 p、q
# 找它們的「最近公共祖先（LCA）」
# LCA = 最低位置的「共同祖先」節點
#
# 【例子】
# p=2, q=8 → LCA = 6（6 是 2 和 8 的共同祖先，且最近）
# p=2, q=4 → LCA = 2（2 本身就是 4 的祖先）
#
# 【用日常生活理解：家族族譜】
# 找兩個人的「最近共同祖先」
# 如果一個在左邊家族，一個在右邊家族 → 這個節點就是 LCA
# 如果兩個都在左邊 → LCA 在左邊子樹
# 如果兩個都在右邊 → LCA 在右邊子樹
#
# 【利用 BST 的特性】
# BST 規則讓我們不用看所有節點：
# - p、q 的值都 < 目前節點 → LCA 在左子樹
# - p、q 的值都 > 目前節點 → LCA 在右子樹
# - 一個小、一個大（或等於）→ 目前節點就是 LCA！
#
# 【模式】：BST 特性利用
# 【時間複雜度】：O(h)   → h 是樹的高度（平衡樹為 log n）
# 【空間複雜度】：O(1)   → 迭代版本不用遞迴堆疊
# ============================================================

class TreeNode:
    def __init__(self, x):
        self.val = x
        self.left = None
        self.right = None

def lowestCommonAncestor(root, p, q):
    curr = root

    while curr:
        # p、q 都在右邊 → 往右走
        if p.val > curr.val and q.val > curr.val:
            curr = curr.right

        # p、q 都在左邊 → 往左走
        elif p.val < curr.val and q.val < curr.val:
            curr = curr.left

        else:
            # 一個在左、一個在右（或其中一個等於 curr）
            # → 目前節點就是 LCA！
            return curr


# ============================================================
# 【遞迴版本】（更簡潔）
# ============================================================
def lowestCommonAncestor_recursive(root, p, q):
    if p.val > root.val and q.val > root.val:
        return lowestCommonAncestor_recursive(root.right, p, q)
    elif p.val < root.val and q.val < root.val:
        return lowestCommonAncestor_recursive(root.left, p, q)
    else:
        return root


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 建立樹：       6
    #               / \
    #              2   8
    #             / \ / \
    #            0  4 7  9
    #              / \
    #             3   5
    root = TreeNode(6)
    root.left = TreeNode(2)
    root.right = TreeNode(8)
    root.left.left = TreeNode(0)
    root.left.right = TreeNode(4)
    root.right.left = TreeNode(7)
    root.right.right = TreeNode(9)
    root.left.right.left = TreeNode(3)
    root.left.right.right = TreeNode(5)

    p = root.left        # 節點 2
    q = root.right       # 節點 8
    result = lowestCommonAncestor(root, p, q)
    print(result.val)    # 預期：6

    p2 = root.left           # 節點 2
    q2 = root.left.right     # 節點 4
    result2 = lowestCommonAncestor(root, p2, q2)
    print(result2.val)   # 預期：2
