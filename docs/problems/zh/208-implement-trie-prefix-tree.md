# #208 实现 Trie（前缀树） (Implement Trie (Prefix Tree))

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/implement-trie-prefix-tree/](https://leetcode.cn/problems/implement-trie-prefix-tree/)

前缀树（Trie）通过共享相同字符前缀的路径来存储字符串集合，每个节点维护 26 叉子节点表与单词结尾标记 isEnd，使插入、整词查找与前缀匹配均只需 O(L) 时间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(L)` | `O(T * 26)` |

## 题目核心要求

请你从零设计并实现一个只处理小写英文字母的前缀树数据结构，支持三种高频操作：向词典中插入一个单词 insert、判断某个完整单词是否曾被插入 search，以及判断词典里是否存在以给定字符串开头的单词 startsWith。

你平时在搜索引擎里刚敲下两个字母，下拉框就瞬间弹出几十条联想词，这背后的核心数据结构正是前缀树。如果只用普通的哈希集合来存单词，虽然查找完整单词很快，但每当你想问「有没有以 ca 开头的词」，哈希集合就抓瞎了，只能把词典里所有单词挨个拿出来比对前缀，词库一大就会慢得让人难以忍受。

前缀树换了一个非常聪明的存储哲学：它不再把每个单词当成独立的一整块去存，而是把所有单词拆成单个字符，让拥有相同前缀的单词共享树上从根节点出发的同一段路径。因为本题限定只会出现 26 个小写英文字母，所以每个树节点内部只需要准备两样东西：一个长度为 26 的子节点指针数组 `children`（用 `charCode - 97` 直接定位字母 `a` 到 `z` 对应的分支），外加一个布尔标记 `isEnd`，用来区分「这里只是某个长单词的半路」还是「确实有一个完整单词恰好在这里画上句号」。

想明白节点结构以后，三个接口写起来如丝般顺滑。执行 `insert(word)` 时，我们从虚拟根节点出发，顺着单词里的每个字符往下走；如果对应的字母分支还不存在，就当场新建一个子节点挂上去；等最后一个字符走完，我们把落脚节点的 `isEnd` 设为真。

至于 `search(word)` 和 `startsWith(prefix)`，它们的绝大部分逻辑其实是完全一样的！我们可以抽取出一个内部辅助函数 `findNode(str)`，从根节点顺着字符一路往下摸，途中只要遇到某个字母分支为空就直接返回空指针，否则返回最终落脚的节点。有了这个助手以后，`startsWith(prefix)` 只需要判断 `findNode(prefix)` 不为空就行，而 `search(word)` 则在落脚节点不为空的基础上，额外确认它的 `isEnd` 确实为真。这样的封装既避免了代码重复，也把前缀匹配与整词匹配的本质差异表现得一目了然。

## 手算推演示例

我们来模拟一连串操作：先插入 "cat" 和 "car"，接着查询 search("ca")、startsWith("ca")，再插入 "ca"，最后再次查询 search("ca") 和 search("car")。

插入 "cat" 时，树从根节点依次开辟 c -> a -> t 三个节点，并把节点 t 的 isEnd 设为真。接着插入 "car" 时，从根出发发现 c 和 a 分支都已经存在，直接复用这段共享前缀，只在节点 a 下面新挂出一个 r 节点并把 r 的 isEnd 设为真。

此时执行 search("ca")，辅助函数顺着 c -> a 顺利停在节点 a，不过我们检查节点 a 的 isEnd 发现是假，说明 "ca" 只是前缀并不是已存入的完整单词，于是返回假。接着执行 startsWith("ca")，辅助函数同样停在非空的节点 a，直接返回真。

随后我们调用 insert("ca")，顺着 c -> a 走到节点 a，无需创建任何新节点，只需把节点 a 的 isEnd 翻成真。最后再次调用 search("ca") 返回真，调用 search("car") 顺着 c -> a -> r 找到 isEnd 为真的节点 r，同样返回真。

**复杂度分析**: `O(L)` / `O(T * 26)` — 设 L 为单次操作的单词或前缀长度，插入、整词查找和前缀判断都只需沿树向下走最多 L 步，因此单次操作时间复杂度严格为 O(L)，与词库里存了多少万个单词完全无关。空间上若共创建了 T 个节点，每个节点保存 26 格引用数组，总空间复杂度为 O(T * 26)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional


class TrieNode:
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.is_end: bool = False


class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _find_node(self, prefix: str) -> Optional[TrieNode]:
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word: str) -> bool:
        node = self._find_node(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._find_node(prefix) is not None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TrieNode {
  constructor() {
    this.children = new Array(26).fill(null);
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let i = 0; i < word.length; i++) {
      const idx = word.charCodeAt(i) - 97;
      if (!node.children[idx]) {
        node.children[idx] = new TrieNode();
      }
      node = node.children[idx];
    }
    node.isEnd = true;
  }

  findNode(prefix) {
    let node = this.root;
    for (let i = 0; i < prefix.length; i++) {
      const idx = prefix.charCodeAt(i) - 97;
      if (!node.children[idx]) return null;
      node = node.children[idx];
    }
    return node;
  }

  search(word) {
    const node = this.findNode(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix) {
    return this.findNode(prefix) !== null;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TrieNode {
  children: Array<TrieNode | null> = new Array(26).fill(null);
  isEnd = false;
}

class Trie {
  private root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  insert(word: string): void {
    let node = this.root;
    for (let i = 0; i < word.length; i++) {
      const idx = word.charCodeAt(i) - 97;
      if (!node.children[idx]) {
        node.children[idx] = new TrieNode();
      }
      node = node.children[idx]!;
    }
    node.isEnd = true;
  }

  private findNode(prefix: string): TrieNode | null {
    let node = this.root;
    for (let i = 0; i < prefix.length; i++) {
      const idx = prefix.charCodeAt(i) - 97;
      const next = node.children[idx];
      if (!next) return null;
      node = next;
    }
    return node;
  }

  search(word: string): boolean {
    const node = this.findNode(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix: string): boolean {
    return this.findNode(prefix) !== null;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Trie {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }

    private final TrieNode root;

    public Trie() {
        this.root = new TrieNode();
    }

    public void insert(String word) {
        TrieNode node = root;
        for (int i = 0; i < word.length(); i++) {
            int idx = word.charAt(i) - 'a';
            if (node.children[idx] == null) {
                node.children[idx] = new TrieNode();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }

    private TrieNode findNode(String prefix) {
        TrieNode node = root;
        for (int i = 0; i < prefix.length(); i++) {
            int idx = prefix.charAt(i) - 'a';
            if (node.children[idx] == null) return null;
            node = node.children[idx];
        }
        return node;
    }

    public boolean search(String word) {
        TrieNode node = findNode(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <memory>
#include <string>
using namespace std;

class Trie {
private:
    struct TrieNode {
        array<unique_ptr<TrieNode>, 26> children{};
        bool isEnd = false;
    };

    unique_ptr<TrieNode> root;

    const TrieNode* findNode(const string& prefix) const {
        const TrieNode* node = root.get();
        for (char c : prefix) {
            int idx = c - 'a';
            if (!node->children[idx]) return nullptr;
            node = node->children[idx].get();
        }
        return node;
    }

public:
    Trie() : root(make_unique<TrieNode>()) {}

    void insert(const string& word) {
        TrieNode* node = root.get();
        for (char c : word) {
            int idx = c - 'a';
            if (!node->children[idx]) {
                node->children[idx] = make_unique<TrieNode>();
            }
            node = node->children[idx].get();
        }
        node->isEnd = true;
    }

    bool search(const string& word) const {
        const TrieNode* node = findNode(word);
        return node != nullptr && node->isEnd;
    }

    bool startsWith(const string& prefix) const {
        return findNode(prefix) != nullptr;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type trieNode struct {
	children [26]*trieNode
	isEnd    bool
}

type Trie struct {
	root *trieNode
}

func Constructor() Trie {
	return Trie{root: &trieNode{}}
}

func (t *Trie) Insert(word string) {
	node := t.root
	for i := 0; i < len(word); i++ {
		idx := word[i] - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &trieNode{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

func (t *Trie) findNode(prefix string) *trieNode {
	node := t.root
	for i := 0; i < len(prefix); i++ {
		idx := prefix[i] - 'a'
		if node.children[idx] == nil {
			return nil
		}
		node = node.children[idx]
	}
	return node
}

func (t *Trie) Search(word string) bool {
	node := t.findNode(word)
	return node != nil && node.isEnd
}

func (t *Trie) StartsWith(prefix string) bool {
	return t.findNode(prefix) != nil
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 每个节点开长度为 26 的数组和改用哈希表存子节点，实际工程里该怎么选？**

如果字符集很小且固定（例如纯小写英文字母），长度为 26 的定长数组寻址最快、缓存局部性最好；如果业务需要支持中文、大小写混合或全部 Unicode 字符，定长数组会浪费大量内存，此时改用哈希表来按需存储子节点更划算。

**Q: 如果需要在前缀树里实现删除单词的功能，只把 `isEnd` 改回 `false` 够不够？**

逻辑上把 isEnd 改回 false 确实能让 search 返回假，但如果不清理变成无用死胡同的空节点，startsWith 就会被残留路径误导返回真！正确做法是删除后自底向上回溯，只要某个节点既不是单词结尾又没有任何子节点，就把它彻底删除。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
