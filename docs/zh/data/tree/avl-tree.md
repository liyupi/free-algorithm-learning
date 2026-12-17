# AVL 平衡二叉树 (AVL Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL 平衡二叉树（AVL Tree），严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。它的典型操作复杂度为访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 治好偏科的树

前面聊二叉搜索树时留了一个隐患。鱼皮给打卡系统按递增的用户 ID 插入记录，普通的二叉搜索树一路往右歪，彻底长成了一根光秃秃的斜竹竿，原本 `O(log n)` 的查找直接退化成 `O(n)`。

为了治好这种严重「偏科」，两位苏联数学家发明了 AVL 树。它的思路非常霸道，绝不允许树长歪，哪怕只歪了一点点，也要当场掰直。

## 平衡因子是什么

AVL 树给每个节点配了一个体检指标，叫做「平衡因子」，算起来特别简单，就是左子树高度减去右子树高度。

在 AVL 树的世界里，每一个节点的平衡因子只能是 `-1`、`0` 或者 `1`。只要某个节点的平衡因子变成 `2` 或者 `-2`，说明两边高矮差距太大了，必须立刻动手做「旋转」恢复平衡。

**因为时刻被强行管着身高，AVL 树的高度严格锁定在 `O(log n)`，查找性能极其稳定。**

## 旋转是怎么掰直的

很多新手一听「左旋」「右旋」就头晕，其实拿 3 个数字在纸上画一下，你 1 分钟就能看透。

假设鱼皮往空树里依次插入 `10、20、30`。插入 `10` 和 `20` 时都很太平，等到 `30` 挂到 `20` 右边，节点 `10` 的左子树高度是 `0`，右子树高度是 `2`，平衡因子变成 `-2`，彻底失衡了。

这种一路往右边长歪的形状叫 RR 失衡，解法是绕着 `10` 做一次「左旋」。你可以想象用手拎着中间节点 `20` 往上提，原本在上面的 `10` 自动掉下来当 `20` 的左孩子，`30` 继续待在右边。

一提一放之间，`20` 成了新根，`10` 和 `30` 一左一右乖乖站好，树高瞬间从 `3` 压回 `2`，而且依然严格满足左小右大的搜索树规矩。

所有失衡归根结底就 4 种形态。一路往左歪叫 LL，做一次右旋就平了；一路往右歪叫 RR，做一次左旋就平了；先左后右拐弯叫 LR，先对左孩子左旋拉直，再对根节点右旋；先右后左拐弯叫 RL，先对右孩子右旋拉直，再对根节点左旋。如果旋转时中间节点原本有孩子节点，顺手过继给降级下来的老根当孩子就行，顺序绝不会乱。

## 工程里怎么用

AVL 树由于平衡极其严格，树高比红黑树还要更矮一点，所以特别适合「查询远远多于修改」的场景。像 Windows NT 内核里管理虚拟内存地址区间，还有某些数据库内存索引和路由器路由表，都会请它出场。

它的坑也很直白。正因为规矩太死板，每次插入尤其是删除节点之后，为了把失衡彻底消除，程序可能需要顺着父节点一路往上回溯做多次旋转。如果遇到每秒上万次频繁写入和删除的业务，系统光顾着反复掰树枝就会拖慢吞吐量，这种时候通常要切换到稍微宽松一点的红黑树。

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

AVL 平衡二叉树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 AVL 平衡二叉树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 AVL 平衡二叉树？**

严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。在树形结构相关的刷题或工程研发中，当你遇到与 AVL 平衡二叉树、AVL Tree、avl-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，AVL 平衡二叉树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: AVL 平衡二叉树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: AVL 平衡二叉树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，AVL 平衡二叉树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 AVL 平衡二叉树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
