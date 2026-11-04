# ============================================================
# 57. Insert Interval（插入區間）｜難度：Medium
# https://leetcode.com/problems/insert-interval/
# ============================================================
#
# 【題目說明】
# 給你一串「已經依起點排序、彼此不重疊」的區間 intervals，
# 再給一個新區間 newInterval，把它插進去，
# 如果跟原本的區間重疊就要合併，最後回傳依然排序、不重疊的區間清單
#
# 【例子】
# 輸入：intervals = [[1,3],[6,9]], newInterval = [2,5]
# 輸出：[[1,5],[6,9]]
# 解釋：[2,5] 跟 [1,3] 重疊 → 合併成 [1,5]
#
# 【用日常生活理解】
# 行事曆上已經排好幾個會議，現在要插一個新會議
# 新會議之前結束的會議 → 不受影響，照抄
# 跟新會議時間重疊的 → 全部併成一個大會議
# 新會議之後才開始的 → 不受影響，照抄
#
# 【笨方法】：把新區間丟進去重新排序，再整個跑一次 Merge Intervals → O(n log n)
#
# 【聰明方法：一次掃描，分三段處理】
# 因為原本就排好序了，可以從左到右一次分成三段：
# 1. 完全在新區間「左邊」的（end < newStart）→ 直接放進結果
# 2. 跟新區間「重疊」的（start <= newEnd）→ 不斷擴大新區間：
#    newStart = min(newStart, start)，newEnd = max(newEnd, end)
# 3. 放入擴大後的新區間，剩下的（都在右邊）直接放進結果
#
# 【解題步驟】
# 1. i = 0，先把所有 end < newInterval[0] 的區間放進 result
# 2. 只要 start <= newInterval[1]，就把它併進 newInterval
# 3. 放入 newInterval
# 4. 把剩下的區間全部放進 result
#
# 【模式】：Intervals（區間掃描 + 合併）
# 【時間複雜度】：O(n)  → 每個區間只看一次
# 【空間複雜度】：O(n)  → 結果清單
# ============================================================

def insert(intervals, newInterval):
    result = []
    i, n = 0, len(intervals)
    new_start, new_end = newInterval

    # 第 1 段：完全在新區間左邊（結束得比新區間開始還早）
    while i < n and intervals[i][1] < new_start:
        result.append(intervals[i])
        i += 1

    # 第 2 段：跟新區間重疊 → 合併（新區間越撐越大）
    while i < n and intervals[i][0] <= new_end:
        new_start = min(new_start, intervals[i][0])
        new_end = max(new_end, intervals[i][1])
        i += 1
    result.append([new_start, new_end])

    # 第 3 段：剩下的都在右邊
    while i < n:
        result.append(intervals[i])
        i += 1

    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(insert([[1, 3], [6, 9]], [2, 5]))
    # 預期：[[1, 5], [6, 9]]

    print(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]))
    # 預期：[[1, 2], [3, 10], [12, 16]]

    print(insert([], [5, 7]))
    # 預期：[[5, 7]]
