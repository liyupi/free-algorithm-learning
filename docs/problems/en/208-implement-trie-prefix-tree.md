# #208 Implement Trie (Prefix Tree) (实现 Trie（前缀树）)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/implement-trie-prefix-tree/](https://leetcode.com/problems/implement-trie-prefix-tree/)

A Trie stores strings along shared character-prefix paths using 26 child slots and an `isEnd` flag per node, supporting `insert`, `search`, and `startsWith` in O(L) time where L is the string length.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | graph | `O(L)` | `O(T * 26)` |

## Original Summary

Design and implement a lowercase English Trie (prefix tree) supporting three operations: `insert(word)` to store a word, `search(word)` to check exact membership, and `startsWith(prefix)` to check whether any inserted word begins with that prefix.

Whenever a search bar autocompletes your query after just two keystrokes, a Trie is doing the heavy lifting. A standard hash set answers exact-word lookups in $O(L)$ time, yet checking whether *any* stored word starts with a given prefix forces scanning every entry in the set.

A Trie flips that model by splitting words into characters along tree edges so words sharing a prefix share the exact same path from the root. Because keys contain only lowercase English letters `a`–`z`, every node needs just two fields: a 26-slot array `children` indexed by `char - 'a'`, and a boolean flag `isEnd` distinguishing a true stored word from a mere intermediate prefix.

Inserting a word walks from the root character by character, allocating a child node whenever the slot is empty, and finally marking `node.isEnd = true` on the landing node.

Notice that `search` and `startsWith` share the exact same traversal logic. Extracting a private helper `findNode(str)` that follows edges and returns `null` on any missing branch makes both methods one-liners: `startsWith(prefix)` simply checks `findNode(prefix) !== null`, while `search(word)` additionally requires `node.isEnd === true`.

## Fresh Dry-Run Example

Let us trace inserting `"cat"` and `"car"`, calling `search("ca")` and `startsWith("ca")`, inserting `"ca"`, and calling `search("ca")` and `search("car")`.

`insert("cat")` creates path `root -> c -> a -> t` and sets `t.isEnd = true`. `insert("car")` reuses the existing `c -> a` prefix, creates only a new child `r` under `a`, and sets `r.isEnd = true`.

`search("ca")` lands on node `a`, sees `a.isEnd === false`, and returns `false`. `startsWith("ca")` lands on that same non-null node `a` and returns `true`.

`insert("ca")` walks `c -> a` without allocating any new nodes and flips `a.isEnd = true`. Now `search("ca")` returns `true`, and `search("car")` still reaches `r` with `r.isEnd === true` and returns `true`.

**Complexity**: `O(L)` / `O(T * 26)` — Every operation walks at most L character steps regardless of how many words are stored, giving O(L) time per call. Across T allocated nodes with 26 child slots each, total space is O(T * 26).

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Should Trie nodes use a fixed 26-element array or a hash map for children?**

Fixed 26-slot arrays give the fastest direct indexing when the alphabet is tiny and known (lowercase a–z). For mixed-case, Unicode, or sparse alphabets, a hash map avoids wasting empty slots.

**Q: If we add a `delete(word)` method, is setting `isEnd = false` enough?**

Flipping `isEnd` alone makes `search` return `false`, yet leaves dead branches behind that would cause `startsWith` to return stale `true` results. Proper deletion prunes nodes bottom-up whenever `isEnd` is false and all children are empty.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
