# #543 二叉树的直径 (Diameter of Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/diameter-of-binary-tree/](https://leetcode.cn/problems/diameter-of-binary-tree/)

二叉树的直径在后序深度优先遍历求子树高度时，顺手维护一个全局最大值就能解决。对于任意一个节点，以它当最高拐点的最长路径边数刚好等于左子树高度加右子树高度，单次遍历只要 O(n) 时间和 O(h) 空间就能找到整棵树的直径。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你找出树里任意两个节点之间最长路径的长度。注意这里算的是经过的「边数」，而且这条最长路径不一定非得路过根节点。

别被它「简单」的难度标签骗了！这道题在字节跳动和 Meta 面试里淘汰过一大片人。

翻车原因特别统一，很多人瞄一眼就顺手写了个「根节点左深度 + 右深度」。这在左右匀称的树上确实碰巧能过，可只要树稍微长歪一点，比如根节点右边光秃秃、左边却枝繁叶茂，最长的那条弯道完全可能整条躲在左子树里面，压根不经过根节点！

好比鱼皮想找两座城市之间最远的公路，这条最长公路不一定非得经过首都。顺着这个思路往下想，树里的每一个节点都有资格当那条最长路径的「最高拐点」。

笨办法是对每个节点都单独跑一遍求最大深度函数，算出左深度加右深度取最大值。可惜这样会对底层的节点反复算高度，耗时直接退化到 $O(n^2)$。

**想一口气优化到 $O(n)$，核心秘诀就一句，「一趟递归顺手干两份活儿」！**

咱们在做后序遍历、自底向上算每个节点的树高时，手里本来就已经拿到了 `leftHeight` 和 `rightHeight`。从左子树最深叶子爬上来经过当前节点、再钻进右子树最深叶子，这条路径的边数不多不少，刚好就是 `leftHeight + rightHeight`！

所以每个节点在向父节点汇报自己的高度 `1 + Math.max(leftHeight, rightHeight)` 之前，顺手拿 `leftHeight + rightHeight` 去刷新外层的 `maxDiameter` 就行。

这样整棵树只遍历 1 遍，每个潜在拐点都公平算过账，零重复计算。最后顺口提醒一句，题目问的是路径上的「边数」，左高度和右高度虽然按节点数来算，但两边直接相加刚好就是穿过当前节点的边数，千万别多此一举再去减 1。

## 手算推演示例

咱们来走一遍一棵最长路径不经过根节点的 6 节点小树，根节点 `1` 只有左孩子 `2`（右边空着），节点 `2` 的左孩子是 `4`（`4` 下面还有左孩子 `6`），右孩子是 `5`（`5` 下面还有右孩子 `7`）。

后序递归先摸到左下角的叶子 `6`，左右高度都是 `0`，更新 `maxDiameter = 0` 并汇报高度 `1`。回到节点 `4`，左高 `1` 右高 `0`，把 `maxDiameter` 刷成 `1`，汇报高度 `2`。

接着摸到右下角的叶子 `7`，汇报高度 `1`。回到节点 `5`，左高 `0` 右高 `1`，`maxDiameter` 维持 `1`，汇报高度 `2`。

现在回到关键拐点 `2`，它收到左高 `2`、右高 `2`，穿过它的路径 `6 - 4 - 2 - 5 - 7` 一共 `2 + 2 = 4` 条边，立刻把 `maxDiameter` 刷新为 `4`，同时向上汇报高度 `1 + max(2, 2) = 3`。

最后回到根节点 `1`，左高 `3` 右高 `0`，穿过它的路径才 `3` 条边，比不过刚才的 `4`。遍历结束稳稳返回 `4`，精准抓住了藏在左子树里的真正直径。

**复杂度分析**: `O(n)` / `O(h)` — 一趟后序深度优先遍历刚好访问每个节点 1 次，时间复杂度是 O(n)。额外空间只消耗在递归调用栈上，最大深度等于树高 O(h)。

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

**Q: 为什么向上返回给父节点的是 `1 + max(leftHeight, rightHeight)`，更新直径却用 `leftHeight + rightHeight`？**

因为一条简单路径不能三叉分流。当前节点自己当最高拐点时，可以把左右两条最深分支连成一条折线，总边数就是 `leftHeight + rightHeight`。可如果要把路径继续往上递给父节点，就只能挑左右两边更长的那一条单链，加上自己连向父节点的 1 条边交上去。

**Q: 如果面试官追问「把树改成 N 叉树怎么求直径」，这套思路还能用吗？**

完全一脉相承！在 N 叉树里，咱们遍历当前节点的所有子节点算出各自高度，只挑出最大的两个高度 `top1` 和 `top2`。接着用 `top1 + top2` 刷新全局直径，再向父节点汇报 `1 + top1`，时间复杂度照样稳稳保持在 O(n)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
