# #104 二叉树的最大深度 (Maximum Depth of Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-depth-of-binary-tree/](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)

二叉树的最大深度是最经典的树形分治递归入门题。空树深度为 0，任意非空子树的最大深度等于其左右子树最大深度的较大值再加上当前根节点这一层，通过后序深度优先遍历即可在 O(n) 时间和 O(h) 空间内求解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给定一棵二叉树的根节点，请你计算这棵树从根节点出发，一直往下走到最远那个叶子节点所经过的节点总数，空树的深度规定为 0。

求二叉树的最大深度，是理解“递归分治思维”的绝佳第一课。面对一棵结构盘根错节的树，新手经常会忍不住想去追踪每一条从根到叶子的具体路径，试图在脑子里把整棵树的所有分叉同时装进去，结果越想越乱。

树形递归最迷人的地方，在于你完全不需要操心整棵树长什么样，只需要把大问题干净地拆解成同类小问题。假设现在站在根节点上，如果有人已经帮你算好了左子树有多深、右子树有多深，那么整棵树的最大深度不就一目了然了吗？我们只要从左右两边的深度里挑出更大的那一个，再加上根节点自己占的这一层（也就是加 1），答案瞬间就出来了。

接下来我们只需要补上递归最底层的刹车条件。什么时候子问题简单到不用再往下拆了？当然是走到空节点 `null` 的时候，一棵空树一个节点都没有，它的深度明明白白就是 0。

有了递推公式和边界终点，整个后序深度优先遍历就会像多米诺骨牌一样自底向上汇报高度：每个叶子节点从两个空孩子那里拿到 0 和 0，算出自己的高度为 1 向上汇报；父节点汇总左右孩子报上来的数字，取最大值加 1 继续往上汇报，直到根节点汇总出整棵树的最大深度。除了递归 DFS 之外，我们也可以用队列一层一层做广度优先遍历（BFS），数出整棵树一共有多少层，同样能得到完全一致的答案。

## 手算推演示例

我们来看一棵 6 个节点的非对称二叉树：根节点是 `10`，左分支是 `5 -> 左孩子 2`，右分支是 `15 -> 右孩子 20 -> 右孩子 25`。

递归探到底层叶子节点时，节点 `2` 的左右孩子都是空，于是返回 `1 + max(0, 0) = 1`；节点 `5` 收到左子树深度 `1` 和右子树深度 `0`，向根节点汇报 `1 + max(1, 0) = 2`。

再看右侧，叶子节点 `25` 返回 `1`；节点 `20` 收到 `0` 和 `1` 后返回 `2`；节点 `15` 收到 `0` 和 `2` 后向根节点汇报 `3`。

最后根节点 `10` 汇总左子树深度 `2` 与右子树深度 `3`，计算出 `1 + max(2, 3) = 4`，准确返回最长路径 `10 -> 15 -> 20 -> 25` 包含的 4 个节点。

**复杂度分析**: `O(n)` / `O(h)` — 整棵树的每个节点都会且仅会被递归访问一次，时间复杂度为 O(n)；空间开销来自递归调用栈，其深度等于树的高度 h（平衡树为 O(log n)，单链退化树为 O(n)）。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional[TreeNode] = None,
        right: Optional[TreeNode] = None,
    ) -> None:
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: Optional[TreeNode]) -> int:
    if root is None:
        return 0
    left_depth = max_depth(root.left)
    right_depth = max_depth(root.right)
    return 1 + max(left_depth, right_depth)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxDepth(root) {
  if (root === null) {
    return 0;
  }
  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);
  return 1 + Math.max(leftDepth, rightDepth);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(
    val = 0,
    left: TreeNode | null = null,
    right: TreeNode | null = null
  ) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxDepth(root: TreeNode | null): number {
  if (root === null) {
    return 0;
  }
  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);
  return 1 + Math.max(leftDepth, rightDepth);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;
        TreeNode(int val) {
            this.val = val;
        }
    }

    public int maxDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }
        int leftDepth = maxDepth(root.left);
        int rightDepth = maxDepth(root.right);
        return 1 + Math.max(leftDepth, rightDepth);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (root == nullptr) {
            return 0;
        }
        int leftDepth = maxDepth(root->left);
        int rightDepth = maxDepth(root->right);
        return 1 + max(leftDepth, rightDepth);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	leftDepth := maxDepth(root.Left)
	rightDepth := maxDepth(root.Right)
	if leftDepth > rightDepth {
		return 1 + leftDepth
	}
	return 1 + rightDepth
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 求最大深度时，DFS 递归和 BFS 层序遍历在空间复杂度上有什么区别？**

DFS 的空间消耗取决于树的高度 h，BFS 队列的空间消耗取决于树最宽那一层的节点数 w。对于非常瘦高的退化树，BFS 队列最多只装 1 个节点，空间是 O(1)，远优于 DFS 的 O(n)；但对于满二叉树，最底层宽度达到 n / 2，BFS 需要 O(n) 空间，反而比 DFS 的 O(log n) 更费内存。

**Q: 如果题目改成求“二叉树的最小深度”，直接把 Math.max 换成 Math.min 对不对？**

绝对不行！最小深度是从根节点到最近叶子节点的距离，而叶子节点必须左右孩子都为空。如果某个节点只有一侧有子树、另一侧为空，直接取 min 会把空侧的 0 当成叶子路径，导致算出错误结果；正确做法是遇到单边为空时，必须继续走非空那一侧并加 1。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
