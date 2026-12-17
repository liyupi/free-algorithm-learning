# 二叉树 (Binary Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉树（Binary Tree），每个节点最多拥有左右两个子节点，理解满二叉树、完全二叉树、树高与递归分治思维的起点。它的典型操作复杂度为访问 O(n)、查找 O(n)、插入 O(1)、删除 O(n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(n)` | `O(n)` |

## 直线装不下层级关系

数组、链表、栈和队列全都是直线结构，每个元素顶多有一个前任和一个后任。

可现实里很多关系是分叉展开的，比如鱼皮整理公司的组织架构图、电脑里的嵌套文件夹，或者比赛淘汰对阵表，单靠一条直线根本画不清楚谁归谁管。

**二叉树（Binary Tree）**就是最基础、面试考得最多的树形结构。它的规矩只有一条，就是**每个节点最多只有两个孩子**，严格区分「左子节点」和「右子节点」。哪怕某个节点只有一个孩子，也必须说清楚挂在左边还是右边，左右互换就算两棵不同的树。

## 先认清几个核心名词

初次接触二叉树，先认识四个高频词。最顶上没有上级的节点叫「根节点（Root）」，左右孩子都为空的节点叫「叶子节点（Leaf）」。从根一路往下走到某节点的层数叫「深度」，反过来从该节点往下走到最深叶子的层数叫「高度」。

还有两种长得特别工整的特例必须分清。

第一种叫「满二叉树」，除了最底层叶子，上面每个节点全都稳稳挂着左右两个孩子，第 `k` 层刚好有 $2^{k-1}$ 个节点。

第二种叫「完全二叉树」，除了最后一层之外每一层都排满，最后一层所有节点全都**从左往右紧挨着排**，中间不留任何空位。二叉堆正是靠这个性质，才能毫无浪费地直接存进一维数组！

## 把子树交给递归思考

初学者写二叉树容易晕，往往是因为总想用人脑把整棵树上百个节点的走法全追踪一遍。

**二叉树最妙的地方在于自相似，把左孩子或右孩子拎出来，它自己又是一棵完整的小二叉树！**

写递归函数时你完全不用管底下还有多少层，只用想清两件事，第一是空节点该返回什么，第二是假设左右子树已经算出了各自的结果，当前节点怎么把这两份结果合并上去。

## 手算 5 节点树高

假设一棵树的根是 `1`，左右孩子是 `2` 和 `3`，节点 `2` 的左右孩子是 `4` 和 `5`。我们定义 `height(node)`，遇到空节点返回 `0`，否则返回 `1 + max(height(left), height(right))`。

自底向上看看汇报过程。叶子 `4` 和 `5` 左右孩子全为空，各自算出 `1 + max(0, 0) = 1` 向上汇报。

节点 `2` 收到左右两个 `1`，算出 `1 + max(1, 1) = 2` 汇报给根。

右边叶子 `3` 左右也全为空，算出 `1` 汇报给根。

根节点 `1` 收到左边 `2`、右边 `1`，算出 `1 + max(2, 1) = 3`！整棵树高度为 `3`（路径 `1 -> 2 -> 4` 正好 3 层），清清爽爽。

## 延伸家族与三个坑

掌握普通二叉树后，整个树形宇宙就打开了大门。加上「左小右大」规矩就是二叉搜索树，加上自动平衡旋转就是红黑树和 AVL 树，用来做区间统计就是线段树。

写代码最常踩三个坑。

第一是忘记在函数开头判断 `node == null`，程序一走到叶子下面立刻报空指针崩溃。

第二是没确认题目里的高度按「节点数」还是「边数」算，动手前一定先核对一下示例，防止结果差出 1。

第三是忽略了极端歪斜的树会退化成单向链表，高度从理想的 $O(\log n)$ 飙升到 $O(n)$，不仅查找变慢，递归过深还可能撑爆调用栈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def max_depth(root: TreeNode | None) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class TreeNode {
  constructor(public val: number, public left: TreeNode | null = null, public right: TreeNode | null = null) {}
}

export function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinaryTree {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }
    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func MaxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	l, r := MaxDepth(root.Left), MaxDepth(root.Right)
	if l > r {
		return l + 1
	}
	return r + 1
}
```

</details>

## 配套 LeetCode 真题

- [#104 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/) (Easy)
- [#226 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/) (Easy)

## 常见问题 (FAQ)

**Q: 二叉树 的时间和空间复杂度分别是多少？**

二叉树 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 二叉树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 二叉树？**

每个节点最多拥有左右两个子节点，理解满二叉树、完全二叉树、树高与递归分治思维的起点。在树形结构相关的刷题或工程研发中，当你遇到与 二叉树、Binary Tree、binary-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，二叉树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 二叉树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 二叉树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，二叉树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 二叉树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
