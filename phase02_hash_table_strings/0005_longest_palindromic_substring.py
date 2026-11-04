# ============================================================
# 5. Longest Palindromic Substring（最長回文子字串）｜難度：Medium
# https://leetcode.com/problems/longest-palindromic-substring/
# ============================================================
#
# 【題目說明】
# 給你一個字串 s，回傳 s 裡面「最長的回文子字串」
# 回文：正著讀、反著讀都一樣，例如 "aba"、"abba"
# 子字串：必須是連續的
#
# 【例子】
# 輸入：s = "babad"
# 輸出："bab"（"aba" 也是正確答案）
# 輸入：s = "cbbd"
# 輸出："bb"
#
# 【用日常生活理解】
# 回文就像一面鏡子：從「中心」往兩邊看，左右永遠對稱
# 所以與其檢查每個子字串，不如站在每個可能的中心，
# 往左右兩邊同時伸手，只要兩手抓到的字一樣就繼續往外伸
#
# 【笨方法】：列出所有子字串，一個一個檢查是不是回文 → O(n³)
#
# 【聰明方法：中心擴展法（Expand Around Center）】
# 回文的中心有兩種：
# - 奇數長度（"aba"）：中心是一個字元 → expand(i, i)
# - 偶數長度（"abba"）：中心是兩個字元之間 → expand(i, i+1)
# 每個中心往外擴展，直到左右字元不同為止
#
# 【解題步驟】
# 1. 寫一個 expand(left, right)：
#    當 left、right 都在範圍內且 s[left] == s[right] → left -= 1，right += 1
#    回傳擴展完的回文範圍 (left+1, right-1)
# 2. 對每個 i，分別試奇數中心和偶數中心
# 3. 記錄最長的那一段，最後回傳
#
# 【模式】：Expand Around Center（中心擴展法）
# 【時間複雜度】：O(n²)  → 2n 個中心，每個最多擴展 n 次
# 【空間複雜度】：O(1)
# ============================================================

def longestPalindrome(s):
    def expand(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        # 迴圈停下時已經多走一步，回文範圍是 left+1 ~ right-1
        return left + 1, right - 1

    best_start, best_end = 0, 0
    for i in range(len(s)):
        for l, r in (expand(i, i), expand(i, i + 1)):  # 奇數中心、偶數中心
            if r - l > best_end - best_start:
                best_start, best_end = l, r

    return s[best_start:best_end + 1]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(longestPalindrome("babad"))  # 預期："bab"（或 "aba"）
    print(longestPalindrome("cbbd"))   # 預期："bb"
    print(longestPalindrome("a"))      # 預期："a"
