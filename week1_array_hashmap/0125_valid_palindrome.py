# ============================================================
# 125. Valid Palindrome（驗證回文串）｜難度：Easy
# https://leetcode.com/problems/valid-palindrome/
# ============================================================
#
# 【題目說明】
# 給你一個字串 s
# 只考慮英文字母和數字，忽略大小寫
# 判斷 s 是不是「回文」（從前讀和從後讀一樣）
#
# 【例子】
# 輸入：s = "A man, a plan, a canal: Panama"
# 輸出：True
# 解釋：只取字母數字 → "amanaplanacanalpanama"，從前後讀都一樣
#
# 輸入：s = "race a car"
# 輸出：False
# 解釋：只取字母數字 → "raceacar"，不是回文
#
# 【用日常生活理解】
# 回文就像「上海自來水來自海上」這種字
# 無論從左讀還是從右讀，都是一樣的
# 英文例子："racecar"、"madam"、"level"
#
# 【解題思路：雙指針（Two Pointers）】
# 放兩個人在字串的兩端，往中間走
# - 左邊那人：從頭往右走
# - 右邊那人：從尾往左走
# - 如果遇到標點符號或空白 → 跳過
# - 比較兩個人所在位置的字元，如果不同 → 不是回文
# - 兩個人相遇或交叉 → 全部比完，是回文！
#
# 視覺化：
# "A man, a plan, a canal: Panama"
#  ↑                             ↑
# 左                             右
# 比 A vs a → 相同（忽略大小寫）→ 繼續
# 比 m vs a → ...
# 標點符號和空白 → 跳過
#
# 【模式】：Two Pointers（雙指針）
# 【時間複雜度】：O(n)   → 每個字元最多看一次
# 【空間複雜度】：O(1)   → 不用額外空間
# ============================================================

def isPalindrome(s):
    # 設定左右兩個指針（像兩個人站在字串兩端）
    left = 0
    right = len(s) - 1

    while left < right:
        # 左指針：跳過不是字母或數字的字元（標點、空白等）
        while left < right and not s[left].isalnum():
            left += 1

        # 右指針：同樣跳過
        while left < right and not s[right].isalnum():
            right -= 1

        # 比較兩端的字元（忽略大小寫）
        if s[left].lower() != s[right].lower():
            return False  # 不一樣 → 不是回文

        # 兩個人都往中間走一步
        left += 1
        right -= 1

    # 全部比完都沒問題 → 是回文
    return True


# ============================================================
# 【另一種寫法】：先清理字串再比較（程式碼更短，但用了額外空間）
# ============================================================
def isPalindrome_v2(s):
    # 只保留字母和數字，並全部轉小寫
    cleaned = [c.lower() for c in s if c.isalnum()]
    # 比較清理後的字串和它的反轉是否相同
    return cleaned == cleaned[::-1]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(isPalindrome("A man, a plan, a canal: Panama"))  # 預期：True
    print(isPalindrome("race a car"))                       # 預期：False
    print(isPalindrome(" "))                                # 預期：True（空字串是回文）
    print(isPalindrome("Was it a car or a cat I saw?"))    # 預期：True
