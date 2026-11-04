# ============================================================
# 105. Construct Binary Tree from Preorder and Inorder Traversal
#      （從前序與中序遍歷建構二元樹）｜難度：Medium
# https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
# ============================================================
#
# 【題目說明】
# 給你同一棵二元樹的前序遍歷 preorder 和中序遍歷 inorder（節點值都不重複），
# 把原本的樹建回來
#
# 【例子】
# preorder = [3,9,20,15,7]
# inorder  = [9,3,15,20,7]
# 建出來：      3
#             /  \
#            9   20
#               /  \
#              15   7
#
# 【先複習兩種遍歷】
# - 前序（preorder）：根 → 左子樹 → 右子樹 → 第一個一定是「根」
# - 中序（inorder）：左子樹 → 根 → 右子樹 → 根的左邊全是左子樹、右邊全是右子樹
#
# 【用日常生活理解】
# 前序告訴你「誰是老大」，中序告訴你「老大左邊有哪些人、右邊有哪些人」
# 知道左邊有幾個人，就能從前序裡切出左子樹那一段，再對左右兩邊重複同樣的事
#
# 【聰明方法：遞迴切割 + Hash Map 加速找根】
# 1. preorder 依序取出的值，就是「目前這棵子樹的根」
# 2. 在 inorder 找到根的位置 mid：
#    inorder[左界 : mid] 是左子樹，inorder[mid+1 : 右界] 是右子樹
# 3. 先遞迴建左子樹、再建右子樹（順序要跟前序一致：根 → 左 → 右）
# 每次在 inorder 找根如果用 .index() 是 O(n)，
# 事先建 {值: inorder 位置} 的 Hash Map 就變 O(1)
#
# 【解題步驟】
# 1. 建 index_map = {值: 在 inorder 的位置}
# 2. 用一個指標 pre_idx 記錄 preorder 讀到哪
# 3. build(left, right)：代表用 inorder[left..right] 這段建樹
#    - left > right → 空樹，回傳 None
#    - root_val = preorder[pre_idx]，pre_idx += 1
#    - mid = index_map[root_val]
#    - root.left = build(left, mid - 1)，root.right = build(mid + 1, right)
#
# 【模式】：DFS 遞迴（分治）+ Hash Map
# 【時間複雜度】：O(n)  → 每個節點建一次，找根 O(1)
# 【空間複雜度】：O(n)  → Hash Map + 遞迴深度
# ============================================================

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def buildTree(preorder, inorder):
    index_map = {val: i for i, val in enumerate(inorder)}
    pre_idx = 0

    def build(left, right):
        nonlocal pre_idx
        if left > right:
            return None

        root_val = preorder[pre_idx]  # 前序依序取出的就是目前子樹的根
        pre_idx += 1
        root = TreeNode(root_val)

        mid = index_map[root_val]
        root.left = build(left, mid - 1)    # 先建左子樹（前序是 根→左→右）
        root.right = build(mid + 1, right)
        return root

    return build(0, len(inorder) - 1)


# ============================================================
# 【輔助函數：用層序把樹印成清單，方便測試】
# ============================================================
def tree_to_list(root):
    from collections import deque
    result, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        if node:
            result.append(node.val)
            queue.append(node.left)
            queue.append(node.right)
        else:
            result.append(None)
    while result and result[-1] is None:
        result.pop()
    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(tree_to_list(buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])))
    # 預期：[3, 9, 20, None, None, 15, 7]

    print(tree_to_list(buildTree([-1], [-1])))
    # 預期：[-1]
