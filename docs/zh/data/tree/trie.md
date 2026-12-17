# 字典树（Trie / 前缀树） (Trie (Prefix Tree))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字典树（Trie / 前缀树）（Trie (Prefix Tree)）是按字符逐层分叉共享公共前缀，O(L) 完成搜索框自动补全、拼写检查与敏感词过滤。典型操作复杂度：访问 O(L)、查找 O(L)、插入 O(L)、删除 O(L)，空间复杂度 O(N·Σ)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(L)` | `O(N·Σ)` | `O(L)` |

## 一句话建立直觉

**字典树（Trie / 前缀树）**属于「树形结构」核心板块。用最通俗的话来说：按字符逐层分叉共享公共前缀，O(L) 完成搜索框自动补全、拼写检查与敏感词过滤。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **字典树（Trie / 前缀树）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(L)` | 按位置或键读取元素 |
| 查找（Search） | `O(L)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(L)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(L)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(N·Σ)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「字典树（Trie / 前缀树）、Trie (Prefix Tree)、trie、前缀树」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **字典树（Trie / 前缀树）** 能否把瓶颈降维打击。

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

字典树（Trie / 前缀树） 的核心时间复杂度为 O(L)，空间复杂度为 O(N·Σ)。

**Q: 零基础怎么最快掌握 字典树（Trie / 前缀树）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 字典树（Trie / 前缀树）？**

按字符逐层分叉共享公共前缀，O(L) 完成搜索框自动补全、拼写检查与敏感词过滤。 遇到 字典树（Trie / 前缀树）、Trie (Prefix Tree)、trie 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 字典树（Trie / 前缀树） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
