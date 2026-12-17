# 红黑树 (Red-Black Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

红黑树（Red-Black Tree）是用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**红黑树**属于「树形结构」核心板块。用最通俗的话来说：用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **红黑树** 拆成 3 个清晰步骤，任何变型题都能照着套：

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

在真实工程或算法面试里，当你看到「红黑树、Red-Black Tree、red-black-tree、RBTree」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **红黑树** 能否把瓶颈降维打击。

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

红黑树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 红黑树？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 红黑树？**

用红黑 5 条规则保证最长路径不超过最短 2 倍，旋转次数常数级，Java TreeMap 与 Linux 内核核心。 遇到 红黑树、Red-Black Tree、red-black-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 红黑树 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
