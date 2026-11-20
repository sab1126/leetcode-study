# ============================================================
# 209. Minimum Size Subarray Sum（長度最小的子陣列）｜難度：Medium
# https://leetcode.com/problems/minimum-size-subarray-sum/
# ============================================================
#
# 【題目說明】
# 給一個正整數陣列 nums 和目標值 target，找出「總和 ≥ target」的最短連續子陣列長度；找不到就回傳 0。
#
# 【例子】
# target = 7，nums = [2,3,1,2,4,3] → 2（[4,3]）
# target = 11，nums = [1,1,1,1,1,1,1,1] → 0
#
# 【用日常生活理解】
# 像用一條伸縮繩圈住數字：右端一直往右拉，圈到的總和夠了，就試著把左端往右收，看最短可以收到多短。
#
# 【解題步驟】
# 1. left = 0、window_sum = 0、best = 無限大
# 2. right 往右走，把 nums[right] 加進 window_sum
# 3. 只要 window_sum ≥ target：先更新 best = min(best, 視窗長度)，再把 nums[left] 移出、left 右移
# 4. 全部走完，best 還是無限大就回傳 0，否則回傳 best
#
# 【模式】：Sliding Window（可變長度，找最短）
# 【時間複雜度】：O(n)
# 【空間複雜度】：O(1)
# ============================================================

def minSubArrayLen(target, nums):
    left = 0
    window_sum = 0
    best = float('inf')
    for right in range(len(nums)):
        window_sum += nums[right]
        while window_sum >= target:          # 夠了 → 試著縮短
            best = min(best, right - left + 1)
            window_sum -= nums[left]
            left += 1
    return 0 if best == float('inf') else best


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(minSubArrayLen(7, [2,3,1,2,4,3]))
    # 預期：2

    print(minSubArrayLen(4, [1,4,4]))
    # 預期：1

    print(minSubArrayLen(11, [1,1,1,1,1,1,1,1]))
    # 預期：0
