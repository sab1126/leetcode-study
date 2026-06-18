# ============================================================
# 226. Invert Binary Tree（翻轉二元樹）｜難度：Easy
# https://leetcode.com/problems/invert-binary-tree/
# ============================================================
#
# 【什麼是二元樹（Binary Tree）？】
# 樹是一種像「家族族譜」的資料結構
# 二元樹：每個節點最多有兩個「子節點」（左子 和 右子）
#
#         4
#        / \
#       2   7
#      / \ / \
#     1  3 6  9
#
# 每個節點有：
# - val：存的值
# - left：左子節點
# - right：右子節點
#
# 【題目說明】
# 翻轉一棵二元樹（左右鏡像反轉）
#
# 輸入：        輸出：
#      4              4
#     / \            / \
#    2   7    →     7   2
#   / \ / \        / \ / \
#  1  3 6  9      9  6 3  1
#
# 【用日常生活理解】
# 就像把一棵樹的照片「水平翻轉」（左右鏡像）
# 每個節點的左右子樹互換
#
# 【解題思路：DFS 遞迴（深度優先搜尋）】
# 對每個節點：
# 1. 先遞迴翻轉左子樹
# 2. 再遞迴翻轉右子樹
# 3. 把這個節點的左右子樹互換
#
# 就像翻轉一個架子：
# 先把左邊的小架子翻好，再把右邊的小架子翻好
# 最後把兩個架子位置對調
#
# 遞迴怎麼理解？
# 想像你在整理一個大箱子
# 方法：先整理好左小箱、再整理好右小箱、最後把兩個小箱對調位置
# 每個小箱又用同樣的方法整理（遞迴！）
# 最小的箱子（空的，None）→ 不用整理，直接回傳
#
# 【模式】：DFS on Tree（遞迴）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(h)   → h 是樹的高度（遞迴堆疊）
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def invertTree(root):
    # 基本情況：空節點（None），不需要做任何事
    if root is None:
        return None

    # 遞迴翻轉左子樹和右子樹
    left = invertTree(root.left)
    right = invertTree(root.right)

    # 把這個節點的左右子樹對調
    root.left = right
    root.right = left

    return root


# ============================================================
# 【BFS 版本（廣度優先搜尋，用 queue）】
# ============================================================
from collections import deque

def invertTree_bfs(root):
    if not root:
        return None

    queue = deque([root])

    while queue:
        node = queue.popleft()

        # 把這個節點的左右子樹對調
        node.left, node.right = node.right, node.left

        # 把子節點加入 queue 等待處理
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)

    return root


# ============================================================
# 【輔助函數：印出樹（層次遍歷）】
# ============================================================
def print_tree(root):
    if not root:
        print("空樹")
        return
    result = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node:
            result.append(str(node.val))
            queue.append(node.left)
            queue.append(node.right)
        else:
            result.append("null")
    # 去掉尾部的 null
    while result and result[-1] == "null":
        result.pop()
    print("[" + ", ".join(result) + "]")


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 建立樹：      4
    #              / \
    #             2   7
    #            / \ / \
    #           1  3 6  9
    root = TreeNode(4)
    root.left = TreeNode(2)
    root.right = TreeNode(7)
    root.left.left = TreeNode(1)
    root.left.right = TreeNode(3)
    root.right.left = TreeNode(6)
    root.right.right = TreeNode(9)

    print("翻轉前：", end=""); print_tree(root)
    inverted = invertTree(root)
    print("翻轉後：", end=""); print_tree(inverted)
    # 預期：[4, 7, 2, 9, 6, 3, 1]
