# ============================================================
# 278. First Bad Version（第一個錯誤的版本）｜難度：Easy
# https://leetcode.com/problems/first-bad-version/
# ============================================================
#
# 【題目說明】
# 你有 n 個版本 [1, 2, ..., n]，某個版本開始「壞掉」
# 壞掉之後的所有版本也都是壞的（一旦壞了就不會變好）
# 給你一個 API isBadVersion(version)，找出「第一個壞版本」
# 目標：呼叫 API 的次數要最少
#
# 【例子】
# 輸入：n = 5, bad = 4
# 版本狀態：[good, good, good, bad, bad]
# 輸出：4（第一個壞版本）
#
# 【用日常生活理解】
# 像查字典找一個轉折點：前面都是「好」，從某個點開始全部是「壞」
# 這種「左邊一種狀態、右邊另一種狀態」的排列，很適合用二分搜尋
#
# 【解題思路：Binary Search 找邊界】
# 因為狀態是 [good, good, ..., good, bad, bad, ..., bad]
# 每次檢查中間版本 mid：
# - isBadVersion(mid) 是 True → 答案在 mid 或更左邊，right = mid
# - isBadVersion(mid) 是 False → 答案在 mid 右邊，left = mid + 1
# 直到 left == right，那就是第一個壞版本
#
# 視覺化（n=5, bad=4）：
# left=1, right=5
# mid=3：good → left=4
# left=4, right=5
# mid=4：bad → right=4
# left=4, right=4 → 相等，停止，答案=4 ✓
#
# 【模式】：Binary Search（找邊界類問題）
# 【時間複雜度】：O(log n)  → 每次搜尋範圍減半
# 【空間複雜度】：O(1)
# ============================================================

# 模擬 LeetCode 提供的 API（實際題目中這是外部給定的函數）
def make_is_bad_version(bad_version):
    def isBadVersion(version):
        return version >= bad_version
    return isBadVersion


def firstBadVersion(n, isBadVersion):
    left, right = 1, n

    while left < right:
        mid = left + (right - left) // 2  # 避免 (left+right) 溢位
        if isBadVersion(mid):
            # mid 是壞的，答案是 mid 或更左邊，right 縮到 mid
            right = mid
        else:
            # mid 是好的，答案在右邊，left 縮到 mid+1
            left = mid + 1

    return left


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(firstBadVersion(5, make_is_bad_version(4)))    # 預期：4
    print(firstBadVersion(1, make_is_bad_version(1)))    # 預期：1
    print(firstBadVersion(10, make_is_bad_version(1)))   # 預期：1
