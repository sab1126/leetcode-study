# ============================================================
# 17. Letter Combinations of a Phone Number（電話號碼的字母組合）｜難度：Medium
# https://leetcode.com/problems/letter-combinations-of-a-phone-number/
# ============================================================
#
# 【題目說明】
# 給你一串數字字串（2-9），根據電話鍵盤對應的字母
# 回傳所有可能的字母組合
# （2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz）
#
# 【例子】
# 輸入："23"
# 輸出：["ad","ae","af","bd","be","bf","cd","ce","cf"]
# 解釋：2 對應 a/b/c，3 對應 d/e/f，任選一個字母組合
#
# 【用日常生活理解】
# 像點餐：第一道菜選 a/b/c 其中一種，第二道菜選 d/e/f 其中一種
# 每一種第一道菜的選擇，都要搭配每一種第二道菜的選擇
#
# 【解題思路：Backtracking（回溯）逐位決定】
# 1. 把每個數字對應的字母表準備好
# 2. 遞迴：決定第 index 位要選哪個字母
#    - index 走到字串尾端 → 一組組合完成，記錄
#    - 否則：對目前數字對應的每個字母，選一個 → 遞迴決定下一位 → 撤銷選擇
#
# 視覺化（"23"）：
# backtrack(index=0, current="")
#   數字'2' → 字母 "abc"
#   選 'a'：backtrack(1, "a")
#     數字'3' → 字母 "def"
#     選 'd'：backtrack(2, "ad") → index 到底，記錄 "ad"
#     選 'e'：記錄 "ae"
#     選 'f'：記錄 "af"
#   選 'b'：backtrack(1, "b") → 記錄 "bd","be","bf"
#   選 'c'：backtrack(1, "c") → 記錄 "cd","ce","cf"
#
# 【模式】：Backtracking（多層選擇的組合問題）
# 【時間複雜度】：O(4^n × n)  → 最多 4 個字母對應一個數字（7,9 各對應4個）
# 【空間複雜度】：O(n)   → 遞迴深度
# ============================================================

def letterCombinations(digits):
    if not digits:
        return []

    phone = {
        '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
        '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz',
    }

    result = []

    def backtrack(index, current):
        # 已經決定完所有位置的字母 → 一組完整組合
        if index == len(digits):
            result.append(current)
            return

        letters = phone[digits[index]]
        for letter in letters:
            # 選擇 letter，遞迴決定下一位
            backtrack(index + 1, current + letter)
            # 用字串相加不需要手動 pop，current + letter 不會影響外層的 current

    backtrack(0, "")
    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(letterCombinations("23"))
    # 預期：['ad','ae','af','bd','be','bf','cd','ce','cf']

    print(letterCombinations(""))
    # 預期：[]

    print(letterCombinations("2"))
    # 預期：['a','b','c']
