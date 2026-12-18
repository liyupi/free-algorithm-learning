# Binary Tree (二叉树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Binary Tree is a hierarchical data structure where every node points to at most two children: a left child and a right child. Because every child heads a smaller binary tree of the exact same shape, trees pair naturally with recursive divide-and-conquer thinking.

Tree structures power browser DOM hierarchies, compiler abstract syntax trees (ASTs), Huffman compression codecs, decision trees, and game-engine spatial partitioning.

For beginners, the single most important intuition is self-similarity: every subtree is itself a complete binary tree. Master that mental model first, and traversals, LCA, BSTs, AVL trees, and Red-Black trees will all click into place.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(n)` | `O(n)` |

![Binary Tree Whiteboard Diagram](../../../../assets/whiteboard/binary-tree-en.jpg)

## Understanding Binary Trees Through a Tournament Bracket

Picture a 16-team coding hackathon knockout bracket drawn on a whiteboard. Starting from the championship trophy at the top and tracing backward, every match splits cleanly into two branches: the left bracket winner and the right bracket winner, each produced by two earlier matches.

That inverted branching shape is a **Binary Tree**. Unlike arrays and linked lists—which place elements in a single flat line—trees capture hierarchy naturally. Computer scientists draw trees upside down with the **Root** at the top and branches growing downward under one crisp rule: **each node has at most two children, a left child and a right child**.

![Binary tree anatomy showing root, left and right children, subtree, leaves, and height](../../../../assets/whiteboard/binary-tree-en.jpg)

A handful of core terms make every tree problem easy to read. The topmost node (`10`) is the **Root**—the sole entry point. Nodes `5` and `18` are its left and right children, while `2`, `7`, and `25` have no children and are called **Leaf Nodes**. Most importantly, notice the dashed **Left Subtree** rooted at `5`: lift `(5, 2, 7)` out by itself and it is still a valid binary tree. That recursive self-similarity is why almost every tree algorithm boils down to combining answers from the left and right subtrees.

Keep **depth** and **height** distinct from day one. **Depth** counts downward from the root to a node (root is shallowest); **height** counts upward from the deepest leaf to a node (the root's height is the height $h$ of the entire tree). Conventions differ between counting nodes (root height = 1) vs. counting edges (root height = 0), so state your convention clearly during interviews.

## Perfect, Complete, and Skewed Binary Trees

A general binary tree places no constraint on shape, yet two structured shapes show up everywhere in textbooks and production storage engines.

![Comparison of Perfect, Complete, and Incomplete binary trees](../../../../assets/whiteboard/binary-tree-full-complete-en.jpg)

A **Perfect Binary Tree** fills every single level to 100% capacity. At height $h$ (counting levels from 1), level $k$ holds $2^{k-1}$ nodes and the entire tree holds exactly $2^h - 1$ nodes. That exponential capacity means 1 million nodes fit inside a height of just 20—the mathematical engine behind $O(\log n)$ tree performance.

A **Complete Binary Tree** relaxes only the bottom level: all upper levels are 100% full, and the last level is packed strictly **left-to-right with zero gaps**. Leave even one hole in the middle—like node `2` missing its right child while node `3` has a child—and the tree is no longer complete.

At the opposite extreme lies a **Skewed (Degenerate) Tree**, where every node has only one child and the tree stretches into a linked list of height $h = n$, degrading $O(\log n)$ expectations back to linear $O(n)$.

## Pointer Nodes vs. Array Index Packing

Most binary trees live in memory as **linked nodes**, where each node object stores `val`, `left`, and `right` pointers. Linked storage handles arbitrary shapes effortlessly.

When a tree is guaranteed to be **Complete**, however, you can eliminate pointers completely and store every node level-by-level inside a flat 1D array.

![Complete binary tree packed into a 1D array using 2i+1 and 2i+2 index formulas](../../../../assets/whiteboard/binary-tree-array-map-en.jpg)

With 0-based indexing, any node at index `i` reaches its left child at `2i + 1`, its right child at `2i + 2`, and its parent at `⌊(i - 1) / 2⌋`. Zero pointer overhead plus contiguous CPU cache locality is exactly why [Binary Heaps](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Priority Queues](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) are always backed by arrays under the hood.

| Operation | Underlying Mechanism | Time Complexity | Space Complexity |
| --- | --- | --- | --- |
| Search by Value | Unordered tree requires scanning all nodes | $O(n)$ | $O(h)$ call stack |
| Insert at Known Parent | Attach to open `left` or `right` link | $O(1)$ | $O(1)$ |
| Delete Target Node | Locate node and reattach subtrees | $O(n)$ | $O(h)$ |
| Height / Count / Invert | Visit every node exactly once via recursion | $O(n)$ | $O(h)$ |
| Parent/Child Jump (Complete Array) | Direct arithmetic via `2i+1`, `2i+2`, `⌊(i-1)/2⌋` | $O(1)$ | $O(n)$ compact array |

## Where Binary Trees Power Production Systems

Trees sit at the foundation of everyday software infrastructure. In web browsers, the **DOM tree** and React's Fiber reconciler model nested UI components so updates traverse only the affected subtree instead of repainting the full screen.

Inside compilers and interpreters, **Abstract Syntax Trees (ASTs)** represent expressions like `3 + 4 * 5` by placing `+` at the root and `4 * 5` inside its right subtree—operator precedence emerges automatically from bottom-up evaluation.

Data compression standards such as PNG and Gzip build **Huffman Coding Trees**, assigning short bit codes near the root to frequent symbols and longer codes deeper down to slash file sizes. Game engines rely on **Bounding Volume Hierarchies (BVH)** to bisect 3D scenes for instant collision culling, and machine learning **Decision Trees** route feature checks down binary branches to reach predictions.

## Clearing Up Common Confusions

Watch out for the classic terminology mismatch across textbooks: **Perfect** means every level is completely full ($2^h - 1$ nodes); **Full (Strict)** means every node has either 0 or 2 children (even if leaves sit at different depths); **Complete** means every level except possibly the last is full and the bottom level fills strictly left-to-right.

Also keep a plain **Binary Tree** distinct from a [Binary Search Tree (BST)](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). A plain binary tree imposes zero ordering on node values—`left` can easily be larger than `root`. Only when you enforce `left < root < right` across entire subtrees do you unlock $O(\log n)$ binary search on a tree.

## Hands-On Implementation: Linked Nodes & Array Packing

Start with a linked `TreeNode` implementing three interview staples—`maxDepth`, `invertTree`, and `isSymmetric`—using the recursive "trust the subproblem" pattern:

#### 💻 Linked Binary Tree & Core Recursive Operations

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def count_nodes(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)

def max_depth(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

def invert_tree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if not root:
        return None
    left = invert_tree(root.left)
    right = invert_tree(root.right)
    root.left, root.right = right, left
    return root

def is_symmetric(root: Optional[TreeNode]) -> bool:
    def is_mirror(a: Optional[TreeNode], b: Optional[TreeNode]) -> bool:
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)
    return not root or is_mirror(root.left, root.right)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// 1. 节点总数
function countNodes(root) {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

// 2. 最大深度（LC 104）
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// 3. 翻转二叉树（LC 226）
function invertTree(root) {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}

// 4. 对称二叉树判定（LC 101）
function isSymmetric(root) {
  function isMirror(a, b) {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
  }
  return !root || isMirror(root.left, root.right);
}

// 构建测试树: [10, 5, 18, 2, 7, null, 25]
const tree = new TreeNode(
  10,
  new TreeNode(5, new TreeNode(2), new TreeNode(7)),
  new TreeNode(18, null, new TreeNode(25))
);
const symTree = new TreeNode(
  1,
  new TreeNode(2, new TreeNode(3), new TreeNode(4)),
  new TreeNode(2, new TreeNode(4), new TreeNode(3))
);

const total = countNodes(tree);
const depth = maxDepth(tree);
const sym = isSymmetric(symTree);
invertTree(tree);
console.log("节点数:", total, "树高:", depth, "对称校验:", sym, "翻转后左子:", tree.left.val);
console.log(
  total === 6 && depth === 3 && sym === true && tree.left.val === 18 && tree.right.val === 5
    ? "✅ 链式二叉树核心递归操作全部通过"
    : "❌ 请检查二叉树实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode<T = number> {
  constructor(
    public val: T,
    public left: TreeNode<T> | null = null,
    public right: TreeNode<T> | null = null
  ) {}
}

function countNodes<T>(root: TreeNode<T> | null): number {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

function maxDepth<T>(root: TreeNode<T> | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

function invertTree<T>(root: TreeNode<T> | null): TreeNode<T> | null {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}

function isSymmetric<T>(root: TreeNode<T> | null): boolean {
  const isMirror = (a: TreeNode<T> | null, b: TreeNode<T> | null): boolean => {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
  };
  return !root || isMirror(root.left, root.right);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

public class BinaryTreeBasics {
    public static int countNodes(TreeNode root) {
        if (root == null) return 0;
        return 1 + countNodes(root.left) + countNodes(root.right);
    }

    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }

    public static boolean isSymmetric(TreeNode root) {
        return root == null || isMirror(root.left, root.right);
    }

    private static boolean isMirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null || a.val != b.val) return false;
        return isMirror(a.left, b.right) && isMirror(a.right, b.left);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int countNodes(TreeNode* root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
}

TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    TreeNode* l = invertTree(root->left);
    TreeNode* r = invertTree(root->right);
    root->left = r;
    root->right = l;
    return root;
}

bool isMirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isMirror(a->left, b->right) && isMirror(a->right, b->left);
}

bool isSymmetric(TreeNode* root) {
    return !root || isMirror(root->left, root->right);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + countNodes(root.Left) + countNodes(root.Right)
}

func maxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	l, r := maxDepth(root.Left), maxDepth(root.Right)
	if l > r {
		return 1 + l
	}
	return 1 + r
}

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	l, r := invertTree(root.Left), invertTree(root.Right)
	root.Left, root.Right = r, l
	return root
}

func isSymmetric(root *TreeNode) bool {
	var isMirror func(a, b *TreeNode) bool
	isMirror = func(a, b *TreeNode) bool {
		if a == nil && b == nil {
			return true
		}
		if a == nil || b == nil || a.Val != b.Val {
			return false
		}
		return isMirror(a.Left, b.Right) && isMirror(a.Right, b.Left)
	}
	return root == nil || isMirror(root.Left, root.Right)
}
```

</details>


Next, implement a zero-pointer `ArrayBinaryTree` for complete binary trees and verify the `2i + 1`, `2i + 2`, and `⌊(i - 1) / 2⌋` formulas live:

#### 💻 Array-Backed Complete Binary Tree

<details open>
<summary><b>Python</b></summary>

```python
from typing import Generic, List, Optional, TypeVar

T = TypeVar("T")

class ArrayBinaryTree(Generic[T]):
    def __init__(self, values: Optional[List[T]] = None):
        self.data: List[T] = list(values) if values else []

    def insert(self, val: T) -> None:
        self.data.append(val)

    def parent_index(self, i: int) -> int:
        return -1 if i <= 0 else (i - 1) // 2

    def left_index(self, i: int) -> int:
        idx = 2 * i + 1
        return idx if idx < len(self.data) else -1

    def right_index(self, i: int) -> int:
        idx = 2 * i + 2
        return idx if idx < len(self.data) else -1

    def val_at(self, i: int) -> Optional[T]:
        return self.data[i] if 0 <= i < len(self.data) else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ArrayBinaryTree {
  constructor(values = []) {
    this.data = [...values];
  }

  size() {
    return this.data.length;
  }

  insert(val) {
    this.data.push(val);
  }

  parentIndex(i) {
    return i <= 0 ? -1 : Math.floor((i - 1) / 2);
  }

  leftIndex(i) {
    const idx = 2 * i + 1;
    return idx < this.data.length ? idx : -1;
  }

  rightIndex(i) {
    const idx = 2 * i + 2;
    return idx < this.data.length ? idx : -1;
  }

  valAt(i) {
    return i >= 0 && i < this.data.length ? this.data[i] : null;
  }
}

const cbt = new ArrayBinaryTree([10, 5, 18, 2, 7]);
cbt.insert(15); // 自动按完全二叉树规矩填进下标 5（18 的左孩子）

const p1 = cbt.valAt(cbt.parentIndex(1));
const l1 = cbt.valAt(cbt.leftIndex(1));
const r1 = cbt.valAt(cbt.rightIndex(1));
const p5 = cbt.valAt(cbt.parentIndex(5));
console.log("节点[1]=5 -> 父:", p1, "左:", l1, "右:", r1, "| 节点[5]=15 的父:", p5);
console.log(
  p1 === 10 && l1 === 2 && r1 === 7 && p5 === 18
    ? "✅ 完全二叉树数组下标映射校验通过"
    : "❌ 下标公式计算异常"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ArrayBinaryTree<T> {
  private data: T[];

  constructor(values: T[] = []) {
    this.data = [...values];
  }

  insert(val: T): void {
    this.data.push(val);
  }

  parentIndex(i: number): number {
    return i <= 0 ? -1 : Math.floor((i - 1) / 2);
  }

  leftIndex(i: number): number {
    const idx = 2 * i + 1;
    return idx < this.data.length ? idx : -1;
  }

  rightIndex(i: number): number {
    const idx = 2 * i + 2;
    return idx < this.data.length ? idx : -1;
  }

  valAt(i: number): T | null {
    return i >= 0 && i < this.data.length ? this.data[i] : null;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class ArrayBinaryTree {
    private final List<Integer> data = new ArrayList<>();

    public void insert(int val) { data.add(val); }
    public int parentIndex(int i) { return i <= 0 ? -1 : (i - 1) / 2; }
    public int leftIndex(int i) {
        int idx = 2 * i + 1;
        return idx < data.size() ? idx : -1;
    }
    public int rightIndex(int i) {
        int idx = 2 * i + 2;
        return idx < data.size() ? idx : -1;
    }
    public Integer valAt(int i) {
        return (i >= 0 && i < data.size()) ? data.get(i) : null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <vector>

class ArrayBinaryTree {
    std::vector<int> data;
public:
    explicit ArrayBinaryTree(std::vector<int> values = {}) : data(std::move(values)) {}
    void insert(int val) { data.push_back(val); }
    int parentIndex(int i) const { return i <= 0 ? -1 : (i - 1) / 2; }
    int leftIndex(int i) const {
        int idx = 2 * i + 1;
        return idx < static_cast<int>(data.size()) ? idx : -1;
    }
    int rightIndex(int i) const {
        int idx = 2 * i + 2;
        return idx < static_cast<int>(data.size()) ? idx : -1;
    }
    std::optional<int> valAt(int i) const {
        if (i >= 0 && i < static_cast<int>(data.size())) return data[i];
        return std::nullopt;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type ArrayBinaryTree struct {
	data []int
}

func (t *ArrayBinaryTree) Insert(val int) {
	t.data = append(t.data, val)
}

func (t *ArrayBinaryTree) ParentIndex(i int) int {
	if i <= 0 {
		return -1
	}
	return (i - 1) / 2
}

func (t *ArrayBinaryTree) LeftIndex(i int) int {
	idx := 2*i + 1
	if idx < len(t.data) {
		return idx
	}
	return -1
}

func (t *ArrayBinaryTree) RightIndex(i int) int {
	idx := 2*i + 2
	if idx < len(t.data) {
		return idx
	}
	return -1
}
```

</details>


## Variants & What to Learn Next

Nearly every advanced tree grows out of this blueprint: add value ordering to get a [Binary Search Tree](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), add balance rotations for [AVL](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Red-Black Trees](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), combine array packing with heap ordering for a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or widen branching for disk-friendly [B+ Trees](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

1. Continue immediately to [Binary Tree Traversals](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master Preorder, Inorder, Postorder, and BFS Level-Order.
2. Practice three high-ROI recursion classics right away: [Maximum Depth of Binary Tree](https://algo.codefather.cn/en/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Invert Binary Tree](https://algo.codefather.cn/en/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Symmetric Tree](https://algo.codefather.cn/en/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#104 Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) (Easy)
- [#226 Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) (Easy)
- [#101 Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) (Easy)
- [#543 Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) (Easy)
- [#114 Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) (Medium)

## Frequently Asked Questions

**Q: What is the exact difference between depth and height in a binary tree?**

Depth is measured top-down from the root to a node, while height is measured bottom-up from the deepest leaf in a node's subtree. The height of the whole tree equals the height of the root (and the maximum depth of any leaf).

**Q: Is a Full Binary Tree the same thing as a Perfect Binary Tree?**

No. A Perfect Binary Tree has every level 100% filled (2^h - 1 nodes), whereas a Full (or Strict) Binary Tree only requires every node to have either 0 or 2 children, regardless of leaf depths.

**Q: Why do complete binary trees fit cleanly in an array while arbitrary binary trees do not?**

A complete binary tree packs with 0% wasted slots in a 1D array. An arbitrary or skewed tree of n nodes would need up to 2^n array slots to preserve 2i+1 / 2i+2 indexing, causing catastrophic memory waste.

**Q: How can beginners write binary tree recursion without getting lost tracing every call?**

Stop mentally unfolding the entire call stack. Adopt a local contract: define the null base case, assume recursive calls on root.left and root.right already return exact answers for those subtrees, and focus solely on combining them with root.

**Q: Why does every non-empty binary tree satisfy n0 = n2 + 1?**

Count edges two ways: every node except the root has 1 incoming edge, giving n - 1 = n0 + n1 + n2 - 1 edges. Counting outgoing edges gives 2*n2 + n1. Equating the two cancels n1 and yields n0 = n2 + 1.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
