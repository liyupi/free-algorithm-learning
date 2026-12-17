# #124 二叉树中的最大路径和 (Binary Tree Maximum Path Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-maximum-path-sum/](https://leetcode.cn/problems/binary-tree-maximum-path-sum/)

二叉树中的最大路径和（LC 124）是经典的树形动态规划题，利用后序遍历把「在当前节点左右连通的拱形路径」和「向上汇报的单边收益」拆开计算并舍弃负分支，O(n) 时间求出全局最大值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

在二叉树里，一条路径可以从任意节点出发，沿着父子连线走到任意节点结束，每个节点最多经过一次，且路径至少包含一个节点。请你算出整棵树里所有合法路径的节点值之和的最大值。

很多刷热题 100 的同学一看到这道题挂着「困难」标签就先慌了，其实只要把里面的两本账拆明白，零基础照样能看透。

你可以把这棵树想象成一棵挂满红包（有正有负）的大树，你在树上挑一条不走回头路的路线领红包，想拿到手里的总金额最大。

仔细琢磨一下，不管这条路线弯成什么样，它一定存在唯一一个位置最高的「拐弯顶点」。路线从这个顶点的左子树一路往上爬，经过顶点拐个弯，再顺着右子树一路往下走（当然也可以只走其中一侧，甚至只拿顶点自己这一个红包）。

**新手最容易绕晕的地方，就是把「在当前节点拐弯封顶的完整路线」和「只能挑单边继续往上交差的分支收益」混成了一本账！**

看清这个差别后，后序遍历的树形动态规划立马就通透了。我们让递归函数 `maxGain(node)` 只专注干一件事，算出「从当前节点出发，往下只挑一条单边分支延伸，最多能给上级父节点贡献多少收益」。

如果左子树算出来的最大单边收益是负数，那带着它只会赔钱拖后腿，我们干脆直接不要左分支，用 `Math.max(0, maxGain(node.left))` 把它截断成 `0`。右子树也照办，把亏钱的分支统统按 `0` 舍弃。

拿到非负的 `leftGain` 和 `rightGain` 之后，我们在当前节点清清楚楚地算两笔账。第一笔账是把当前节点当成最高拐点、左右两翼全连起来的拱形总和 `node.val + leftGain + rightGain`，直接拿它去刷新全局最大答案 `maxSum`。

第二笔账是准备向上级父节点汇报的单边最大收益。因为路径继续往上走时不能分叉成三岔路口，所以我们只能从左右两翼里挑更赚的那一边，返回 `node.val + Math.max(leftGain, rightGain)`。

还有最后一个超级容易踩中的边界雷区，整棵树里的所有节点都有可能是负数！因为题目要求路径至少包含一个节点，绝不允许交白卷返回 `0`，所以全局答案 `maxSum` 初始化时一定要设成负无穷（或最小整数），这样哪怕全树都在亏钱，算法也能稳稳挑出亏得最少的那单个节点。

## 手算推演示例

我们来跟一棵根节点为 `-5` 的二叉树，`-5` 的左孩子是 `4`、右孩子是 `9`，节点 `9` 的左孩子是 `6`、右孩子是 `8`。一开始我们把全局最大值 `maxSum` 设为负无穷。

后序遍历先访问叶子节点 `4`，它的左右收益都是 `0`。以 `4` 为拐点的路径和是 `4`，`maxSum` 更新为 `4`，同时 `4` 向上汇报单边收益 `4`。

接着访问右子树里的叶子 `6` 和 `8`，它们先后把 `maxSum` 刷新到 `6` 和 `8`，并分别向父节点 `9` 汇报单边收益 `6` 和 `8`。

轮到节点 `9` 时，它的左收益是 `6`，右收益是 `8`。把 `9` 当作拱形拐点，路径 `6 -> 9 -> 8` 的总和是 `6 + 9 + 8 = 23`，立刻把 `maxSum` 刷新到 `23`！

不过当节点 `9` 要给上级根节点 `-5` 交差时，它可不能把 `23` 交上去，只能选更赚的右分支，向上汇报单边收益 `9 + 8 = 17`。

最后回到根节点 `-5`，它的左收益是 `4`，右收益是 `17`，拱形路径总和是 `4 + (-5) + 17 = 16`，拼不过刚才记下的 `23`。遍历收工，最终输出正确答案 `23`。

**复杂度分析**: `O(n)` / `O(h)` — 后序深度优先遍历对每个节点只访问一次，每个节点内部只做常数次比较和加法，因此总时间复杂度是 O(n)。空间复杂度由递归调用栈深度决定，等于树高 O(h)，最坏退化成链表时是 O(n)。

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

**Q: 为什么 `leftGain` 可以和 0 取较大值，最终答案 `maxSum` 却不能初始化成 0？**

把子分支收益截断成 0，意思只是「咱不走那条亏钱的子分支」，但当前节点自己还在路径里，路径至少有 1 个节点。要是把全局答案初始化成 0，遇到整棵树全是负数时，程序就会错把「一个节点都不选的空路径」当成最优解。

**Q: 这道题和「二叉树的直径」之间有什么共同点？**

两道题几乎套的是同一个树形动态规划模板。求直径时每个节点用左右最大深度相加刷新全局答案，再把较大的单边深度加 1 返回给父节点；本题只是把边数换成了可能带负数的节点值，外加一步丢弃负分支的操作。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
