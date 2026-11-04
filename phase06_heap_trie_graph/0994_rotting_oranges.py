# ============================================================
# 994. Rotting Oranges（腐爛的橘子）｜難度：Medium
# https://leetcode.com/problems/rotting-oranges/
# ============================================================
#
# 【題目說明】
# 格子 grid 裡每格是：0 = 空格，1 = 新鮮橘子，2 = 爛橘子
# 每過 1 分鐘，爛橘子會讓「上下左右」相鄰的新鮮橘子也變爛
# 回傳「所有橘子都爛掉」最少要幾分鐘；如果有橘子永遠不會爛，回傳 -1
#
# 【例子】
# 輸入：[[2,1,1],
#        [1,1,0],
#        [0,1,1]]
# 輸出：4
#
# 輸入：[[2,1,1],
#        [0,1,1],
#        [1,0,1]]
# 輸出：-1（左下角的橘子被空格隔開，永遠不會爛）
#
# 【用日常生活理解】
# 像傳染病擴散：所有感染源「同時」往外傳染，每一輪傳一圈
# 數總共傳了幾輪，最後檢查還有沒有人沒被傳到
#
# 【方法：多起點 BFS，一層 = 一分鐘】
# 跟 542（01 Matrix）同一個套路：
# 1. 所有爛橘子一次放進 queue（它們在第 0 分鐘同時開始傳染）
# 2. 一層一層 BFS，每處理完一層 = 過了 1 分鐘
# 3. 用 fresh 計數新鮮橘子，每爛掉一顆就 -1
# 4. 最後 fresh 還有剩 → -1；否則回傳經過的分鐘數
#
# 【解題步驟】
# 1. 掃格子：2 → 放進 queue；1 → fresh += 1
# 2. 當 queue 有東西且 fresh > 0：
#    - 處理這一層的所有爛橘子，把相鄰的新鮮橘子變 2、放進 queue、fresh -= 1
#    - minutes += 1
# 3. 回傳 minutes if fresh == 0 else -1
#
# 【模式】：Multi-source BFS（多起點、按層計時）
# 【時間複雜度】：O(m × n)  → 每格最多進出 queue 一次
# 【空間複雜度】：O(m × n)  → queue
# ============================================================

from collections import deque

def orangesRotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    while queue and fresh > 0:
        for _ in range(len(queue)):  # 這一層 = 這一分鐘會傳染出去的爛橘子
            r, c = queue.popleft()
            for dr, dc in directions:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1

    return minutes if fresh == 0 else -1


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))  # 預期：4
    print(orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]))  # 預期：-1
    print(orangesRotting([[0, 2]]))                           # 預期：0
