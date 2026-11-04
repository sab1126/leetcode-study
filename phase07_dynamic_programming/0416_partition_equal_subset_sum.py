# ============================================================
# 416. Partition Equal Subset Sum（分割等和子集）｜難度：Medium
# https://leetcode.com/problems/partition-equal-subset-sum/
# ============================================================
#
# 【題目說明】
# 給你一個正整數陣列 nums，判斷能不能把它分成兩組，
# 讓兩組的總和相等
#
# 【例子】
# 輸入：[1,5,11,5] → True（[1,5,5] 和 [11]，都是 11）
# 輸入：[1,2,3,5]  → False（總和 11 是奇數，不可能平分）
#
# 【轉換問題】
# 兩組相等 → 每組都是 total / 2
# 所以問題變成：「能不能從 nums 挑出一些數字，剛好湊到 target = total / 2？」
# total 是奇數 → 直接 False
#
# 【用日常生活理解】
# 一堆不同重量的行李，想平分給兩個人提
# 等於問：能不能挑出幾件行李，剛好是總重量的一半？
# 每件行李只有「拿」或「不拿」兩種選擇 → 0/1 背包問題
#
# 【笨方法】：每個數字選或不選，列舉所有組合 → O(2^n)
#
# 【聰明方法：0/1 背包 DP】
# dp[s] = 「目前看過的數字中，能不能挑出一些湊到 s」
# - dp[0] = True（什麼都不挑就是 0）
# - 每看一個數字 num：dp[s] = dp[s] or dp[s - num]
#   （不拿 num 本來就湊得到，或拿了 num 之後，剩下的 s-num 湊得到）
#
# 【重要：s 要從大到小更新！】
# 如果由小到大，dp[s - num] 可能是「這一輪剛被 num 更新過」的，
# 等於同一個 num 被用了兩次；由大到小就能保證每個數字只用一次
#
# 【解題步驟】
# 1. total 是奇數 → False；target = total // 2
# 2. dp = [True] + [False] * target
# 3. 對每個 num：s 從 target 倒數到 num，dp[s] = dp[s] or dp[s - num]
# 4. 回傳 dp[target]
#
# 【模式】：DP（0/1 背包，一維倒序更新）
# 【時間複雜度】：O(n × target)
# 【空間複雜度】：O(target)
# ============================================================

def canPartition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False  # 奇數不可能平分
    target = total // 2

    dp = [False] * (target + 1)
    dp[0] = True  # 什麼都不挑 → 湊出 0

    for num in nums:
        # 由大到小，確保每個 num 只被用一次
        for s in range(target, num - 1, -1):
            dp[s] = dp[s] or dp[s - num]

    return dp[target]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(canPartition([1, 5, 11, 5]))  # 預期：True
    print(canPartition([1, 2, 3, 5]))   # 預期：False
    print(canPartition([2, 2, 3, 5]))   # 預期：False（總和 12，但湊不出 6）
