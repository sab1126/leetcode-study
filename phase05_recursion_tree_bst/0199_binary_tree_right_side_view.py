# ============================================================
# 199. Binary Tree Right Side View（二元樹的右視圖）｜難度：Medium
# https://leetcode.com/problems/binary-tree-right-side-view/
# ============================================================
#
# 【題目說明】
# 想像你站在二元樹的「右邊」往左看，
# 由上到下回傳你看得到的節點值（每一層最右邊的那個節點）
#
# 【例子】
#        1          ← 看到 1
#       / \
#      2   3        ← 看到 3
#       \   \
#        5   4      ← 看到 4
# 輸出：[1, 3, 4]
#
#        1          ← 看到 1
#       /
#      2            ← 看到 2（右邊沒東西擋住它）
# 輸出：[1, 2]
#
# 【用日常生活理解】
# 一棟大樓每層樓有好幾個房間，從大樓右側往裡看，
# 每層樓只看得到「最靠右的那間」
# 重點：不是一直往右走就好！右邊沒房間時，左邊的房間也會被看到
#
# 【方法：BFS 層序遍歷，取每層最後一個】
# 跟 102（Level Order Traversal）一模一樣，一層一層處理
# 每層處理到「最後一個節點」時，把它記到答案裡
#
# 【解題步驟】
# 1. queue 放入 root
# 2. 每一輪：記下這層有 level_size 個節點
# 3. 依序取出這 level_size 個節點，把它們的左、右子節點加入 queue
# 4. 取到這層最後一個（i == level_size - 1）→ 加入答案
#
# 【模式】：BFS + Queue（層序遍歷）
# 【時間複雜度】：O(n)  → 每個節點進出 queue 一次
# 【空間複雜度】：O(w)  → queue 最多存一層的節點數（w = 最寬那層）
# ============================================================

from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def rightSideView(root):
    if not root:
        return []

    result = []
    queue = deque([root])

    while queue:
        level_size = len(queue)
        for i in range(level_size):
            node = queue.popleft()
            if i == level_size - 1:
                result.append(node.val)  # 這層最後一個 = 從右邊看得到的
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    root1 = TreeNode(1, TreeNode(2, None, TreeNode(5)), TreeNode(3, None, TreeNode(4)))
    print(rightSideView(root1))  # 預期：[1, 3, 4]

    root2 = TreeNode(1, TreeNode(2))
    print(rightSideView(root2))  # 預期：[1, 2]

    print(rightSideView(None))   # 預期：[]
