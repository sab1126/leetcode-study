# ============================================================
# 49. Group Anagrams（字母異位詞分組）｜難度：Medium
# https://leetcode.com/problems/group-anagrams/
# ============================================================
#
# 【題目說明】
# 給一串字串，把「字母異位詞」（用一樣的字母、只是順序不同）分在同一組，回傳所有分組，順序不限。
#
# 【例子】
# 輸入：["eat","tea","tan","ate","nat","bat"]
# 輸出：[["eat","tea","ate"],["tan","nat"],["bat"]]
#
# 【用日常生活理解】
# 像分信件：把每個字的字母排好當作「郵遞區號」（"eat" → "aet"），區號一樣的信就丟進同一個信箱。
#
# 【解題步驟】
# 1. 建立 groups = {}，key 是排序後的字串，value 是這一組的原字串清單
# 2. 對每個字串 s，把字母排序得到 key
# 3. 把 s 加進 groups[key]（沒有這個 key 就先建空清單）
# 4. 最後回傳 groups 的所有 value
#
# 【模式】：Hash Map 分組（排序後的字串當 key）
# 【時間複雜度】：O(n × k log k)
# 【空間複雜度】：O(n × k)
# ============================================================

def groupAnagrams(strs):
    groups = {}  # {排序後的字串: [原字串...]}
    for s in strs:
        key = ''.join(sorted(s))   # "eat" → "aet"
        if key not in groups:
            groups[key] = []
        groups[key].append(s)
    return list(groups.values())


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    print(sorted(sorted(g) for g in groupAnagrams(['eat','tea','tan','ate','nat','bat'])))
    # 預期：[['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]

    print(groupAnagrams(['']))
    # 預期：[['']]
