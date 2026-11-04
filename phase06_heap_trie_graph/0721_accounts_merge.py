# ============================================================
# 721. Accounts Merge（帳戶合併）｜難度：Medium
# https://leetcode.com/problems/accounts-merge/
# ============================================================
#
# 【題目說明】
# accounts 裡每一筆是 [名字, email1, email2, ...]
# 如果兩筆帳戶有「任何一個相同的 email」，就代表是同一個人，要合併
# （名字相同不代表同一個人，一定要有共同 email）
# 回傳合併後的帳戶：[名字, 排序後的所有 email]
#
# 【例子】
# 輸入：[["John","a@m","b@m"],
#        ["John","a@m","c@m"],
#        ["Mary","m@m"],
#        ["John","j@m"]]
# 輸出：[["John","a@m","b@m","c@m"],
#        ["Mary","m@m"],
#        ["John","j@m"]]
# 解釋：前兩筆共用 a@m → 合併；第 4 筆的 John 沒有共同 email → 是另一個人
#
# 【用日常生活理解】
# 把每個 email 當成一個人，同一筆帳戶裡的 email 互相「牽手」
# 牽來牽去，手連在一起的就是同一群（同一個人的所有 email）
#
# 【方法：Union-Find（並查集）】
# Union-Find 專門處理「把東西分群、問兩個東西是不是同一群」：
# - parent[x]：x 的上一層「代表」，一路往上找到的根就是這群的老大
# - find(x)：找 x 的老大（順便把路徑壓縮，讓下次更快）
# - union(a, b)：把 a 那群和 b 那群合成一群
#
# 【解題步驟】
# 1. 對每筆帳戶：把裡面每個 email 都跟「第一個 email」union
#    同時記錄 email → 名字
# 2. 對每個 email 找它的老大，依老大分組
# 3. 每組 email 排序，前面加上名字，就是一個合併後的帳戶
#
# 【模式】：Union-Find（並查集，分群合併）
# 【時間複雜度】：O(N log N)  → N = email 總數，主要是排序；Union-Find 操作近似 O(1)
# 【空間複雜度】：O(N)
# ============================================================

from collections import defaultdict

def accountsMerge(accounts):
    parent = {}

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])  # 路徑壓縮：直接指向老大
        return parent[x]

    def union(a, b):
        parent[find(a)] = find(b)

    email_to_name = {}
    for account in accounts:
        name, first_email = account[0], account[1]
        for email in account[1:]:
            if email not in parent:
                parent[email] = email  # 一開始每個 email 自己就是老大
            email_to_name[email] = name
            union(email, first_email)  # 同一筆帳戶的 email 都牽在一起

    groups = defaultdict(list)  # {老大: [這群所有 email]}
    for email in parent:
        groups[find(email)].append(email)

    return [[email_to_name[root]] + sorted(emails) for root, emails in groups.items()]


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    accounts = [
        ["John", "johnsmith@mail.com", "john_newyork@mail.com"],
        ["John", "johnsmith@mail.com", "john00@mail.com"],
        ["Mary", "mary@mail.com"],
        ["John", "johnnybravo@mail.com"],
    ]
    for acc in sorted(accountsMerge(accounts)):
        print(acc)
    # 預期（順序不拘）：
    # ['John', 'john00@mail.com', 'john_newyork@mail.com', 'johnsmith@mail.com']
    # ['John', 'johnnybravo@mail.com']
    # ['Mary', 'mary@mail.com']
