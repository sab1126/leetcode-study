# ============================================================
# 150. Evaluate Reverse Polish Notation（逆波蘭表達式求值）｜難度：Medium
# https://leetcode.com/problems/evaluate-reverse-polish-notation/
# ============================================================
#
# 【題目說明】
# 給你一個「逆波蘭表示法」（後綴表達式）的 tokens 陣列，計算結果
# 逆波蘭：運算子寫在運算元「後面」，例如 "3 4 +" 代表 3 + 4
#
# 【例子】
# 輸入：tokens = ["2","1","+","3","*"]
# 輸出：9
# 解釋：(2 + 1) * 3 = 9
#
# 【用日常生活理解】
# 逆波蘭表示法不需要括號也不會有優先順序的問題
# 因為運算子出現的當下，前面剛好就是它要用的兩個數字
#
# 【解題思路：用 Stack 暫存數字】
# 1. 一個一個看 token：
#    - 是數字 → 直接 push 進 stack
#    - 是運算子（+ - * /）→ 從 stack 彈出「最上面兩個數字」做運算，
#      再把結果 push 回去
# 2. 全部處理完，stack 裡剩下的唯一數字就是答案
#
# 視覺化（["2","1","+","3","*"]）：
# "2"：push  → stack=[2]
# "1"：push  → stack=[2,1]
# "+"：彈出 1,2 → 2+1=3 → push  → stack=[3]
# "3"：push  → stack=[3,3]
# "*"：彈出 3,3 → 3*3=9 → push  → stack=[9]
# 結果：9 ✓
#
# 【注意】：彈出順序是「先彈出的是右運算元」
# 例如 "-"：先彈出 b，再彈出 a，計算 a - b（不是 b - a）
#
# 【模式】：Stack（後綴表達式求值）
# 【時間複雜度】：O(n)   → 每個 token 處理一次
# 【空間複雜度】：O(n)   → stack 最多存一半的 token 數量
# ============================================================

def evalRPN(tokens):
    stack = []
    operators = {'+', '-', '*', '/'}

    for token in tokens:
        if token in operators:
            # 先彈出的是右運算元 b，後彈出的是左運算元 a
            b = stack.pop()
            a = stack.pop()
            if token == '+':
                stack.append(a + b)
            elif token == '-':
                stack.append(a - b)
            elif token == '*':
                stack.append(a * b)
            else:
                # Python 的 // 對負數會無條件捨去，用 int(a/b) 才是「向零取整」
                stack.append(int(a / b))
        else:
            stack.append(int(token))

    return stack[0]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(evalRPN(["2", "1", "+", "3", "*"]))          # 預期：9
    print(evalRPN(["4", "13", "5", "/", "+"]))          # 預期：6
    print(evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]))
    # 預期：22
