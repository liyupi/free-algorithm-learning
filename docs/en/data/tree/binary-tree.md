# Binary Tree (二叉树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Tree — Hierarchical nodes with at most two children — the doorway to recursive tree thinking. Typical complexities: Access O(n), Search O(n), Insert O(1), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(n)` | `O(n)` |

## When Linear Structures Cannot Capture Hierarchy

Arrays, linked lists, stacks, and queues arrange items in a single straight line. Real-world hierarchies like company org charts, nested folders, or tournament brackets branch outward instead.

A **Binary Tree** is the foundational branching data structure. Its sole structural rule is simple: **every node has at most two children**, strictly ordered as a **left child** and a **right child**.

## Core Vocabulary Worth Knowing First

The topmost node with no parent is the **root**, and nodes with no children are **leaves**. **Depth** measures how far a node sits below the root, while **height** measures the longest downward path from that node to a leaf.

Two tidy shapes show up everywhere:
- A **Full (Perfect) Binary Tree** has every level completely packed with nodes.
- A **Complete Binary Tree** fills every level except possibly the last, where all nodes pack tightly from left to right with no gaps. That gap-free layout is why binary heaps map straight into arrays.

## Thinking Recursively About Trees

Beginners often get overwhelmed trying to mentally trace every branch at once. **The trick to binary trees is self-similarity: the left child and right child of any node are themselves smaller binary trees.**

To write clean recursive tree code, define just two things: the base case for a `null` node, and how to combine the answers returned by the left and right subtrees.

## Tracing Height on a 5-Node Tree

Suppose root `1` has left child `2` and right child `3`, while `2` has leaves `4` and `5`. Define `height(node)` as `0` if `node == null`, else `1 + max(height(left), height(right))`:
1. Leaf `4` returns `1 + max(0, 0) = 1`, and leaf `5` returns `1`.
2. Node `2` combines them to return `1 + max(1, 1) = 2`.
3. Leaf `3` returns `1`.
4. Root `1` returns `1 + max(2, 1) = 3`.

## Where It Leads and Common Pitfalls

Binary trees are the gateway to Binary Search Trees, Red-Black Trees, Huffman Trees, and Segment Trees.

Watch three beginner pitfalls: always guard `node == null` first, check whether a problem counts height by nodes or by edges, and remember that a completely skewed tree degrades from $O(\log n)$ height to $O(n)$, risking slow lookups and recursion stack overflow.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def max_depth(root: TreeNode | None) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class TreeNode {
  constructor(public val: number, public left: TreeNode | null = null, public right: TreeNode | null = null) {}
}

export function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinaryTree {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }
    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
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
    TreeNode *left, *right;
    explicit TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func MaxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	l, r := MaxDepth(root.Left), MaxDepth(root.Right)
	if l > r {
		return l + 1
	}
	return r + 1
}
```

</details>

## Curated LeetCode Practice

- [#104 Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) (Easy)
- [#226 Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Tree?**

Binary Tree operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Binary Tree?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Tree over alternatives?**

Hierarchical nodes with at most two children — the doorway to recursive tree thinking. Inside Tree Data Structures workflows, reach for Binary Tree whenever you see 二叉树, Binary Tree, binary-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Tree?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Tree actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Binary Tree powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Tree?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
