# ============================================================
# 981. Time Based Key-Value Store（基於時間的鍵值儲存）｜難度：Medium
# https://leetcode.com/problems/time-based-key-value-store/
# ============================================================
#
# 【題目說明】
# 設計一個 TimeMap，同一個 key 可以在不同時間存不同的 value：
# - set(key, value, timestamp)：在 timestamp 這個時間點存入 value
# - get(key, timestamp)：回傳「timestamp 當下或之前」最後一次存的 value
#   如果沒有 → 回傳 ""
# 題目保證：同一個 key 的 set 呼叫，timestamp 一定是嚴格遞增的
#
# 【例子】
# set("foo", "bar", 1)
# get("foo", 1) → "bar"
# get("foo", 3) → "bar"（3 之前最後一次是時間 1 的 "bar"）
# set("foo", "bar2", 4)
# get("foo", 4) → "bar2"
# get("foo", 5) → "bar2"
#
# 【用日常生活理解】
# 像查「某一天的匯率」：匯率表只記錄有變動的日子，
# 想查 3 號的匯率，就找「3 號當天或之前最近一次的紀錄」
#
# 【笨方法】：get 時從頭到尾掃一遍該 key 的所有紀錄 → O(n)
#
# 【聰明方法：Hash Map + Binary Search】
# - Hash Map：{key: [(timestamp, value), ...]}
# - 因為 timestamp 嚴格遞增，每個 key 的清單「天生就是排序好的」
# - get 時用二分搜尋，找「timestamp <= 目標」的最後一個位置
#
# 【解題步驟】
# 1. set：store[key].append((timestamp, value))
# 2. get：在 store[key] 上二分搜尋
#    - 中間的 timestamp <= 目標 → 這個是候選答案，記下來，再往右找更晚的
#    - 中間的 timestamp > 目標 → 太晚了，往左找
# 3. 回傳最後記下的候選答案（沒有就是 ""）
#
# 【模式】：Binary Search（找最後一個 <= target 的位置）
# 【時間複雜度】：set O(1)，get O(log n)
# 【空間複雜度】：O(n)  → 存所有紀錄
# ============================================================

from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.store = defaultdict(list)  # {key: [(timestamp, value), ...]}

    def set(self, key, value, timestamp):
        self.store[key].append((timestamp, value))

    def get(self, key, timestamp):
        records = self.store[key]
        result = ""
        left, right = 0, len(records) - 1

        while left <= right:
            mid = (left + right) // 2
            if records[mid][0] <= timestamp:
                result = records[mid][1]  # 是候選答案，但可能還有更晚的
                left = mid + 1
            else:
                right = mid - 1  # 太晚了，往左找

        return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    tm = TimeMap()
    tm.set("foo", "bar", 1)
    print(tm.get("foo", 1))  # 預期："bar"
    print(tm.get("foo", 3))  # 預期："bar"
    tm.set("foo", "bar2", 4)
    print(tm.get("foo", 4))  # 預期："bar2"
    print(tm.get("foo", 5))  # 預期："bar2"
    print(repr(tm.get("foo", 0)))  # 預期：''（時間 0 之前沒有任何紀錄）
