# ============================================================
# 207. Course Schedule（課程安排）｜難度：Medium
# https://leetcode.com/problems/course-schedule/
# ============================================================
#
# 【題目說明】
# 你需要修 numCourses 門課，編號 0 到 numCourses-1
# prerequisites[i] = [a, b] 代表修課 a 之前必須先修 b
# 問你能不能修完所有的課？（有沒有可能陷入無限循環）
#
# 【例子】
# 輸入：numCourses = 2, prerequisites = [[1,0]]
# 輸出：True（先修課 0，再修課 1，可以修完）
#
# 輸入：numCourses = 2, prerequisites = [[1,0],[0,1]]
# 輸出：False（修 1 要先修 0，修 0 要先修 1 → 死鎖！）
#
# 【用日常生活理解】
# 選課系統：數學要在物理之前修，物理要在力學之前修...
# 如果出現「A 要先修 B，B 要先修 C，C 要先修 A」這種循環
# → 無法修完，因為誰都不能先開始！
#
# 這本質上是：「有向圖中是否有環？」
# 課程 = 節點，先修關係 = 有方向的邊（directed edge）
# 有環 → 無法完成，回傳 False
# 無環 → 可以完成，回傳 True
#
# 【解題思路：DFS 偵測環】
# 用三種狀態來追蹤每個節點：
# 0 = 還沒訪問過（白色）
# 1 = 正在訪問（灰色）→ 在目前的 DFS 路徑上
# 2 = 訪問完成（黑色）→ 確認沒有環
#
# 如果 DFS 時遇到「正在訪問中」的節點（狀態 1）
# → 繞圈了！有環！
#
# 【模式】：Graph Cycle Detection（有向圖環偵測）
# 【時間複雜度】：O(V+E)  → V=節點數（課程），E=邊數（先修關係）
# 【空間複雜度】：O(V+E)  → 儲存圖和狀態
# ============================================================

def canFinish(numCourses, prerequisites):
    # 建立鄰接表（每門課的先修課清單）
    # adj[course] = [必須先修的課1, 必須先修的課2, ...]
    adj = [[] for _ in range(numCourses)]
    for course, prereq in prerequisites:
        adj[course].append(prereq)

    # 0=未訪問，1=訪問中（在當前路徑上），2=訪問完成（確定無環）
    state = [0] * numCourses

    def has_cycle(course):
        if state[course] == 1:
            return True   # 遇到「正在訪問」的節點 → 有環！
        if state[course] == 2:
            return False  # 已確認沒問題，不用重複檢查

        # 標記為「正在訪問」
        state[course] = 1

        # 訪問所有先修課
        for prereq in adj[course]:
            if has_cycle(prereq):
                return True  # 發現環，往上傳

        # 訪問完成，標記為「完成」
        state[course] = 2
        return False

    # 對每一門課都進行 DFS 檢查
    for course in range(numCourses):
        if has_cycle(course):
            return False  # 有環，無法完成

    return True  # 所有課程都沒有環，可以完成


# ============================================================
# 【視覺化範例】
# numCourses=4, prerequisites=[[1,0],[2,1],[3,2]]
# 圖：0 → 1 → 2 → 3（無環，可完成）
#
# numCourses=2, prerequisites=[[0,1],[1,0]]
# 圖：0 ⇄ 1（有環，無法完成）
# ============================================================

# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(canFinish(2, [[1, 0]]))                        # 預期：True
    print(canFinish(2, [[1, 0], [0, 1]]))                # 預期：False
    print(canFinish(5, [[0,1],[0,2],[1,3],[1,4],[3,4]])) # 預期：True
    print(canFinish(3, [[0,1],[1,2],[2,0]]))             # 預期：False（0→1→2→0 循環）
