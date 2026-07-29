# ============================================================
# 139. Word Break（單字拆分）｜難度：Medium
# https://leetcode.com/problems/word-break/
# ============================================================
#
# 【題目說明】
# 給你字串 s 和一個字典 wordDict
# 判斷 s 能不能「拆成一段一段」，每一段都剛好是字典裡的單字（可以重複使用）
#
# 【例子】
# 輸入：s = "leetcode", wordDict = ["leet","code"]
# 輸出：True
# 解釋："leetcode" 可拆成 "leet" + "code"，兩段都在字典裡
#
# 【用日常生活理解】
# 像玩拼字遊戲：把一長串字母切成好幾段，每段都要是「合法單字」
# 用字典樹（Trie）的概念思考：從某個位置開始，試試看「接下來這幾個字」是不是字典裡的字
#
# 【解題思路：DP（動態規劃）】
# dp[i] = True 代表 s[0:i]（前 i 個字元）可以成功拆分
# dp[0] = True（空字串，天生可拆）
# 對每個 i，往回看每個切點 j：
#   如果 dp[j] 是 True，而且 s[j:i] 剛好是字典裡的單字 → dp[i] = True
#
# 視覺化（s="leetcode", wordDict=["leet","code"]）：
# dp[0]=True（空字串）
# dp[4]：檢查 j=0, s[0:4]="leet" 在字典裡，且 dp[0]=True → dp[4]=True
# dp[8]：檢查 j=4, s[4:8]="code" 在字典裡，且 dp[4]=True → dp[8]=True
# dp[8]（也就是 dp[len(s)]）= True → 可以拆分 ✓
#
# 【模式】：DP（一維動態規劃，字串拆分類問題）
# 【時間複雜度】：O(n²)  → n 是字串長度，雙層迴圈
# 【空間複雜度】：O(n)   → dp 陣列
# ============================================================

def wordBreak(s, wordDict):
    word_set = set(wordDict)  # 轉成 set，查找 O(1)
    n = len(s)

    dp = [False] * (n + 1)
    dp[0] = True  # 空字串可以拆分（基準情況）

    for i in range(1, n + 1):
        for j in range(i):
            # dp[j] 代表 s[0:j] 可拆分，s[j:i] 是否剛好是字典裡的單字
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break  # 只要找到一種拆法就夠了，不用再試其他 j

    return dp[n]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(wordBreak("leetcode", ["leet", "code"]))         # 預期：True
    print(wordBreak("applepenapple", ["apple", "pen"]))     # 預期：True
    print(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]))
    # 預期：False
