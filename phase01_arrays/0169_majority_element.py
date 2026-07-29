# ============================================================
# 169. Majority Element（多數元素）｜難度：Easy
# https://leetcode.com/problems/majority-element/
# ============================================================
#
# 【題目說明】
# 給你一個陣列 nums，回傳出現次數「超過 n/2」的元素
# 題目保證這樣的元素一定存在（多數元素一定存在）
#
# 【例子】
# 輸入：nums = [2, 2, 1, 1, 1, 2, 2]
# 輸出：2
# 解釋：2 出現 4 次，n=7，4 > 7/2=3.5 ✓
#
# 【用日常生活理解】
# 想像一場拔河比賽：多數方每贏一次「加一分」
# 少數方每贏一次「扣一分」
# 因為多數方人數 > 一半，最後分數一定還是正的（多數方贏）
#
# 【聰明方法：Boyer-Moore 投票法】
# 想像你在算一場「候選人擂台賽」：
# - 遇到跟目前候選人一樣的數字 → count + 1（支持）
# - 遇到不一樣的數字 → count - 1（對抗）
# - count 歸零 → 候選人下台，換下一個數字當候選人
# 因為多數元素出現次數 > n/2，它一定能撐到最後
#
# 【解題步驟】
# 1. candidate = None, count = 0
# 2. 對每個數字：
#    - count == 0 → candidate 換成目前數字
#    - 數字 == candidate → count + 1
#    - 數字 != candidate → count - 1
# 3. 最後 candidate 就是答案
#
# 視覺化（nums = [2,2,1,1,1,2,2]）：
# 2: candidate=2, count=1
# 2: candidate=2, count=2
# 1: candidate=2, count=1
# 1: candidate=2, count=0
# 1: count=0 → candidate=1, count=1
# 2: candidate=1, count=0
# 2: count=0 → candidate=2, count=1
# 結果：candidate=2 ✓
#
# 【模式】：Boyer-Moore Voting（投票淘汰法）
# 【時間複雜度】：O(n)   → 只掃一遍
# 【空間複雜度】：O(1)   → 只用兩個變數
# ============================================================

def majorityElement(nums):
    candidate = None
    count = 0

    for num in nums:
        if count == 0:
            candidate = num
        count += 1 if num == candidate else -1

    return candidate


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(majorityElement([2, 2, 1, 1, 1, 2, 2]))  # 預期：2
    print(majorityElement([3, 2, 3]))               # 預期：3
    print(majorityElement([1]))                     # 預期：1
