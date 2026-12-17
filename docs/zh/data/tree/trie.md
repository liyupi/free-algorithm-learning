# 字典树（Trie / 前缀树） (Trie (Prefix Tree))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字典树（Trie / 前缀树）（Trie (Prefix Tree)），按字符逐层分叉共享公共前缀，O(L) 完成搜索框自动补全、拼写检查与敏感词过滤。它的典型操作复杂度为访问 O(L)、查找 O(L)、插入 O(L)、删除 O(L)，空间复杂度为 O(N·Σ)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(L)` | `O(N·Σ)` | `O(L)` |

## 搜索框的秒级联想

鱼皮在给编程导航做站内搜索框时，想加一个丝滑的自动补全功能。用户在框里刚敲下 `py` 两个字母，下面立刻要弹出 `python`、`pytorch`、`pydantic` 这些候选词。

要是把 10 万个技术热词塞进数组里，用户每敲一个字母就把 10 万个词从头到尾遍历一遍比对前缀，服务器早晚被拖垮。那换成哈希表行不行？哈希表只能判断「完整单词存不存在」，你拿一个残缺的前缀 `py` 去算哈希值，哈希表压根儿不认账。

**字典树专门治这种前缀匹配难题，它换了个角度，不按完整单词存，按一个个字母搭积木。**

## 公共前缀只存一份

字典树英文叫 Trie，也叫前缀树。你可以把它想象成一棵多层分叉的大树，根节点本身不存字母，从根节点往下延伸的每一条边代表一个字符。

所有开头相同的单词，在树里会自动共享前面的路径，直到字母开始分道扬镳的地方才分叉。另外每个节点身上都要挂一个小开关 `isEnd`，专门标记「走到这里是不是一个完整收录的单词」。

为什么非要加这个开关呢？比如词库里只存了 `apple`，没有存 `app`。顺着路径走到第二个 `p` 时节点确实存在，但只有看到 `isEnd` 为假，程序才知道 `app` 只是个前缀，并不算一个已录入的完整单词。

## 跟着手算建一棵树

咱们把 `cat`、`car`、`dog` 三个词依次插进一棵空字典树，看看结构怎么长出来。

1. 插入 `cat`。从空根出发，依次新建 `c -> a -> t` 三个节点，并在最后的 `t` 节点上把 `isEnd` 设为真。
2. 插入 `car`。从根出发发现 `c` 已经有了，直接复用；往下看 `a` 也有了，继续复用；接着发现 `a` 下面没有 `r`，就在 `a` 下面新开一条分支挂上 `r`，把 `r` 的 `isEnd` 设为真。
3. 插入 `dog`。根下面没有 `d`，另起炉灶建出 `d -> o -> g`，在 `g` 上打好结束标记。

现在用户敲下前缀 `ca`，程序只需要从根走 `c` 再走 `a`，两步定位到 `a` 节点，再把 `a` 下面的子树收集一遍，瞬间吐出 `cat` 和 `car`。

算一下速度就知道多夸张了。查找一个长度为 `L` 的单词或前缀，耗时严格只有 `O(L)`，跟你的词库里一共存了 100 个词还是 1000 万个词毫无关系！

## 用在哪和怎么避坑

搜索引擎下拉联想、手机输入法拼音候选、聊天软件里的敏感词过滤机（配合 AC 自动机）、以及核心路由器里的 IP 最长前缀匹配，背后全是字典树的天下。

写字典树最容易踩的内存坑是盲目开定长数组。刷英文题每个节点开 26 格数组还行，换成大小写、符号甚至几万汉字，内存会瞬间爆表。

工程里通常把子节点换成哈希表按需申请，或者把没有分叉的单链路径压缩成压缩字典树（Radix Tree），Redis 内部就靠它省下了海量空间。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class TrieNode:
    def __init__(self):
        # 子节点，使用字典实现
        self.children = {}
        # 标记该节点是否为某个单词的结尾
        self.is_end_of_word = False

class Trie:
    def __init__(self):
        """初始化Trie树"""
        self.root = TrieNode()
    
    def insert(self, word):
        """向Trie树中插入单词"""
        current = self.root
        
        for ch in word:
            # 如果当前字符的节点不存在，创建一个新节点
            if ch not in current.children:
                current.children[ch] = TrieNode()
            
            # 移动到下一个节点
            current = current.children[ch]
        
        # 标记单词结束
        current.is_end_of_word = True
    
    def search(self, word):
        """查找Trie树中是否存在完整单词"""
        node = self._search_prefix(word)
        
        # 节点存在且是单词结尾
        return node is not None and node.is_end_of_word
    
    def starts_with(self, prefix):
        """查找Trie树中是否存在指定前缀"""
        # 只需要节点存在即可
        return self._search_prefix(prefix) is not None
    
    def _search_prefix(self, prefix):
        """查找前缀对应的节点"""
        current = self.root
        
        for ch in prefix:
            # 如果当前字符的节点不存在，返回None
            if ch not in current.children:
                return None
            
            current = current.children[ch]
        
        return current
    
    def delete(self, word):
        """从Trie树中删除单词"""
        self._delete(self.root, word, 0)
    
    def _delete(self, current, word, index):
        # 已经处理完所有字符
        if index == len(word):
            # 如果不是单词结尾，单词不存在
            if not current.is_end_of_word:
                return False
            
            # 取消标记单词结尾
            current.is_end_of_word = False
            
            # 如果节点没有子节点，可以删除
            return self._has_no_children(current)
        
        ch = word[index]
        
        # 如果字符对应的节点不存在，单词不存在
        if ch not in current.children:
            return False
        
        child = current.children[ch]
        
        # 递归删除子节点
        should_delete_child = self._delete(child, word, index + 1)
        
        # 如果子节点应该被删除
        if should_delete_child:
            del current.children[ch]
            
            # 如果当前节点不是单词结尾且没有其他子节点，则它也可以被删除
            return not current.is_end_of_word and self._has_no_children(current)
        
        return False
    
    def _has_no_children(self, node):
        """检查节点是否没有子节点"""
        return len(node.children) == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Trie树节点类
class TrieNode {
  constructor() {
    this.children = {}; // 子节点映射，键为字符，值为子节点
    this.isEndOfWord = false; // 标记是否是单词的结尾
  }
}

// Trie树类实现
class Trie {
  constructor() {
    this.root = new TrieNode(); // 初始化根节点
  }

  // 插入单词到Trie树
  insert(word) {
    let current = this.root;
    let path = "";
    
    console.log(`开始插入单词: "${word}"`);
    
    // 逐个字符遍历并创建或更新节点
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      path += char;
      
      // 如果字符对应的节点不存在，创建新节点
      if (!current.children[char]) {
        console.log(`  创建字符 '${char}' 的新节点`); // 红色节点
        current.children[char] = new TrieNode();
      } else {
        console.log(`  字符 '${char}' 的节点已存在，继续遍历`); // 亮蓝色节点
      }
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 标记当前节点为单词结束
    current.isEndOfWord = true;
    console.log(`  标记单词 "${word}" 的结束节点`); // 绿色节点
    console.log(`完成插入单词 "${word}"`);
  }

  // 在Trie树中查找单词
  search(word) {
    let current = this.root;
    let path = "";
    
    console.log(`开始搜索单词: "${word}"`);
    
    // 逐个字符遍历
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      path += char;
      
      // 如果字符对应的节点不存在，单词不在树中
      if (!current.children[char]) {
        console.log(`  字符 '${char}' 的节点不存在，搜索失败`);
        return false;
      }
      
      console.log(`  找到字符 '${char}' 的节点，继续搜索`); // 橙色节点
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 检查是否到达单词末尾（节点标记为单词结束）
    const found = current.isEndOfWord;
    console.log(`  检查 "${word}" 是否是完整单词: ${found ? "是" : "否"}`);
    console.log(`${found ? "成功找到" : "未找到"}单词 "${word}"${!found ? "（路径存在但未标记为单词结束）" : ""}`);
    
    return found;
  }

  // 检查前缀是否存在
  startsWith(prefix) {
    let current = this.root;
    let path = "";
    
    console.log(`开始检查前缀: "${prefix}"`);
    
    // 逐个字符遍历
    for (let i = 0; i < prefix.length; i++) {
      const char = prefix[i];
      path += char;
      
      // 如果字符对应的节点不存在，前缀不在树中
      if (!current.children[char]) {
        console.log(`  字符 '${char}' 的节点不存在，前缀不存在`);
        return false;
      }
      
      console.log(`  找到字符 '${char}' 的节点，继续检查`); // 亮蓝色节点
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 所有字符都找到，前缀存在
    console.log(`  前缀 "${prefix}" 存在`);
    return true;
  }
  
  // 获取所有以特定前缀开始的单词
  getWordsWithPrefix(prefix) {
    const result = [];
    let current = this.root;
    
    // 先找到前缀的最后一个节点
    for (let i = 0; i < prefix.length; i++) {
      const char = prefix[i];
      if (!current.children[char]) {
        return result; // 前缀不存在
      }
      current = current.children[char];
    }
    
    // 使用DFS收集所有单词
    this._collectWords(current, prefix, result);
    return result;
  }
  
  // 辅助方法：从特定节点开始，收集所有单词
  _collectWords(node, prefix, result) {
    // 如果当前节点是单词结尾，添加到结果
    if (node.isEndOfWord) {
      result.push(prefix);
    }
    
    // 继续递归所有子节点
    for (const char in node.children) {
      this._collectWords(node.children[char], prefix + char, result);
    }
  }
}

// 使用示例
const trie = new Trie();

// 插入单词
console.log("===== 插入单词 =====");
trie.insert("apple");
trie.insert("application");
trie.insert("banana");

// 查找单词
console.log("\n===== 查找单词 =====");
console.log("search('apple'):", trie.search("apple")); // 输出: true
console.log("search('app'):", trie.search("app"));     // 输出: false (app不是完整单词)
console.log("search('orange'):", trie.search("orange")); // 输出: false

// 前缀查找
console.log("\n===== 前缀查找 =====");
console.log("startsWith('app'):", trie.startsWith("app")); // 输出: true
console.log("startsWith('ban'):", trie.startsWith("ban")); // 输出: true
console.log("startsWith('ora'):", trie.startsWith("ora")); // 输出: false

// 获取所有以特定前缀开始的单词
console.log("\n===== 获取前缀单词 =====");
const wordsWithApp = trie.getWordsWithPrefix("app");
console.log("getWordsWithPrefix('app'):", wordsWithApp); // 输出: ["apple", "application"]
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Trie (Prefix Tree)
// Trie树节点类
class TrieNode {
  constructor() {
    this.children = {}; // 子节点映射，键为字符，值为子节点
    this.isEndOfWord = false; // 标记是否是单词的结尾
  }
}

// Trie树类实现
class Trie {
  constructor() {
    this.root = new TrieNode(); // 初始化根节点
  }

  // 插入单词到Trie树
  insert(word) {
    let current = this.root;
    let path = "";
    
    console.log(`开始插入单词: "${word}"`);
    
    // 逐个字符遍历并创建或更新节点
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      path += char;
      
      // 如果字符对应的节点不存在，创建新节点
      if (!current.children[char]) {
        console.log(`  创建字符 '${char}' 的新节点`); // 红色节点
        current.children[char] = new TrieNode();
      } else {
        console.log(`  字符 '${char}' 的节点已存在，继续遍历`); // 亮蓝色节点
      }
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 标记当前节点为单词结束
    current.isEndOfWord = true;
    console.log(`  标记单词 "${word}" 的结束节点`); // 绿色节点
    console.log(`完成插入单词 "${word}"`);
  }

  // 在Trie树中查找单词
  search(word) {
    let current = this.root;
    let path = "";
    
    console.log(`开始搜索单词: "${word}"`);
    
    // 逐个字符遍历
    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      path += char;
      
      // 如果字符对应的节点不存在，单词不在树中
      if (!current.children[char]) {
        console.log(`  字符 '${char}' 的节点不存在，搜索失败`);
        return false;
      }
      
      console.log(`  找到字符 '${char}' 的节点，继续搜索`); // 橙色节点
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 检查是否到达单词末尾（节点标记为单词结束）
    const found = current.isEndOfWord;
    console.log(`  检查 "${word}" 是否是完整单词: ${found ? "是" : "否"}`);
    console.log(`${found ? "成功找到" : "未找到"}单词 "${word}"${!found ? "（路径存在但未标记为单词结束）" : ""}`);
    
    return found;
  }

  // 检查前缀是否存在
  startsWith(prefix) {
    let current = this.root;
    let path = "";
    
    console.log(`开始检查前缀: "${prefix}"`);
    
    // 逐个字符遍历
    for (let i = 0; i < prefix.length; i++) {
      const char = prefix[i];
      path += char;
      
      // 如果字符对应的节点不存在，前缀不在树中
      if (!current.children[char]) {
        console.log(`  字符 '${char}' 的节点不存在，前缀不存在`);
        return false;
      }
      
      console.log(`  找到字符 '${char}' 的节点，继续检查`); // 亮蓝色节点
      
      // 移动到子节点
      current = current.children[char];
    }
    
    // 所有字符都找到，前缀存在
    console.log(`  前缀 "${prefix}" 存在`);
    return true;
  }
  
  // 获取所有以特定前缀开始的单词
  getWordsWithPrefix(prefix) {
    const result = [];
    let current = this.root;
    
    // 先找到前缀的最后一个节点
    for (let i = 0; i < prefix.length; i++) {
      const char = prefix[i];
      if (!current.children[char]) {
        return result; // 前缀不存在
      }
      current = current.children[char];
    }
    
    // 使用DFS收集所有单词
    this._collectWords(current, prefix, result);
    return result;
  }
  
  // 辅助方法：从特定节点开始，收集所有单词
  _collectWords(node, prefix, result) {
    // 如果当前节点是单词结尾，添加到结果
    if (node.isEndOfWord) {
      result.push(prefix);
    }
    
    // 继续递归所有子节点
    for (const char in node.children) {
      this._collectWords(node.children[char], prefix + char, result);
    }
  }
}

// 使用示例
const trie = new Trie();

// 插入单词
console.log("===== 插入单词 =====");
trie.insert("apple");
trie.insert("application");
trie.insert("banana");

// 查找单词
console.log("\n===== 查找单词 =====");
console.log("search('apple'):", trie.search("apple")); // 输出: true
console.log("search('app'):", trie.search("app"));     // 输出: false (app不是完整单词)
console.log("search('orange'):", trie.search("orange")); // 输出: false

// 前缀查找
console.log("\n===== 前缀查找 =====");
console.log("startsWith('app'):", trie.startsWith("app")); // 输出: true
console.log("startsWith('ban'):", trie.startsWith("ban")); // 输出: true
console.log("startsWith('ora'):", trie.startsWith("ora")); // 输出: false

// 获取所有以特定前缀开始的单词
console.log("\n===== 获取前缀单词 =====");
const wordsWithApp = trie.getWordsWithPrefix("app");
console.log("getWordsWithPrefix('app'):", wordsWithApp); // 输出: ["apple", "application"]
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Trie {
    private TrieNode root;

    // Trie树的节点结构
    class TrieNode {
        // 子节点，使用数组实现（假设只包含小写字母a-z）
        private TrieNode[] children;
        // 标记该节点是否为某个单词的结尾
        private boolean isEndOfWord;

        public TrieNode() {
            children = new TrieNode[26]; // 26个英文字母
            isEndOfWord = false;
        }
    }

    /** 初始化Trie树 */
    public Trie() {
        root = new TrieNode();
    }
    
    /** 向Trie树中插入单词 */
    public void insert(String word) {
        TrieNode current = root;
        
        for (int i = 0; i < word.length(); i++) {
            char ch = word.charAt(i);
            int index = ch - 'a'; // 将字符转换为索引
            
            // 如果当前字符的节点不存在，创建一个新节点
            if (current.children[index] == null) {
                current.children[index] = new TrieNode();
            }
            
            // 移动到下一个节点
            current = current.children[index];
        }
        
        // 标记单词结束
        current.isEndOfWord = true;
    }
    
    /** 查找Trie树中是否存在完整单词 */
    public boolean search(String word) {
        TrieNode node = searchPrefix(word);
        
        // 节点存在且是单词结尾
        return node != null && node.isEndOfWord;
    }
    
    /** 查找Trie树中是否存在指定前缀 */
    public boolean startsWith(String prefix) {
        // 只需要节点存在即可
        return searchPrefix(prefix) != null;
    }
    
    /** 查找前缀对应的节点 */
    private TrieNode searchPrefix(String prefix) {
        TrieNode current = root;
        
        for (int i = 0; i < prefix.length(); i++) {
            char ch = prefix.charAt(i);
            int index = ch - 'a';
            
            // 如果当前字符的节点不存在，返回null
            if (current.children[index] == null) {
                return null;
            }
            
            current = current.children[index];
        }
        
        return current;
    }
    
    /** 从Trie树中删除单词（较复杂的操作） */
    public void delete(String word) {
        delete(root, word, 0);
    }
    
    private boolean delete(TrieNode current, String word, int index) {
        // 已经处理完所有字符
        if (index == word.length()) {
            // 如果不是单词结尾，单词不存在
            if (!current.isEndOfWord) {
                return false;
            }
            
            // 取消标记单词结尾
            current.isEndOfWord = false;
            
            // 如果节点没有子节点，可以删除
            return hasNoChildren(current);
        }
        
        char ch = word.charAt(index);
        int childIndex = ch - 'a';
        TrieNode child = current.children[childIndex];
        
        // 如果字符对应的节点不存在，单词不存在
        if (child == null) {
            return false;
        }
        
        // 递归删除子节点
        boolean shouldDeleteChild = delete(child, word, index + 1);
        
        // 如果子节点应该被删除
        if (shouldDeleteChild) {
            current.children[childIndex] = null;
            
            // 如果当前节点不是单词结尾且没有其他子节点，则它也可以被删除
            return !current.isEndOfWord && hasNoChildren(current);
        }
        
        return false;
    }
    
    private boolean hasNoChildren(TrieNode node) {
        for (TrieNode child : node.children) {
            if (child != null) {
                return false;
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_map>

class Trie {
private:
    // Trie树的节点结构
    struct TrieNode {
        // 子节点，使用unordered_map实现
        std::unordered_map<char, TrieNode*> children;
        // 标记该节点是否为某个单词的结尾
        bool isEndOfWord;

        TrieNode() : isEndOfWord(false) {}
        
        // 析构函数，释放所有子节点的内存
        ~TrieNode() {
            for (auto& pair : children) {
                delete pair.second;
            }
        }
    };

    TrieNode* root;

    // 查找前缀对应的节点
    TrieNode* searchPrefix(const std::string& prefix) {
        TrieNode* current = root;
        
        for (char ch : prefix) {
            auto it = current->children.find(ch);
            if (it == current->children.end()) {
                return nullptr;
            }
            current = it->second;
        }
        
        return current;
    }

    // 从Trie树中删除单词（递归辅助函数）
    bool deleteHelper(TrieNode* current, const std::string& word, size_t index) {
        // 已经处理完所有字符
        if (index == word.length()) {
            // 如果不是单词结尾，单词不存在
            if (!current->isEndOfWord) {
                return false;
            }
            
            // 取消标记单词结尾
            current->isEndOfWord = false;
            
            // 如果节点没有子节点，可以删除
            return current->children.empty();
        }
        
        char ch = word[index];
        auto it = current->children.find(ch);
        
        // 如果字符对应的节点不存在，单词不存在
        if (it == current->children.end()) {
            return false;
        }
        
        TrieNode* child = it->second;
        
        // 递归删除子节点
        bool shouldDeleteChild = deleteHelper(child, word, index + 1);
        
        // 如果子节点应该被删除
        if (shouldDeleteChild) {
            delete child;
            current->children.erase(ch);
            
            // 如果当前节点不是单词结尾且没有其他子节点，则它也可以被删除
            return !current->isEndOfWord && current->children.empty();
        }
        
        return false;
    }

public:
    // 初始化Trie树
    Trie() {
        root = new TrieNode();
    }
    
    // 析构函数，释放所有节点的内存
    ~Trie() {
        delete root;
    }
    
    // 向Trie树中插入单词
    void insert(const std::string& word) {
        TrieNode* current = root;
        
        for (char ch : word) {
            // 如果当前字符的节点不存在，创建一个新节点
            if (current->children.find(ch) == current->children.end()) {
                current->children[ch] = new TrieNode();
            }
            
            // 移动到下一个节点
            current = current->children[ch];
        }
        
        // 标记单词结束
        current->isEndOfWord = true;
    }
    
    // 查找Trie树中是否存在完整单词
    bool search(const std::string& word) {
        TrieNode* node = searchPrefix(word);
        
        // 节点存在且是单词结尾
        return node != nullptr && node->isEndOfWord;
    }
    
    // 查找Trie树中是否存在指定前缀
    bool startsWith(const std::string& prefix) {
        // 只需要节点存在即可
        return searchPrefix(prefix) != nullptr;
    }
    
    // 从Trie树中删除单词
    void remove(const std::string& word) {
        if (!word.empty()) {
            deleteHelper(root, word, 0);
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package trie

// TrieNode 表示Trie树中的节点
type TrieNode struct {
    // 子节点，使用map实现
    Children map[rune]*TrieNode
    // 标记该节点是否为某个单词的结尾
    IsEndOfWord bool
}

// Trie 表示前缀树数据结构
type Trie struct {
    Root *TrieNode
}

// NewTrie 创建一个新的Trie树
func NewTrie() *Trie {
    return &Trie{
        Root: &TrieNode{
            Children:    make(map[rune]*TrieNode),
            IsEndOfWord: false,
        },
    }
}

// Insert 向Trie树中插入单词
func (t *Trie) Insert(word string) {
    current := t.Root

    for _, ch := range word {
        // 如果当前字符的节点不存在，创建一个新节点
        if _, exists := current.Children[ch]; !exists {
            current.Children[ch] = &TrieNode{
                Children:    make(map[rune]*TrieNode),
                IsEndOfWord: false,
            }
        }

        // 移动到下一个节点
        current = current.Children[ch]
    }

    // 标记单词结束
    current.IsEndOfWord = true
}

// Search 查找Trie树中是否存在完整单词
func (t *Trie) Search(word string) bool {
    node := t.searchPrefix(word)

    // 节点存在且是单词结尾
    return node != nil && node.IsEndOfWord
}

// StartsWith 查找Trie树中是否存在指定前缀
func (t *Trie) StartsWith(prefix string) bool {
    // 只需要节点存在即可
    return t.searchPrefix(prefix) != nil
}

// searchPrefix 查找前缀对应的节点
func (t *Trie) searchPrefix(prefix string) *TrieNode {
    current := t.Root

    for _, ch := range prefix {
        // 如果当前字符的节点不存在，返回nil
        if _, exists := current.Children[ch]; !exists {
            return nil
        }

        current = current.Children[ch]
    }

    return current
}

// Delete 从Trie树中删除单词
func (t *Trie) Delete(word string) bool {
    return t.delete(t.Root, []rune(word), 0)
}

// delete 递归删除单词的辅助函数
func (t *Trie) delete(current *TrieNode, word []rune, index int) bool {
    // 已经处理完所有字符
    if index == len(word) {
        // 如果不是单词结尾，单词不存在
        if !current.IsEndOfWord {
            return false
        }

        // 取消标记单词结尾
        current.IsEndOfWord = false

        // 如果节点没有子节点，可以删除
        return len(current.Children) == 0
    }

    ch := word[index]

    // 如果字符对应的节点不存在，单词不存在
    child, exists := current.Children[ch]
    if !exists {
        return false
    }

    // 递归删除子节点
    shouldDeleteChild := t.delete(child, word, index+1)

    // 如果子节点应该被删除
    if shouldDeleteChild {
        delete(current.Children, ch)

        // 如果当前节点不是单词结尾且没有其他子节点，则它也可以被删除
        return !current.IsEndOfWord && len(current.Children) == 0
    }

    return false
}
```

</details>

## 常见问题 (FAQ)

**Q: 字典树（Trie / 前缀树） 的时间和空间复杂度分别是多少？**

字典树（Trie / 前缀树） 的核心时间复杂度为 O(L)，空间复杂度为 O(N·Σ)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 字典树（Trie / 前缀树）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 字典树（Trie / 前缀树）？**

按字符逐层分叉共享公共前缀，O(L) 完成搜索框自动补全、拼写检查与敏感词过滤。在树形结构相关的刷题或工程研发中，当你遇到与 字典树（Trie / 前缀树）、Trie (Prefix Tree)、trie 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，字典树（Trie / 前缀树） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 字典树（Trie / 前缀树） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 字典树（Trie / 前缀树） 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，字典树（Trie / 前缀树） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 字典树（Trie / 前缀树） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
