# #543 二叉树的直径 (Diameter of Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/diameter-of-binary-tree/](https://leetcode.cn/problems/diameter-of-binary-tree/)

二叉树的直径通过在后序深度优先遍历求子树高度的过程中顺手维护全局最大值来解决。对于任意一个节点，以它为最高拐点的最长路径边数恰好等于左子树高度加上右子树高度，因此单次遍历即可在 O(n) 时间和 O(h) 空间内找出整棵树的直径。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给定一棵二叉树的根节点，请你找出树中任意两个节点之间最长路径的长度。注意路径长度按照经过的边数来计算，并且这条最长路径不一定必须经过整棵树的根节点。

这道题虽然标着简单难度，却是字节跳动和 Meta 面试里淘汰率极高的一道陷阱题，原因在于很多同学一眼瞄过去就以为“直径等于根节点左子树深度加上右子树深度”。这个结论在对称饱满的树上确实碰巧成立，但只要树稍微长歪一点——比如根节点右边空空如也，左边却枝繁叶茂——最长路径完全可能躲在左子树内部，压根不经过整棵树的根节点！

顺着这个反例继续往下想，如果每个节点都有可能成为那条最长路径的“最高拐点”，一种笨办法是对树里的每一个节点都单独调用一次求最大深度函数，算出它的左深度加右深度再取最大值。可惜这样做会对底层的同一批节点反复重复计算高度，时间复杂度一下子退化到 $O(n^2)$。

想要一口气把耗时优化到 $O(n)$，秘诀在于“一趟递归干两件事”。我们在做后序遍历自底向上计算每个节点子树高度的同时，手上本来就已经拿到了当前节点的 `leftHeight` 和 `rightHeight`。从左子树最深叶子一路爬上来经过当前节点、再钻进右子树最深叶子的这条路径，它所经过的边数不多不少，正好等于 `leftHeight + rightHeight`！

因此，我们在每个节点返回自己的高度 `1 + Math.max(leftHeight, rightHeight)` 给父节点之前，顺手拿 `leftHeight + rightHeight` 去刷新一下外层记录的 `maxDiameter`。这样整棵树从头到尾只需要遍历一遍，每一个潜在拐点都会被公平地评估一次，既不会遗漏不经过根节点的隐藏最长路径，也不会产生任何重复计算。还要特别留意，题目问的是路径上的“边数”而不是“节点数”，因为左子树高度是节点数、右子树高度也是节点数，两者直接相加恰好等于穿过当前节点时的总边数，不需要额外减 1。

## 手算推演示例

我们来跟踪一棵最长路径不经过根节点的 6 节点小树：根节点 `1` 只有左孩子 `2`（没有右孩子）；节点 `2` 的左孩子是 `4`（`4` 还有左孩子 `6`），右孩子是 `5`（`5` 还有右孩子 `7`）。

后序递归先走到左下方叶子 `6`，它的左右高度都是 `0`，刷新 `maxDiameter = max(0, 0) = 0`，向上汇报高度 `1`。回到节点 `4`，左高 `1` 右高 `0`，刷新 `maxDiameter = max(0, 1) = 1`，汇报高度 `2`。

接着来到右下方叶子 `7`，汇报高度 `1`；回到节点 `5`，左高 `0` 右高 `1`，刷新 `maxDiameter = max(1, 1) = 1`，汇报高度 `2`。

现在回到关键拐点 `2`，它收到左高 `2` 与右高 `2`，穿过它的路径 `6 - 4 - 2 - 5 - 7` 拥有 `2 + 2 = 4` 条边，立刻把 `maxDiameter` 刷新为 `4`，并向根节点汇报高度 `1 + max(2, 2) = 3`。

最后回到根节点 `1`，它收到左高 `3` 与右高 `0`，穿过根节点的路径只有 `3 + 0 = 3` 条边，小于已经记录的 `4`。遍历结束返回 `4`，精准抓住了躲在左子树里的真正直径。

**复杂度分析**: `O(n)` / `O(h)` — 一次后序深度优先遍历访问树中每个节点恰好一次，时间复杂度为 O(n)；额外空间仅为递归调用栈的深度，即树的高度 O(h)。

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


def diameter_of_binary_tree(root: Optional[TreeNode]) -> int:
    max_diameter = 0

    def height(node: Optional[TreeNode]) -> int:
        nonlocal max_diameter
        if node is None:
            return 0
        left_h = height(node.left)
        right_h = height(node.right)
        max_diameter = max(max_diameter, left_h + right_h)
        return 1 + max(left_h, right_h)

    height(root)
    return max_diameter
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

function diameterOfBinaryTree(root) {
  let maxDiameter = 0;

  function height(node) {
    if (node === null) {
      return 0;
    }
    const leftHeight = height(node.left);
    const rightHeight = height(node.right);
    maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
    return 1 + Math.max(leftHeight, rightHeight);
  }

  height(root);
  return maxDiameter;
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

function diameterOfBinaryTree(root: TreeNode | null): number {
  let maxDiameter = 0;

  function height(node: TreeNode | null): number {
    if (node === null) {
      return 0;
    }
    const leftHeight = height(node.left);
    const rightHeight = height(node.right);
    maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
    return 1 + Math.max(leftHeight, rightHeight);
  }

  height(root);
  return maxDiameter;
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

    public int diameterOfBinaryTree(TreeNode root) {
        int[] maxDiameter = new int[1];
        height(root, maxDiameter);
        return maxDiameter[0];
    }

    private int height(TreeNode node, int[] maxDiameter) {
        if (node == null) {
            return 0;
        }
        int leftHeight = height(node.left, maxDiameter);
        int rightHeight = height(node.right, maxDiameter);
        maxDiameter[0] = Math.max(maxDiameter[0], leftHeight + rightHeight);
        return 1 + Math.max(leftHeight, rightHeight);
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
    int height(TreeNode* node, int& maxDiameter) {
        if (node == nullptr) {
            return 0;
        }
        int leftHeight = height(node->left, maxDiameter);
        int rightHeight = height(node->right, maxDiameter);
        maxDiameter = max(maxDiameter, leftHeight + rightHeight);
        return 1 + max(leftHeight, rightHeight);
    }

public:
    int diameterOfBinaryTree(TreeNode* root) {
        int maxDiameter = 0;
        height(root, maxDiameter);
        return maxDiameter;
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

func diameterOfBinaryTree(root *TreeNode) int {
	maxDiameter := 0

	var height func(node *TreeNode) int
	height = func(node *TreeNode) int {
		if node == nil {
			return 0
		}
		leftHeight := height(node.Left)
		rightHeight := height(node.Right)
		if leftHeight+rightHeight > maxDiameter {
			maxDiameter = leftHeight + rightHeight
		}
		if leftHeight > rightHeight {
			return 1 + leftHeight
		}
		return 1 + rightHeight
	}

	height(root)
	return maxDiameter
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么向上返回给父节点的是 1 + max(leftHeight, rightHeight)，而更新直径时用的是 leftHeight + rightHeight？**

因为路径在树里不能分叉。当当前节点充当整条路径的最高拐点时，它可以同时把左右两条最深的分支拼成一条折线（长度即 leftHeight + rightHeight）。但如果要把路径继续向上延伸给父节点使用，当前节点只能挑选左右两边更长的那一条单链，加上自己连向父节点的那 1 条边往上交付。

**Q: 如果面试官进一步追问“把树改成 N 叉树怎么求直径”，这套思路还能用吗？**

完全可以一脉相承。在 N 叉树里，我们遍历当前节点的所有子节点算出各自的高度，只保留其中最大的两个高度 top1 和 top2。接着用 top1 + top2 更新全局直径，并向父节点返回 1 + top1，时间复杂度依然保持严格的 O(n)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
