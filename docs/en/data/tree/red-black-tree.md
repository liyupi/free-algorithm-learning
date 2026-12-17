# Red-Black Tree (红黑树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Red-Black Tree — Self-balancing BST bounding rotations to O(1) per update — powers Java TreeMap, C++ std::map, Linux CFS. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Relaxing Balance for Faster Writes

Imagine Yupi running a high-throughput timer scheduler that inserts and cancels tens of thousands of jobs per second. An AVL tree keeps searches blazingly fast, yet its strict height rule causes frequent rotations on heavy write traffic.

A Red-Black tree trades a tiny bit of height strictness for dramatically faster updates. Instead of enforcing an exact height difference of 1, it maintains approximate balance using node colors.

## The Five Color Rules

Every node in this BST is painted red or black under five invariants.

1. Every node is either red or black.
2. The root is always black.
3. Every null leaf sentinel counts as black.
4. No red node may have a red child.
5. Every path from a node down to any null leaf contains the exact same number of black nodes (its black-height).

Combine rules 4 and 5 and a clean guarantee falls out. The shortest possible path is all black, while the longest path alternates black and red, so **no root-to-leaf path is ever more than twice as long as any other**. Lookups stay `O(log n)`, while insertions need at most 2 rotations and deletions at most 3.

## Step-by-Step Trace

New nodes always start red so they do not break black-height. Let us insert `10, 20, 30, 40`.

1. Insert `10`. As the root, recolor it black.
2. Insert `20` as red to the right of `10`. No rule is violated.
3. Insert `30` as red to the right of `20`. Now `20` and `30` form a red-red clash. Check the uncle (left of `10`), which is null and thus black. Left-rotate at `10`, paint `20` black, and paint `10` red. Now `20`(B) has children `10`(R) and `30`(R).
4. Insert `40` as red to the right of `30`. Another red-red clash appears, yet this time the uncle `10` is red. Skip rotation completely, recolor `30` and `10` black, paint `20` red, then flip root `20` back to black.

## Real-World Uses and Pitfalls

Red-Black trees power Java `TreeMap`, Java `HashMap` bucket treeification, C++ `std::map`, and the Linux kernel CFS scheduler and `epoll` subsystem.

The biggest study trap is trying to memorize twenty symmetric branches blindly. Anchor on the core mental model instead. When a red-red violation happens, a red uncle means pure recoloring, while a black uncle means rotation plus recoloring.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
RED, BLACK = True, False

class RBNode:
    def __init__(self, val: int, color: bool = RED):
        self.val, self.color, self.left, self.right = val, color, None, None

def is_red(n: RBNode | None) -> bool:
    return bool(n and n.color is RED)

def rot_l(h: RBNode) -> RBNode:
    x = h.right
    h.right, x.left = x.left, h
    x.color, h.color = h.color, RED
    return x

def rot_r(h: RBNode) -> RBNode:
    x = h.left
    h.left, x.right = x.right, h
    x.color, h.color = h.color, RED
    return x

def insert_rb(root: RBNode | None, val: int) -> RBNode:
    def put(h: RBNode | None) -> RBNode:
        if not h:
            return RBNode(val, RED)
        if val < h.val:
            h.left = put(h.left)
        elif val > h.val:
            h.right = put(h.right)
        if is_red(h.right) and not is_red(h.left):
            h = rot_l(h)
        if is_red(h.left) and is_red(h.left.left):
            h = rot_r(h)
        if is_red(h.left) and is_red(h.right):
            h.color, h.left.color, h.right.color = RED, BLACK, BLACK
        return h
    root = put(root)
    root.color = BLACK
    return root
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 左倾红黑树（LLRB，Robert Sedgewick 经典精简实现，与 2-3 树完全等价）
const RED = true, BLACK = false;
class RBNode {
  constructor(val, color = RED) {
    this.val = val; this.color = color; this.left = null; this.right = null;
  }
}
const isRed = (n) => Boolean(n && n.color === RED);

function rotateLeft(h) {
  const x = h.right;
  h.right = x.left;
  x.left = h;
  x.color = h.color;
  h.color = RED;
  return x;
}
function rotateRight(h) {
  const x = h.left;
  h.left = x.right;
  x.right = h;
  x.color = h.color;
  h.color = RED;
  return x;
}
function flipColors(h) {
  h.color = RED;
  h.left.color = BLACK;
  h.right.color = BLACK;
}

function insertLLRB(h, val) {
  if (!h) return new RBNode(val, RED);
  if (val < h.val) h.left = insertLLRB(h.left, val);
  else if (val > h.val) h.right = insertLLRB(h.right, val);

  if (isRed(h.right) && !isRed(h.left)) h = rotateLeft(h);
  if (isRed(h.left) && isRed(h.left.left)) h = rotateRight(h);
  if (isRed(h.left) && isRed(h.right)) flipColors(h);
  return h;
}

function insertRB(root, val) {
  root = insertLLRB(root, val);
  root.color = BLACK; // 根节点永为黑色
  return root;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const RED = true, BLACK = false;
export class RBNode {
  left: RBNode | null = null;
  right: RBNode | null = null;
  constructor(public val: number, public color = RED) {}
}
const isRed = (n: RBNode | null) => Boolean(n && n.color === RED);
const rotL = (h: RBNode) => { const x = h.right!; h.right = x.left; x.left = h; x.color = h.color; h.color = RED; return x; };
const rotR = (h: RBNode) => { const x = h.left!; h.left = x.right; x.right = h; x.color = h.color; h.color = RED; return x; };
const flip = (h: RBNode) => { h.color = RED; h.left!.color = BLACK; h.right!.color = BLACK; };

function put(h: RBNode | null, val: number): RBNode {
  if (!h) return new RBNode(val, RED);
  if (val < h.val) h.left = put(h.left, val);
  else if (val > h.val) h.right = put(h.right, val);
  if (isRed(h.right) && !isRed(h.left)) h = rotL(h);
  if (isRed(h.left) && isRed(h.left!.left)) h = rotR(h);
  if (isRed(h.left) && isRed(h.right)) flip(h);
  return h;
}
export function insertRB(root: RBNode | null, val: number): RBNode {
  const r = put(root, val); r.color = BLACK; return r;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class RedBlackTree {
    private static final boolean RED = true, BLACK = false;
    static class Node {
        int val; boolean color; Node left, right;
        Node(int v, boolean c) { val = v; color = c; }
    }
    private static boolean isRed(Node n) { return n != null && n.color == RED; }
    private static Node rotL(Node h) { Node x = h.right; h.right = x.left; x.left = h; x.color = h.color; h.color = RED; return x; }
    private static Node rotR(Node h) { Node x = h.left; h.left = x.right; x.right = h; x.color = h.color; h.color = RED; return x; }
    private static void flip(Node h) { h.color = RED; h.left.color = BLACK; h.right.color = BLACK; }

    public static Node insert(Node root, int val) {
        root = put(root, val);
        root.color = BLACK;
        return root;
    }
    private static Node put(Node h, int val) {
        if (h == null) return new Node(val, RED);
        if (val < h.val) h.left = put(h.left, val);
        else if (val > h.val) h.right = put(h.right, val);
        if (isRed(h.right) && !isRed(h.left)) h = rotL(h);
        if (isRed(h.left) && isRed(h.left.left)) h = rotR(h);
        if (isRed(h.left) && isRed(h.right)) flip(h);
        return h;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct RBNode {
    int val;
    bool red = true;
    RBNode *left = nullptr, *right = nullptr;
    explicit RBNode(int v) : val(v) {}
};
bool isRed(RBNode* n) { return n && n->red; }
RBNode* rotL(RBNode* h) { auto* x = h->right; h->right = x->left; x->left = h; x->red = h->red; h->red = true; return x; }
RBNode* rotR(RBNode* h) { auto* x = h->left; h->left = x->right; x->right = h; x->red = h->red; h->red = true; return x; }
void flip(RBNode* h) { h->red = true; h->left->red = false; h->right->red = false; }

RBNode* putRB(RBNode* h, int val) {
    if (!h) return new RBNode(val);
    if (val < h->val) h->left = putRB(h->left, val);
    else if (val > h->val) h->right = putRB(h->right, val);
    if (isRed(h->right) && !isRed(h->left)) h = rotL(h);
    if (isRed(h->left) && isRed(h->left->left)) h = rotR(h);
    if (isRed(h->left) && isRed(h->right)) flip(h);
    return h;
}
RBNode* insertRB(RBNode* root, int val) { root = putRB(root, val); root->red = false; return root; }
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type RBNode struct {
	Val         int
	Red         bool
	Left, Right *RBNode
}
func isRed(n *RBNode) bool { return n != nil && n.Red }
func rotL(h *RBNode) *RBNode { x := h.Right; h.Right = x.Left; x.Left = h; x.Red = h.Red; h.Red = true; return x }
func rotR(h *RBNode) *RBNode { x := h.Left; h.Left = x.Right; x.Right = h; x.Red = h.Red; h.Red = true; return x }

func InsertRB(root *RBNode, val int) *RBNode {
	var put func(*RBNode) *RBNode
	put = func(h *RBNode) *RBNode {
		if h == nil { return &RBNode{Val: val, Red: true} }
		if val < h.Val { h.Left = put(h.Left) } else if val > h.Val { h.Right = put(h.Right) }
		if isRed(h.Right) && !isRed(h.Left) { h = rotL(h) }
		if isRed(h.Left) && isRed(h.Left.Left) { h = rotR(h) }
		if isRed(h.Left) && isRed(h.Right) { h.Red = true; h.Left.Red = false; h.Right.Red = false }
		return h
	}
	root = put(root)
	root.Red = false
	return root
}
```

</details>

## Curated LeetCode Practice

- [#220 Contains Duplicate III](https://leetcode.com/problems/contains-duplicate-iii/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Red-Black Tree?**

Red-Black Tree operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Red-Black Tree?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Red-Black Tree over alternatives?**

Self-balancing BST bounding rotations to O(1) per update — powers Java TreeMap, C++ std::map, Linux CFS. Inside Tree Data Structures workflows, reach for Red-Black Tree whenever you see 红黑树, Red-Black Tree, red-black-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Red-Black Tree?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Red-Black Tree actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Red-Black Tree powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Red-Black Tree?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
