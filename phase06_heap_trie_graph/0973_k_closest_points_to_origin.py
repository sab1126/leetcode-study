# ============================================================
# 973. K Closest Points to Origin（最接近原點的 K 個點）｜難度：Medium
# https://leetcode.com/problems/k-closest-points-to-origin/
# ============================================================
#
# 【題目說明】
# 給你一堆座標點 points，回傳「離原點 (0,0) 最近」的 k 個點
# 距離用歐幾里得距離：sqrt(x² + y²)（比較大小不用開根號也行）
#
# 【例子】
# 輸入：points = [[1,3],[-2,2]], k = 1
# 輸出：[[-2,2]]
# 解釋：(-2,2) 距離 = sqrt(4+4)=2.83，(1,3) 距離 = sqrt(1+9)=3.16，較近的是 (-2,2)
#
# 【用日常生活理解】
# 像從一堆包裹裡「挑出最近的 k 個」送貨
# 不需要把所有包裹都排序完，只要維護一個「目前最近的 k 個」名單就好
#
# 【笨方法】：全部排序再取前 k 個 → O(n log n)
#
# 【聰明方法：Max Heap（最大堆）維護「目前最近的 k 個」】
# 用一個大小固定為 k 的 max heap（堆頂是目前 k 個裡「最遠」的）
# - heap 還沒滿 k 個 → 直接放進去
# - heap 滿了 → 新點如果比堆頂（目前最遠）更近，就把堆頂踢掉，換這個點進來
# 因為 Python 的 heapq 只有 min heap，所以存「負的距離」來模擬 max heap
#
# 【解題步驟】
# 1. 對每個點，計算距離平方 dist = x² + y²（不用開根號，比較大小結果一樣）
# 2. 維護一個大小 k 的 heap：
#    - heap 未滿 → push (-dist, point)
#    - heap 已滿 → 如果 dist 比堆頂（最遠的那個）近，pop 堆頂再 push 新的
# 3. 最後 heap 裡剩下的 k 個點就是答案
#
# 【模式】：Heap（維護 Top-K 問題）
# 【時間複雜度】：O(n log k)  → n 個點，每次 heap 操作 O(log k)
# 【空間複雜度】：O(k)   → heap 最多存 k 個點
# ============================================================

import heapq

def kClosest(points, k):
    heap = []  # max heap（用負距離模擬），存 (-dist, point)

    for x, y in points:
        dist = x * x + y * y

        if len(heap) < k:
            heapq.heappush(heap, (-dist, [x, y]))
        elif dist < -heap[0][0]:
            # 比目前最遠的（堆頂）還近 → 踢掉堆頂，換這個點
            heapq.heapreplace(heap, (-dist, [x, y]))

    return [point for _, point in heap]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(kClosest([[1, 3], [-2, 2]], 1))
    # 預期：[[-2, 2]]

    result = kClosest([[3, 3], [5, -1], [-2, 4]], 2)
    print(sorted(result))
    # 預期排序後：[[-2, 4], [3, 3]]
