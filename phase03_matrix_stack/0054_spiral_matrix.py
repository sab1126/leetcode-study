# ============================================================
# 54. Spiral Matrix（螺旋矩陣）｜難度：Medium
# https://leetcode.com/problems/spiral-matrix/
# ============================================================
#
# 【題目說明】
# 給你一個 m x n 的矩陣，依照「順時針螺旋」順序回傳所有元素
#
# 【例子】
# 輸入：
# [[1,2,3],
#  [4,5,6],
#  [7,8,9]]
# 輸出：[1,2,3,6,9,8,7,4,5]
#
# 【用日常生活理解】
# 像剝洋蔥一樣，一圈一圈往內剝：
# 先走完最上面一排（左到右）
# 再走完最右邊一排（上到下）
# 再走完最下面一排（右到左，如果還有的話）
# 再走完最左邊一排（下到上，如果還有的話）
# 一圈走完，範圍縮小，重複上面流程
#
# 【解題思路：四個邊界指針】
# 維護 top、bottom、left、right 四個邊界
# 每繞完一圈就把對應邊界往內縮一格
#
# 視覺化（3x3 矩陣）：
# 第一圈：
#   → 上排 (top=0)：1,2,3      → top 變成 1
#   ↓ 右排 (right=2)：6,9      → right 變成 1
#   ← 下排 (bottom=2)：8,7     → bottom 變成 1
#   ↑ 左排 (left=0)：4         → left 變成 1
# 第二圈只剩中間：
#   → 上排 (top=1)：5          → 結束（走完）
#
# 【模式】：Matrix 邊界收縮（模擬）
# 【時間複雜度】：O(m×n)  → 每個元素走訪一次
# 【空間複雜度】：O(1)    → 不算輸出結果，只用幾個邊界變數
# ============================================================

def spiralOrder(matrix):
    if not matrix or not matrix[0]:
        return []

    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        # 上排：左到右
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1

        # 右排：上到下
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1

        # 下排：右到左（要先確認還有這一排）
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1

        # 左排：下到上（要先確認還有這一列）
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1

    return result


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]))
    # 預期：[1,2,3,6,9,8,7,4,5]

    print(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12]]))
    # 預期：[1,2,3,4,8,12,11,10,9,5,6,7]
