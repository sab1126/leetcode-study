# ============================================================
# 230. Kth Smallest Element in a BST（二元搜尋樹中第 K 小的元素）｜難度：Medium
# https://leetcode.com/problems/kth-smallest-element-in-a-bst/
# ============================================================
#
# 【題目說明】
# 給你一棵二元搜尋樹（BST）的根節點 root 和整數 k，
# 回傳樹中第 k 小的值（k 從 1 開始算）
#
# 【例子】
#        5
#       / \
#      3   6
#     / \
#    2   4
#   /
#  1
# k = 3 → 3（由小到大：1, 2, 3, 4, 5, 6，第 3 個是 3）
#
# 【關鍵性質：BST 的中序遍歷 = 由小到大排序】
# BST：左子樹 < 根 < 右子樹
# 中序遍歷：左 → 根 → 右 → 走出來的順序剛好由小到大
#
# 【用日常生活理解】
# 書櫃已經依編號排好（BST），要找第 3 小的書，
# 從最左邊開始一本一本數，數到第 3 本就停，不用把整排書都拿出來
#
# 【笨方法】：中序遍歷整棵樹存成陣列，回傳 arr[k-1] → 一定要走完整棵樹
#
# 【聰明方法：迭代式中序遍歷，數到第 k 個就停】
# 用 stack 模擬遞迴：
# 1. 一路往左走到底，沿路的節點都放進 stack
# 2. pop 出來的節點就是「目前最小的」→ 計數 k -= 1，k 變 0 就是答案
# 3. 轉到它的右子樹，重複步驟 1
#
# 【解題步驟】
# 1. stack = []，node = root
# 2. 當 node 不是空的 → push 進 stack，node = node.left
# 3. node = stack.pop()，k -= 1，若 k == 0 → 回傳 node.val
# 4. node = node.right，回到步驟 2
#
# 【模式】：BST 特性利用（中序遍歷 = 排序）+ Stack 迭代
# 【時間複雜度】：O(h + k)  → 先往左走到底 h 步，再數 k 個
# 【空間複雜度】：O(h)      → stack 最多存一條路徑
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def kthSmallest(root, k):
    stack = []
    node = root

    while stack or node:
        # 一路往左走到底（越左越小）
        while node:
            stack.append(node)
            node = node.left

        node = stack.pop()  # 目前還沒數過的節點中最小的
        k -= 1
        if k == 0:
            return node.val

        node = node.right  # 換看右子樹（比目前節點大的那些）


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    root1 = TreeNode(3, TreeNode(1, None, TreeNode(2)), TreeNode(4))
    print(kthSmallest(root1, 1))  # 預期：1

    root2 = TreeNode(5,
        TreeNode(3, TreeNode(2, TreeNode(1)), TreeNode(4)),
        TreeNode(6))
    print(kthSmallest(root2, 3))  # 預期：3
