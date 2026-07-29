# ============================================================
# 438. Find All Anagrams in a String（字串中的所有字母異位詞）｜難度：Medium
# https://leetcode.com/problems/find-all-anagrams-in-a-string/
# ============================================================
#
# 【題目說明】
# 給你字串 s 和 p，找出 s 中「所有 p 的字母異位詞」的起始 index
# 字母異位詞：字母相同、數量相同，只是排列順序不同（例如 "abc" 和 "bca"）
#
# 【例子】
# 輸入：s = "cbaebabacd", p = "abc"
# 輸出：[0, 6]
# 解釋：s[0:3]="cba" 是 "abc" 的異位詞；s[6:9]="bac" 也是
#
# 【用日常生活理解】
# 想像 p 是一個「配方表」（要用哪些食材、各用幾個）
# 用一個長度固定 = len(p) 的窗口在 s 上滑動
# 每次檢查「窗口裡的食材」跟配方表是否完全一樣
#
# 【解題思路：滑動視窗 + 字母計數】
# 笨方法：每個位置都重新數一次窗口內容 → O(n×m) 太慢
# 聰明方法：窗口滑動時只調整「進來的字母」和「出去的字母」
#
# 步驟：
# 1. 先算 p 的字母計數表（need）
# 2. 建立一個同樣大小的窗口，計數窗口內字母（window）
# 3. 每次窗口往右滑一格：加入新字母、移除最左邊的舊字母
# 4. 比較 window 是否等於 need，相等就記錄起始 index
#
# 【模式】：Sliding Window（固定窗口大小）+ Hash Map 計數
# 【時間複雜度】：O(n)   → 窗口每格最多進出一次
# 【空間複雜度】：O(1)   → 最多 26 個英文字母
# ============================================================

from collections import Counter

def findAnagrams(s, p):
    result = []
    n, m = len(s), len(p)
    if n < m:
        return result

    need = Counter(p)          # 配方表：p 需要哪些字母、各幾個
    window = Counter(s[:m])    # 第一個窗口的字母計數

    if window == need:
        result.append(0)

    for i in range(m, n):
        # 窗口往右滑一格：加入 s[i]，移除最左邊的 s[i-m]
        window[s[i]] += 1
        window[s[i - m]] -= 1
        if window[s[i - m]] == 0:
            del window[s[i - m]]  # 移除數量為 0 的字母，才能跟 need 完全比對

        if window == need:
            result.append(i - m + 1)

    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(findAnagrams("cbaebabacd", "abc"))  # 預期：[0, 6]
    print(findAnagrams("abab", "ab"))          # 預期：[0, 1, 2]
    print(findAnagrams("a", "ab"))             # 預期：[]
