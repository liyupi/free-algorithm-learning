# AVL Tree (AVL 平衡二叉树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL Tree — Strictly balanced BST (|height diff| ≤ 1) using LL/RR/LR/RL rotations for guaranteed O(log n). Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Keeping Trees From Leaning

When Yupi inserts records with monotonically increasing IDs into a plain BST, every new node lands on the right side. The tree collapses into a slanted stick, dragging search speed from `O(log n)` down to `O(n)`.

Two Soviet mathematicians, Adelson-Velsky and Landis, solved this with the AVL tree. It refuses to let any subtree grow lopsided and rebalances immediately whenever the tree tilts too far.

## Balance Factor in Plain Terms

Every node tracks its height and computes a balance factor equal to `height(left) - height(right)`.

An AVL tree enforces a strict rule everywhere. Every node's balance factor must stay in `{-1, 0, 1}`. The moment an insertion or deletion pushes a node to `+2` or `-2`, the tree performs a local rotation to restore balance.

**Because the height is tightly bounded at `O(log n)`, lookups stay predictably fast even on worst-case sorted input.**

## Hand-Tracing a Rotation

Suppose we insert `10`, `20`, and `30` in order.

1. `10` becomes the root, and `20` attaches to its right. Still balanced.
2. `30` attaches to the right of `20`. Now `10` has left height `0` and right height `2`, giving a balance factor of `-2`.
3. Because the heavy side leans right-right (RR), we perform a single left rotation around `10`. Imagine lifting `20` upward so `10` drops down as `20`'s left child while `30` stays on the right.

In one quick move, `20` becomes the new root with `10` on its left and `30` on its right. Tree height shrinks from `3` back to `2`, and the BST ordering rule remains intact.

Every imbalance falls into four shapes. LL fixes with a right rotation, RR fixes with a left rotation, LR runs left-then-right, and RL runs right-then-left.

## Real-World Uses and Pitfalls

AVL trees shine in read-heavy workloads where lookups far outnumber writes, such as in-memory lookup tables or virtual memory range tracking inside the Windows NT kernel.

The catch is maintenance overhead. Deletion can trigger rotations all the way back to the root, so write-heavy systems usually prefer Red-Black trees for fewer structural tweaks. When coding rotations yourself, always remember to update node heights bottom-up right after moving pointers.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class AVLNode:
    def __init__(self, val: int):
        self.val, self.h, self.left, self.right = val, 1, None, None

def height(n: AVLNode | None) -> int:
    return n.h if n else 0

def update(n: AVLNode) -> AVLNode:
    n.h = 1 + max(height(n.left), height(n.right))
    return n

def rotate_right(y: AVLNode) -> AVLNode:
    x = y.left
    y.left, x.right = x.right, y
    update(y)
    return update(x)

def rotate_left(x: AVLNode) -> AVLNode:
    y = x.right
    x.right, y.left = y.left, x
    update(x)
    return update(y)

def insert_avl(n: AVLNode | None, val: int) -> AVLNode:
    if not n:
        return AVLNode(val)
    if val < n.val:
        n.left = insert_avl(n.left, val)
    elif val > n.val:
        n.right = insert_avl(n.right, val)
    else:
        return n
    update(n)
    bf = height(n.left) - height(n.right)
    if bf > 1 and val < n.left.val:
        return rotate_right(n)
    if bf < -1 and val > n.right.val:
        return rotate_left(n)
    if bf > 1 and val > n.left.val:
        n.left = rotate_left(n.left)
        return rotate_right(n)
    if bf < -1 and val < n.right.val:
        n.right = rotate_right(n.right)
        return rotate_left(n)
    return n
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AVLNode {
  constructor(val) { this.val = val; this.h = 1; this.left = null; this.right = null; }
}
const height = (n) => (n ? n.h : 0);
const balance = (n) => (n ? height(n.left) - height(n.right) : 0);
const update = (n) => { n.h = 1 + Math.max(height(n.left), height(n.right)); return n; };

function rotateRight(y) {
  const x = y.left;
  y.left = x.right;
  x.right = y;
  update(y);
  return update(x);
}

function rotateLeft(x) {
  const y = x.right;
  x.right = y.left;
  y.left = x;
  update(x);
  return update(y);
}

function insertAVL(node, val) {
  if (!node) return new AVLNode(val);
  if (val < node.val) node.left = insertAVL(node.left, val);
  else if (val > node.val) node.right = insertAVL(node.right, val);
  else return node;

  update(node);
  const bf = balance(node);
  if (bf > 1 && val < node.left.val) return rotateRight(node);            // LL
  if (bf < -1 && val > node.right.val) return rotateLeft(node);           // RR
  if (bf > 1 && val > node.left.val) { node.left = rotateLeft(node.left); return rotateRight(node); }   // LR
  if (bf < -1 && val < node.right.val) { node.right = rotateRight(node.right); return rotateLeft(node); } // RL
  return node;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class AVLNode {
  h = 1;
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  constructor(public val: number) {}
}
const h = (n: AVLNode | null) => n?.h ?? 0;
const upd = (n: AVLNode) => { n.h = 1 + Math.max(h(n.left), h(n.right)); return n; };
const rotR = (y: AVLNode) => { const x = y.left!; y.left = x.right; x.right = y; upd(y); return upd(x); };
const rotL = (x: AVLNode) => { const y = x.right!; x.right = y.left; y.left = x; upd(x); return upd(y); };

export function insertAVL(n: AVLNode | null, val: number): AVLNode {
  if (!n) return new AVLNode(val);
  if (val < n.val) n.left = insertAVL(n.left, val);
  else if (val > n.val) n.right = insertAVL(n.right, val);
  else return n;
  upd(n);
  const bf = h(n.left) - h(n.right);
  if (bf > 1 && val < n.left!.val) return rotR(n);
  if (bf < -1 && val > n.right!.val) return rotL(n);
  if (bf > 1 && val > n.left!.val) { n.left = rotL(n.left!); return rotR(n); }
  if (bf < -1 && val < n.right!.val) { n.right = rotR(n.right!); return rotL(n); }
  return n;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AVLTree {
    static class Node {
        int val, h = 1; Node left, right;
        Node(int v) { val = v; }
    }
    static int h(Node n) { return n == null ? 0 : n.h; }
    static Node upd(Node n) { n.h = 1 + Math.max(h(n.left), h(n.right)); return n; }
    static Node rotR(Node y) { Node x = y.left; y.left = x.right; x.right = y; upd(y); return upd(x); }
    static Node rotL(Node x) { Node y = x.right; x.right = y.left; y.left = x; upd(x); return upd(y); }

    public static Node insert(Node n, int val) {
        if (n == null) return new Node(val);
        if (val < n.val) n.left = insert(n.left, val);
        else if (val > n.val) n.right = insert(n.right, val);
        else return n;
        upd(n);
        int bf = h(n.left) - h(n.right);
        if (bf > 1 && val < n.left.val) return rotR(n);
        if (bf < -1 && val > n.right.val) return rotL(n);
        if (bf > 1 && val > n.left.val) { n.left = rotL(n.left); return rotR(n); }
        if (bf < -1 && val < n.right.val) { n.right = rotR(n.right); return rotL(n); }
        return n;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct AVLNode {
    int val, h = 1;
    AVLNode *left = nullptr, *right = nullptr;
    explicit AVLNode(int v) : val(v) {}
};
int height(AVLNode* n) { return n ? n->h : 0; }
AVLNode* upd(AVLNode* n) { n->h = 1 + std::max(height(n->left), height(n->right)); return n; }
AVLNode* rotR(AVLNode* y) { auto* x = y->left; y->left = x->right; x->right = y; upd(y); return upd(x); }
AVLNode* rotL(AVLNode* x) { auto* y = x->right; x->right = y->left; y->left = x; upd(x); return upd(y); }

AVLNode* insertAVL(AVLNode* n, int val) {
    if (!n) return new AVLNode(val);
    if (val < n->val) n->left = insertAVL(n->left, val);
    else if (val > n->val) n->right = insertAVL(n->right, val);
    else return n;
    upd(n);
    int bf = height(n->left) - height(n->right);
    if (bf > 1 && val < n->left->val) return rotR(n);
    if (bf < -1 && val > n->right->val) return rotL(n);
    if (bf > 1 && val > n->left->val) { n->left = rotL(n->left); return rotR(n); }
    if (bf < -1 && val < n->right->val) { n->right = rotR(n->right); return rotL(n); }
    return n;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type AVLNode struct {
	Val, H      int
	Left, Right *AVLNode
}
func height(n *AVLNode) int { if n == nil { return 0 }; return n.H }
func upd(n *AVLNode) *AVLNode {
	l, r := height(n.Left), height(n.Right)
	if l > r { n.H = l + 1 } else { n.H = r + 1 }
	return n
}
func rotR(y *AVLNode) *AVLNode { x := y.Left; y.Left = x.Right; x.Right = y; upd(y); return upd(x) }
func rotL(x *AVLNode) *AVLNode { y := x.Right; x.Right = y.Left; y.Left = x; upd(x); return upd(y) }

func InsertAVL(n *AVLNode, val int) *AVLNode {
	if n == nil { return &AVLNode{Val: val, H: 1} }
	if val < n.Val { n.Left = InsertAVL(n.Left, val) } else if val > n.Val { n.Right = InsertAVL(n.Right, val) } else { return n }
	upd(n)
	bf := height(n.Left) - height(n.Right)
	if bf > 1 && val < n.Left.Val { return rotR(n) }
	if bf < -1 && val > n.Right.Val { return rotL(n) }
	if bf > 1 && val > n.Left.Val { n.Left = rotL(n.Left); return rotR(n) }
	if bf < -1 && val < n.Right.Val { n.Right = rotR(n.Right); return rotL(n) }
	return n
}
```

</details>

## Curated LeetCode Practice

- [#110 Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) (Easy)
- [#1382 Balance a Binary Search Tree](https://leetcode.com/problems/balance-a-binary-search-tree/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of AVL Tree?**

AVL Tree operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master AVL Tree?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose AVL Tree over alternatives?**

Strictly balanced BST (|height diff| ≤ 1) using LL/RR/LR/RL rotations for guaranteed O(log n). Inside Tree Data Structures workflows, reach for AVL Tree whenever you see AVL 平衡二叉树, AVL Tree, avl-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with AVL Tree?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is AVL Tree actually used in real-world software engineering?**

As a core building block of Tree Data Structures, AVL Tree powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering AVL Tree?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
