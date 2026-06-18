# ============================================================
# 33. Search in Rotated Sorted Array（在旋轉排序陣列中搜尋）｜難度：Medium
# https://leetcode.com/problems/search-in-rotated-sorted-array/
# ============================================================
#
# 【題目說明】
# 給你一個原本排好序的陣列，但它被「旋轉」了某個位置
# 比如 [0,1,2,4,5,6,7] 旋轉後可能變成 [4,5,6,7,0,1,2]
# 找目標值 target，回傳它的 index；找不到回傳 -1
# 必須用 O(log n)
#
# 【例子】
# 輸入：nums = [4,5,6,7,0,1,2]，target = 0
# 輸出：4
#
# 輸入：nums = [4,5,6,7,0,1,2]，target = 3
# 輸出：-1
#
# 【用日常生活理解】
# 想像一本按字母排序的電話本，但從中間撕開，把後半接到前面：
# 原本：[A B C D E F G]
# 旋轉：[E F G A B C D]
# 你要找一個名字，還是要用二元搜尋，但要多判斷一步
#
# 【關鍵觀察：雖然整體不是排好序，但一半一定是有序的！】
# [4, 5, 6, 7, 0, 1, 2]
#  ↑         ↑         ↑
# left      mid       right
# 左半 [4,5,6,7]：有序！（4 ≤ 7）
# 右半 [7,0,1,2]：不有序
#
# 所以我們可以：
# 1. 看 mid 把陣列分成兩半
# 2. 判斷哪半邊是「有序的」
# 3. 確認 target 是否在有序的那半邊
#    - 在 → 往那邊找（縮小範圍）
#    - 不在 → 往另一邊找
#
# 【解題步驟】
# 1. 計算 mid
# 2. 如果 nums[left] <= nums[mid]：左半邊有序
#    - 如果 target 在 [nums[left], nums[mid]] 之間 → right = mid - 1
#    - 否則 → left = mid + 1
# 3. 否則右半邊有序（nums[mid] <= nums[right]）
#    - 如果 target 在 [nums[mid], nums[right]] 之間 → left = mid + 1
#    - 否則 → right = mid - 1
#
# 【模式】：Modified Binary Search（變形二元搜尋）
# 【時間複雜度】：O(log n)
# 【空間複雜度】：O(1)
# ============================================================

def search(nums, target):
    left = 0
    right = len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            return mid  # 剛好找到！

        # 判斷左半邊是否有序
        if nums[left] <= nums[mid]:
            # 左半邊有序 [left...mid]
            if nums[left] <= target < nums[mid]:
                # target 在有序的左半邊裡
                right = mid - 1
            else:
                # target 不在左半邊，去右邊找
                left = mid + 1
        else:
            # 右半邊有序 [mid...right]
            if nums[mid] < target <= nums[right]:
                # target 在有序的右半邊裡
                left = mid + 1
            else:
                # target 不在右半邊，去左邊找
                right = mid - 1

    return -1  # 找不到


# ============================================================
# 【圖解追蹤】nums = [4,5,6,7,0,1,2]，target = 0
# left=0, right=6, mid=3, nums[3]=7
#   左半 [4,5,6,7] 有序（nums[0]=4 <= nums[3]=7）
#   target=0 不在 [4,7) 之間 → 去右邊找，left=4
# left=4, right=6, mid=5, nums[5]=1
#   左半 [0,1] 有序（nums[4]=0 <= nums[5]=1）
#   target=0 在 [0,1) 之間 → 去左邊找，right=4
# left=4, right=4, mid=4, nums[4]=0
#   0 == 0 → 找到！回傳 4
# ============================================================

# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(search([4, 5, 6, 7, 0, 1, 2], 0))   # 預期：4
    print(search([4, 5, 6, 7, 0, 1, 2], 3))   # 預期：-1
    print(search([1], 0))                       # 預期：-1
    print(search([1, 3], 3))                    # 預期：1
