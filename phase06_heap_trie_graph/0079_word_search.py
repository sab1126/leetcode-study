# ============================================================
# 79. Word Search（單詞搜尋）｜難度：Medium
# https://leetcode.com/problems/word-search/
# ============================================================
#
# 【題目說明】
# 給你一個字母格子 board 和一個單字 word，
# 判斷 word 能不能在格子裡「沿著上下左右相鄰的格子」連續拼出來
# 同一格在同一條路徑上只能用一次
#
# 【例子】
# board = [["A","B","C","E"],
#          ["S","F","C","S"],
#          ["A","D","E","E"]]
# word = "ABCCED" → True（A→B→C→C→E→D）
# word = "SEE"    → True
# word = "ABCB"   → False（B 不能重複使用）
#
# 【用日常生活理解】
# 像玩「字母迷宮」：從某格出發，每一步只能走到上下左右，
# 走錯了就退回上一步換方向（回溯），走過的格子做記號避免繞回來
#
# 【方法：DFS + Backtracking】
# 對每個格子都試著當起點，呼叫 dfs(r, c, i)：
# 「從 (r, c) 開始，能不能拼出 word[i:]」
# - i == len(word) → 全部拼完，成功
# - 出界、字母不對、已經走過 → 失敗
# - 否則：標記這格走過 → 往 4 個方向找 word[i+1:] → 還原標記（回溯）
#
# 【小技巧】：把走過的格子暫時改成 '#'，不用另外開 visited 陣列
#
# 【解題步驟】
# 1. 對每個 (r, c)：如果 dfs(r, c, 0) 為 True → 回傳 True
# 2. dfs 裡：檢查終止條件 → 標記 → 遞迴四個方向 → 還原
# 3. 全部起點都試過 → 回傳 False
#
# 【模式】：DFS on Grid + Backtracking（網格回溯）
# 【時間複雜度】：O(m × n × 3^L)  → L = word 長度；每步最多 3 個新方向（不走回頭路）
# 【空間複雜度】：O(L)            → 遞迴深度
# ============================================================

def exist(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(r, c, i):
        if i == len(word):
            return True  # 每個字母都配對成功
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:
            return False  # 出界 / 字母不對 / 已經走過（'#' 不會等於任何字母）

        temp = board[r][c]
        board[r][c] = '#'  # 標記：這條路徑已經用過這格
        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or
                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
        board[r][c] = temp  # 回溯：還原，讓別條路徑可以用
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    board = [["A", "B", "C", "E"],
             ["S", "F", "C", "S"],
             ["A", "D", "E", "E"]]
    print(exist(board, "ABCCED"))  # 預期：True
    print(exist(board, "SEE"))     # 預期：True
    print(exist(board, "ABCB"))    # 預期：False
