# ============================================================
# 238. Product of Array Except Self（除自身以外陣列的乘積）｜難度：Medium
# https://leetcode.com/problems/product-of-array-except-self/
# ============================================================
#
# 【題目說明】
# 給你一個整數陣列 nums，回傳陣列 answer，
# answer[i] = nums 中「除了 nums[i] 以外」所有數字的乘積
# 限制：不能用除法，而且要 O(n)
#
# 【例子】
# 輸入：nums = [1,2,3,4]
# 輸出：[24,12,8,6]
# 解釋：answer[0] = 2×3×4 = 24，answer[1] = 1×3×4 = 12 ...
#
# 【用日常生活理解】
# 排隊時，每個人想知道「我前面所有人」和「我後面所有人」的資訊
# 先從隊頭往後走一趟，告訴每個人「你前面所有人的乘積」
# 再從隊尾往前走一趟，乘上「你後面所有人的乘積」
# 兩者相乘 = 除了自己以外所有人的乘積
#
# 【笨方法】：對每個 i 都把其他數字乘一遍 → O(n²)
# 【不能用的方法】：全部乘起來再除以 nums[i]（題目禁止除法，而且遇到 0 會出錯）
#
# 【聰明方法：前綴積 × 後綴積】
# answer[i] = (nums[0] × ... × nums[i-1]) × (nums[i+1] × ... × nums[n-1])
#           = 左邊的乘積（prefix） × 右邊的乘積（suffix）
# - 第一趟由左往右：answer[i] 先存 prefix
# - 第二趟由右往左：用一個變數 suffix 累乘，answer[i] *= suffix
#
# 【解題步驟】
# 1. answer 全部初始化為 1
# 2. 由左往右：answer[i] = prefix，然後 prefix *= nums[i]
# 3. 由右往左：answer[i] *= suffix，然後 suffix *= nums[i]
# 4. 回傳 answer
#
# 【模式】：Prefix / Suffix Product（前綴積 + 後綴積）
# 【時間複雜度】：O(n)  → 掃兩趟
# 【空間複雜度】：O(1)  → 除了輸出陣列外只用兩個變數
# ============================================================

def productExceptSelf(nums):
    n = len(nums)
    answer = [1] * n

    # 第一趟：answer[i] = nums[i] 左邊所有數字的乘積
    prefix = 1
    for i in range(n):
        answer[i] = prefix
        prefix *= nums[i]

    # 第二趟：再乘上 nums[i] 右邊所有數字的乘積
    suffix = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= suffix
        suffix *= nums[i]

    return answer


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(productExceptSelf([1, 2, 3, 4]))
    # 預期：[24, 12, 8, 6]

    print(productExceptSelf([-1, 1, 0, -3, 3]))
    # 預期：[0, 0, 9, 0, 0]
