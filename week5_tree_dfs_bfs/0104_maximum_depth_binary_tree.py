# ============================================================
# 104. Maximum Depth of Binary Tree（二元樹的最大深度）｜難度：Easy
# https://leetcode.com/problems/maximum-depth-of-binary-tree/
# ============================================================
#
# 【題目說明】
# 給你一棵二元樹，求它的「最大深度」
# 深度 = 從根節點到最遠葉節點的「層數」
#
# 【例子】
# 輸入：
#      3
#     / \
#    9  20
#      /  \
#     15   7
#
# 輸出：3
# 解釋：最深的路徑是 3 → 20 → 15（或 3 → 20 → 7），共 3 層
#
# 【用日常生活理解】
# 就像量一棵真實的樹有幾層：
# - 樹幹（根）= 第 1 層
# - 第一組樹枝 = 第 2 層
# - 樹葉 = 最後一層
# 最深的樹葉在第幾層，就是最大深度
#
# 【解題思路：DFS 遞迴】
# 一棵樹的最大深度 = 1 + max(左子樹深度, 右子樹深度)
#
# 為什麼是這個公式？
# 你站在根節點，往左往右各看一眼
# 左邊的子樹有它自己的深度，右邊也有
# 你的深度 = 1（自己） + 左右兩邊比較深的那個
#
# 遞迴過程：
#      3          depth(3) = 1 + max(depth(9), depth(20))
#     / \
#    9  20         depth(9) = 1 + max(0, 0) = 1
#      /  \        depth(20) = 1 + max(depth(15), depth(7))
#     15   7
#                  depth(15) = 1, depth(7) = 1
#                  depth(20) = 1 + max(1, 1) = 2
#                  depth(3) = 1 + max(1, 2) = 3
#
# 【模式】：DFS on Tree（後序遍歷：先處理子節點，再處理自己）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(h)   → h 是樹的高度（遞迴堆疊）
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def maxDepth(root):
    # 基本情況：空節點的深度是 0
    if root is None:
        return 0

    # 遞迴計算左子樹和右子樹的深度
    left_depth = maxDepth(root.left)
    right_depth = maxDepth(root.right)

    # 這個節點的深度 = 1 + 較深的那邊
    return 1 + max(left_depth, right_depth)


# ============================================================
# 【BFS 版本：逐層計數】
# ============================================================
from collections import deque

def maxDepth_bfs(root):
    if not root:
        return 0

    depth = 0
    queue = deque([root])

    while queue:
        depth += 1  # 每處理一層，深度加 1
        # 把這一層的所有節點都處理完
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    return depth


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    # 建立樹：  3
    #          / \
    #         9  20
    #           /  \
    #          15   7
    root = TreeNode(3)
    root.left = TreeNode(9)
    root.right = TreeNode(20)
    root.right.left = TreeNode(15)
    root.right.right = TreeNode(7)

    print(maxDepth(root))      # 預期：3
    print(maxDepth_bfs(root))  # 預期：3

    # 只有一個節點
    single = TreeNode(1)
    print(maxDepth(single))    # 預期：1

    # 空樹
    print(maxDepth(None))      # 預期：0
