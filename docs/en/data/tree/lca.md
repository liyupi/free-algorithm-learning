# Lowest Common Ancestor (LCA) (最近公共祖先（LCA）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Lowest Common Ancestor (LCA) of two nodes p and q in a rooted tree is the deepest node that has both p and q as descendants (where a node is allowed to be a descendant of itself).

Two core techniques dominate practice: a concise bottom-up post-order recursion solves single queries in O(n), while Binary Lifting precomputes 2^k-th jump tables to answer millions of online queries in O(log n) each.

LCA powers git merge-base for three-way merges, DOM container resolution, type-hierarchy inference, and tree-network distance queries. Remember one anchor intuition: trace upward from both nodes toward the root—their first meeting fork is the LCA.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

![Lowest Common Ancestor (LCA) Whiteboard Diagram](../../../../assets/whiteboard/lca-en.jpg)

## Understanding LCA Through a Company Org Chart

Suppose an engineer `p` on the Web team and an engineer `q` on the Mobile team need sign-off on a shared launch. The CEO sits above both of them, so the CEO is certainly a common manager—yet escalating routine coordination to the CEO makes no sense. Trace each engineer's reporting line upward until their paths meet for the very first time: that lowest shared manager is their **Lowest Common Ancestor (LCA)**.

![Upward paths from p=6 and q=4 meeting for the first time at LCA(6, 4) = 5](../../../../assets/whiteboard/lca-en.jpg)

In the classic LeetCode 236 tree above, both `3` and `5` are common ancestors of `6` and `4`, yet `5` lies deeper and closer to them, so `LCA(6, 4) = 5`. One essential edge rule: **a node counts as its own ancestor**, meaning `LCA(5, 4) = 5` because `4` sits inside `5`'s subtree.

## How Post-Order Bottom-Up Bubbling Solves LCA in 7 Lines

A straightforward brute-force approach records every node's parent in a hash map, stores all ancestors of `p` in a set, and walks `q` upward until hitting the first match—$O(n)$ time and $O(n)$ hash-map space.

In interviews, however, the signature solution is a razor-sharp **post-order DFS** that requires zero parent map.

![Post-order return values bubbling upward until node 5 receives both 6 and 4](../../../../assets/whiteboard/lca-postorder-en.jpg)

Give `lca(root, p, q)` a crystal-clear contract: return whichever target (`p` or `q`) appears in this subtree, return the split node itself once both targets appear on opposite sides, or return `null` if neither exists here.
- Node `6` matches `p` and bubbles `6` up to `5`.
- Node `4` matches `q` and bubbles `4` up through `2` to `5`.
- At node `5`, both `left` (`6`) and `right` (`4`) are non-null—proving `p` and `q` split here, so `5` returns itself all the way to root `3`.

Why is returning early upon hitting `root === p` safe even when `q` hides below `p`? As long as both `p` and `q` are guaranteed to live in the tree, if `q` lies below `p` then `p` is already the correct LCA; if `q` lies in another branch, that other branch will bubble `q` up so their higher fork receives two non-null returns and overrides `p` cleanly.

## BST Pruning and O(log n) Binary Lifting

Two common engineering settings unlock dramatically faster queries:

![Binary Lifting jumps by powers of 2 to align depths and meet at the LCA in O(log n)](../../../../assets/whiteboard/lca-binary-lifting-en.jpg)

1. **In a [Binary Search Tree](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**, ordering eliminates searching both subtrees. If both `p` and `q` are smaller than `curr`, move left; if both are larger, move right. The very first node where they split (or match `curr`) is the LCA—running in $O(h)$ time and $O(1)$ iterative space.
2. **For millions of online queries on a large static tree**, running $O(n)$ DFS per query collapses under load. **Binary Lifting** precomputes a jump table `up[u][k]` storing the $2^k$-th ancestor of every node `u` via one recurrence:

$$\text{up}[u][k] = \text{up}[\,\text{up}[u][k - 1]\,][k - 1]$$

To answer `query(u, v)` in $O(\log n)$: lift the deeper node upward using binary powers of `depth[u] - depth[v]` until both stand at equal depth; if they still differ, jump both upward together from largest $k$ down to $0$ whenever `up[u][k] !== up[v][k]`. When the loop ends, both sit directly beneath their LCA, so `up[u][0]` is the answer. Even better, tree distance between any two nodes follows instantly:

$$\text{dist}(u, v) = \text{depth}[u] + \text{depth}[v] - 2 \times \text{depth}[\text{LCA}(u, v)]$$

| Approach | Preprocessing | Per-Query Time | Extra Space | Best Fit |
| --- | --- | --- | --- | --- |
| Parent Map Trace | $O(n)$ | $O(h)$ | $O(n)$ | Intuitive baseline; $O(1)$ if parent pointers exist |
| Post-Order DFS (LC 236) | None | $O(n)$ | $O(h)$ | Standard single-query Binary Tree LCA |
| BST Iterative Split (LC 235) | None | $O(h)$ | $O(1)$ | Value-ordered Binary Search Trees |
| Binary Lifting | $O(n \log n)$ | $O(\log n)$ | $O(n \log n)$ | High-QPS online LCA & tree-distance queries |

## Real-World Engineering Applications

- **`git merge-base` Three-Way Merge**: Git computes the LCA of two branch tips in the commit graph to isolate changes cleanly and detect real merge conflicts.
- **Browser DOM Selection**: Dragging across nested HTML elements computes `Range.commonAncestorContainer`—the LCA inside the DOM tree—to determine styling and copy boundaries.
- **Compiler Type Inference**: Inferring the shared type of `[new Cat(), new Dog()]` locates the LCA inside the class inheritance hierarchy (`Animal`, not overly broad `Object`).
- **Network & Routing Distance**: Precomputing Binary Lifting lets tree-structured backbone networks answer shortest-hop distances in microseconds.

## Hands-On Implementation: Post-Order, BST & Binary Lifting

Start with post-order Binary Tree LCA paired with iterative $O(1)$-space BST LCA:

#### 💻 Binary Tree Post-Order LCA & BST Iterative LCA

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def lca_binary_tree(root: Optional[TreeNode], p: TreeNode, q: TreeNode) -> Optional[TreeNode]:
    if not root or root is p or root is q:
        return root
    left = lca_binary_tree(root.left, p, q)
    right = lca_binary_tree(root.right, p, q)
    if left and right:
        return root
    return left or right

def lca_bst(root: Optional[TreeNode], p_val: int, q_val: int) -> Optional[TreeNode]:
    curr = root
    while curr:
        if p_val < curr.val and q_val < curr.val:
            curr = curr.left
        elif p_val > curr.val and q_val > curr.val:
            curr = curr.right
        else:
            return curr
    return None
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

// 1. 普通二叉树后序递归 LCA（LC 236）
function lcaBinaryTree(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lcaBinaryTree(root.left, p, q);
  const right = lcaBinaryTree(root.right, p, q);
  if (left && right) return root; // p 与 q 分居两侧，当前节点即 LCA
  return left || right;           // 将非空一侧的线索一路透传向上
}

// 2. 二叉搜索树迭代 LCA（LC 235，空间 O(1)）
function lcaBST(root, pVal, qVal) {
  let curr = root;
  while (curr) {
    if (pVal < curr.val && qVal < curr.val) curr = curr.left;
    else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
    else return curr; // 出现分叉或命中目标，立即锁定 LCA
  }
  return null;
}

// 构造 LC 236 示例树: 3 -> (5 -> (6, 2 -> (7, 4)), 1 -> (0, 8))
const n6 = new TreeNode(6), n7 = new TreeNode(7), n4 = new TreeNode(4);
const n2 = new TreeNode(2, n7, n4);
const n5 = new TreeNode(5, n6, n2);
const n1 = new TreeNode(1, new TreeNode(0), new TreeNode(8));
const root = new TreeNode(3, n5, n1);

const ans1 = lcaBinaryTree(root, n6, n4); // 分居两侧 -> 5
const ans2 = lcaBinaryTree(root, n5, n4); // 互为祖孙 -> 5
const ans3 = lcaBinaryTree(root, n6, n1); // 跨根节点 -> 3

// 构造 BST: 20 -> (10 -> (5, 15), 30)
const bst = new TreeNode(20, new TreeNode(10, new TreeNode(5), new TreeNode(15)), new TreeNode(30));
const ansBst = lcaBST(bst, 5, 15);

console.log("LCA(6,4):", ans1.val, "LCA(5,4):", ans2.val, "LCA(6,1):", ans3.val, "BST LCA(5,15):", ansBst.val);
console.log(
  ans1.val === 5 && ans2.val === 5 && ans3.val === 3 && ansBst.val === 10
    ? "✅ 二叉树后序 LCA 与 BST 迭代 LCA 校验全部通过"
    : "❌ LCA 结果异常"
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

function lcaBinaryTree(
  root: TreeNode | null,
  p: TreeNode,
  q: TreeNode
): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const left = lcaBinaryTree(root.left, p, q);
  const right = lcaBinaryTree(root.right, p, q);
  if (left && right) return root;
  return left ?? right;
}

function lcaBST(root: TreeNode | null, pVal: number, qVal: number): TreeNode | null {
  let curr = root;
  while (curr) {
    if (pVal < curr.val && qVal < curr.val) curr = curr.left;
    else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
    else return curr;
  }
  return null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TreeLCA {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static TreeNode lcaBinaryTree(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lcaBinaryTree(root.left, p, q);
        TreeNode right = lcaBinaryTree(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }

    public static TreeNode lcaBST(TreeNode root, int pVal, int qVal) {
        TreeNode curr = root;
        while (curr != null) {
            if (pVal < curr.val && qVal < curr.val) curr = curr.left;
            else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
            else return curr;
        }
        return null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

TreeNode* lcaBinaryTree(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lcaBinaryTree(root->left, p, q);
    TreeNode* right = lcaBinaryTree(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}

TreeNode* lcaBST(TreeNode* root, int pVal, int qVal) {
    TreeNode* curr = root;
    while (curr) {
        if (pVal < curr->val && qVal < curr->val) curr = curr->left;
        else if (pVal > curr->val && qVal > curr->val) curr = curr->right;
        else return curr;
    }
    return nullptr;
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

func lcaBinaryTree(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}
	left := lcaBinaryTree(root.Left, p, q)
	right := lcaBinaryTree(root.Right, p, q)
	if left != nil && right != nil {
		return root
	}
	if left != nil {
		return left
	}
	return right
}

func lcaBST(root *TreeNode, pVal, qVal int) *TreeNode {
	curr := root
	for curr != nil {
		if pVal < curr.Val && qVal < curr.Val {
			curr = curr.Left
		} else if pVal > curr.Val && qVal > curr.Val {
			curr = curr.Right
		} else {
			return curr
		}
	}
	return nil
}
```

</details>


Then explore full $O(\log n)$ Binary Lifting with live tree-distance verification:

#### 💻 Binary Lifting O(log n) Online LCA & Tree Distance

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List

class BinaryLiftingLCA:
    def __init__(self, parent: List[int]):
        n = len(parent)
        self.LOG = max(1, n.bit_length())
        self.depth = [0] * n
        self.up = [[-1] * self.LOG for _ in range(n)]
        children: List[List[int]] = [[] for _ in range(n)]
        root = 0
        for i, p in enumerate(parent):
            self.up[i][0] = p
            if p == -1:
                root = i
            else:
                children[p].append(i)

        q = deque([root])
        while q:
            u = q.popleft()
            for v in children[u]:
                self.depth[v] = self.depth[u] + 1
                q.append(v)

        for k in range(1, self.LOG):
            for u in range(n):
                mid = self.up[u][k - 1]
                self.up[u][k] = -1 if mid == -1 else self.up[mid][k - 1]

    def query(self, u: int, v: int) -> int:
        if self.depth[u] < self.depth[v]:
            u, v = v, u
        diff = self.depth[u] - self.depth[v]
        for k in range(self.LOG):
            if (diff >> k) & 1:
                u = self.up[u][k]
        if u == v:
            return u
        for k in range(self.LOG - 1, -1, -1):
            if self.up[u][k] != self.up[v][k]:
                u = self.up[u][k]
                v = self.up[v][k]
        return self.up[u][0]

    def distance(self, u: int, v: int) -> int:
        ancestor = self.query(u, v)
        return self.depth[u] + self.depth[v] - 2 * self.depth[ancestor]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BinaryLiftingLCA {
  // parent[i] 表示节点 i 的父节点（根的 parent 为 -1），节点编号 0..n-1
  constructor(parent) {
    const n = parent.length;
    this.LOG = Math.max(1, Math.ceil(Math.log2(n + 1)));
    this.depth = new Array(n).fill(0);
    this.up = Array.from({ length: n }, () => new Array(this.LOG).fill(-1));

    const children = Array.from({ length: n }, () => []);
    let root = 0;
    for (let i = 0; i < n; i++) {
      this.up[i][0] = parent[i];
      if (parent[i] === -1) root = i;
      else children[parent[i]].push(i);
    }

    // BFS 统计每个节点深度
    const q = [root];
    for (let head = 0; head < q.length; head++) {
      const u = q[head];
      for (const v of children[u]) {
        this.depth[v] = this.depth[u] + 1;
        q.push(v);
      }
    }

    // 外层从小到大枚举步长 k，内层枚举所有节点 u
    for (let k = 1; k < this.LOG; k++) {
      for (let u = 0; u < n; u++) {
        const mid = this.up[u][k - 1];
        this.up[u][k] = mid === -1 ? -1 : this.up[mid][k - 1];
      }
    }
  }

  query(u, v) {
    if (this.depth[u] < this.depth[v]) [u, v] = [v, u];
    // 第一步：按二进制位把更深的 u 抬到与 v 同一深度
    let diff = this.depth[u] - this.depth[v];
    for (let k = 0; k < this.LOG; k++) {
      if ((diff >> k) & 1) u = this.up[u][k];
    }
    if (u === v) return u;

    // 第二步：从大到小同步试跳，停在 LCA 正下方
    for (let k = this.LOG - 1; k >= 0; k--) {
      if (this.up[u][k] !== this.up[v][k]) {
        u = this.up[u][k];
        v = this.up[v][k];
      }
    }
    return this.up[u][0];
  }

  distance(u, v) {
    const ancestor = this.query(u, v);
    return this.depth[u] + this.depth[v] - 2 * this.depth[ancestor];
  }
}

// 构造深树: 0->1->2->3->4->5->6，同时 1->7（v=7 在深度 2，u=6 在深度 6）
const parent = [-1, 0, 1, 2, 3, 4, 5, 1];
const bl = new BinaryLiftingLCA(parent);
const lca67 = bl.query(6, 7);
const dist67 = bl.distance(6, 7);
const lca63 = bl.query(6, 3);
console.log("LCA(6, 7):", lca67, "树上距离:", dist67, "LCA(6, 3):", lca63);
console.log(
  lca67 === 1 && dist67 === 6 && lca63 === 3
    ? "✅ 二进制倍增 LCA 与树上距离计算全部通过"
    : "❌ 倍增表计算有误"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BinaryLiftingLCA {
  private readonly LOG: number;
  private readonly depth: number[];
  private readonly up: number[][];

  constructor(parent: number[]) {
    const n = parent.length;
    this.LOG = Math.max(1, Math.ceil(Math.log2(n + 1)));
    this.depth = new Array<number>(n).fill(0);
    this.up = Array.from({ length: n }, () => new Array<number>(this.LOG).fill(-1));

    const children: number[][] = Array.from({ length: n }, () => []);
    let root = 0;
    for (let i = 0; i < n; i++) {
      this.up[i][0] = parent[i];
      if (parent[i] === -1) root = i;
      else children[parent[i]].push(i);
    }

    const q = [root];
    for (let head = 0; head < q.length; head++) {
      const u = q[head];
      for (const v of children[u]) {
        this.depth[v] = this.depth[u] + 1;
        q.push(v);
      }
    }

    for (let k = 1; k < this.LOG; k++) {
      for (let u = 0; u < n; u++) {
        const mid = this.up[u][k - 1];
        this.up[u][k] = mid === -1 ? -1 : this.up[mid][k - 1];
      }
    }
  }

  query(u: number, v: number): number {
    if (this.depth[u] < this.depth[v]) [u, v] = [v, u];
    const diff = this.depth[u] - this.depth[v];
    for (let k = 0; k < this.LOG; k++) {
      if ((diff >> k) & 1) u = this.up[u][k];
    }
    if (u === v) return u;
    for (let k = this.LOG - 1; k >= 0; k--) {
      if (this.up[u][k] !== this.up[v][k]) {
        u = this.up[u][k];
        v = this.up[v][k];
      }
    }
    return this.up[u][0];
  }

  distance(u: number, v: number): number {
    const ancestor = this.query(u, v);
    return this.depth[u] + this.depth[v] - 2 * this.depth[ancestor];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BinaryLiftingLCA {
    private final int LOG;
    private final int[] depth;
    private final int[][] up;

    public BinaryLiftingLCA(int[] parent) {
        int n = parent.length;
        this.LOG = Math.max(1, 32 - Integer.numberOfLeadingZeros(n));
        this.depth = new int[n];
        this.up = new int[n][LOG];
        List<List<Integer>> children = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            Arrays.fill(up[i], -1);
            children.add(new ArrayList<>());
        }
        int root = 0;
        for (int i = 0; i < n; i++) {
            up[i][0] = parent[i];
            if (parent[i] == -1) root = i;
            else children.get(parent[i]).add(i);
        }
        Queue<Integer> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : children.get(u)) {
                depth[v] = depth[u] + 1;
                q.offer(v);
            }
        }
        for (int k = 1; k < LOG; k++) {
            for (int u = 0; u < n; u++) {
                int mid = up[u][k - 1];
                up[u][k] = mid == -1 ? -1 : up[mid][k - 1];
            }
        }
    }

    public int query(int u, int v) {
        if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
        int diff = depth[u] - depth[v];
        for (int k = 0; k < LOG; k++) {
            if (((diff >> k) & 1) == 1) u = up[u][k];
        }
        if (u == v) return u;
        for (int k = LOG - 1; k >= 0; k--) {
            if (up[u][k] != up[v][k]) {
                u = up[u][k];
                v = up[v][k];
            }
        }
        return up[u][0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <queue>
#include <vector>

class BinaryLiftingLCA {
    int LOG;
    std::vector<int> depth;
    std::vector<std::vector<int>> up;

public:
    explicit BinaryLiftingLCA(const std::vector<int>& parent) {
        int n = static_cast<int>(parent.size());
        LOG = std::max(1, static_cast<int>(std::ceil(std::log2(n + 1))));
        depth.assign(n, 0);
        up.assign(n, std::vector<int>(LOG, -1));
        std::vector<std::vector<int>> children(n);
        int root = 0;
        for (int i = 0; i < n; ++i) {
            up[i][0] = parent[i];
            if (parent[i] == -1) root = i;
            else children[parent[i]].push_back(i);
        }
        std::queue<int> q;
        q.push(root);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : children[u]) { depth[v] = depth[u] + 1; q.push(v); }
        }
        for (int k = 1; k < LOG; ++k) {
            for (int u = 0; u < n; ++u) {
                int mid = up[u][k - 1];
                up[u][k] = mid == -1 ? -1 : up[mid][k - 1];
            }
        }
    }

    int query(int u, int v) const {
        if (depth[u] < depth[v]) std::swap(u, v);
        int diff = depth[u] - depth[v];
        for (int k = 0; k < LOG; ++k) if ((diff >> k) & 1) u = up[u][k];
        if (u == v) return u;
        for (int k = LOG - 1; k >= 0; --k) {
            if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }
        }
        return up[u][0];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math/bits"

type BinaryLiftingLCA struct {
	log   int
	depth []int
	up    [][]int
}

func NewBinaryLiftingLCA(parent []int) *BinaryLiftingLCA {
	n := len(parent)
	log := bits.Len(uint(n))
	if log < 1 {
		log = 1
	}
	depth := make([]int, n)
	up := make([][]int, n)
	children := make([][]int, n)
	root := 0
	for i := 0; i < n; i++ {
		up[i] = make([]int, log)
		for k := range up[i] {
			up[i][k] = -1
		}
		up[i][0] = parent[i]
		if parent[i] == -1 {
			root = i
		} else {
			children[parent[i]] = append(children[parent[i]], i)
		}
	}
	q := []int{root}
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		for _, v := range children[u] {
			depth[v] = depth[u] + 1
			q = append(q, v)
		}
	}
	for k := 1; k < log; k++ {
		for u := 0; u < n; u++ {
			mid := up[u][k-1]
			if mid != -1 {
				up[u][k] = up[mid][k-1]
			}
		}
	}
	return &BinaryLiftingLCA{log: log, depth: depth, up: up}
}

func (b *BinaryLiftingLCA) Query(u, v int) int {
	if b.depth[u] < b.depth[v] {
		u, v = v, u
	}
	diff := b.depth[u] - b.depth[v]
	for k := 0; k < b.log; k++ {
		if (diff>>k)&1 == 1 {
			u = b.up[u][k]
		}
	}
	if u == v {
		return u
	}
	for k := b.log - 1; k >= 0; k-- {
		if b.up[u][k] != b.up[v][k] {
			u = b.up[u][k]
			v = b.up[v][k]
		}
	}
	return b.up[u][0]
}
```

</details>


## Common Interview Variations & Next Steps

Watch for two classic follow-ups: if `p` or `q` might **not exist** in the tree (LC 1644), you must traverse the entire tree without early return and track `foundP && foundQ`; if nodes expose **parent pointers** without giving you `root` (LC 1650), simply run the two-pointer linked-list intersection trick in $O(1)$ space.

1. Practice [Lowest Common Ancestor of a Binary Tree](https://algo.codefather.cn/en/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away.
2. Continue to [Binary Search Tree (BST)](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or check [Sparse Table (RMQ)](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how Euler Tour + RMQ pushes static LCA queries all the way down to $O(1)$.

## Curated LeetCode Practice

- [#236 Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) (Medium)
- [#235 Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) (Medium)
- [#1644 Lowest Common Ancestor of a Binary Tree II](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/) (Medium)
- [#1650 Lowest Common Ancestor of a Binary Tree III](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/) (Medium)

## Frequently Asked Questions

**Q: In LC 236, why does returning immediately upon hitting p still work if q is inside p's subtree?**

Because both p and q are guaranteed to exist in the tree: if q is under p then p is indeed the LCA, and if q is elsewhere its branch will bubble q up so their true fork receives both non-null values and overrides p.

**Q: How must LCA code change if p or q might not exist in the tree (LC 1644)?**

Remove the early return: always recurse into both left and right subtrees first, then check root === p / root === q in post-order while setting foundP and foundQ flags, returning the candidate only when both flags are true.

**Q: Why is finding LCA in a BST much faster than in a plain binary tree?**

BST value ordering tells you immediately whether both targets lie left, both lie right, or split here—pruning half the tree at every step for O(h) time and O(1) iterative space.

**Q: When is it worth implementing Binary Lifting instead of plain post-order DFS?**

Use plain O(n) post-order DFS for one or a few queries. Switch to Binary Lifting when a static tree faces thousands or millions of online LCA or tree-distance queries.

**Q: How do you compute the shortest distance between two tree nodes u and v using LCA?**

Every tree path between u and v goes up to their LCA and back down, so edge count equals depth[u] + depth[v] - 2 * depth[LCA(u, v)] (or root-to-node prefix weights for weighted trees).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
