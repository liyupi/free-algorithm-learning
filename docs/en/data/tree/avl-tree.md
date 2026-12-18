# AVL Tree (AVL 平衡二叉树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The AVL Tree is the first self-balancing Binary Search Tree ever invented. Each node tracks its subtree height and strictly enforces a balance factor |height(left) - height(right)| <= 1 everywhere in the tree.

Whenever an insert or delete breaks that invariant, AVL restores balance in place via four local rotations—LL (right), RR (left), LR (left-right), and RL (right-left)—capping tree height strictly below 1.44 log2(n) so operations never degrade to O(n).

AVL excels in read-heavy in-memory indexes and lookup tables where minimal tree height pays off. Remember one key insight: rotations adjust pointers while keeping inorder sequence 100% unchanged—straight imbalances need one rotation, while kinked zig-zags need a preliminary rotation to straighten them first.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![AVL Tree Whiteboard Diagram](../../../../assets/whiteboard/avl-tree-en.jpg)

## Attaching a Spirit Level to a Binary Search Tree

A plain [Binary Search Tree](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) collapses to an $O(n)$ linked list the moment keys arrive in sorted order. Invented in 1962 by Adelson-Velsky and Landis, the **AVL Tree** fixes this permanently by attaching a strict "spirit level" to every single node: the **Balance Factor (BF)**.

$$\text{BF}(u) = \text{height}(u.\text{left}) - \text{height}(u.\text{right}) \in \{-1, 0, +1\}$$

Whenever an insert or delete pushes any node's balance factor to `+2` (left-heavy) or `-2` (right-heavy), AVL immediately performs a local pointer rotation to snap the subtree back into balance—strictly capping total tree height below $1.44 \log_2(n + 2)$ even on 100% sorted inputs.

## Why Rotations Fix Height Without Breaking BST Order

Rotations look intimidating only until you track their inorder sequence. Suppose node `30` becomes left-heavy with left child `20`, subtrees `A`, `T2`, and `T3`. Inorder ordering is strictly `A < 20 < T2 < 30 < T3`.

![LL single right rotation showing root promotion and middle subtree T2 hand-off](../../../../assets/whiteboard/avl-tree-ll-rotate-en.jpg)

A **Right Rotation** lifts `20` up as the new subtree root, drops `30` down as `20.right`, and smoothly hands `20`'s old right subtree `T2` over to `30.left`. Check the inorder sequence afterward: still `A < 20 < T2 < 30 < T3`—100% intact, yet the subtree is now shorter and balanced. **Left Rotation** is the exact mirror image.

## Four Imbalance Patterns Without Rote Memorization

Follow the taller child twice from the unbalanced node `z`:
- **LL (Straight Left-Left, `BF(z) = +2, BF(left) >= 0`)**: one **Right Rotation** on `z`.
- **RR (Straight Right-Right, `BF(z) = -2, BF(right) <= 0`)**: one **Left Rotation** on `z`.
- **LR (Zig-Zag Left-Right, `BF(z) = +2, BF(left) < 0`)**: **Left Rotate `z.left`** first to straighten the kink into LL, then **Right Rotate `z`**.
- **RL (Zig-Zag Right-Left, `BF(z) = -2, BF(right) > 0`)**: **Right Rotate `z.right`** first to straighten into RR, then **Left Rotate `z`**.

![LR double rotation: left-rotate child to straighten the kink, then right-rotate root](../../../../assets/whiteboard/avl-tree-lr-rotate-en.jpg)

Straight line = single rotation; zig-zag kink = straighten child first, then rotate root.

## Insert vs. Delete Rebalancing Cost

After an **insertion**, rebalancing the lowest unbalanced ancestor restores that subtree to its exact pre-insert height—so AVL insertion needs **at most 1 single or double rotation ($O(1)$ rotations)**. After a **deletion**, rebalancing can shrink a subtree's height by 1, propagating imbalance upward and potentially triggering **$O(\log n)$ rotations** all the way to the root.

| Operation | Average | Worst Case | Max Rotations | Notes |
| --- | --- | --- | --- | --- |
| Search | $O(\log n)$ | $O(\log n)$ | 0 | Minimal height $\le 1.44 \log_2(n+2)$ |
| Insert | $O(\log n)$ | $O(\log n)$ | $\le 1$ (single/double) | Subtree height restored immediately |
| Delete | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | Height shrink can cascade to root |
| Inorder | $O(n)$ | $O(n)$ | 0 | Strictly ascending sequence |

## Where AVL Fits vs. Red-Black Trees

Because AVL keeps trees slightly shallower than Red-Black trees at the cost of extra rotations during frequent deletions, AVL shines in **read-heavy workloads** such as static routing tables, in-memory read-mostly dictionaries, computational-geometry sweep lines, and historical OS virtual address descriptor (VAD) trees. Write-heavy general-purpose containers like Java `TreeMap` and C++ `std::map` favor [Red-Black Trees](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) instead—read our full [AVL vs. Red-Black Tree comparison](https://algo.codefather.cn/en/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Rotations, Insert & Delete Verification

First, implement `leftRotate`, `rightRotate`, and 4-case rebalancing `insert`—always updating the old root's height **before** the new root's height:

#### 💻 AVL Tree Rotations (LL/RR/LR/RL) & Self-Balancing Insert

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class AVLNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["AVLNode"] = None
        self.right: Optional["AVLNode"] = None
        self.height = 1

class AVLTree:
    def __init__(self):
        self.root: Optional[AVLNode] = None

    def _h(self, node: Optional[AVLNode]) -> int:
        return node.height if node else 0

    def _bf(self, node: Optional[AVLNode]) -> int:
        return self._h(node.left) - self._h(node.right) if node else 0

    def _update(self, node: AVLNode) -> None:
        node.height = 1 + max(self._h(node.left), self._h(node.right))

    def _right_rotate(self, x: AVLNode) -> AVLNode:
        y = x.left
        assert y is not None
        t2 = y.right
        y.right = x
        x.left = t2
        self._update(x)
        self._update(y)
        return y

    def _left_rotate(self, x: AVLNode) -> AVLNode:
        y = x.right
        assert y is not None
        t2 = y.left
        y.left = x
        x.right = t2
        self._update(x)
        self._update(y)
        return y

    def _rebalance(self, node: AVLNode) -> AVLNode:
        self._update(node)
        bal = self._bf(node)
        if bal > 1:
            if self._bf(node.left) < 0:
                assert node.left is not None
                node.left = self._left_rotate(node.left)
            return self._right_rotate(node)
        if bal < -1:
            if self._bf(node.right) > 0:
                assert node.right is not None
                node.right = self._right_rotate(node.right)
            return self._left_rotate(node)
        return node

    def insert(self, val: int) -> None:
        def put(node: Optional[AVLNode], v: int) -> AVLNode:
            if not node:
                return AVLNode(v)
            if v < node.val:
                node.left = put(node.left, v)
            elif v > node.val:
                node.right = put(node.right, v)
            else:
                return node
            return self._rebalance(node)
        self.root = put(self.root, val)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  constructor() {
    this.root = null;
  }

  h(node) {
    return node ? node.height : 0;
  }

  bf(node) {
    return node ? this.h(node.left) - this.h(node.right) : 0;
  }

  updateHeight(node) {
    node.height = 1 + Math.max(this.h(node.left), this.h(node.right));
  }

  // 右旋（解决 LL）：y 升为新根，y.right 交接给 x.left
  rightRotate(x) {
    const y = x.left;
    const t2 = y.right;
    y.right = x;
    x.left = t2;
    this.updateHeight(x); // 务必先更新降下去的旧根 x
    this.updateHeight(y); // 再更新升上来的新根 y
    return y;
  }

  // 左旋（解决 RR）：y 升为新根，y.left 交接给 x.right
  leftRotate(x) {
    const y = x.right;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    this.updateHeight(x);
    this.updateHeight(y);
    return y;
  }

  rebalance(node) {
    this.updateHeight(node);
    const balance = this.bf(node);
    if (balance > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left); // LR 先拉直
      return this.rightRotate(node);                                      // LL 单右旋
    }
    if (balance < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right); // RL 先拉直
      return this.leftRotate(node);                                           // RR 单左旋
    }
    return node;
  }

  insert(val) {
    const put = (node, v) => {
      if (!node) return new AVLNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      else return node;
      return this.rebalance(node);
    };
    this.root = put(this.root, val);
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

  isStrictlyBalanced(node = this.root) {
    if (!node) return true;
    return Math.abs(this.bf(node)) <= 1 &&
      this.isStrictlyBalanced(node.left) &&
      this.isStrictlyBalanced(node.right);
  }
}

// 故意输入会让普通 BST 退化的有序数据 + 触发 LR/RL 折线旋转的 25
const avl = new AVLTree();
[10, 20, 30, 40, 50, 25].forEach((v) => avl.insert(v));
const sorted = avl.inorder();
const balanced = avl.isStrictlyBalanced();
console.log("AVL 新根:", avl.root.val, "压缩后树高:", avl.h(avl.root), "中序:", sorted);
console.log(
  avl.root.val === 30 && avl.h(avl.root) === 3 && balanced && JSON.stringify(sorted) === "[10,20,25,30,40,50]"
    ? "✅ AVL 树四大旋转与严格平衡插入全部通过"
    : "❌ AVL 平衡校验未通过"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AVLNode {
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height = 1;
  constructor(public val: number) {}
}

class AVLTree {
  root: AVLNode | null = null;

  private h(node: AVLNode | null): number { return node ? node.height : 0; }
  private bf(node: AVLNode | null): number { return node ? this.h(node.left) - this.h(node.right) : 0; }
  private update(node: AVLNode): void { node.height = 1 + Math.max(this.h(node.left), this.h(node.right)); }

  private rightRotate(x: AVLNode): AVLNode {
    const y = x.left!;
    const t2 = y.right;
    y.right = x;
    x.left = t2;
    this.update(x);
    this.update(y);
    return y;
  }

  private leftRotate(x: AVLNode): AVLNode {
    const y = x.right!;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    this.update(x);
    this.update(y);
    return y;
  }

  private rebalance(node: AVLNode): AVLNode {
    this.update(node);
    const balance = this.bf(node);
    if (balance > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left!);
      return this.rightRotate(node);
    }
    if (balance < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right!);
      return this.leftRotate(node);
    }
    return node;
  }

  insert(val: number): void {
    const put = (node: AVLNode | null, v: number): AVLNode => {
      if (!node) return new AVLNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      else return node;
      return this.rebalance(node);
    };
    this.root = put(this.root, val);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AVLTree {
    static class Node {
        int val, height = 1;
        Node left, right;
        Node(int v) { val = v; }
    }

    private Node root;
    private int h(Node n) { return n == null ? 0 : n.height; }
    private int bf(Node n) { return n == null ? 0 : h(n.left) - h(n.right); }
    private void update(Node n) { n.height = 1 + Math.max(h(n.left), h(n.right)); }

    private Node rightRotate(Node x) {
        Node y = x.left, t2 = y.right;
        y.right = x; x.left = t2;
        update(x); update(y);
        return y;
    }

    private Node leftRotate(Node x) {
        Node y = x.right, t2 = y.left;
        y.left = x; x.right = t2;
        update(x); update(y);
        return y;
    }

    private Node rebalance(Node node) {
        update(node);
        int bal = bf(node);
        if (bal > 1) {
            if (bf(node.left) < 0) node.left = leftRotate(node.left);
            return rightRotate(node);
        }
        if (bal < -1) {
            if (bf(node.right) > 0) node.right = rightRotate(node.right);
            return leftRotate(node);
        }
        return node;
    }

    public void insert(int val) { root = put(root, val); }
    private Node put(Node node, int val) {
        if (node == null) return new Node(val);
        if (val < node.val) node.left = put(node.left, val);
        else if (val > node.val) node.right = put(node.right, val);
        else return node;
        return rebalance(node);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct AVLNode {
    int val, height = 1;
    AVLNode *left = nullptr, *right = nullptr;
    explicit AVLNode(int v) : val(v) {}
};

class AVLTree {
    AVLNode* root = nullptr;
    int h(AVLNode* n) const { return n ? n->height : 0; }
    int bf(AVLNode* n) const { return n ? h(n->left) - h(n->right) : 0; }
    void update(AVLNode* n) { n->height = 1 + std::max(h(n->left), h(n->right)); }

    AVLNode* rightRotate(AVLNode* x) {
        AVLNode* y = x->left;
        AVLNode* t2 = y->right;
        y->right = x; x->left = t2;
        update(x); update(y);
        return y;
    }

    AVLNode* leftRotate(AVLNode* x) {
        AVLNode* y = x->right;
        AVLNode* t2 = y->left;
        y->left = x; x->right = t2;
        update(x); update(y);
        return y;
    }

    AVLNode* rebalance(AVLNode* node) {
        update(node);
        int bal = bf(node);
        if (bal > 1) {
            if (bf(node->left) < 0) node->left = leftRotate(node->left);
            return rightRotate(node);
        }
        if (bal < -1) {
            if (bf(node->right) > 0) node->right = rightRotate(node->right);
            return leftRotate(node);
        }
        return node;
    }

    AVLNode* put(AVLNode* node, int val) {
        if (!node) return new AVLNode(val);
        if (val < node->val) node->left = put(node->left, val);
        else if (val > node->val) node->right = put(node->right, val);
        else return node;
        return rebalance(node);
    }

public:
    void insert(int val) { root = put(root, val); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type AVLNode struct {
	Val, Height int
	Left, Right *AVLNode
}

func h(n *AVLNode) int {
	if n == nil {
		return 0
	}
	return n.Height
}

func bf(n *AVLNode) int {
	if n == nil {
		return 0
	}
	return h(n.Left) - h(n.Right)
}

func updateHeight(n *AVLNode) {
	lh, rh := h(n.Left), h(n.Right)
	if lh > rh {
		n.Height = 1 + lh
	} else {
		n.Height = 1 + rh
	}
}

func rightRotate(x *AVLNode) *AVLNode {
	y := x.Left
	t2 := y.Right
	y.Right, x.Left = x, t2
	updateHeight(x)
	updateHeight(y)
	return y
}

func leftRotate(x *AVLNode) *AVLNode {
	y := x.Right
	t2 := y.Left
	y.Left, x.Right = x, t2
	updateHeight(x)
	updateHeight(y)
	return y
}

func rebalance(n *AVLNode) *AVLNode {
	updateHeight(n)
	b := bf(n)
	if b > 1 {
		if bf(n.Left) < 0 {
			n.Left = leftRotate(n.Left)
		}
		return rightRotate(n)
	}
	if b < -1 {
		if bf(n.Right) > 0 {
			n.Right = rightRotate(n.Right)
		}
		return leftRotate(n)
	}
	return n
}
```

</details>


Next, add full upward-rebalancing `delete` plus an automated `isValidAVL` invariant verifier confirming both BST ordering and `|BF| <= 1` at every single node:

#### 💻 AVL Deletion Rebalancing & Full Invariant Verifier

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class AVLNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["AVLNode"] = None
        self.right: Optional["AVLNode"] = None
        self.height = 1

def delete_avl(node: Optional[AVLNode], val: int, rebalance) -> Optional[AVLNode]:
    if not node:
        return None
    if val < node.val:
        node.left = delete_avl(node.left, val, rebalance)
    elif val > node.val:
        node.right = delete_avl(node.right, val, rebalance)
    else:
        if not node.left or not node.right:
            return node.left or node.right
        succ = node.right
        while succ.left:
            succ = succ.left
        node.val = succ.val
        node.right = delete_avl(node.right, succ.val, rebalance)
    return rebalance(node)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class FullAVLTree {
  constructor() { this.root = null; }
  h(n) { return n ? n.height : 0; }
  bf(n) { return n ? this.h(n.left) - this.h(n.right) : 0; }
  update(n) { n.height = 1 + Math.max(this.h(n.left), this.h(n.right)); }

  rightRotate(x) {
    const y = x.left, t2 = y.right;
    y.right = x; x.left = t2;
    this.update(x); this.update(y);
    return y;
  }

  leftRotate(x) {
    const y = x.right, t2 = y.left;
    y.left = x; x.right = t2;
    this.update(x); this.update(y);
    return y;
  }

  rebalance(node) {
    this.update(node);
    const b = this.bf(node);
    // 注意：删除时子节点 bf 可能为 0，仍按 LL / RR 单旋处理
    if (b > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left);
      return this.rightRotate(node);
    }
    if (b < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right);
      return this.leftRotate(node);
    }
    return node;
  }

  insert(val) {
    const put = (n, v) => {
      if (!n) return new AVLNode(v);
      if (v < n.val) n.left = put(n.left, v);
      else if (v > n.val) n.right = put(n.right, v);
      else return n;
      return this.rebalance(n);
    };
    this.root = put(this.root, val);
  }

  delete(val) {
    const remove = (n, v) => {
      if (!n) return null;
      if (v < n.val) n.left = remove(n.left, v);
      else if (v > n.val) n.right = remove(n.right, v);
      else {
        if (!n.left || !n.right) return n.left || n.right;
        let succ = n.right;
        while (succ.left) succ = succ.left;
        n.val = succ.val;
        n.right = remove(n.right, succ.val);
      }
      return this.rebalance(n); // 回溯一路校验并连锁调平
    };
    this.root = remove(this.root, val);
  }

  isValidAVL() {
    const check = (n, lo, hi) => {
      if (!n) return { ok: true, height: 0 };
      if (n.val <= lo || n.val >= hi) return { ok: false, height: 0 };
      const L = check(n.left, lo, n.val);
      const R = check(n.right, n.val, hi);
      const realH = 1 + Math.max(L.height, R.height);
      const ok = L.ok && R.ok && Math.abs(L.height - R.height) <= 1 && n.height === realH;
      return { ok, height: realH };
    };
    return check(this.root, -Infinity, Infinity).ok;
  }
}

const tree = new FullAVLTree();
for (let i = 1; i <= 15; i++) tree.insert(i);
[4, 8, 12, 1, 2, 3].forEach((k) => tree.delete(k));
const ok = tree.isValidAVL();
console.log("连续插 15 个再删 6 个后，新根:", tree.root.val, "高度:", tree.h(tree.root), "全树校验:", ok);
console.log(
  ok && tree.h(tree.root) <= 4
    ? "✅ AVL 树连锁删除再平衡与全树严格校验全部通过"
    : "❌ AVL 删除校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AVLNode {
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height = 1;
  constructor(public val: number) {}
}

function deleteAVL(
  node: AVLNode | null,
  val: number,
  rebalance: (n: AVLNode) => AVLNode
): AVLNode | null {
  if (!node) return null;
  if (val < node.val) node.left = deleteAVL(node.left, val, rebalance);
  else if (val > node.val) node.right = deleteAVL(node.right, val, rebalance);
  else {
    if (!node.left || !node.right) return node.left ?? node.right;
    let succ = node.right;
    while (succ.left) succ = succ.left;
    node.val = succ.val;
    node.right = deleteAVL(node.right, succ.val, rebalance);
  }
  return rebalance(node);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AVLDeleteHelper {
    static class Node {
        int val, height = 1;
        Node left, right;
        Node(int v) { val = v; }
    }

    public static Node deleteNode(Node node, int val, java.util.function.UnaryOperator<Node> rebalance) {
        if (node == null) return null;
        if (val < node.val) node.left = deleteNode(node.left, val, rebalance);
        else if (val > node.val) node.right = deleteNode(node.right, val, rebalance);
        else {
            if (node.left == null || node.right == null) {
                return node.left != null ? node.left : node.right;
            }
            Node succ = node.right;
            while (succ.left != null) succ = succ.left;
            node.val = succ.val;
            node.right = deleteNode(node.right, succ.val, rebalance);
        }
        return rebalance.apply(node);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
template <typename Node, typename RebalanceFn>
Node* deleteAVL(Node* node, int val, RebalanceFn rebalance) {
    if (!node) return nullptr;
    if (val < node->val) node->left = deleteAVL(node->left, val, rebalance);
    else if (val > node->val) node->right = deleteAVL(node->right, val, rebalance);
    else {
        if (!node->left || !node->right) {
            Node* child = node->left ? node->left : node->right;
            delete node;
            return child;
        }
        Node* succ = node->right;
        while (succ->left) succ = succ->left;
        node->val = succ->val;
        node->right = deleteAVL(node->right, succ->val, rebalance);
    }
    return rebalance(node);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func deleteAVL(node *AVLNode, val int) *AVLNode {
	if node == nil {
		return nil
	}
	if val < node.Val {
		node.Left = deleteAVL(node.Left, val)
	} else if val > node.Val {
		node.Right = deleteAVL(node.Right, val)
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
		node.Right = deleteAVL(node.Right, succ.Val)
	}
	return rebalance(node)
}
```

</details>


## What to Learn Next

1. Practice [Convert Sorted Array to BST](https://algo.codefather.cn/en/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) alongside LeetCode 110 (Balanced Binary Tree) and 1382 (Balance a BST).
2. Advance straight to [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how trading strict height for color rules caps deletions to at most 3 rotations.

## Curated LeetCode Practice

- [#110 Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) (Easy)
- [#1382 Balance a Binary Search Tree](https://leetcode.com/problems/balance-a-binary-search-tree/) (Medium)
- [#108 Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) (Easy)
- [#450 Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) (Medium)

## Frequently Asked Questions

**Q: Why do AVL left and right rotations never violate the BST ordering invariant?**

Rotations preserve the exact relative inorder sequence A < y < T2 < x < C; lifting y above x and handing T2 from y.right to x.left keeps every value strictly between y and x in its valid side.

**Q: How can I distinguish LL, RR, LR, and RL imbalances reliably without memorizing a table?**

Inspect just two balance-factor signs: if BF(z) > 1 (left-heavy), check BF(z.left)—non-negative means a straight LL line (single right rotate), negative means an LR kink (left-rotate child, then right-rotate z). Mirror symmetrically for BF(z) < -1.

**Q: Where does AVL Tree's 1.44 log2(n) maximum height bound come from?**

A minimal-node AVL tree of height h follows the Fibonacci recurrence N(h) = N(h-1) + N(h-2) + 1, growing with the golden ratio φ ≈ 1.618. Inverting gives h <= log_φ(n) = log2(n) / log2(1.618) ≈ 1.44 log2(n).

**Q: If AVL trees are slightly faster for lookups, why do Java TreeMap and C++ std::map use Red-Black Trees instead?**

General-purpose standard library containers face mixed read/write workloads. AVL's strict balance can trigger O(log n) cascading rotations on deletes, whereas Red-Black Trees cap deletions to at most 3 rotations while paying only a tiny height premium.

**Q: Do coding interviews typically ask candidates to code a full AVL tree with deletion from scratch?**

Rarely in full within 20 minutes. Interviewers focus on explaining LL/LR rotations (especially transferring T2), contrasting AVL vs. Red-Black trade-offs, and coding height-based balance checks like LC 110—though implementing AVL once yourself cements total mastery.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
