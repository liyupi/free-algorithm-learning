# 红黑树 (Red-Black Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

红黑树（Red-Black Tree），用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。它的典型操作复杂度为访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 为什么要放宽标准

鱼皮在做一个高频任务调度系统，每秒都要往有序集合里插入和删除上万个定时任务。刚开始他试了 AVL 树，查询确实飞快，可后台监控显示 CPU 老是花在疯狂旋转调整树高上。

有没有办法稍微放松一点平衡要求，允许两边高矮差一点点，换来更少的旋转次数呢？红黑树就是这套「抓大放小」哲学的巅峰之作。

## 五条涂色规矩

红黑树本质上还是一棵二叉搜索树，只不过给每个节点多加了一个颜色属性，要么涂红，要么涂黑，同时死守 5 条简单约定。

1. 每个节点非红即黑。
2. 根节点必须是黑色。
3. 所有最底层的空叶子节点都视为黑色。
4. 红色节点的两个孩子必须是黑色，也就是说绝对不能出现两个红节点父子相连。
5. 从任意节点出发，走到下面任意一个空叶子节点，沿途经过的黑色节点数量必须完全相同，这个数量叫做「黑高」。

你可以自己推一下第 4 条和第 5 条联手产生的神奇效果。最短路径全是黑节点，最长路径最多是「黑红黑红」交替排列，所以**整棵树最长路径绝对不会超过最短路径的 2 倍**。高度依然稳稳压在 `O(log n)`，而且写入时的旋转次数被砍到了极限，插入最多只需旋转 2 次，删除最多只需旋转 3 次。

## 拿组数据走一遍

为了尽量不破坏「每条路黑节点一样多」这条铁律，新插入的节点默认都涂成红色。咱们依次插入 `10、20、30、40` 感受一下。

先把 `10` 放进空树，它是根节点，按规矩立刻改涂黑色。

接着插入 `20`，默认涂红挂在 `10` 的右边。父节点 `10` 是黑的，没有任何冲突，收工。

再插入 `30`，默认涂红挂在 `20` 的右边。坏了，`20` 和 `30` 两个红节点贴一块了，触发「红红冲突」。

这时候先看爸爸 `20` 的兄弟，也就是叔叔节点（`10` 的左边）。这里叔叔是空节点，按规矩视为黑色，靠旋转就能解决。把爷爷 `10` 往左旋转降下来，让 `20` 升上去当新根，再把 `20` 涂黑、`10` 涂红，黑根 `20` 带着红孩子 `10` 和 `30`，五条规矩全部达标！

那再插入 `40` 挂到 `30` 右边呢？再次出现红红冲突，不过这次叔叔 `10` 是红色的。叔叔是红色时连旋转都省了，直接把爸爸 `30` 和叔叔 `10` 涂黑，再把爷爷 `20` 涂红（根节点最后改回黑色），瞬间搞定。

## 实战场景与常见坑

红黑树几乎是现代后端开发的底层万金油。Java 的 `TreeMap` 和 `HashMap`（链表长度达到阈值自动转为红黑树）、C++ 的 `std::map`、Linux 内核里的 CFS 进程调度器和 `epoll` 事件管理，背后全都是红黑树。

学习红黑树最大的坑，就是一上来拿本教材硬背十几二十种旋转变色分支，背完三天忘光。真正管用的心法只有一句话，**插入撞出红红冲突时，叔叔为红直接变色向上传递，叔叔为黑靠旋转加变色一步摆平**。面试里一般也不会要求你手撕完整删除代码，把核心性质、与 AVL 树的取舍和插入修复思路讲透就足够出彩了。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#220 存在重复元素 III](https://leetcode.cn/problems/contains-duplicate-iii/) (Hard)

## 常见问题 (FAQ)

**Q: 红黑树 的时间和空间复杂度分别是多少？**

红黑树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 红黑树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 红黑树？**

用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。在树形结构相关的刷题或工程研发中，当你遇到与 红黑树、Red-Black Tree、red-black-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，红黑树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 红黑树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 红黑树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，红黑树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 红黑树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
