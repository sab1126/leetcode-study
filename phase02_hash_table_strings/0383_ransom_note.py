# ============================================================
# 383. Ransom Note（勒索信）｜難度：Easy
# https://leetcode.com/problems/ransom-note/
# ============================================================
#
# 【題目說明】
# 給你兩個字串 ransomNote 和 magazine
# 判斷能不能「剪下 magazine 裡的字母」拼湊出 ransomNote
# 每個字母只能用一次（magazine 裡有幾個就只能用幾個）
#
# 【例子】
# 輸入：ransomNote = "aa", magazine = "aab"
# 輸出：True（magazine 有 2 個 a，剛好夠拼 "aa"）
#
# 輸入：ransomNote = "aa", magazine = "ab"
# 輸出：False（magazine 只有 1 個 a，不夠拼 "aa"）
#
# 【用日常生活理解】
# 像剪報紙拼勒索信：雜誌上每個字只能剪一次
# 先數清楚雜誌上「每個字母各有幾個」（庫存）
# 再檢查勒索信要用的字母，庫存夠不夠
#
# 【解題步驟】
# 1. 用 Counter 數 magazine 裡每個字母的數量（庫存表）
# 2. 對 ransomNote 裡的每個字母：
#    - 庫存夠（>0）→ 扣掉一個，繼續
#    - 庫存不夠（<=0 或沒有）→ 直接回傳 False
# 3. 全部字母都扣完還夠 → 回傳 True
#
# 【模式】：Hash Map 計數（庫存比對類問題）
# 【時間複雜度】：O(m+n)  → m=magazine 長度, n=ransomNote 長度
# 【空間複雜度】：O(1)    → 最多 26 個英文字母
# ============================================================

from collections import Counter

def canConstruct(ransomNote, magazine):
    # 庫存表：magazine 裡每個字母有幾個
    supply = Counter(magazine)

    for ch in ransomNote:
        if supply[ch] <= 0:
            # 庫存不夠（沒有這個字或已經用光了）
            return False
        supply[ch] -= 1

    return True


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(canConstruct("a", "b"))       # 預期：False
    print(canConstruct("aa", "ab"))     # 預期：False
    print(canConstruct("aa", "aab"))    # 預期：True
