# 红黑树 (Red-Black Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

红黑树（Red-Black Tree）是用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**红黑树** 属于「树形结构」核心板块。用最通俗的大白话来理解，用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **红黑树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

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

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「红黑树、Red-Black Tree、red-black-tree、RBTree」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **红黑树** 来打破性能瓶颈。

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
