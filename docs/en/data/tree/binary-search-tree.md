# Binary Search Tree (BST) (二叉搜索树（BST）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search Tree (BST) — Left < Root < Right ordering yields sorted inorder traversal and O(log n) average search/insert/delete. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Why We Need It

Imagine Yupi building a live user points leaderboard for a learning site. Every second, the backend needs to check whether a score exists, insert new scores, and remove inactive users.

A sorted array supports fast binary search, yet inserting or deleting in the middle forces thousands of elements to shift. A linked list handles insertions smoothly, while lookups still require scanning from the front one node at a time.

**A Binary Search Tree (BST) bridges that gap so searching, inserting, and deleting can all stay fast.**

## One Golden Rule

A BST is a binary tree with a strict ordering rule. For every single node, every value in its left subtree is strictly smaller, and every value in its right subtree is strictly larger.

That simple property gives you a neat bonus. Reading the tree with an in-order traversal (left, root, right) outputs every stored key in ascending sorted order automatically.

## Step-by-Step Trace

Let us insert `50, 30, 70, 20, 40, 60` one by one.

1. Place `50` as the root.
2. `30` is smaller than `50`, so attach it as the left child of `50`.
3. `70` is larger than `50`, so attach it as the right child of `50`.
4. `20` goes left of `50` and left of `30`. `40` goes left of `50` and right of `30`. `60` goes right of `50` and left of `70`.

To search for `40`, start at `50`, move left to `30`, then move right and hit `40` in just 3 comparisons. Each step discards roughly half the remaining nodes, running in `O(log n)` time when balanced.

Deletion has three tidy cases. A leaf node is removed directly. A node with one child is replaced by that child. A node with two children copies the smallest value from its right subtree (its in-order successor), then deletes that duplicate leaf.

## Real-World Uses and Pitfalls

BSTs are the conceptual foundation behind ordered containers like C++ `std::map`, Java `TreeMap`, and database indexing structures.

Watch out for two classic traps. Inserting already-sorted keys like `10, 20, 30, 40` turns a plain BST into a skewed linked list, degrading lookup speed to `O(n)`. Also, when validating a BST in interviews, checking only direct children is wrong because a deep descendant can still violate an ancestor's bound; pass explicit `min` and `max` limits down the recursion instead.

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
