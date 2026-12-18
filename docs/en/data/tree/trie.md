# Trie (Prefix Tree) (字典树（Trie / 前缀树）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Trie (Prefix Tree) is a specialized search tree for strings that merges shared starting characters along common root-to-node paths, placing one character per edge. Looking up or prefix-matching a word of length L always takes strict O(L) time—completely independent of whether the dictionary stores 1,000 or 10 million words.

Tries and their compressed variants power search-bar autocomplete, IDE suggestions, content moderation filters, HTTP router trees, and IP longest-prefix routing.

Remember two core ideas first: shared prefixes reuse tree branches, and an explicit isEnd flag distinguishes a complete word from a mere prefix.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(L)` | `O(N·Σ)` | `O(L)` |

![Trie (Prefix Tree) Whiteboard Diagram](../../../../assets/whiteboard/trie-en.jpg)

## Understanding Tries Through Search-Bar Autocomplete

Type just `re` into a search bar and suggestions like `redis`, `react`, and `red-black-tree` pop up instantly. Scanning an array of 100,000 terms on every keystroke falls apart under traffic, while a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) can only match whole keys—hashing `"re"` tells you nothing about `"redis"`.

A **Trie** (pronounced "try," from re**trie**val)—also called a **Prefix Tree**—solves prefix search by merging shared starting letters onto shared tree branches. Storing `app`, `apple`, `apt`, `bat`, and `bar` creates one shared path `root -> a -> p`, then branches into `p` (`app` -> `apple`) and `t` (`apt`). Every word starting with `ap` sits neatly inside that single subtree.

## Two Core Mechanics to Lock In

First, **characters live on transitions (edges), while nodes act as routing hubs**. The root represents the empty string `""`. For lowercase English letters (`a`–`z`), each node can hold a fixed 26-slot child array indexed by `ch.charCodeAt(0) - 97` for direct $O(1)$ jumps; for Unicode or Chinese text, swap the array for a `Map` / hash map.

![Shared Trie path illustrating startsWith('app') vs search('app') via isEnd flag](../../../../assets/whiteboard/trie-prefix-sharing-en.jpg)

Second, **never forget the `isEnd` marker**. If you insert only `"apple"`, the path `a -> p -> p` exists—so `startsWith("app")` returns `true`, while `search("app")` must return `false` because the second `p` node still has `isEnd = false`. Only inserting `"app"` explicitly flips that node's `isEnd` to `true`.

## Time vs. Space Trade-Offs

Let $L$ be word length and $\Sigma$ be alphabet size:

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| `insert(word)` | Walk/create $L$ character edges; mark final `isEnd = true` | $O(L)$ |
| `search(word)` | Walk $L$ edges and verify final node has `isEnd === true` | $O(L)$ |
| `startsWith(prefix)` | Walk $L$ edges without hitting a missing branch | $O(L)$ |
| `autocomplete(prefix)` | Walk $L$ edges, then DFS subtree to gather `isEnd` words | $O(L + K)$ |
| `delete(word)` | Unset `isEnd` and prune childless tail nodes bottom-up | $O(L)$ |

**Lookup speed depends strictly on word length $L$—whether the dictionary holds 1,000 or 100 million words, checking a 10-letter word takes at most 10 hops.**

The main trade-off is memory overhead when sparse 26-slot pointer arrays leave most slots empty. Production systems mitigate this by storing children in hash maps for sparse nodes or collapsing single-child chains into a **Compressed Trie (Radix Tree)**.

## Where Tries Power Real-World Engineering

1. **Search Autocomplete & Spell Checkers**: Walk $O(L)$ to the prefix node and return pre-cached Top-10 trending queries right off that node in milliseconds.
2. **Content Moderation & Sensitive-Word Filtering**: Combine a Trie of tens of thousands of banned phrases with [KMP](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)-style failure links (**Aho-Corasick Automaton**) to scan an entire post in one linear pass.
3. **IP Longest-Prefix Routing**: Routers store binary CIDR prefixes in a 0/1 bitwise Trie so network hardware selects the most specific forwarding interface at line speed.
4. **Web Framework HTTP Routers**: Go frameworks like Gin and Echo index URL patterns such as `/api/v1/users/:id` inside a Radix Tree for fast zero-regex route dispatch.

![Search bar autocomplete traversing O(L) to prefix node then collecting subtree words](../../../../assets/whiteboard/trie-autocomplete-en.jpg)

## Trie vs. Hash Map

For exact whole-word membership checks (deduplication, username existence), a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) uses less memory and runs with better cache locality. Reach for a Trie whenever you need prefix queries, autocomplete, lexicographical enumeration, or early pruning inside backtracking grids like [Word Search](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Compare every dimension in [Trie vs. Hash Map](https://algo.codefather.cn/en/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Trie with Autocomplete

Notice one subtle detail inside `_collect`: hitting `node.isEnd === true` adds the word to results without returning early, because longer valid words (like `"apple"` beneath `"app"`) may continue deeper down the same branch.

#### 💻 Trie with Insert, Search, StartsWith & Autocomplete

<details open>
<summary><b>Python</b></summary>

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def _walk(self, text: str):
        cur = self.root
        for ch in text:
            if ch not in cur.children:
                return None
            cur = cur.children[ch]
        return cur

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None

    def autocomplete(self, prefix: str, limit: int = 5):
        start = self._walk(prefix)
        if not start:
            return []
        res = []
        def dfs(node: TrieNode, path: str):
            if len(res) >= limit:
                return
            if node.is_end:
                res.append(path)
            for ch in sorted(node.children):
                dfs(node.children[ch], path + ch)
        dfs(start, prefix)
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TrieNode {
  constructor() {
    this.children = new Map(); // 用 Map 同时兼容英文、数字与中文字符
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  // O(L) 插入完整单词
  insert(word) {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch);
    }
    cur.isEnd = true;
  }

  _walk(str) {
    let cur = this.root;
    for (const ch of str) {
      if (!cur.children.has(ch)) return null;
      cur = cur.children.get(ch);
    }
    return cur;
  }

  // O(L) 精确查找：必须路径完整且 isEnd 为 true
  search(word) {
    const node = this._walk(word);
    return node !== null && node.isEnd;
  }

  // O(L) 判断前缀是否存在
  startsWith(prefix) {
    return this._walk(prefix) !== null;
  }

  // O(L + K) 自动补全：定位前缀节点后 DFS 收集候选词
  autocomplete(prefix, limit = 5) {
    const startNode = this._walk(prefix);
    if (!startNode) return [];
    const results = [];
    const dfs = (node, path) => {
      if (results.length >= limit) return;
      if (node.isEnd) results.push(path);
      // 按字典序遍历分支
      for (const ch of [...node.children.keys()].sort()) {
        dfs(node.children.get(ch), path + ch);
      }
    };
    dfs(startNode, prefix);
    return results;
  }
}

// 运行演示与自测
const trie = new Trie();
["apple", "app", "apt", "bat", "bar", "apply"].forEach((w) => trie.insert(w));
console.log("search('app'):", trie.search("app"), "search('ap'):", trie.search("ap"));
console.log("startsWith('ap'):", trie.startsWith("ap"));
const tips = trie.autocomplete("ap", 5);
console.log("输入 'ap' 联想补全:", tips);
console.log(
  trie.search("app") && !trie.search("ap") && trie.startsWith("ap") && JSON.stringify(tips) === '["app","apple","apply","apt"]'
    ? "✅ 字典树精确匹配与前缀自动补全全部通过"
    : "❌ 检查实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch)!;
    }
    cur.isEnd = true;
  }

  private walk(str: string): TrieNode | null {
    let cur = this.root;
    for (const ch of str) {
      const next = cur.children.get(ch);
      if (!next) return null;
      cur = next;
    }
    return cur;
  }

  search(word: string): boolean {
    const node = this.walk(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix: string): boolean {
    return this.walk(prefix) !== null;
  }

  autocomplete(prefix: string, limit = 5): string[] {
    const start = this.walk(prefix);
    if (!start) return [];
    const res: string[] = [];
    const dfs = (node: TrieNode, path: string) => {
      if (res.length >= limit) return;
      if (node.isEnd) res.push(path);
      for (const ch of [...node.children.keys()].sort()) {
        dfs(node.children.get(ch)!, path + ch);
      }
    };
    dfs(start, prefix);
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Trie {
    static class Node {
        Map<Character, Node> children = new TreeMap<>();
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char ch : word.toCharArray()) {
            cur = cur.children.computeIfAbsent(ch, k -> new Node());
        }
        cur.isEnd = true;
    }

    private Node walk(String s) {
        Node cur = root;
        for (char ch : s.toCharArray()) {
            cur = cur.children.get(ch);
            if (cur == null) return null;
        }
        return cur;
    }

    public boolean search(String word) {
        Node node = walk(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    public List<String> autocomplete(String prefix, int limit) {
        List<String> res = new ArrayList<>();
        Node start = walk(prefix);
        if (start != null) dfs(start, new StringBuilder(prefix), limit, res);
        return res;
    }

    private void dfs(Node node, StringBuilder path, int limit, List<String> res) {
        if (res.size() >= limit) return;
        if (node.isEnd) res.add(path.toString());
        for (Map.Entry<Character, Node> e : node.children.entrySet()) {
            path.append(e.getKey());
            dfs(e.getValue(), path, limit, res);
            path.deleteCharAt(path.length() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <map>
#include <string>
#include <vector>

struct TrieNode {
    std::map<char, TrieNode*> children;
    bool isEnd = false;
};

class Trie {
    TrieNode* root = new TrieNode();

    TrieNode* walk(const std::string& s) const {
        TrieNode* cur = root;
        for (char ch : s) {
            auto it = cur->children.find(ch);
            if (it == cur->children.end()) return nullptr;
            cur = it->second;
        }
        return cur;
    }

    void dfs(TrieNode* node, std::string& path, int limit, std::vector<std::string>& res) const {
        if ((int)res.size() >= limit) return;
        if (node->isEnd) res.push_back(path);
        for (auto& [ch, child] : node->children) {
            path.push_back(ch);
            dfs(child, path, limit, res);
            path.pop_back();
        }
    }

public:
    void insert(const std::string& word) {
        TrieNode* cur = root;
        for (char ch : word) {
            if (!cur->children.count(ch)) cur->children[ch] = new TrieNode();
            cur = cur->children[ch];
        }
        cur->isEnd = true;
    }

    bool search(const std::string& word) const {
        TrieNode* node = walk(word);
        return node && node->isEnd;
    }

    bool startsWith(const std::string& prefix) const {
        return walk(prefix) != nullptr;
    }

    std::vector<std::string> autocomplete(const std::string& prefix, int limit = 5) const {
        std::vector<std::string> res;
        TrieNode* start = walk(prefix);
        if (!start) return res;
        std::string path = prefix;
        dfs(start, path, limit, res);
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type Trie struct {
	root *TrieNode
}

func NewTrie() *Trie {
	return &Trie{root: &TrieNode{children: make(map[rune]*TrieNode)}}
}

func (t *Trie) Insert(word string) {
	cur := t.root
	for _, ch := range word {
		if cur.children[ch] == nil {
			cur.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
		}
		cur = cur.children[ch]
	}
	cur.isEnd = true
}

func (t *Trie) walk(s string) *TrieNode {
	cur := t.root
	for _, ch := range s {
		next, ok := cur.children[ch]
		if !ok {
			return nil
		}
		cur = next
	}
	return cur
}

func (t *Trie) Search(word string) bool {
	node := t.walk(word)
	return node != nil && node.isEnd
}

func (t *Trie) StartsWith(prefix string) bool {
	return t.walk(prefix) != nil
}

func (t *Trie) Autocomplete(prefix string, limit int) []string {
	start := t.walk(prefix)
	if start == nil {
		return nil
	}
	var res []string
	var dfs func(*TrieNode, string)
	dfs = func(node *TrieNode, path string) {
		if len(res) >= limit {
			return
		}
		if node.isEnd {
			res = append(res, path)
		}
		keys := make([]rune, 0, len(node.children))
		for k := range node.children {
			keys = append(keys, k)
		}
		sort.Slice(keys, func(i, j int) bool { return keys[i] < keys[j] })
		for _, k := range keys {
			dfs(node.children[k], path+string(k))
		}
	}
	dfs(start, prefix)
	return res
}
```

</details>


## Variants & What to Learn Next

Three high-value variants grow straight out of a standard Trie: **Radix Trees** (compressed single-child chains used in Redis Rax and Go Gin), **0/1 Bitwise Tries** (greedily picking opposite bits from MSB to LSB to solve Maximum XOR Pair in $O(n \log V)$), and **Aho-Corasick** (multi-pattern streaming text search).

Next, read [Trie vs. Hash Map](https://algo.codefather.cn/en/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and practice directly on [Implement Trie (Prefix Tree)](https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Word Search](https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#208 Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) (Medium)
- [#79 Word Search](https://leetcode.com/problems/word-search/) (Medium)
- [#139 Word Break](https://leetcode.com/problems/word-break/) (Medium)
- [#212 Word Search II](https://leetcode.com/problems/word-search-ii/) (Hard)

## Frequently Asked Questions

**Q: How is 'Trie' pronounced, and why is it called a Prefix Tree?**

Coined from 'retrieval', it is commonly pronounced 'try' to distinguish it from 'tree'. It is called a Prefix Tree because all descendants of any node share the exact prefix along the path from the root.

**Q: Hashing a string also takes O(L)—when does a Trie beat a Hash Table?**

Hash tables handle only exact lookups; Tries unlock prefix search, autocomplete, sorted traversal, longest-prefix matching, and early backtracking pruning with zero hash collisions or rehash spikes.

**Q: Should a Trie node store its children in a fixed 26-element array or a Hash Map?**

For lowercase-English interview problems, a 26-element array is fastest and cleanest. In production with Unicode or sparse branching, use a Hash Map—or upgrade to a Radix Tree / Double-Array Trie.

**Q: What is a 0/1 Bitwise Trie and what problems does it solve?**

A 0/1 Trie inserts fixed-width binary representations of integers from MSB to LSB. To maximize XOR with a target number, greedily pick the opposite bit at each level in O(32) time.

**Q: Why do production keyword filters upgrade a Trie into an Aho-Corasick automaton?**

A plain Trie restarts from the root at every text offset. Aho-Corasick adds KMP-like failure links across Trie nodes so the text scanner never backtracks, matching tens of thousands of patterns in one O(text + matches) pass.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
