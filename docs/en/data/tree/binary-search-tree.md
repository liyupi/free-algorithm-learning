# Binary Search Tree (BST) (二叉搜索树（BST）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Binary Search Tree (BST) adds one ordering invariant to a binary tree: every value in a node's entire left subtree is strictly smaller than the node, and every value in its entire right subtree is strictly larger.

That single rule unlocks O(log n) average search, insertion, deletion, and range queries—and guarantees that an Inorder Traversal outputs all keys in strictly ascending order.

BSTs power ordered in-memory indexes, price-range matching, and serve as the direct foundation for AVL trees, Red-Black trees, and B+ trees. Keep two key intuitions front and center: the invariant constrains whole subtrees (not just immediate children), and inserting sorted keys skews an unbalanced BST into an O(n) linked list.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Binary Search Tree (BST) Whiteboard Diagram](../../../../assets/whiteboard/binary-search-tree-en.jpg)

## Freezing Binary Search Into a Dynamic Tree

A sorted [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) gives you $O(\log n)$ [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), yet every middle insertion shifts thousands of elements in $O(n)$. A [Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) splices nodes in $O(1)$, yet searching degrades to $O(n)$.

A **Binary Search Tree (BST)** bridges both worlds by turning binary search's decision path directly into a tree of pointers under one strict global invariant: for **every node `x`**, every value in `x`'s **entire left subtree** is strictly less than `x.val`, and every value in `x`'s **entire right subtree** is strictly greater than `x.val`.

Notice the word **entire**. The #1 interview bug on [Validate Binary Search Tree](https://algo.codefather.cn/en/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is checking only immediate children (`left.val < root.val < right.val`). A value like `3` placed as the left child of `6` inside root `5`'s right subtree looks locally fine (`3 < 6`), yet violates the global rule because `3 < 5`. Always pass down `(minBound, maxBound)` bounds from ancestors.

That global ordering immediately unlocks a remarkable corollary: **an Inorder Traversal (Left → Root → Right) of any valid BST always produces a strictly sorted ascending sequence**.

## Search, Insert, and Three-Case Delete

**Search** and **Insert** follow one simple rule from the root: step left if `target < curr.val`, step right if `target > curr.val`, stopping on a match (search) or attaching at the first open `null` slot (insert).

![Deleting a 2-child BST node via inorder successor copy-and-delete](../../../../assets/whiteboard/binary-search-tree-delete-en.jpg)

**Deletion (LeetCode 450)** splits cleanly into three cases:
1. **Leaf node (0 children)**: simply unlink it (`null`).
2. **Single child (1 child)**: splice its sole child directly into its parent's link.
3. **Two children**: you cannot drop the node without disconnecting both subtrees. Find its **Inorder Successor** (the leftmost, smallest node in `node.right`—guaranteed to have no left child!), copy that successor's key into `node.val`, and delete the duplicate successor node from `node.right` using Case 1 or Case 2.

## The Skew Degeneration Trap & Complexity Table

Randomly ordered insertions yield a balanced height around $O(\log n)$. Feed already-sorted keys like `[10, 20, 30, 40, 50]` into a plain BST, however, and every node attaches rightward into a single slanted chain—an $O(n)$ linked list in disguise.

![Balanced O(log n) BST search vs. sorted-insert degeneration into an O(n) skewed chain](../../../../assets/whiteboard/binary-search-tree-skew-en.jpg)

| Operation | Average (Balanced) | Worst Case (Skewed) | Mechanism |
| --- | --- | --- | --- |
| Search | $O(\log n)$ | $O(n)$ | Prune half the remaining subtree per step |
| Insert | $O(\log n)$ | $O(n)$ | Follow search path to an empty leaf link |
| Delete | $O(\log n)$ | $O(n)$ | Swap with inorder successor when 2 children exist |
| Min / Max | $O(\log n)$ | $O(n)$ | Walk strictly left or strictly right to the end |
| Range Query `[lo, hi]` | $O(\log n + k)$ | $O(n)$ | Prune subtrees outside `[lo, hi]` ($k$ hits) |

## Real-World Engineering Uses & Comparisons

Production systems pair BST ordering with self-balancing (AVL / Red-Black) to power ordered leaderboards, financial order-book `floor`/`ceiling` price matching, calendar conflict detection, and sorted map iterators.

- **BST vs. Hash Table**: Choose a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for pure $O(1)$ exact lookups; choose a balanced BST whenever you need sorted iteration, predecessor/successor queries, or range scans—see [Hash Table vs. BST](https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
- **BST vs. Binary Heap**: Choose a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when you only care about the global min/max in $O(1)$ peek; choose a BST when you need arbitrary search, arbitrary delete, and full ordering—see [Heap vs. BST](https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Full BST, Validation & Kth Smallest

Build a full `BinarySearchTree` with 3-case deletion and pruned range queries:

#### 💻 Full Binary Search Tree (Insert, Search, Delete, Range Query)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["TreeNode"] = None
        self.right: Optional["TreeNode"] = None

class BinarySearchTree:
    def __init__(self):
        self.root: Optional[TreeNode] = None

    def insert(self, val: int) -> None:
        def put(node: Optional[TreeNode], v: int) -> TreeNode:
            if not node:
                return TreeNode(v)
            if v < node.val:
                node.left = put(node.left, v)
            elif v > node.val:
                node.right = put(node.right, v)
            return node
        self.root = put(self.root, val)

    def search(self, target: int) -> bool:
        curr = self.root
        while curr:
            if target == curr.val:
                return True
            curr = curr.left if target < curr.val else curr.right
        return False

    def delete(self, val: int) -> None:
        def find_min(node: TreeNode) -> TreeNode:
            while node.left:
                node = node.left
            return node

        def remove(node: Optional[TreeNode], v: int) -> Optional[TreeNode]:
            if not node:
                return None
            if v < node.val:
                node.left = remove(node.left, v)
            elif v > node.val:
                node.right = remove(node.right, v)
            else:
                if not node.left:
                    return node.right
                if not node.right:
                    return node.left
                succ = find_min(node.right)
                node.val = succ.val
                node.right = remove(node.right, succ.val)
            return node

        self.root = remove(self.root, val)

    def range_query(self, low: int, high: int) -> List[int]:
        res: List[int] = []
        def walk(node: Optional[TreeNode]) -> None:
            if not node:
                return
            if node.val > low:
                walk(node.left)
            if low <= node.val <= high:
                res.append(node.val)
            if node.val < high:
                walk(node.right)
        walk(self.root)
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const insertNode = (node, v) => {
      if (!node) return new TreeNode(v);
      if (v < node.val) node.left = insertNode(node.left, v);
      else if (v > node.val) node.right = insertNode(node.right, v);
      return node;
    };
    this.root = insertNode(this.root, val);
  }

  search(target) {
    let curr = this.root;
    while (curr) {
      if (target === curr.val) return true;
      curr = target < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  delete(val) {
    const findMin = (node) => {
      while (node.left) node = node.left;
      return node;
    };
    const removeNode = (node, v) => {
      if (!node) return null;
      if (v < node.val) {
        node.left = removeNode(node.left, v);
      } else if (v > node.val) {
        node.right = removeNode(node.right, v);
      } else {
        // 情况 1 & 2：叶子或单孩子
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        // 情况 3：双孩子 -> 用右子树最小节点（中序后继）顶替并删掉原后继
        const succ = findMin(node.right);
        node.val = succ.val;
        node.right = removeNode(node.right, succ.val);
      }
      return node;
    };
    this.root = removeNode(this.root, val);
  }

  inorder() {
    const res = [];
    const walk = (n) => {
      if (!n) return;
      walk(n.left);
      res.push(n.val);
      walk(n.right);
    };
    walk(this.root);
    return res;
  }

  rangeQuery(low, high) {
    const res = [];
    const walk = (n) => {
      if (!n) return;
      if (n.val > low) walk(n.left);
      if (n.val >= low && n.val <= high) res.push(n.val);
      if (n.val < high) walk(n.right);
    };
    walk(this.root);
    return res;
  }
}

const bst = new BinarySearchTree();
[50, 30, 70, 20, 40, 60, 80].forEach((v) => bst.insert(v));
const range = bst.rangeQuery(30, 65);
bst.delete(50); // 删除双孩子根节点 50，应由 60 顶替
const sorted = bst.inorder();
console.log("范围[30,65]:", range, "删 50 后新根:", bst.root.val, "中序:", sorted);
console.log(
  JSON.stringify(range) === "[30,40,50,60]" &&
  bst.root.val === 60 &&
  !bst.search(50) &&
  JSON.stringify(sorted) === "[20,30,40,60,70,80]"
    ? "✅ BST 增删查、双孩子后继替换与范围查询全部通过"
    : "❌ 请检查 BST 实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(public val: number) {}
}

class BinarySearchTree {
  root: TreeNode | null = null;

  insert(val: number): void {
    const put = (node: TreeNode | null, v: number): TreeNode => {
      if (!node) return new TreeNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      return node;
    };
    this.root = put(this.root, val);
  }

  search(target: number): boolean {
    let curr = this.root;
    while (curr) {
      if (target === curr.val) return true;
      curr = target < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  delete(val: number): void {
    const findMin = (node: TreeNode): TreeNode => {
      while (node.left) node = node.left;
      return node;
    };
    const remove = (node: TreeNode | null, v: number): TreeNode | null => {
      if (!node) return null;
      if (v < node.val) node.left = remove(node.left, v);
      else if (v > node.val) node.right = remove(node.right, v);
      else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        const succ = findMin(node.right);
        node.val = succ.val;
        node.right = remove(node.right, succ.val);
      }
      return node;
    };
    this.root = remove(this.root, val);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BinarySearchTree {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    private TreeNode root;

    public void insert(int val) { root = put(root, val); }

    private TreeNode put(TreeNode node, int val) {
        if (node == null) return new TreeNode(val);
        if (val < node.val) node.left = put(node.left, val);
        else if (val > node.val) node.right = put(node.right, val);
        return node;
    }

    public boolean search(int target) {
        TreeNode curr = root;
        while (curr != null) {
            if (target == curr.val) return true;
            curr = target < curr.val ? curr.left : curr.right;
        }
        return false;
    }

    public void delete(int val) { root = remove(root, val); }

    private TreeNode remove(TreeNode node, int val) {
        if (node == null) return null;
        if (val < node.val) node.left = remove(node.left, val);
        else if (val > node.val) node.right = remove(node.right, val);
        else {
            if (node.left == null) return node.right;
            if (node.right == null) return node.left;
            TreeNode succ = node.right;
            while (succ.left != null) succ = succ.left;
            node.val = succ.val;
            node.right = remove(node.right, succ.val);
        }
        return node;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    explicit TreeNode(int v) : val(v) {}
};

class BinarySearchTree {
    TreeNode* root = nullptr;

    TreeNode* insertNode(TreeNode* node, int val) {
        if (!node) return new TreeNode(val);
        if (val < node->val) node->left = insertNode(node->left, val);
        else if (val > node->val) node->right = insertNode(node->right, val);
        return node;
    }

    TreeNode* removeNode(TreeNode* node, int val) {
        if (!node) return nullptr;
        if (val < node->val) node->left = removeNode(node->left, val);
        else if (val > node->val) node->right = removeNode(node->right, val);
        else {
            if (!node->left) { TreeNode* r = node->right; delete node; return r; }
            if (!node->right) { TreeNode* l = node->left; delete node; return l; }
            TreeNode* succ = node->right;
            while (succ->left) succ = succ->left;
            node->val = succ->val;
            node->right = removeNode(node->right, succ->val);
        }
        return node;
    }

public:
    void insert(int val) { root = insertNode(root, val); }
    void remove(int val) { root = removeNode(root, val); }
    bool search(int target) const {
        TreeNode* curr = root;
        while (curr) {
            if (target == curr->val) return true;
            curr = target < curr->val ? curr->left : curr->right;
        }
        return false;
    }
};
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

func insertBST(node *TreeNode, val int) *TreeNode {
	if node == nil {
		return &TreeNode{Val: val}
	}
	if val < node.Val {
		node.Left = insertBST(node.Left, val)
	} else if val > node.Val {
		node.Right = insertBST(node.Right, val)
	}
	return node
}

func deleteBST(node *TreeNode, val int) *TreeNode {
	if node == nil {
		return nil
	}
	if val < node.Val {
		node.Left = deleteBST(node.Left, val)
	} else if val > node.Val {
		node.Right = deleteBST(node.Right, val)
	} else {
		if node.Left == nil {
			return node.Right
		}
		if node.Right == nil {
			return node.Left
		}
		succ := node.Right
		for succ.Left != nil {
			succ = succ.Left
		}
		node.Val = succ.Val
		node.Right = deleteBST(node.Right, succ.Val)
	}
	return node
}
```

</details>


Then run strict `(min, max)` BST validation (catching the classic `[5, 4, 6, null, null, 3, 7]` trap) alongside iterative Kth-Smallest retrieval:

#### 💻 Validate BST with Bounds (LC 98) & Kth Smallest (LC 230)

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def is_valid_bst(root: Optional[TreeNode], lo: float = float("-inf"), hi: float = float("inf")) -> bool:
    if not root:
        return True
    if not (lo < root.val < hi):
        return False
    return is_valid_bst(root.left, lo, root.val) and is_valid_bst(root.right, root.val, hi)

def kth_smallest(root: Optional[TreeNode], k: int) -> int:
    stack, curr = [], root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right
    return -1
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

// 透传祖先 (min, max) 区间严格校验 BST（LC 98）
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}

// 迭代中序遍历：找到第 k 小立即收工，不扫剩余子树（LC 230）
function kthSmallest(root, k) {
  const stack = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}

const validTree = new TreeNode(
  50,
  new TreeNode(30, new TreeNode(20), new TreeNode(40)),
  new TreeNode(70, new TreeNode(60), new TreeNode(80))
);
// 经典陷阱树：右子树 6 的左孩子是 3（局部 3 < 6，但全局 3 < 5 违法！）
const trapTree = new TreeNode(5, new TreeNode(4), new TreeNode(6, new TreeNode(3), new TreeNode(7)));

const ok1 = isValidBST(validTree);
const ok2 = isValidBST(trapTree);
const third = kthSmallest(validTree, 3);
console.log("合法树校验:", ok1, "陷阱树识破:", !ok2, "第 3 小元素:", third);
console.log(
  ok1 === true && ok2 === false && third === 40
    ? "✅ BST 上下界校验与第 k 小元素全部通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  constructor(
    public val: number,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null
  ) {}
}

function isValidBST(root: TreeNode | null, min = -Infinity, max = Infinity): boolean {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}

function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BSTInterviewPatterns {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static boolean isValidBST(TreeNode root) {
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private static boolean check(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return check(node.left, min, node.val) && check(node.right, node.val, max);
    }

    public static int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) { stack.push(curr); curr = curr.left; }
            curr = stack.pop();
            if (--k == 0) return curr.val;
            curr = curr.right;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <stack>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

bool isValidBST(TreeNode* root, long long lo = LLONG_MIN, long long hi = LLONG_MAX) {
    if (!root) return true;
    if (root->val <= lo || root->val >= hi) return false;
    return isValidBST(root->left, lo, root->val) && isValidBST(root->right, root->val, hi);
}

int kthSmallest(TreeNode* root, int k) {
    std::stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        if (--k == 0) return curr->val;
        curr = curr->right;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isValidBST(root *TreeNode) bool {
	var check func(n *TreeNode, lo, hi int64) bool
	check = func(n *TreeNode, lo, hi int64) bool {
		if n == nil {
			return true
		}
		v := int64(n.Val)
		if v <= lo || v >= hi {
			return false
		}
		return check(n.Left, lo, v) && check(n.Right, v, hi)
	}
	return check(root, math.MinInt64, math.MaxInt64)
}

func kthSmallest(root *TreeNode, k int) int {
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		curr = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		k--
		if k == 0 {
			return curr.Val
		}
		curr = curr.Right
	}
	return -1
}
```

</details>


## What to Learn Next

1. Solve [Validate Binary Search Tree](https://algo.codefather.cn/en/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Kth Smallest Element in a BST](https://algo.codefather.cn/en/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Convert Sorted Array to BST](https://algo.codefather.cn/en/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Advance straight to [AVL Tree](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to learn how tree rotations eliminate BST degeneration forever.

## Curated LeetCode Practice

- [#98 Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (Medium)
- [#230 Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) (Medium)
- [#108 Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) (Easy)
- [#450 Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) (Medium)
- [#701 Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) (Medium)

## Frequently Asked Questions

**Q: Why isn't checking left.val < root.val < right.val enough to validate a BST?**

Local checks miss deep violations such as node 3 inside root 5's right subtree (as left child of 6). Propagating ancestor (min, max) bounds or verifying strict inorder monotonicity catches every violation.

**Q: Why does a plain BST degrade to O(n), and how do production libraries prevent it?**

Plain BSTs never rebalance, so sorted or near-sorted inserts stretch height to n. Production libraries use self-balancing variants—Red-Black trees (Java TreeMap, C++ std::map), AVL trees, or multi-way B+ trees.

**Q: When deleting a two-child BST node, should you use the inorder successor or predecessor?**

Both are equally valid and preserve BST order. Alternating successor and predecessor can slightly reduce asymmetry under heavy deletions in unbalanced BSTs, though self-balancing trees make the choice irrelevant.

**Q: How should a Binary Search Tree handle duplicate keys?**

The cleanest approach stores a frequency counter (or list of payloads) inside each node so duplicates never bloat tree height. Alternatively, define a consistent convention such as routing equal keys to the right subtree.

**Q: How should you explain choosing between a Hash Table and a balanced BST in interviews?**

Frame it around ordering and tail latency: Hash Tables win on amortized O(1) exact lookups, while balanced BSTs guarantee worst-case O(log n) without rehash spikes and unlock sorted iteration, floor/ceiling, and range scans.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
