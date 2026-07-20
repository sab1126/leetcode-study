# ============================================================
# 102. Binary Tree Level Order Traversal（二元樹的層次遍歷）｜難度：Medium
# https://leetcode.com/problems/binary-tree-level-order-traversal/
# ============================================================
#
# 【題目說明】
# 給你一棵二元樹，「由上到下、由左到右」逐層回傳每層的值
#
# 【例子】
# 輸入：
#      3
#     / \
#    9  20
#      /  \
#     15   7
#
# 輸出：[[3], [9, 20], [15, 7]]
# 解釋：第1層 [3]，第2層 [9,20]，第3層 [15,7]
#
# 【用日常生活理解】
# 像拍畢業照時，一排一排照：
# 第一排（根）先照，然後第二排，再第三排
# 每排由左到右
#
# 【解題思路：BFS（廣度優先搜尋）用 Queue】
# BFS = 廣度優先，就是「先處理完這層再去下一層」
# 需要用 Queue（佇列）：先進先出（FIFO，First In First Out）
# Queue 就像排隊：先排的人先處理
#
# 步驟：
# 1. 把根節點放進 queue
# 2. 每次把這一層的所有節點都取出來，記錄值
# 3. 同時把這些節點的子節點加入 queue（下一層）
# 4. 直到 queue 空了
#
# 視覺化：
# 初始 queue：[3]
# 處理第1層：取出 3，記錄 [3]；把 9、20 放進去
# queue：[9, 20]
# 處理第2層：取出 9 和 20，記錄 [9,20]；把 15、7 放進去
# queue：[15, 7]
# 處理第3層：取出 15 和 7，記錄 [15,7]；沒有子節點
# queue：[]（空了，結束）
#
# 【模式】：BFS + Queue（層次遍歷類問題）
# 【時間複雜度】：O(n)   → 每個節點訪問一次
# 【空間複雜度】：O(n)   → queue 最多存一層的節點數
# ============================================================

from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def levelOrder(root):
    if not root:
        return []

    result = []        # 最終結果：每層一個 list
    queue = deque([root])  # 用 deque 當 queue（效率比 list 好）

    while queue:
        # 記錄這一層有幾個節點
        level_size = len(queue)
        current_level = []  # 這一層的值

        # 把這一層的所有節點都處理完
        for _ in range(level_size):
            node = queue.popleft()  # 從 queue 前端取出
            current_level.append(node.val)

            # 把子節點加進 queue（下一層）
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        # 把這一層的結果加入最終答案
        result.append(current_level)

    return result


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

    print(levelOrder(root))  # 預期：[[3], [9, 20], [15, 7]]

    # 只有一個節點
    single = TreeNode(1)
    print(levelOrder(single))  # 預期：[[1]]

    # 空樹
    print(levelOrder(None))  # 預期：[]
