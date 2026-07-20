# ============================================================
# 46. Permutations（全排列）｜難度：Medium
# https://leetcode.com/problems/permutations/
# ============================================================
#
# 【題目說明】
# 給你一個沒有重複數字的陣列 nums
# 回傳所有可能的「全排列」（所有排列方式）
#
# 【例子】
# 輸入：nums = [1, 2, 3]
# 輸出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
# 共 6 種（3! = 3×2×1 = 6）
#
# 【用日常生活理解：排座位】
# 3 個人 A、B、C 坐 3 個位子，有幾種坐法？
# 第一個位子：3種選擇（A、B、C 任一個）
# 第二個位子：剩 2 種選擇
# 第三個位子：剩 1 種選擇
# 總共：3 × 2 × 1 = 6 種
#
# 【解題思路：Backtracking（回溯）】
# 每次從「還沒用過的數字」裡選一個加入排列
# 選完後繼續遞迴，最後撤銷選擇（回溯）
#
# 決策樹（nums=[1,2,3]）：
#
#                []
#          /     |     \
#        [1]   [2]   [3]
#        / \   / \   / \
#     [1,2][1,3][2,1][2,3][3,1][3,2]
#      |    |    |    |    |    |
#  [1,2,3][1,3,2][2,1,3][2,3,1][3,1,2][3,2,1]  ← 都是答案！
#
# 【模式】：Backtracking（全排列問題）
# 【時間複雜度】：O(n × n!)  → 共 n! 個排列，每個長度 n
# 【空間複雜度】：O(n)       → 遞迴深度
# ============================================================

def permute(nums):
    result = []

    def backtrack(current, remaining):
        # 如果沒有剩餘數字了，代表找到一個完整的排列
        if not remaining:
            result.append(list(current))
            return

        for i in range(len(remaining)):
            # 選擇：把 remaining[i] 加入目前排列
            current.append(remaining[i])

            # 遞迴：剩下的數字 = remaining 去掉 remaining[i]
            backtrack(current, remaining[:i] + remaining[i+1:])

            # 回溯：撤銷剛才的選擇
            current.pop()

    backtrack([], nums)
    return result


# ============================================================
# 【另一種寫法：用 visited 標記（更直觀）】
# ============================================================
def permute_v2(nums):
    result = []
    used = [False] * len(nums)

    def backtrack(current):
        if len(current) == len(nums):
            result.append(list(current))
            return

        for i in range(len(nums)):
            if used[i]:
                continue  # 這個數字已經用過了，跳過

            # 選擇：使用 nums[i]
            used[i] = True
            current.append(nums[i])

            backtrack(current)

            # 回溯：撤銷選擇
            used[i] = False
            current.pop()

    backtrack([])
    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    result = permute([1, 2, 3])
    print(f"共 {len(result)} 種排列：")
    for p in result:
        print(p)
    # 預期：6種排列

    print("\n只有一個數字：", permute([0]))  # 預期：[[0]]
