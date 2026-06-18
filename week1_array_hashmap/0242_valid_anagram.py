# ============================================================
# 242. Valid Anagram（有效的字母異位詞）｜難度：Easy
# https://leetcode.com/problems/valid-anagram/
# ============================================================
#
# 【題目說明】
# 給兩個字串 s 和 t
# 判斷 t 是不是 s 的「字母異位詞」（Anagram）
# 字母異位詞 = 用一模一樣的字母，只是順序不同
#
# 【例子】
# 輸入：s = "anagram"，t = "nagaram"
# 輸出：True（用的字母完全一樣，只是重排了）
#
# 輸入：s = "rat"，t = "car"
# 輸出：False（字母不一樣）
#
# 【用日常生活理解】
# 就像把「聽力測驗」重新排列可以變成「驗測力聽」
# 中文裡稱為「換字遊戲」或「文字重組」
#
# 英文例子：
# "listen" 和 "silent" 是 anagram（用一樣的字母！）
# "triangle" 和 "integral" 是 anagram
#
# 【解題思路】
# 分別數兩個字串裡每個字母出現幾次
# 如果每個字母的出現次數都一樣 → 是 anagram
#
# 就像數糖果：
# s = "anagram" → a:3, n:1, g:1, r:1, m:1
# t = "nagaram" → a:3, n:1, g:1, r:1, m:1
# 每種顏色的糖果數量一樣 → 是 anagram！
#
# 【模式】：Hash Map（字母計數）
# 【時間複雜度】：O(n)   → n 是字串長度，掃兩遍
# 【空間複雜度】：O(1)   → 英文字母最多 26 種，空間固定
# ============================================================

def isAnagram(s, t):
    # 長度不同一定不是 anagram（快速排除）
    if len(s) != len(t):
        return False

    # 準備兩個「字母計數本」
    count_s = {}
    count_t = {}

    # 數 s 裡每個字母出現幾次
    for char in s:
        # 如果字母還沒記錄過，先設為 0，再加 1
        count_s[char] = count_s.get(char, 0) + 1

    # 數 t 裡每個字母出現幾次
    for char in t:
        count_t[char] = count_t.get(char, 0) + 1

    # 比較兩個計數本是否完全一樣
    return count_s == count_t


# ============================================================
# 【更簡潔的寫法】：用 Python 內建的 Counter
# ============================================================
from collections import Counter

def isAnagram_v2(s, t):
    # Counter 會自動幫你數每個字母出現幾次
    return Counter(s) == Counter(t)


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(isAnagram("anagram", "nagaram"))  # 預期：True
    print(isAnagram("rat", "car"))          # 預期：False
    print(isAnagram("listen", "silent"))    # 預期：True
    print(isAnagram("ab", "a"))             # 預期：False（長度不同）
