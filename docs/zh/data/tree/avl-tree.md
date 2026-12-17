# AVL 平衡二叉树 (AVL Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL 平衡二叉树（AVL Tree）是严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**AVL 平衡二叉树**属于「树形结构」核心板块。用最通俗的话来说：严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **AVL 平衡二叉树** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「AVL 平衡二叉树、AVL Tree、avl-tree、平衡二叉树」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **AVL 平衡二叉树** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#110 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/) (Easy)
- [#1382 将二叉搜索树变平衡](https://leetcode.cn/problems/balance-a-binary-search-tree/) (Medium)

## 常见问题 (FAQ)

**Q: AVL 平衡二叉树 的时间和空间复杂度分别是多少？**

AVL 平衡二叉树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 AVL 平衡二叉树？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 AVL 平衡二叉树？**

严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。 遇到 AVL 平衡二叉树、AVL Tree、avl-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: AVL 平衡二叉树 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
