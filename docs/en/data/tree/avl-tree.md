# AVL Tree (AVL 平衡二叉树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL Tree — Strictly balanced BST (|height diff| ≤ 1) using LL/RR/LR/RL rotations for guaranteed O(log n). Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Intuition First

**AVL Tree** is a foundational pillar of **Tree Data Structures**. In plain English: Strictly balanced BST (|height diff| ≤ 1) using LL/RR/LR/RL rotations for guaranteed O(log n).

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

## When to Reach for AVL Tree

Whenever a problem mentions cues like AVL 平衡二叉树, AVL Tree, avl-tree, 平衡二叉树, or your brute-force draft risks Time Limit Exceeded, check whether **AVL Tree** eliminates the bottleneck.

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
