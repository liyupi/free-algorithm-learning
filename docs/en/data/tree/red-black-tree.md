# Red-Black Tree (红黑树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Red-Black Tree is an approximately balanced Binary Search Tree that colors each node red or black under five local invariants, guaranteeing that the longest root-to-leaf path is never more than twice as long as the shortest—locking worst-case search, insert, and delete at O(log n).

Unlike strictly balanced AVL trees, Red-Black trees absorb most imbalances through cheap recoloring and bound structural rotations to at most 2 on insertion and 3 on deletion, delivering superior mixed read/write throughput.

They power Java TreeMap and HashMap bucket treeification, C++ std::map, Nginx timers, and Linux's CFS scheduler and epoll subsystem. Anchor on one practical intuition: uniform black-height guards depth, a red uncle fixes double-red by pure recoloring, and only a black uncle triggers a rotation.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Red-Black Tree Whiteboard Diagram](../../../../assets/whiteboard/red-black-tree-en.jpg)

## Why Core Infrastructure Chooses Red-Black Trees

After studying [AVL Trees](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), almost every engineer asks: if AVL trees are slightly shorter and faster for lookups, why do Java's `TreeMap` and `HashMap`, C++'s `std::map`, Nginx timers, and Linux's CFS scheduler and `epoll` all standardize on **Red-Black Trees**?

The answer is pragmatic engineering trade-offs. AVL enforces strict height perfection (|diff| <= 1), which can force cascading $O(\log n)$ rotations during frequent deletions. A **Red-Black Tree** relaxes that bar to "the longest root-to-leaf path is at most twice the shortest," absorbing most imbalances via dirt-cheap color flips and strictly capping rotations at **<= 2 for inserts and <= 3 for deletes**.

## How 5 Local Rules Guarantee the 2× Path Bound

Every node carries a 1-bit color (Red or Black) obeying five invariants:
1. Every node is either **Red** or **Black**.
2. The **root** is always **Black**.
3. Every null leaf (**NIL sentinel**) is treated as **Black**.
4. **No two adjacent Red nodes** (a Red node's children must be Black).
5. Every path from any node down to its descendant NIL leaves passes through the **exact same number of Black nodes**—its **Black-Height ($bh$)**.

Combine Rules 4 and 5 and the height guarantee drops out immediately: the shortest possible path is all-Black ($bh$ nodes), while the longest possible path alternates Black-Red-Black-Red without two Reds ever touching ($2 \times bh$ nodes). Thus height is strictly bounded by $h \le 2 \log_2(n + 1)$, locking every operation at worst-case $O(\log n)$. Conceptually, flattening every red link horizontally turns any Red-Black Tree into an exact 1-to-1 twin of a **2-3-4 [B-Tree](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** where every leaf sits at identical depth.

## Why New Nodes Start Red & The Two Fixup Cases

Newly inserted nodes are always colored **Red** first. Inserting a Black node would instantly break Rule 5 (black-height equality) across the tree, whereas inserting a Red node keeps black-height untouched and at worst introduces a localized double-red violation when parent `P` is also Red.

![Red-Black Tree 2x path bound (fewer rotations) vs. AVL strict balance (minimal height)](../../../../assets/whiteboard/red-black-tree-vs-avl-en.jpg)

![Fixing double-red: Red Uncle pure recoloring (0 rotations) vs. Black Uncle rotate + recolor](../../../../assets/whiteboard/red-black-tree-fixup-en.jpg)

Resolving double-red (`N` and `P` both Red) hinges on just one lookup—the color of **Uncle `U`** (the sibling of `P`):
1. **Red Uncle (Pure Recoloring, 0 Rotations)**: flip `P` and `U` to Black and Grandparent `G` to Red. Local black-height stays identical while double-red disappears; simply move focus up to `G` in case `G` now clashes with its own parent (and force the root Black at the top).
2. **Black Uncle (Rotate + Recolor, Done Immediately)**: straighten zig-zag LR/RL kinks with one rotation on `P`, perform one final rotation on `G`, paint the new subtree top Black and old `G` Red, and exit immediately—at most 2 rotations total.

| Dimension | Plain BST | AVL Tree | Red-Black Tree |
| --- | --- | --- | --- |
| Balance Rule | None | $|h_L - h_R| \le 1$ everywhere | Longest path $\le 2 \times$ shortest |
| Max Height | $n$ | $\le 1.44 \log_2(n+2)$ | $\le 2 \log_2(n+1)$ |
| Insert Rotations | 0 | $\le 1$ single/double | $\le 2$ (mostly recolors) |
| Delete Rotations | 0 | Up to $O(\log n)$ | Strictly $\le 3$ |
| Production Flagships | Prototypes | Windows VAD, read-heavy maps | Java `TreeMap`/`HashMap`, C++ `std::map`, Linux CFS/`epoll` |

## Where Red-Black Trees Dominate Production Systems

- **Java `TreeMap` & JDK 8 `HashMap` Treeification**: `TreeMap` runs directly on a Red-Black Tree; [Chained HashMap](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) converts any bucket reaching 8 colliding nodes (with table capacity >= 64) into a Red-Black Tree to defeat $O(n)$ hash-flooding attacks.
- **C++ STL `std::map` / `std::set`**: Standard implementations back ordered containers with Red-Black Trees for guaranteed $O(\log n)$ bounds and stable element iterators.
- **Linux Kernel CFS & `epoll`**: The Completely Fair Scheduler picks the process with minimum `vruntime` from the leftmost node of a Red-Black Tree, and `epoll` manages tens of thousands of rapidly added/removed file descriptors with minimal rotation overhead.
- **Nginx Timers**: High-churn network timeout queues rely on Red-Black Trees to keep constant-bounded rotation latency under heavy insert/cancel traffic.

Want to know why Redis ZSet prefers [Skip Lists](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or why MySQL InnoDB prefers [B+ Trees](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)? Check [Skip List vs. Red-Black Tree](https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [AVL vs. Red-Black Tree](https://algo.codefather.cn/en/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Insert Fixup, 5-Rule Verifier & Ordered Map API

Run a complete `NIL`-sentinel `RedBlackTree` with full insert fixup (red-uncle recolor + black-uncle rotation) and an automated 5-rule invariant validator tested against sequential keys `1..20`:

#### 💻 Red-Black Tree Insertion Fixup & 5-Rule Invariant Verifier

<details open>
<summary><b>Python</b></summary>

```python
RED = True
BLACK = False

class RBNode:
    def __init__(self, val: int, color: bool = RED):
        self.val = val
        self.color = color
        self.left: "RBNode" = self
        self.right: "RBNode" = self
        self.parent: "RBNode" = self

class RedBlackTree:
    def __init__(self):
        self.NIL = RBNode(0, BLACK)
        self.root = self.NIL

    def _left_rotate(self, x: RBNode) -> None:
        y = x.right
        x.right = y.left
        if y.left is not self.NIL:
            y.left.parent = x
        y.parent = x.parent
        if x.parent is self.NIL:
            self.root = y
        elif x is x.parent.left:
            x.parent.left = y
        else:
            x.parent.right = y
        y.left = x
        x.parent = y

    def _right_rotate(self, x: RBNode) -> None:
        y = x.left
        x.left = y.right
        if y.right is not self.NIL:
            y.right.parent = x
        y.parent = x.parent
        if x.parent is self.NIL:
            self.root = y
        elif x is x.parent.right:
            x.parent.right = y
        else:
            x.parent.left = y
        y.right = x
        x.parent = y

    def insert(self, val: int) -> None:
        z = RBNode(val, RED)
        z.left = z.right = z.parent = self.NIL
        y, x = self.NIL, self.root
        while x is not self.NIL:
            y = x
            if val < x.val:
                x = x.left
            elif val > x.val:
                x = x.right
            else:
                return
        z.parent = y
        if y is self.NIL:
            self.root = z
        elif val < y.val:
            y.left = z
        else:
            y.right = z
        self._fix_insert(z)

    def _fix_insert(self, z: RBNode) -> None:
        while z.parent.color == RED:
            grand = z.parent.parent
            if z.parent is grand.left:
                uncle = grand.right
                if uncle.color == RED:
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.right:
                        z = z.parent
                        self._left_rotate(z)
                    z.parent.color = BLACK
                    grand.color = RED
                    self._right_rotate(grand)
            else:
                uncle = grand.left
                if uncle.color == RED:
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.left:
                        z = z.parent
                        self._right_rotate(z)
                    z.parent.color = BLACK
                    grand.color = RED
                    self._left_rotate(grand)
        self.root.color = BLACK
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const RED = true;
const BLACK = false;

class RBNode {
  constructor(val, color = RED, left = null, right = null, parent = null) {
    this.val = val;
    this.color = color;
    this.left = left;
    this.right = right;
    this.parent = parent;
  }
}

class RedBlackTree {
  constructor() {
    this.NIL = new RBNode(null, BLACK); // 统一黑色空哨兵
    this.root = this.NIL;
    this.rotations = 0;
  }

  leftRotate(x) {
    this.rotations++;
    const y = x.right;
    x.right = y.left;
    if (y.left !== this.NIL) y.left.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x;
    x.parent = y;
  }

  rightRotate(x) {
    this.rotations++;
    const y = x.left;
    x.left = y.right;
    if (y.right !== this.NIL) y.right.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x;
    x.parent = y;
  }

  insert(val) {
    const z = new RBNode(val, RED, this.NIL, this.NIL, this.NIL);
    let y = this.NIL;
    let x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (val < x.val) x = x.left;
      else if (val > x.val) x = x.right;
      else return; // 去重
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (val < y.val) y.left = z;
    else y.right = z;
    this.fixInsert(z);
  }

  fixInsert(z) {
    while (z.parent.color === RED) {
      const grand = z.parent.parent;
      if (z.parent === grand.left) {
        const uncle = grand.right;
        if (uncle.color === RED) {
          // 情况 1：红叔 -> 纯变色，0 旋转，焦点上移到祖父
          z.parent.color = BLACK;
          uncle.color = BLACK;
          grand.color = RED;
          z = grand;
        } else {
          // 情况 2：黑叔 -> LR 先左旋拉直，再右旋祖父并换色
          if (z === z.parent.right) {
            z = z.parent;
            this.leftRotate(z);
          }
          z.parent.color = BLACK;
          grand.color = RED;
          this.rightRotate(grand);
        }
      } else {
        const uncle = grand.left;
        if (uncle.color === RED) {
          z.parent.color = BLACK;
          uncle.color = BLACK;
          grand.color = RED;
          z = grand;
        } else {
          if (z === z.parent.left) {
            z = z.parent;
            this.rightRotate(z);
          }
          z.parent.color = BLACK;
          grand.color = RED;
          this.leftRotate(grand);
        }
      }
    }
    this.root.color = BLACK; // 兜底守住规则 2：根必为黑
  }

  // 全自动校验 5 条红黑规则与 BST 有序性
  validate() {
    if (this.root !== this.NIL && this.root.color !== BLACK) return { ok: false, blackHeight: 0, maxDepth: 0 };
    const check = (node, lo, hi) => {
      if (node === this.NIL) return { ok: true, bh: 1, depth: 0 };
      if (node.val <= lo || node.val >= hi) return { ok: false, bh: 0, depth: 0 };
      if (node.color === RED && (node.left.color === RED || node.right.color === RED)) {
        return { ok: false, bh: 0, depth: 0 }; // 禁止双红相邻
      }
      const L = check(node.left, lo, node.val);
      const R = check(node.right, node.val, hi);
      if (!L.ok || !R.ok || L.bh !== R.bh) return { ok: false, bh: 0, depth: 0 };
      return {
        ok: true,
        bh: L.bh + (node.color === BLACK ? 1 : 0),
        depth: 1 + Math.max(L.depth, R.depth),
      };
    };
    const res = check(this.root, -Infinity, Infinity);
    return { ok: res.ok, blackHeight: res.bh, maxDepth: res.depth };
  }
}

// 连续插入 1..20（最容易让普通 BST 退化的数据）
const rbt = new RedBlackTree();
for (let i = 1; i <= 20; i++) rbt.insert(i);
const report = rbt.validate();
console.log("插入 1..20 后最大深度:", report.maxDepth, "黑高:", report.blackHeight, "累计旋转:", rbt.rotations);
console.log(
  report.ok && report.maxDepth <= 6
    ? "✅ 红黑树 5 条规则体检与插入修复全部通过"
    : "❌ 红黑树规则校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const RED = true;
const BLACK = false;

class RBNode {
  constructor(
    public val: number,
    public color: boolean = RED,
    public left: RBNode | null = null,
    public right: RBNode | null = null,
    public parent: RBNode | null = null
  ) {}
}

class RedBlackTree {
  readonly NIL: RBNode;
  root: RBNode;

  constructor() {
    this.NIL = new RBNode(0, BLACK);
    this.NIL.left = this.NIL.right = this.NIL.parent = this.NIL;
    this.root = this.NIL;
  }

  private leftRotate(x: RBNode): void {
    const y = x.right!;
    x.right = y.left;
    if (y.left !== this.NIL) y.left!.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent!.left) x.parent!.left = y;
    else x.parent!.right = y;
    y.left = x;
    x.parent = y;
  }

  private rightRotate(x: RBNode): void {
    const y = x.left!;
    x.left = y.right;
    if (y.right !== this.NIL) y.right!.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent!.right) x.parent!.right = y;
    else x.parent!.left = y;
    y.right = x;
    x.parent = y;
  }

  insert(val: number): void {
    const z = new RBNode(val, RED, this.NIL, this.NIL, this.NIL);
    let y = this.NIL, x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (val < x.val) x = x.left!;
      else if (val > x.val) x = x.right!;
      else return;
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (val < y.val) y.left = z;
    else y.right = z;
    this.fixInsert(z);
  }

  private fixInsert(z: RBNode): void {
    while (z.parent!.color === RED) {
      const grand = z.parent!.parent!;
      if (z.parent === grand.left) {
        const uncle = grand.right!;
        if (uncle.color === RED) {
          z.parent!.color = BLACK; uncle.color = BLACK; grand.color = RED; z = grand;
        } else {
          if (z === z.parent!.right) { z = z.parent!; this.leftRotate(z); }
          z.parent!.color = BLACK; grand.color = RED; this.rightRotate(grand);
        }
      } else {
        const uncle = grand.left!;
        if (uncle.color === RED) {
          z.parent!.color = BLACK; uncle.color = BLACK; grand.color = RED; z = grand;
        } else {
          if (z === z.parent!.left) { z = z.parent!; this.rightRotate(z); }
          z.parent!.color = BLACK; grand.color = RED; this.leftRotate(grand);
        }
      }
    }
    this.root.color = BLACK;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class RedBlackTree {
    private static final boolean RED = true, BLACK = false;
    static class Node {
        int val;
        boolean color;
        Node left, right, parent;
        Node(int v, boolean c) { val = v; color = c; }
    }

    private final Node NIL = new Node(0, BLACK);
    private Node root = NIL;

    private void leftRotate(Node x) {
        Node y = x.right;
        x.right = y.left;
        if (y.left != NIL) y.left.parent = x;
        y.parent = x.parent;
        if (x.parent == NIL) root = y;
        else if (x == x.parent.left) x.parent.left = y;
        else x.parent.right = y;
        y.left = x;
        x.parent = y;
    }

    private void rightRotate(Node x) {
        Node y = x.left;
        x.left = y.right;
        if (y.right != NIL) y.right.parent = x;
        y.parent = x.parent;
        if (x.parent == NIL) root = y;
        else if (x == x.parent.right) x.parent.right = y;
        else x.parent.left = y;
        y.right = x;
        x.parent = y;
    }

    public void insert(int val) {
        Node z = new Node(val, RED);
        z.left = z.right = z.parent = NIL;
        Node y = NIL, x = root;
        while (x != NIL) {
            y = x;
            if (val < x.val) x = x.left;
            else if (val > x.val) x = x.right;
            else return;
        }
        z.parent = y;
        if (y == NIL) root = z;
        else if (val < y.val) y.left = z;
        else y.right = z;
        fixInsert(z);
    }

    private void fixInsert(Node z) {
        while (z.parent.color == RED) {
            Node g = z.parent.parent;
            if (z.parent == g.left) {
                Node u = g.right;
                if (u.color == RED) { z.parent.color = BLACK; u.color = BLACK; g.color = RED; z = g; }
                else {
                    if (z == z.parent.right) { z = z.parent; leftRotate(z); }
                    z.parent.color = BLACK; g.color = RED; rightRotate(g);
                }
            } else {
                Node u = g.left;
                if (u.color == RED) { z.parent.color = BLACK; u.color = BLACK; g.color = RED; z = g; }
                else {
                    if (z == z.parent.left) { z = z.parent; rightRotate(z); }
                    z.parent.color = BLACK; g.color = RED; leftRotate(g);
                }
            }
        }
        root.color = BLACK;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct RBNode {
    int val;
    bool red;
    RBNode *left, *right, *parent;
    RBNode(int v, bool r, RBNode* nil = nullptr) : val(v), red(r), left(nil), right(nil), parent(nil) {}
};

class RedBlackTree {
    RBNode* NIL;
    RBNode* root;

    void leftRotate(RBNode* x) {
        RBNode* y = x->right;
        x->right = y->left;
        if (y->left != NIL) y->left->parent = x;
        y->parent = x->parent;
        if (x->parent == NIL) root = y;
        else if (x == x->parent->left) x->parent->left = y;
        else x->parent->right = y;
        y->left = x; x->parent = y;
    }

    void rightRotate(RBNode* x) {
        RBNode* y = x->left;
        x->left = y->right;
        if (y->right != NIL) y->right->parent = x;
        y->parent = x->parent;
        if (x->parent == NIL) root = y;
        else if (x == x->parent->right) x->parent->right = y;
        else x->parent->left = y;
        y->right = x; x->parent = y;
    }

    void fixInsert(RBNode* z) {
        while (z->parent->red) {
            RBNode* g = z->parent->parent;
            if (z->parent == g->left) {
                RBNode* u = g->right;
                if (u->red) { z->parent->red = false; u->red = false; g->red = true; z = g; }
                else {
                    if (z == z->parent->right) { z = z->parent; leftRotate(z); }
                    z->parent->red = false; g->red = true; rightRotate(g);
                }
            } else {
                RBNode* u = g->left;
                if (u->red) { z->parent->red = false; u->red = false; g->red = true; z = g; }
                else {
                    if (z == z->parent->left) { z = z->parent; rightRotate(z); }
                    z->parent->red = false; g->red = true; leftRotate(g);
                }
            }
        }
        root->red = false;
    }

public:
    RedBlackTree() {
        NIL = new RBNode(0, false);
        NIL->left = NIL->right = NIL->parent = NIL;
        root = NIL;
    }

    void insert(int val) {
        RBNode* z = new RBNode(val, true, NIL);
        RBNode *y = NIL, *x = root;
        while (x != NIL) {
            y = x;
            if (val < x->val) x = x->left;
            else if (val > x->val) x = x->right;
            else { delete z; return; }
        }
        z->parent = y;
        if (y == NIL) root = z;
        else if (val < y->val) y->left = z;
        else y->right = z;
        fixInsert(z);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type RBNode struct {
	Val                 int
	Red                 bool
	Left, Right, Parent *RBNode
}

type RedBlackTree struct {
	NIL  *RBNode
	Root *RBNode
}

func NewRBTree() *RedBlackTree {
	nilNode := &RBNode{Red: false}
	nilNode.Left, nilNode.Right, nilNode.Parent = nilNode, nilNode, nilNode
	return &RedBlackTree{NIL: nilNode, Root: nilNode}
}

func (t *RedBlackTree) leftRotate(x *RBNode) {
	y := x.Right
	x.Right = y.Left
	if y.Left != t.NIL {
		y.Left.Parent = x
	}
	y.Parent = x.Parent
	if x.Parent == t.NIL {
		t.Root = y
	} else if x == x.Parent.Left {
		x.Parent.Left = y
	} else {
		x.Parent.Right = y
	}
	y.Left = x
	x.Parent = y
}

func (t *RedBlackTree) rightRotate(x *RBNode) {
	y := x.Left
	x.Left = y.Right
	if y.Right != t.NIL {
		y.Right.Parent = x
	}
	y.Parent = x.Parent
	if x.Parent == t.NIL {
		t.Root = y
	} else if x == x.Parent.Right {
		x.Parent.Right = y
	} else {
		x.Parent.Left = y
	}
	y.Right = x
	x.Parent = y
}

func (t *RedBlackTree) Insert(val int) {
	z := &RBNode{Val: val, Red: true, Left: t.NIL, Right: t.NIL, Parent: t.NIL}
	y, x := t.NIL, t.Root
	for x != t.NIL {
		y = x
		if val < x.Val {
			x = x.Left
		} else if val > x.Val {
			x = x.Right
		} else {
			return
		}
	}
	z.Parent = y
	if y == t.NIL {
		t.Root = z
	} else if val < y.Val {
		y.Left = z
	} else {
		y.Right = z
	}
	for z.Parent.Red {
		g := z.Parent.Parent
		if z.Parent == g.Left {
			u := g.Right
			if u.Red {
				z.Parent.Red, u.Red, g.Red = false, false, true
				z = g
			} else {
				if z == z.Parent.Right {
					z = z.Parent
					t.leftRotate(z)
				}
				z.Parent.Red, g.Red = false, true
				t.rightRotate(g)
			}
		} else {
			u := g.Left
			if u.Red {
				z.Parent.Red, u.Red, g.Red = false, false, true
				z = g
			} else {
				if z == z.Parent.Left {
					z = z.Parent
					t.rightRotate(z)
				}
				z.Parent.Red, g.Red = false, true
				t.leftRotate(g)
			}
		}
	}
	t.Root.Red = false
}
```

</details>


Then test real-world ordered-map methods (`ceiling`, `floor`, `rangeQuery`) built directly on top of the Red-Black Tree:

#### 💻 TreeMap-Style Ordered Queries: ceiling, floor & Range Scan

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class RBEntry:
    def __init__(self, key: int):
        self.key = key
        self.left: Optional["RBEntry"] = None
        self.right: Optional["RBEntry"] = None

def ceiling_key(root: Optional[RBEntry], target: int) -> Optional[int]:
    curr, ans = root, None
    while curr:
        if curr.key >= target:
            ans = curr.key
            curr = curr.left
        else:
            curr = curr.right
    return ans

def floor_key(root: Optional[RBEntry], target: int) -> Optional[int]:
    curr, ans = root, None
    while curr:
        if curr.key <= target:
            ans = curr.key
            curr = curr.right
        else:
            curr = curr.left
    return ans

def range_keys(root: Optional[RBEntry], low: int, high: int) -> List[int]:
    res: List[int] = []
    def walk(node: Optional[RBEntry]) -> None:
        if not node:
            return
        if node.key > low:
            walk(node.left)
        if low <= node.key <= high:
            res.append(node.key)
        if node.key < high:
            walk(node.right)
    walk(root)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const RED = true, BLACK = false;

class OrderedRBMap {
  constructor() {
    this.NIL = { key: null, val: null, color: BLACK, left: null, right: null, parent: null };
    this.root = this.NIL;
  }

  _leftRotate(x) {
    const y = x.right;
    x.right = y.left;
    if (y.left !== this.NIL) y.left.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x; x.parent = y;
  }

  _rightRotate(x) {
    const y = x.left;
    x.left = y.right;
    if (y.right !== this.NIL) y.right.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x; x.parent = y;
  }

  put(key, val) {
    const z = { key, val, color: RED, left: this.NIL, right: this.NIL, parent: this.NIL };
    let y = this.NIL, x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (key < x.key) x = x.left;
      else if (key > x.key) x = x.right;
      else { x.val = val; return; }
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (key < y.key) y.left = z;
    else y.right = z;
    let cur = z;
    while (cur.parent.color === RED) {
      const g = cur.parent.parent;
      if (cur.parent === g.left) {
        const u = g.right;
        if (u.color === RED) { cur.parent.color = BLACK; u.color = BLACK; g.color = RED; cur = g; }
        else {
          if (cur === cur.parent.right) { cur = cur.parent; this._leftRotate(cur); }
          cur.parent.color = BLACK; g.color = RED; this._rightRotate(g);
        }
      } else {
        const u = g.left;
        if (u.color === RED) { cur.parent.color = BLACK; u.color = BLACK; g.color = RED; cur = g; }
        else {
          if (cur === cur.parent.left) { cur = cur.parent; this._rightRotate(cur); }
          cur.parent.color = BLACK; g.color = RED; this._leftRotate(g);
        }
      }
    }
    this.root.color = BLACK;
  }

  // O(log n) 找大于等于 target 的最小键（Java TreeMap.ceilingKey）
  ceilingKey(target) {
    let curr = this.root, ans = null;
    while (curr !== this.NIL) {
      if (curr.key >= target) { ans = curr.key; curr = curr.left; }
      else curr = curr.right;
    }
    return ans;
  }

  // O(log n) 找小于等于 target 的最大键（Java TreeMap.floorKey）
  floorKey(target) {
    let curr = this.root, ans = null;
    while (curr !== this.NIL) {
      if (curr.key <= target) { ans = curr.key; curr = curr.right; }
      else curr = curr.left;
    }
    return ans;
  }

  // O(log n + k) 有序区间扫描（Java TreeMap.subMap）
  rangeKeys(low, high) {
    const res = [];
    const walk = (n) => {
      if (n === this.NIL) return;
      if (n.key > low) walk(n.left);
      if (n.key >= low && n.key <= high) res.push(n.key);
      if (n.key < high) walk(n.right);
    };
    walk(this.root);
    return res;
  }
}

// 模拟价格挂单簿有序索引
const book = new OrderedRBMap();
[105, 98, 120, 100, 112, 95, 130].forEach((price) => book.put(price, "order-" + price));
const ceil = book.ceilingKey(103);
const floor = book.floorKey(103);
const sub = book.rangeKeys(100, 120);
console.log("ceiling(103):", ceil, "floor(103):", floor, "区间[100,120]:", sub);
console.log(
  ceil === 105 && floor === 100 && JSON.stringify(sub) === "[100,105,112,120]"
    ? "✅ 红黑树 ceiling / floor / 区间扫描全部通过"
    : "❌ 查询结果异常"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface RBEntry {
  key: number;
  left: RBEntry | null;
  right: RBEntry | null;
}

function ceilingKey(root: RBEntry | null, target: number): number | null {
  let curr = root;
  let ans: number | null = null;
  while (curr) {
    if (curr.key >= target) { ans = curr.key; curr = curr.left; }
    else curr = curr.right;
  }
  return ans;
}

function floorKey(root: RBEntry | null, target: number): number | null {
  let curr = root;
  let ans: number | null = null;
  while (curr) {
    if (curr.key <= target) { ans = curr.key; curr = curr.right; }
    else curr = curr.left;
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeMapDemo {
    public static void main(String[] args) {
        // Java 标准库 TreeMap 底层即红黑树，自带 O(log n) ceiling/floor/subMap
        TreeMap<Integer, String> book = new TreeMap<>();
        int[] prices = {105, 98, 120, 100, 112, 95, 130};
        for (int p : prices) book.put(p, "order-" + p);

        Integer ceil = book.ceilingKey(103);      // 105
        Integer floor = book.floorKey(103);       // 100
        NavigableMap<Integer, String> sub = book.subMap(100, true, 120, true);
        System.out.println(ceil + " / " + floor + " / " + sub.keySet());
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <map>
#include <vector>

// C++ std::map 底层即红黑树，lower_bound 等价于 ceiling
std::vector<int> rangeQuery(const std::map<int, int>& book, int low, int high) {
    std::vector<int> res;
    for (auto it = book.lower_bound(low); it != book.end() && it->first <= high; ++it) {
        res.push_back(it->first);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func ceilingKey(root *RBNode, nilNode *RBNode, target int) (int, bool) {
	curr := root
	ans, ok := 0, false
	for curr != nilNode {
		if curr.Val >= target {
			ans, ok = curr.Val, true
			curr = curr.Left
		} else {
			curr = curr.Right
		}
	}
	return ans, ok
}

func floorKey(root *RBNode, nilNode *RBNode, target int) (int, bool) {
	curr := root
	ans, ok := 0, false
	for curr != nilNode {
		if curr.Val <= target {
			ans, ok = curr.Val, true
			curr = curr.Right
		} else {
			curr = curr.Left
		}
	}
	return ans, ok
}
```

</details>


## Variants & What to Learn Next

Robert Sedgewick's **Left-Leaning Red-Black Tree (LLRB)** restricts red links to left children only, cutting symmetric code branches roughly in half.

1. Move from in-memory balanced trees to disk-oriented indexes with [B-Tree](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [B+ Tree (Database Index)](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Compare probabilistic ordering in [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and hash bucket treeification in [Hash Table (Separate Chaining)](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#220 Contains Duplicate III](https://leetcode.com/problems/contains-duplicate-iii/) (Hard)
- [#729 My Calendar I](https://leetcode.com/problems/my-calendar-i/) (Medium)
- [#731 My Calendar II](https://leetcode.com/problems/my-calendar-ii/) (Medium)
- [#98 Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (Medium)

## Frequently Asked Questions

**Q: How do the 5 Red-Black Tree rules guarantee the longest path is at most 2x the shortest?**

Rule 5 fixes every root-to-NIL path to the exact same black count bh (so shortest >= bh). Rule 4 forbids consecutive reds, so at most one red can appear per black node, capping the longest path at 2 * bh.

**Q: Why does Java 8 HashMap treeify buckets into Red-Black Trees at length 8 instead of AVL Trees?**

Under good hashing, a bucket hitting length 8 is astronomically rare (indicating poor hashing or collision attacks). Red-Black Trees restore O(log n) worst-case bounds with minimal rotation churn (<= 2 insert, <= 3 delete) and just 1 color bit per node.

**Q: How is a Red-Black Tree equivalent to a 2-3-4 Tree?**

Merging every Red child up into its Black parent turns any Red-Black Tree into a 2-3-4 B-Tree (2-, 3-, and 4-nodes with all leaves at identical depth). Red-uncle recoloring corresponds directly to splitting a full 4-node.

**Q: Why did Redis choose Skip Lists instead of Red-Black Trees for Sorted Sets (ZSet)?**

Skip Lists are vastly simpler to implement and debug, scan ranges cleanly along a flat bottom linked list for ZRANGE, and allow effortless memory-vs-speed tuning via level promotion probabilities.

**Q: How deeply do I need to understand Red-Black Trees for senior software engineering interviews?**

You won't be asked to whiteboard Red-Black deletion from scratch. Focus on deriving the 2x bound from the 5 rules, explaining why inserts start Red and how Red vs. Black uncles are fixed, contrasting Red-Black vs. AVL / Skip List / B+ Tree, and citing real systems like TreeMap, std::map, and Linux CFS/epoll.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
