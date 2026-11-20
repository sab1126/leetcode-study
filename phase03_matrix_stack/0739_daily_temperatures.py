# ============================================================
# 739. Daily Temperatures（每日溫度）｜難度：Medium
# https://leetcode.com/problems/daily-temperatures/
# ============================================================
#
# 【題目說明】
# 給每天的溫度 temperatures，對每一天回答：要再等幾天才會遇到更暖的一天？之後都沒有更暖的就填 0。
#
# 【例子】
# 輸入：[73,74,75,71,69,72,76,73]
# 輸出：[1,1,4,2,1,1,0,0]
#
# 【用日常生活理解】
# 像排隊等「比自己暖的一天」：還在等的日子站在堆疊裡。新的一天來了，就把堆疊頂端比它冷的日子一個個請出來，告訴它們「等到了，等了幾天」。
#
# 【解題步驟】
# 1. answer 先全部填 0；stack 存「還在等更暖天氣」的日子 index
# 2. 看到第 i 天：只要今天比 stack 頂端那天暖，就彈出那天 j，answer[j] = i − j
# 3. 把第 i 天放進 stack
# 4. stack 裡的溫度由底到頂一定是遞減的，所以叫單調堆疊
#
# 【模式】：Monotonic Stack（單調遞減堆疊）
# 【時間複雜度】：O(n)
# 【空間複雜度】：O(n)
# ============================================================

def dailyTemperatures(temperatures):
    n = len(temperatures)
    answer = [0] * n
    stack = []  # 存 index，對應的溫度由底到頂遞減
    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j      # 第 j 天等了 i - j 天
        stack.append(i)
    return answer


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(dailyTemperatures([73,74,75,71,69,72,76,73]))
    # 預期：[1, 1, 4, 2, 1, 1, 0, 0]

    print(dailyTemperatures([30,60,90]))
    # 預期：[1, 1, 0]
