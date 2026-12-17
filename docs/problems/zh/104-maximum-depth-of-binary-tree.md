# #104 二叉树的最大深度 (Maximum Depth of Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-depth-of-binary-tree/](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)

二叉树的最大深度是最经典的树形分治递归入门题。空树深度为 0，任意非空子树的最大深度等于左右子树最大深度里更大的那个再加上当前节点这一层，通过后序深度优先遍历只要 O(n) 时间和 O(h) 空间就能算出结果。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你算一下从根节点一路往下走到最远叶子节点，总共经过了多少个节点。如果是一棵空树，深度就是 0。

求二叉树的最大深度，绝对是你搞懂「递归分治思维」最好的第一课！

很多新手刚面对一棵枝繁叶茂的树时，总忍不住想在脑子里同时追踪每一条从根到叶子的分叉路径，结果一层套一层，很快就绕晕了。

其实树形递归最舒服的地方，就是你压根不用管整棵树底下长啥样，学会「当老板派活儿」就行！

想象鱼皮在「鱼厂」里给两位小组长派活儿，左子树组长帮我汇报一下你那边最深有几层，右子树组长帮我汇报一下你那边最深有几层。等两位组长把数字报上来，鱼皮只要挑更大的那个数，再加上自己占的这 1 层，整棵树的最大深度瞬间就算出来了。

接下来只要补上最底层的刹车条件。什么时候小问题简单到不用继续往下拆了？当然是碰到空节点 `null` 的时候，空树一个节点都没有，深度明明白白就是 0。

**有了递推关系和终止条件，整个后序递归就像逐级向上汇报高度一样顺畅。**

最底层的每个叶子节点从两个空孩子那里拿到 0 和 0，算出自己的高度为 1 往上汇报。每一层父节点汇总左右两个孩子报上来的数字，取更大的加 1 再继续往上交，直到根节点汇总出整棵树的最大深度。

除了递归 DFS，咱们也能用队列一层一层做广度优先遍历（BFS），数出整棵树总共有多少层，一样能拿到分毫不差的答案。

## 手算推演示例

咱们拿一棵 6 个节点的歪树来跑一遍，根节点是 `10`，左分支是 `5 -> 左孩子 2`，右分支是 `15 -> 右孩子 20 -> 右孩子 25`。

先看左边，叶子节点 `2` 的左右孩子都为空，向上汇报 `1 + max(0, 0) = 1`。节点 `5` 收到左子树 `1` 和右子树 `0`，向根节点汇报 `1 + max(1, 0) = 2`。

再看右边，叶子 `25` 返回 `1`，节点 `20` 收到 `0` 和 `1` 后返回 `2`，节点 `15` 收到 `0` 和 `2` 后向根节点汇报 `3`。

最后根节点 `10` 汇总左深度 `2` 和右深度 `3`，算出 `1 + max(2, 3) = 4`，准确对应最长路径 `10 -> 15 -> 20 -> 25` 的 4 个节点。

**复杂度分析**: `O(n)` / `O(h)` — 整棵树的每个节点刚好被递归访问 1 次，时间复杂度是 O(n)。空间开销全在递归调用栈上，深度等于树高 h，平衡树是 O(log n)，退化成单链时是 O(n)。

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

**Q: 求最大深度时，DFS 递归和 BFS 层序遍历在空间占用上有什么差别？**

DFS 占多少空间看树高 h，BFS 队列占多少空间看树最宽那一层的节点数 w。遇到瘦高退化成一条线的树，BFS 队列最多只装 1 个节点，空间才 O(1)，比 DFS 的 O(n) 省得多；但换成满二叉树，最底层宽度高达 n / 2，BFS 吃掉 O(n) 空间，反倒不如 DFS 的 O(log n) 划算。

**Q: 如果题目改成求「二叉树的最小深度」，直接把 `Math.max` 换成 `Math.min` 行不行？**

千万不行！最小深度是从根节点到最近叶子节点的距离，叶子节点必须左右孩子都为空。要是某个节点一边有子树、另一边为空，直接取 min 会把空的那侧 0 误当成叶子路径算出错误答案，正确做法是单边为空时只能往非空那一侧继续走并加 1。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
