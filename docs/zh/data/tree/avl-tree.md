# AVL 平衡二叉树 (AVL Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL 平衡二叉树（AVL Tree）是严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**AVL 平衡二叉树** 属于「树形结构」核心板块。用最通俗的大白话来理解，严格维持任意节点左右子树高度差 ≤ 1，借助 LL/RR/LR/RL 四种旋转杜绝 BST 退化成链表。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **AVL 平衡二叉树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「AVL 平衡二叉树、AVL Tree、avl-tree、平衡二叉树」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **AVL 平衡二叉树** 来打破性能瓶颈。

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
