# 二叉树 (Binary Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉树（Binary Tree）是每个节点最多拥有左右两个子节点，理解满二叉树、完全二叉树、树高与递归分治思维的起点。典型操作复杂度：访问 O(n)、查找 O(n)、插入 O(1)、删除 O(n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(n)` | `O(n)` |

## 一句话建立直觉

**二叉树**属于「树形结构」核心板块。用最通俗的话来说：每个节点最多拥有左右两个子节点，理解满二叉树、完全二叉树、树高与递归分治思维的起点。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **二叉树** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(n)` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「二叉树、Binary Tree、binary-tree、二叉树基础」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **二叉树** 能否把瓶颈降维打击。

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

二叉树 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 二叉树？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二叉树？**

每个节点最多拥有左右两个子节点，理解满二叉树、完全二叉树、树高与递归分治思维的起点。 遇到 二叉树、Binary Tree、binary-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二叉树 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
