# #208 实现 Trie（前缀树） (Implement Trie (Prefix Tree))

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/implement-trie-prefix-tree/](https://leetcode.cn/problems/implement-trie-prefix-tree/)

实现 Trie（LC 208）通过让相同字符前缀共享树上路径来存储字符串，每个节点维护 26 格孩子数组和结尾标记 isEnd，使插入、整词查找和前缀匹配统统只需 O(L) 时间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(L)` | `O(T * 26)` |

## 题目核心要求

请你从零实现一个专门处理小写英文字母的前缀树数据结构，支持三种常用功能。它们分别是往词典里插入单词 insert、判断某个完整单词是不是在词典里 search，以及判断词典里有没有以给定前缀开头的单词 startsWith。

平时你在搜索引擎或者面试鸭的搜索框里刚敲下 `ca` 两个字母，下拉框一瞬间就能弹出 `cat`、`car`、`cache` 一大堆联想词，背后默默干活的核心数据结构正是**前缀树（Trie）**。

你可以想一想，如果只拿普通的哈希集合来存词库，查一个完整单词确实飞快。但每当你想问「词库里有没有以 `ca` 开头的词」，哈希集合当场就抓瞎了，只能把几十万个单词逐个拎出来比对开头，慢得让人想砸键盘。

前缀树换了个特别聪明的存法。它不再把每个单词当成独立的一整块去存，而是把所有单词拆成一个个单字符，让开头相同的单词共享树顶同一段路径！

因为这道题限定只出现 26 个小写英文字母，所以每个树节点里只要准备两样东西就够了。一样是长度为 `26` 的子节点数组 `children`，用 `charCode - 97` 就能一步定位字母 `a` 到 `z` 对应的槽位；另一样是布尔开关 `isEnd`，用来分清「这里只是某个长单词的半路」还是「真的有一个完整单词刚好在这儿收尾」。

节点长相定下来以后，三个接口写起来特别顺滑。执行 `insert(word)` 时，我们从虚拟根节点出发，顺着单词里的每个字符一步步往下走；碰到对应的字母槽位还空着，就当场新建一个子节点挂上去；等最后一个字符走完，把落脚节点的 `isEnd` 拨成 `true`。

再看 `search(word)` 和 `startsWith(prefix)`，它们俩其实有九成代码是一模一样的！

我们完全可以抽出一个内部小助手 `findNode(str)`，从根节点顺着字符一路往下摸，半路只要撞见空分支就直接返回 `null`，顺利走完就返回落脚节点。

有了这个助手之后，`startsWith(prefix)` 只要看 `findNode(prefix)` 不为空就返回 `true`；而 `search(word)` 是在落脚节点不为空的前提下，多核对一句 `node.isEnd` 必须为 `true`。代码不重复，整词查询和前缀查询的差别也一目了然。

## 手算推演示例

我们来模拟一串连贯操作，先插入 `"cat"` 和 `"car"`，接着查 `search("ca")` 和 `startsWith("ca")`，再插入 `"ca"`，最后复查 `search("ca")` 和 `search("car")`。

插入 `"cat"` 时，树从根节点顺次建出 `c -> a -> t` 三个节点，并把节点 `t` 的 `isEnd` 设为 `true`。接着插入 `"car"` 时，从根往下走发现 `c` 和 `a` 都已经存在了，直接复用这段公共前缀，只在节点 `a` 下面新挂一个 `r` 节点并把 `r.isEnd` 设为 `true`。

这时调用 `search("ca")`，小助手顺着 `c -> a` 稳稳停在节点 `a`，可一看 `a.isEnd` 还是 `false`，说明 `"ca"` 目前只是半路前缀，不是存过的完整单词，于是返回 `false`。紧接着调用 `startsWith("ca")`，小助手同样停在非空节点 `a`，直接返回 `true`。

随后我们执行 `insert("ca")`，顺着 `c -> a` 摸到节点 `a`，一个新节点都不用建，直接把 `a.isEnd` 拨成 `true`。最后再查 `search("ca")` 立刻返回 `true`，查 `search("car")` 顺着 `c -> a -> r` 找到 `r.isEnd === true`，同样返回 `true`。

**复杂度分析**: `O(L)` / `O(T * 26)` — 设 L 为单次操作的单词或前缀长度，插入、整词查找和前缀判断都只需顺着树往下走最多 L 步，所以单次耗时严格为 O(L)，跟词库里存了几十万个词完全没关系。空间上如果一共新建了 T 个节点，每个节点开 26 格数组，总空间复杂度是 O(T * 26)。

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

**Q: 节点里开长度 26 的数组和改用哈希表存子节点，平时做项目该怎么选？**

字符集又小又固定时（比如纯小写英文字母），长度 26 的定长数组直接按偏移量寻址，速度最快、缓存命中也最好。要是业务得支持中文、大小写混合或者全量 Unicode 字符，定长数组会白白浪费海量空槽位，这时换哈希表按需存子节点划算得多。

**Q: 如果要在前缀树里加一个删除单词的接口，只把 `isEnd` 改回 `false` 够用吗？**

只改 `isEnd` 确实能让 `search` 返回 `false`，但留下来的空枝丫会把 `startsWith` 带偏，让它误以为前缀还存在！稳妥的做法是删除之后自底向上回溯，只要发现某个节点既不是单词结尾、下面也没任何子节点了，就把它彻底删除干净。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
