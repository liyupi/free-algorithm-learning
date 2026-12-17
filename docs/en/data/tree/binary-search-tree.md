# Binary Search Tree (BST) (二叉搜索树（BST）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search Tree (BST) — Left < Root < Right ordering yields sorted inorder traversal and O(log n) average search/insert/delete. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Intuition First

**Binary Search Tree (BST)** is a foundational pillar of **Tree Data Structures**. In plain English: Left < Root < Right ordering yields sorted inorder traversal and O(log n) average search/insert/delete.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(log n)` | Read an element by position or key |
| Search | `O(log n)` | Check membership or locate a target |
| Insert | `O(log n)` | Add an item while preserving invariants |
| Delete | `O(log n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for Binary Search Tree (BST)

Whenever a problem mentions cues like 二叉搜索树（BST）, Binary Search Tree (BST), binary-search-tree, BST, or your brute-force draft risks Time Limit Exceeded, check whether **Binary Search Tree (BST)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class BSTNode:
    def __init__(self, val: int):
        self.val, self.left, self.right = val, None, None

def insert_bst(root: BSTNode | None, val: int) -> BSTNode:
    if not root:
        return BSTNode(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    elif val > root.val:
        root.right = insert_bst(root.right, val)
    return root

def search_bst(root: BSTNode | None, target: int) -> BSTNode | None:
    cur = root
    while cur:
        if cur.val == target:
            return cur
        cur = cur.left if target < cur.val else cur.right
    return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BSTNode {
  constructor(val) { this.val = val; this.left = null; this.right = null; }
}

function insertBST(root, val) {
  if (!root) return new BSTNode(val);
  if (val < root.val) root.left = insertBST(root.left, val);
  else if (val > root.val) root.right = insertBST(root.right, val);
  return root;
}

function searchBST(root, target) {
  let cur = root;
  while (cur) {
    if (cur.val === target) return cur;
    cur = target < cur.val ? cur.left : cur.right;
  }
  return null;
}

function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class BSTNode {
  left: BSTNode | null = null;
  right: BSTNode | null = null;
  constructor(public val: number) {}
}

export function insertBST(root: BSTNode | null, val: number): BSTNode {
  if (!root) return new BSTNode(val);
  if (val < root.val) root.left = insertBST(root.left, val);
  else if (val > root.val) root.right = insertBST(root.right, val);
  return root;
}

export function searchBST(root: BSTNode | null, target: number): BSTNode | null {
  let cur = root;
  while (cur) {
    if (cur.val === target) return cur;
    cur = target < cur.val ? cur.left : cur.right;
  }
  return null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchTree {
    static class Node {
        int val; Node left, right;
        Node(int v) { val = v; }
    }
    public static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else if (val > root.val) root.right = insert(root.right, val);
        return root;
    }
    public static Node search(Node root, int target) {
        while (root != null && root.val != target) {
            root = target < root.val ? root.left : root.right;
        }
        return root;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct BSTNode {
    int val;
    BSTNode *left = nullptr, *right = nullptr;
    explicit BSTNode(int v) : val(v) {}
};

BSTNode* insertBST(BSTNode* root, int val) {
    if (!root) return new BSTNode(val);
    if (val < root->val) root->left = insertBST(root->left, val);
    else if (val > root->val) root->right = insertBST(root->right, val);
    return root;
}

BSTNode* searchBST(BSTNode* root, int target) {
    while (root && root->val != target) {
        root = target < root->val ? root->left : root->right;
    }
    return root;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type BSTNode struct {
	Val         int
	Left, Right *BSTNode
}

func InsertBST(root *BSTNode, val int) *BSTNode {
	if root == nil {
		return &BSTNode{Val: val}
	}
	if val < root.Val {
		root.Left = InsertBST(root.Left, val)
	} else if val > root.Val {
		root.Right = InsertBST(root.Right, val)
	}
	return root
}

func SearchBST(root *BSTNode, target int) *BSTNode {
	for root != nil && root.Val != target {
		if target < root.Val {
			root = root.Left
		} else {
			root = root.Right
		}
	}
	return root
}
```

</details>

## Curated LeetCode Practice

- [#700 Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) (Easy)
- [#98 Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Search Tree (BST)?**

Binary Search Tree (BST) operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Binary Search Tree (BST)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Search Tree (BST) over alternatives?**

Left < Root < Right ordering yields sorted inorder traversal and O(log n) average search/insert/delete. Inside Tree Data Structures workflows, reach for Binary Search Tree (BST) whenever you see 二叉搜索树（BST）, Binary Search Tree (BST), binary-search-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Search Tree (BST)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Search Tree (BST) actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Binary Search Tree (BST) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Search Tree (BST)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
