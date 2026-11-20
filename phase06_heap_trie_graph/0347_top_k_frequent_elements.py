# ============================================================
# 347. Top K Frequent Elements（前 K 個高頻元素）｜難度：Medium
# https://leetcode.com/problems/top-k-frequent-elements/
# ============================================================
#
# 【題目說明】
# 給整數陣列 nums 和整數 k，回傳出現次數最多的前 k 個數字，順序不限。
#
# 【例子】
# nums = [1,1,1,2,2,3]，k = 2 → [1, 2]
# nums = [1]，k = 1 → [1]
#
# 【用日常生活理解】
# 像選人氣王：先數每個人得幾票，再準備一個只坐得下 k 人的頒獎台（最小堆）。台上坐滿後，新來的人票數比台上最低的高，就把最低的擠下去。
#
# 【解題步驟】
# 1. 用 Hash Map 數每個數字出現幾次
# 2. 建一個最小堆，存 (次數, 數字)
# 3. 每放進一個，如果堆的大小超過 k，就彈出次數最少的
# 4. 最後堆裡剩下的就是前 k 名
#
# 【模式】：Hash Map 計數 + Heap（Top-K）
# 【時間複雜度】：O(n log k)
# 【空間複雜度】：O(n)
# ============================================================

import heapq

def topKFrequent(nums, k):
    count = {}
    for num in nums:
        count[num] = count.get(num, 0) + 1

    heap = []  # 最小堆：(次數, 數字)，最多留 k 個
    for num, freq in count.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:
            heapq.heappop(heap)   # 踢掉次數最少的
    return [num for freq, num in heap]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(sorted(topKFrequent([1,1,1,2,2,3], 2)))
    # 預期：[1, 2]

    print(topKFrequent([1], 1))
    # 預期：[1]
