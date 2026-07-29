# ============================================================
# 208. Implement Trie (Prefix Tree)（實作字典樹）｜難度：Medium
# https://leetcode.com/problems/implement-trie-prefix-tree/
# ============================================================
#
# 【題目說明】
# 實作一個 Trie（前綴樹），支援：
# - insert(word)：插入一個單字
# - search(word)：查詢「完整單字」是否存在
# - startsWith(prefix)：查詢是否有單字以 prefix 開頭
#
# 【用日常生活理解】
# 像字典的分類架構：每一層代表一個字母
# "app", "apple" 這兩個字共用 "app" 這條路徑，只在末端分岔
# 這樣查「有沒有以 app 開頭的字」超快，不用一個一個字比對
#
# 【資料結構：每個節點有「26 個子節點」+ 「是否為單字結尾」標記】
# 用 dict 存子節點（key=字母, value=下一個 TrieNode），比固定陣列更省空間
#
# 【解題步驟】
# insert(word)：
#   從根節點開始，一個字母一個字母往下走
#   沒有對應的子節點就新建一個
#   走到最後一個字母，標記 is_end = True
#
# search(word)：
#   一個字母一個字母往下走，任何一步沒有對應節點 → False
#   走完後，還要檢查 is_end 是不是 True（不然 "apple" 存在時，search("app") 會誤判 True）
#
# startsWith(prefix)：
#   跟 search 幾乎一樣，但不用檢查 is_end（只要路徑存在就算有這個前綴）
#
# 視覺化（insert "app"）：
# root → a → p → p(is_end=True)
#
# 【模式】：Trie（前綴樹，字串前綴查詢的專用資料結構）
# 【時間複雜度】：insert/search/startsWith 皆為 O(m)，m = 單字長度
# 【空間複雜度】：O(total_chars)  → 所有插入單字的字元總數
# ============================================================

class TrieNode:
    def __init__(self):
        self.children = {}   # {字母: TrieNode}
        self.is_end = False  # 這個節點是不是某個單字的結尾


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end

    def startsWith(self, prefix):
        return self._walk(prefix) is not None

    def _walk(self, s):
        # 沿著字母路徑走下去，走不到就回傳 None
        node = self.root
        for ch in s:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node


# ============================================================
# 【自我測試】
# ============================================================
if __name__ == "__main__":
    trie = Trie()
    trie.insert("apple")
    print(trie.search("apple"))     # 預期：True
    print(trie.search("app"))       # 預期：False（app 不是完整插入過的單字）
    print(trie.startsWith("app"))   # 預期：True
    trie.insert("app")
    print(trie.search("app"))       # 預期：True
