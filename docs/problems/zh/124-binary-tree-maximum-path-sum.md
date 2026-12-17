# #124 二叉树中的最大路径和 (Binary Tree Maximum Path Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-maximum-path-sum/](https://leetcode.cn/problems/binary-tree-maximum-path-sum/)

二叉树中的最大路径和是经典的树形动态规划问题：通过后序遍历区分「在当前节点左右连通的完整路径」与「只能选单边向上汇报的分支收益」，舍弃负贡献分支即可在 O(n) 时间内求出全局最大值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

在二叉树里，一条路径可以从任意节点出发，沿着父子连线走到任意节点结束，每个节点最多只能经过一次，且路径至少包含一个节点。请你找出整棵树里所有合法路径的节点值之和的最大值。

这道题之所以被标为困难，是因为很多同学容易把「能继续往上延伸的收益」和「在当前节点拐弯封顶的完整路径」混为一谈。想象一下，二叉树里任意一条合法路径，不论它多曲折，都一定存在唯一一个位置最高的「最高拐点」节点：路径从这个拐点的左子树一路爬上来，经过拐点，再顺着右子树一路滑下去（当然也可以只走其中一侧，甚至只包含拐点自己）。

看透这个几何结构以后，树形动态规划的框架一下子就清晰了。我们让后序遍历的递归函数 `maxGain(node)` 专注做一件事，那就是计算「以当前节点作为起点，只往下挑一条单边分支延伸，最多能向上级父节点贡献多少正收益」。如果左子树能提供的最大单边收益是负数，那带着它只会拖后腿，我们干脆直接舍弃左分支，把左收益截断为 0；右子树同理，也用 `Math.max(0, maxGain(node.right))` 来过滤掉负贡献。

接下来最精彩的一幕发生了。拿到非负的 `leftGain` 和 `rightGain` 之后，我们在当前节点同时计算两个完全不同的数字。第一个数字是「把当前节点当成最高拐点，左右两翼全部连起来」的拱形路径总和，也就是 `node.val + leftGain + rightGain`，我们用它去刷新全局最大答案 `maxSum`。第二个数字是「当前节点准备汇报给父节点的单边最大收益」，因为路径走到父节点之后不能分叉成三岔路口，所以我们只能从左右两翼里择优挑出更大的一条，返回 `node.val + Math.max(leftGain, rightGain)`。

还有一个极易踩中的边界雷区需要牢记：整棵树的所有节点都有可能是负数，而且题目规定路径至少要包含一个节点，绝不允许返回空路径的 0。因此全局最大答案 `maxSum` 在初始化时必须设为负无穷大（或最小整数），这样哪怕整棵树全是负数，算法也能稳稳挑出那个绝对值最小的单个节点作为最终答案。

## 手算推演示例

我们来跟踪一棵根节点为 -5 的二叉树：-5 的左孩子是 4，右孩子是 9，节点 9 的左孩子是 6、右孩子是 8。初始全局最大值 maxSum 设为负无穷。

后序遍历先访问叶子节点 4，它的左右收益都是 0，以 4 为拐点的路径和是 4，maxSum 更新为 4，并向上汇报单边收益 4。

接着访问右子树里的叶子节点 6 和 8，它们分别把 maxSum 更新到 6 和 8，并向父节点 9 分别汇报单边收益 6 和 8。来到节点 9 时，它的左收益是 6，右收益是 8。把 9 当作拱形拐点，路径 6 -> 9 -> 8 的总和是 6 + 9 + 8 = 23，立刻把 maxSum 刷新为 23！不过当节点 9 要向上级根节点 -5 汇报时，它绝不能把 23 交上去，只能挑选更大的右分支，汇报单边收益 9 + 8 = 17。

最后回到根节点 -5，它的左收益是 4，右收益是 17，拐弯路径 4 -> -5 -> 17 的总和是 16，不如刚才记录的 23。遍历结束，最终输出正确答案 23。

**复杂度分析**: `O(n)` / `O(h)` — 后序深度优先遍历对每个节点只访问一次并在节点内部执行常数次比较与加法，因此时间复杂度为 O(n)。空间复杂度由递归调用栈深度决定，等于树的高度 O(h)，最坏退化为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional["TreeNode"] = None,
        right: Optional["TreeNode"] = None,
    ):
        self.val = val
        self.left = left
        self.right = right


def max_path_sum(root: Optional[TreeNode]) -> int:
    max_sum = float("-inf")

    def max_gain(node: Optional[TreeNode]) -> int:
        nonlocal max_sum
        if not node:
            return 0
        left_gain = max(0, max_gain(node.left))
        right_gain = max(0, max_gain(node.right))

        max_sum = max(max_sum, node.val + left_gain + right_gain)
        return node.val + max(left_gain, right_gain)

    max_gain(root)
    return int(max_sum)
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

function maxPathSum(root) {
  let maxSum = -Infinity;

  function maxGain(node) {
    if (!node) return 0;
    const leftGain = Math.max(0, maxGain(node.left));
    const rightGain = Math.max(0, maxGain(node.right));

    const archSum = node.val + leftGain + rightGain;
    if (archSum > maxSum) maxSum = archSum;

    return node.val + Math.max(leftGain, rightGain);
  }

  maxGain(root);
  return maxSum;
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
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxPathSum(root: TreeNode | null): number {
  let maxSum = -Infinity;

  function maxGain(node: TreeNode | null): number {
    if (!node) return 0;
    const leftGain = Math.max(0, maxGain(node.left));
    const rightGain = Math.max(0, maxGain(node.right));

    maxSum = Math.max(maxSum, node.val + leftGain + rightGain);
    return node.val + Math.max(leftGain, rightGain);
  }

  maxGain(root);
  return maxSum;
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
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    private int maxSum;

    public int maxPathSum(TreeNode root) {
        maxSum = Integer.MIN_VALUE;
        maxGain(root);
        return maxSum;
    }

    private int maxGain(TreeNode node) {
        if (node == null) return 0;
        int leftGain = Math.max(0, maxGain(node.left));
        int rightGain = Math.max(0, maxGain(node.right));

        maxSum = Math.max(maxSum, node.val + leftGain + rightGain);
        return node.val + Math.max(leftGain, rightGain);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x = 0, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(x), left(l), right(r) {}
};

class Solution {
public:
    int maxPathSum(TreeNode* root) {
        maxSum = INT_MIN;
        maxGain(root);
        return maxSum;
    }

private:
    int maxSum = INT_MIN;

    int maxGain(TreeNode* node) {
        if (!node) return 0;
        int leftGain = max(0, maxGain(node->left));
        int rightGain = max(0, maxGain(node->right));

        maxSum = max(maxSum, node->val + leftGain + rightGain);
        return node->val + max(leftGain, rightGain);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxPathSum(root *TreeNode) int {
	maxSum := math.MinInt32

	var maxGain func(node *TreeNode) int
	maxGain = func(node *TreeNode) int {
		if node == nil {
			return 0
		}
		leftGain := maxGain(node.Left)
		if leftGain < 0 {
			leftGain = 0
		}
		rightGain := maxGain(node.Right)
		if rightGain < 0 {
			rightGain = 0
		}

		archSum := node.Val + leftGain + rightGain
		if archSum > maxSum {
			maxSum = archSum
		}
		if leftGain > rightGain {
			return node.Val + leftGain
		}
		return node.Val + rightGain
	}

	maxGain(root)
	return maxSum
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么 `leftGain` 可以和 0 取较大值，但最终答案却不能和 0 取较大值？**

把子分支收益截断为 0，含义是「我们选择不走那条负收益的分支」，但当前节点自己仍然被包含在路径里，所以路径长度至少为 1。相反，如果把全局答案初始化成 0，遇到全负数的树就会错误地返回一条不含任何节点的空路径。

**Q: 这道题和「二叉树的直径」有什么内在联系？**

两道题几乎是同一个树形动态规划模板。求直径时每个节点用左右最大深度之和更新全局直径，并把较大的单边深度加 1 返回给父节点；本题只是把边数换成了可能带负权的节点值，并增加了丢弃负分支的操作。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
