# ============================================================
# 133. Clone Graph（複製圖）｜難度：Medium
# https://leetcode.com/problems/clone-graph/
# ============================================================
#
# 【題目說明】
# 給你一個「無向連通圖」裡的一個節點，回傳這個圖的「深拷貝（完整複製）」
# 每個節點有一個 val 和一串 neighbors（相鄰節點清單）
#
# 【用日常生活理解】
# 像複製一張「人脈關係圖」：每個人要複製成新的一份
# 而且複製後的人脈關係，也要對應到「新複製出來的人」，不能還連到舊的人
#
# 【解題思路：DFS + Hash Map 記錄「舊節點 → 新節點」的對應】
# 難點：圖可能有環（A 認識 B，B 也認識 A），直接遞迴會無窮循環
# 解法：用一個 Hash Map（visited）記錄「已經複製過的節點」
# 如果節點已經複製過，直接回傳「複製版」，不要重新複製一次
#
# 【解題步驟】
# 1. dfs(node)：
#    - node 已經在 visited 裡 → 直接回傳它的複製版（避免無窮遞迴）
#    - 否則：先建立一個新節點（複製 val），馬上存進 visited
#      （這一步要先做，才能處理環：下次遇到同一個節點就能立刻查到）
#    - 對 node 的每個鄰居，遞迴複製，加進新節點的 neighbors
#    - 回傳新節點
#
# 視覺化（1-2-3-1 三角形，1 認識 2 和 3）：
# dfs(1)：建立 clone(1)，存進 visited={1: clone(1)}
#   遞迴複製鄰居 2：dfs(2)：建立 clone(2)，存進 visited
#     遞迴複製鄰居 1：1 已在 visited → 直接回傳 clone(1)（不會無窮遞迴）
#     遞迴複製鄰居 3：dfs(3)：建立 clone(3)...
#   clone(1).neighbors = [clone(2), clone(3)]
#
# 【模式】：DFS + Hash Map（處理有環圖的複製 / 避免重複訪問）
# 【時間複雜度】：O(V+E)  → V=節點數, E=邊數，每個節點與邊訪問一次
# 【空間複雜度】：O(V)    → visited 表 + 遞迴堆疊
# ============================================================

class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []

def cloneGraph(node):
    if not node:
        return None

    visited = {}  # {舊節點: 新節點}

    def dfs(n):
        if n in visited:
            return visited[n]  # 已經複製過，直接回傳複製版，避免無窮遞迴

        clone = Node(n.val)
        visited[n] = clone  # 先登記，才能處理環

        for neighbor in n.neighbors:
            clone.neighbors.append(dfs(neighbor))

        return clone

    return dfs(node)


# ============================================================
# 【輔助函數：把 adjacency list 建成圖，方便測試】
# ============================================================
def build_graph(adj_list):
    if not adj_list:
        return None
    nodes = {i + 1: Node(i + 1) for i in range(len(adj_list))}
    for i, neighbors in enumerate(adj_list):
        nodes[i + 1].neighbors = [nodes[n] for n in neighbors]
    return nodes[1]

def graph_to_adj_list(node):
    if not node:
        return []
    visited = {}
    def dfs(n):
        if n.val in visited:
            return
        visited[n.val] = sorted(nb.val for nb in n.neighbors)
        for nb in n.neighbors:
            dfs(nb)
    dfs(node)
    return [visited[i] for i in sorted(visited)]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    graph = build_graph([[2, 4], [1, 3], [2, 4], [1, 3]])
    cloned = cloneGraph(graph)
    print(graph_to_adj_list(cloned))
    # 預期：[[2, 4], [1, 3], [2, 4], [1, 3]]

    print(cloneGraph(None))  # 預期：None
