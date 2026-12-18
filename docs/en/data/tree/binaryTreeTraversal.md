# Binary Tree Traversals (二叉树遍历专题)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Tree Traversal visits every node in a tree in a systematic, deterministic order—organized into three depth-first orders (Preorder, Inorder, Postorder) and one breadth-first Level-Order sweep.

All three DFS orders follow the exact same path around the tree and differ solely in when they record the current node; an explicit stack removes recursion-depth limits, a FIFO queue powers layer-by-layer BFS, and Morris traversal threads null links for O(1) extra space.

The key engineering intuition is data flow: pick Preorder to push context top-down, Inorder to extract sorted BST sequences, Postorder to aggregate subtree results bottom-up, and Level-Order whenever depth or layer boundaries matter.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

![Binary Tree Traversals Whiteboard Diagram](../../../../assets/whiteboard/binaryTreeTraversal-en.jpg)

## Four Traversals Explained Through One Walk Around the Tree

Walking through a branching building without a systematic route guarantees you will either miss a room or revisit hallways twice. **Binary Tree Traversal** gives you four crisp, deterministic orders to visit every node exactly once—split into two families: **Depth-First Search (Preorder, Inorder, Postorder)** and **Breadth-First Search (Level-Order)**.

![Overview of Preorder, Inorder, Postorder, and Level-Order traversals on a 5-node tree](../../../../assets/whiteboard/binaryTreeTraversal-en.jpg)

Instead of memorizing abstract mnemonics like "Root-Left-Right", trace a single continuous dashed contour around the tree—the **Euler Tour**.

![Euler tour showing the three visit moments around each node: Preorder, Inorder, Postorder](../../../../assets/whiteboard/binaryTreeTraversal-dfs-order-en.jpg)

Notice that DFS recursion passes every single node **three times**:
1. Arriving on the **left** (blue dot) — recording here yields **Preorder**.
2. Returning from the left subtree at the **bottom** (yellow dot) — recording here yields **Inorder**.
3. Returning from the right subtree on the **right** (green dot) — recording here yields **Postorder**.

**All three DFS traversals walk the exact same physical route—only the moment you emit `root.val` changes.**

## Explicit Stacks and BFS Level Queues

Five-line recursion is clean, yet on a skewed tree with 100,000 nodes the call stack overflows immediately. Production iterators and interview follow-ups therefore replace implicit recursion with an explicit [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and pair level-by-level sweeps with a [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![Comparison between Iterative DFS Stack (LIFO) and BFS Level-Order Queue (FIFO)](../../../../assets/whiteboard/binaryTreeTraversal-stack-queue-en.jpg)

For iterative **Preorder**, push the **right child first and left child second** onto the LIFO stack so the left child sits on top and gets popped first. For iterative **Inorder**, walk all the way down the left spine pushing nodes, pop one to record, then pivot into its right subtree. For iterative **Postorder**, track the last visited child with a `prev` pointer (or reverse a modified Root-Right-Left preorder).

For **BFS Level-Order**, snapshot `const levelSize = queue.length` at the start of every outer loop iteration. Without freezing `levelSize`, newly enqueued next-level children bleed into the current level and destroy layer boundaries.

## Morris Traversal: Achieving O(1) Extra Space

Why do recursion and explicit stacks need $O(h)$ memory? Only to remember how to return to an ancestor after finishing its left subtree. **Morris Traversal** exploits the fact that more than half of all child pointers in any binary tree are unused `null` links.

Before stepping into `curr.left`, Morris finds `curr`'s inorder predecessor (the rightmost node of `curr.left`) and temporarily points `pred.right = curr`—building a temporary bridge back up. When traversal finishes the left subtree and crosses that bridge back to `curr`, Morris detects the link, restores `pred.right = null` to leave the tree untouched, and moves right. Every edge is traversed at most 3 times: **$O(n)$ time and strict $O(1)$ extra space**.

| Implementation | Time | Extra Space | Best Fit |
| --- | --- | --- | --- |
| Recursive DFS (Pre / In / Post) | $O(n)$ | $O(h)$ call stack | Concise default for interviews and balanced trees |
| Iterative Stack DFS | $O(n)$ | $O(h)$ heap stack | Deep/skewed trees, resumable iterators |
| Queue BFS Level-Order | $O(n)$ | $O(w)$ max width | Layer grouping, minimum depth, shortest tree hops |
| Morris Threaded Traversal | $O(n)$ | $O(1)$ | Memory-constrained systems requiring zero stack |

## Matching Each Traversal Order to Real Engineering Tasks

- **Preorder (Top-Down)** excels whenever parents must act before children: serializing trees to disk, cloning ASTs, or printing nested navigation outlines.
- **Inorder (Left-Root-Right)** unlocks sorted extraction from a [Binary Search Tree](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—powering ordered map iterators and range scans.
- **Postorder (Bottom-Up)** is mandatory whenever parents depend on children finishing first: evaluating AST sub-expressions, freeing tree memory in C/C++ without leaking children, calculating subtree sizes, and solving [Lowest Common Ancestor (LCA)](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
- **Level-Order BFS** shines for layer-based UI rendering, org-chart expansion, and early-exit shortest-path checks like minimum depth.

Remember that neither DFS nor BFS always uses less memory: on a wide balanced tree DFS uses $O(\log n)$ while BFS peaks at $O(n/2) = O(n)$; on a tall skewed tree DFS blows up to $O(n)$ while BFS holds just 1 node in $O(1)$. Dive deeper in [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Recursive, Iterative Stack, BFS & Morris

First, run and cross-check recursive vs. iterative Stack implementations for all three DFS orders:

#### 💻 Preorder / Inorder / Postorder: Recursive vs. Iterative Stack

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def preorder_iter(root: Optional[TreeNode]) -> List[int]:
    if not root:
        return []
    res, stack = [], [root]
    while stack:
        node = stack.pop()
        res.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return res

def inorder_iter(root: Optional[TreeNode]) -> List[int]:
    res, stack, curr = [], [], root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        res.append(curr.val)
        curr = curr.right
    return res

def postorder_iter(root: Optional[TreeNode]) -> List[int]:
    res, stack, curr, prev = [], [], root, None
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        top = stack[-1]
        if top.right and top.right is not prev:
            curr = top.right
        else:
            res.append(top.val)
            prev = stack.pop()
    return res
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

// 递归统一骨架：区别仅在 res.push(node.val) 的位置
function dfsRecursive(root) {
  const pre = [], ino = [], post = [];
  function walk(node) {
    if (!node) return;
    pre.push(node.val);   // 刚到达（前序）
    walk(node.left);
    ino.push(node.val);   // 左子树回来（中序）
    walk(node.right);
    post.push(node.val);  // 右子树回来（后序）
  }
  walk(root);
  return { pre, ino, post };
}

// 显式栈迭代：前序（先压右、再压左）
function preorderIter(root) {
  if (!root) return [];
  const res = [], stack = [root];
  while (stack.length) {
    const node = stack.pop();
    res.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return res;
}

// 显式栈迭代：中序（一路向左压栈，弹栈记录再转右）
function inorderIter(root) {
  const res = [], stack = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

// 显式栈迭代：后序（借助 prev 记录刚完成的右子树）
function postorderIter(root) {
  const res = [], stack = [];
  let curr = root, prev = null;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== prev) {
      curr = top.right;
    } else {
      res.push(top.val);
      prev = stack.pop();
    }
  }
  return res;
}

// 测试树: 1 -> (2 -> (4, 5), 3)
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
const rec = dfsRecursive(root);
const p = preorderIter(root), i = inorderIter(root), po = postorderIter(root);
console.log("前序:", p, "中序:", i, "后序:", po);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
console.log(
  eq(rec.pre, p) && eq(rec.ino, i) && eq(rec.post, po) && eq(p, [1, 2, 4, 5, 3])
    ? "✅ 前中后序递归与迭代栈完全一致通过"
    : "❌ 遍历结果不匹配"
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

function preorderIter(root: TreeNode | null): number[] {
  if (!root) return [];
  const res: number[] = [];
  const stack: TreeNode[] = [root];
  while (stack.length > 0) {
    const node = stack.pop()!;
    res.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return res;
}

function inorderIter(root: TreeNode | null): number[] {
  const res: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

function postorderIter(root: TreeNode | null): number[] {
  const res: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  let prev: TreeNode | null = null;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== prev) {
      curr = top.right;
    } else {
      res.push(top.val);
      prev = stack.pop()!;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeTraversalsDFS {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static List<Integer> preorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            res.add(node.val);
            if (node.right != null) stack.push(node.right);
            if (node.left != null) stack.push(node.left);
        }
        return res;
    }

    public static List<Integer> inorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            res.add(curr.val);
            curr = curr.right;
        }
        return res;
    }

    public static List<Integer> postorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root, prev = null;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            TreeNode top = stack.peek();
            if (top.right != null && top.right != prev) {
                curr = top.right;
            } else {
                res.add(top.val);
                prev = stack.pop();
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <vector>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

std::vector<int> preorderIter(TreeNode* root) {
    std::vector<int> res;
    if (!root) return res;
    std::stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* node = st.top(); st.pop();
        res.push_back(node->val);
        if (node->right) st.push(node->right);
        if (node->left) st.push(node->left);
    }
    return res;
}

std::vector<int> inorderIter(TreeNode* root) {
    std::vector<int> res;
    std::stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        res.push_back(curr->val);
        curr = curr->right;
    }
    return res;
}

std::vector<int> postorderIter(TreeNode* root) {
    std::vector<int> res;
    std::stack<TreeNode*> st;
    TreeNode *curr = root, *prev = nullptr;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        TreeNode* top = st.top();
        if (top->right && top->right != prev) {
            curr = top->right;
        } else {
            res.push_back(top->val);
            prev = top;
            st.pop();
        }
    }
    return res;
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

func preorderIter(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	res := []int{}
	stack := []*TreeNode{root}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		res = append(res, node.Val)
		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
	}
	return res
}

func inorderIter(root *TreeNode) []int {
	res := []int{}
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		curr = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		res = append(res, curr.Val)
		curr = curr.Right
	}
	return res
}
```

</details>


Next, run level-grouped BFS and $O(1)$-space Morris Inorder traversal (including a structural integrity check confirming every temporary bridge is removed):

#### 💻 BFS Level-Order Queue & O(1)-Space Morris Inorder

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def level_order(root: Optional[TreeNode]) -> List[List[int]]:
    if not root:
        return []
    levels, q = [], deque([root])
    while q:
        level_size = len(q)
        layer = []
        for _ in range(level_size):
            node = q.popleft()
            layer.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(layer)
    return levels

def morris_inorder(root: Optional[TreeNode]) -> List[int]:
    res, curr = [], root
    while curr:
        if not curr.left:
            res.append(curr.val)
            curr = curr.right
        else:
            pred = curr.left
            while pred.right and pred.right is not curr:
                pred = pred.right
            if not pred.right:
                pred.right = curr
                curr = curr.left
            else:
                pred.right = None
                res.append(curr.val)
                curr = curr.right
    return res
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

// BFS 按层分组遍历（头指针 head 避免 shift() 退化）
function levelOrder(root) {
  if (!root) return [];
  const levels = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const levelSize = queue.length - head; // 锁定当前层节点个数
    const layer = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      layer.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(layer);
  }
  return levels;
}

// O(1) 额外空间 Morris 中序遍历（搭临时桥 -> 遍历 -> 拆桥复原）
function morrisInorder(root) {
  const res = [];
  let curr = root;
  while (curr) {
    if (!curr.left) {
      res.push(curr.val);
      curr = curr.right;
    } else {
      let pred = curr.left;
      while (pred.right && pred.right !== curr) pred = pred.right;
      if (!pred.right) {
        pred.right = curr; // 搭起返回当前节点的临时便桥
        curr = curr.left;
      } else {
        pred.right = null; // 拆桥恢复原树结构
        res.push(curr.val);
        curr = curr.right;
      }
    }
  }
  return res;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
const layers = levelOrder(root);
const morris = morrisInorder(root);
const afterLayers = levelOrder(root); // 校验 Morris 后原树完好无损
console.log("BFS 分层:", JSON.stringify(layers), "Morris 中序:", morris);
console.log(
  JSON.stringify(layers) === "[[1],[2,3],[4,5]]" &&
  JSON.stringify(morris) === "[4,2,5,1,3]" &&
  JSON.stringify(afterLayers) === JSON.stringify(layers)
    ? "✅ BFS 层序与 O(1) 空间 Morris 遍历全部通过"
    : "❌ 请检查遍历实现"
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

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const levels: number[][] = [];
  const queue: TreeNode[] = [root];
  let head = 0;
  while (head < queue.length) {
    const levelSize = queue.length - head;
    const layer: number[] = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      layer.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(layer);
  }
  return levels;
}

function morrisInorder(root: TreeNode | null): number[] {
  const res: number[] = [];
  let curr = root;
  while (curr) {
    if (!curr.left) {
      res.push(curr.val);
      curr = curr.right;
    } else {
      let pred = curr.left;
      while (pred.right && pred.right !== curr) pred = pred.right;
      if (!pred.right) {
        pred.right = curr;
        curr = curr.left;
      } else {
        pred.right = null;
        res.push(curr.val);
        curr = curr.right;
      }
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeBfsAndMorris {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int levelSize = q.size();
            List<Integer> layer = new ArrayList<>(levelSize);
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = q.poll();
                layer.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            levels.add(layer);
        }
        return levels;
    }

    public static List<Integer> morrisInorder(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left == null) {
                res.add(curr.val);
                curr = curr.right;
            } else {
                TreeNode pred = curr.left;
                while (pred.right != null && pred.right != curr) pred = pred.right;
                if (pred.right == null) {
                    pred.right = curr;
                    curr = curr.left;
                } else {
                    pred.right = null;
                    res.add(curr.val);
                    curr = curr.right;
                }
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

std::vector<std::vector<int>> levelOrder(TreeNode* root) {
    std::vector<std::vector<int>> levels;
    if (!root) return levels;
    std::queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int levelSize = static_cast<int>(q.size());
        std::vector<int> layer;
        for (int i = 0; i < levelSize; ++i) {
            TreeNode* node = q.front(); q.pop();
            layer.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        levels.push_back(std::move(layer));
    }
    return levels;
}

std::vector<int> morrisInorder(TreeNode* root) {
    std::vector<int> res;
    TreeNode* curr = root;
    while (curr) {
        if (!curr->left) {
            res.push_back(curr->val);
            curr = curr->right;
        } else {
            TreeNode* pred = curr->left;
            while (pred->right && pred->right != curr) pred = pred->right;
            if (!pred->right) {
                pred->right = curr;
                curr = curr->left;
            } else {
                pred->right = nullptr;
                res.push_back(curr->val);
                curr = curr->right;
            }
        }
    }
    return res;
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

func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return nil
	}
	levels := [][]int{}
	q := []*TreeNode{root}
	for len(q) > 0 {
		levelSize := len(q)
		layer := make([]int, 0, levelSize)
		for i := 0; i < levelSize; i++ {
			node := q[0]
			q = q[1:]
			layer = append(layer, node.Val)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		levels = append(levels, layer)
	}
	return levels
}

func morrisInorder(root *TreeNode) []int {
	res := []int{}
	curr := root
	for curr != nil {
		if curr.Left == nil {
			res = append(res, curr.Val)
			curr = curr.Right
		} else {
			pred := curr.Left
			for pred.Right != nil && pred.Right != curr {
				pred = pred.Right
			}
			if pred.Right == nil {
				pred.Right = curr
				curr = curr.Left
			} else {
				pred.Right = nil
				res = append(res, curr.Val)
				curr = curr.Right
			}
		}
	}
	return res
}
```

</details>


## What to Learn Next

1. Lock in muscle memory on [Binary Tree Inorder Traversal](https://algo.codefather.cn/en/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Binary Tree Level Order Traversal](https://algo.codefather.cn/en/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Construct Binary Tree from Preorder and Inorder](https://algo.codefather.cn/en/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Advance straight to [Lowest Common Ancestor (LCA)](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see post-order bottom-up aggregation at its sharpest.

## Curated LeetCode Practice

- [#94 Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) (Easy)
- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#105 Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) (Medium)
- [#199 Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) (Medium)
- [#114 Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) (Medium)

## Frequently Asked Questions

**Q: Why do Preorder, Inorder, and Postorder traversals all run in O(n) time?**

Each node is visited a constant number of times and each of the n - 1 edges is traversed once downward and once upward, giving strict O(n) time.

**Q: Why must iterative Preorder push the right child before the left child?**

Because stacks are LIFO, pushing the right child first places the left child on top so the next pop processes the left subtree first.

**Q: Can Preorder and Postorder alone uniquely reconstruct a binary tree?**

Not for general binary trees, because a single child cannot be distinguished as left vs. right. It becomes unique only if the tree is guaranteed to be a Full Binary Tree (every internal node has strictly 2 children).

**Q: How can I quickly decide between DFS and BFS on a tree interview question?**

Reach for BFS whenever the prompt mentions levels, layer aggregates, right-side view, or minimum depth. Reach for DFS for path sums, subtree aggregation, diameters, validation, and LCA.

**Q: Does Morris traversal permanently modify the original binary tree?**

No—when run to completion, every temporary predecessor right link is reset to null on the second visit, leaving the tree identical. Just avoid Morris when multiple threads read the same tree concurrently.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
