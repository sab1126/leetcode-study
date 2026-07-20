# ============================================================
# 3. Longest Substring Without Repeating Characters
#    （最長不重複字元的子字串）｜難度：Medium
# https://leetcode.com/problems/longest-substring-without-repeating-characters/
# ============================================================
#
# 【題目說明】
# 給你一個字串 s
# 找出「不含重複字元」的最長子字串的長度
#
# 【例子】
# 輸入：s = "abcabcbb"
# 輸出：3
# 解釋："abc" 是最長的不重複字元子字串，長度 3
#
# 輸入：s = "bbbbb"
# 輸出：1
# 解釋：只有 "b"，長度 1
#
# 輸入：s = "pwwkew"
# 輸出：3
# 解釋："wke" 是最長的，長度 3
#
# 【用日常生活理解】
# 想像你在看一串珠子，想找到「顏色都不重複」的最長一段
# "abcabcbb" → 你能找到 "abc" 這三顆不重複的珠子
#
# 【解題思路：滑動視窗（Sliding Window）】
# 滑動視窗就像一個「可以伸縮的框框」在字串上滑動
# - 框框右邊：一直往右擴張（加入新字元）
# - 框框左邊：當出現重複時，往右縮小
#
# 視覺化：
# s = "a b c a b c b b"
#      ↑           ↑
#     left       right
#
# right 碰到 'a' → 'a' 已經在框框裡 → left 移到重複的 'a' 後面
#
# 用一個 hash map 記住每個字元「最後一次出現的位置」
# 當 right 碰到重複字元時，直接跳到重複字元上次出現的位置 + 1
#
# 【模式】：Sliding Window + Hash Map
# 【時間複雜度】：O(n)   → right 只往右走，left 只往右走，每個字元最多訪問兩次
# 【空間複雜度】：O(min(m,n))  → m 是字元集大小（英文 26/ASCII 128）
# ============================================================

def lengthOfLongestSubstring(s):
    # 記錄每個字元「上次出現的位置」
    char_index = {}

    max_length = 0   # 最長不重複子字串的長度
    left = 0         # 視窗的左邊界

    for right in range(len(s)):
        char = s[right]

        # 如果這個字元之前出現過，而且在視窗範圍內（left 的右邊）
        # → 需要把 left 移到重複字元的後一格
        if char in char_index and char_index[char] >= left:
            left = char_index[char] + 1

        # 不管有沒有重複，都更新這個字元的最新位置
        char_index[char] = right

        # 目前視窗大小 = right - left + 1，更新最大值
        max_length = max(max_length, right - left + 1)

    return max_length


# ============================================================
# 【圖解追蹤】s = "abcabcbb"
# ============================================================
# right=0, char='a', 視窗=[a],       長度=1, max=1
# right=1, char='b', 視窗=[a,b],     長度=2, max=2
# right=2, char='c', 視窗=[a,b,c],   長度=3, max=3
# right=3, char='a', 'a'在0→left=1, 視窗=[b,c,a], 長度=3, max=3
# right=4, char='b', 'b'在1→left=2, 視窗=[c,a,b], 長度=3, max=3
# right=5, char='c', 'c'在2→left=3, 視窗=[a,b,c], 長度=3, max=3
# right=6, char='b', 'b'在4→left=5, 視窗=[c,b],   長度=2, max=3
# right=7, char='b', 'b'在6→left=7, 視窗=[b],     長度=1, max=3
# 最終答案：3

# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(lengthOfLongestSubstring("abcabcbb"))  # 預期：3
    print(lengthOfLongestSubstring("bbbbb"))     # 預期：1
    print(lengthOfLongestSubstring("pwwkew"))    # 預期：3
    print(lengthOfLongestSubstring(""))          # 預期：0
