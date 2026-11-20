# ============================================================
# 424. Longest Repeating Character Replacement（替換後的最長重複字元）｜難度：Medium
# https://leetcode.com/problems/longest-repeating-character-replacement/
# ============================================================
#
# 【題目說明】
# 給一個只有大寫字母的字串 s 和整數 k，最多可以把 k 個字元改成任意大寫字母。回傳改完後「全部是同一個字母」的最長子字串長度。
#
# 【例子】
# s = "ABAB"，k = 2 → 4（把兩個 A 改成 B）
# s = "AABABBA"，k = 1 → 4（"AABA" 改 1 個 → "AAAA"）
#
# 【用日常生活理解】
# 在一個視窗裡，留下出現最多的那個字母，其他的都要改掉。要改的數量 = 視窗長度 − 最多字母的次數，只要不超過 k，這個視窗就合格。
#
# 【解題步驟】
# 1. count 記錄視窗內每個字母出現幾次，max_freq 記錄視窗內最多的次數
# 2. right 往右走，更新 count 和 max_freq
# 3. 如果 視窗長度 − max_freq > k，要改的太多 → 把 s[left] 移出、left 右移一格
# 4. 每一步更新最長長度 best
# 5. max_freq 不必往回修正：只有它變大時，答案才可能變大
#
# 【模式】：Sliding Window + 計數（最多次的字母）
# 【時間複雜度】：O(n)
# 【空間複雜度】：O(1)（最多 26 個字母）
# ============================================================

def characterReplacement(s, k):
    count = {}
    left = 0
    max_freq = 0   # 視窗內「出現最多的字母」的次數
    best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        max_freq = max(max_freq, count[s[right]])
        # 要改的字元數 = 視窗長度 - max_freq
        if (right - left + 1) - max_freq > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(characterReplacement('ABAB', 2))
    # 預期：4

    print(characterReplacement('AABABBA', 1))
    # 預期：4
