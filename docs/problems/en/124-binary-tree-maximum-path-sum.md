# #124 Binary Tree Maximum Path Sum (二叉树中的最大路径和)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/binary-tree-maximum-path-sum/](https://leetcode.com/problems/binary-tree-maximum-path-sum/)

Binary Tree Maximum Path Sum is a classic postorder Tree DP that separates the arch path peaking at each node (updating the global max) from the single-branch gain returned to its parent, clamping negative branches to zero in O(n) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | binary-tree | `O(n)` | `O(h)` |

## Original Summary

In a binary tree, a valid path connects any sequence of adjacent nodes without revisiting any node and contains at least one node. Find the maximum possible sum of node values across all valid paths.

What makes this Hard problem tricky at first is conflating two distinct quantities: the **complete bent path** that peaks at the current node, versus the **single-branch gain** that can keep extending upward to the parent. Notice that every valid path in a tree has one unique highest "turning point" node, optionally taking one downward chain from the left subtree and one downward chain from the right subtree.

That insight unlocks a clean postorder Tree DP. Define `maxGain(node)` to return the maximum sum of a **single downward branch** starting at `node` that we can hand up to `node`'s parent. If a child subtree's best downward branch has a negative sum, taking it only hurts us, so we clamp both child contributions at zero: `leftGain = Math.max(0, maxGain(node.left))` and `rightGain = Math.max(0, maxGain(node.right))`.

Now every node computes two separate values. First, treating `node` as the arch peak where both branches connect, `node.val + leftGain + rightGain` is a candidate complete path that updates our global `maxSum`. Second, because a path continuing upward to the parent cannot fork into a Y-shape, we return only the stronger single side: `node.val + Math.max(leftGain, rightGain)`.

One crucial edge case: every node in the tree might be negative, and a valid path must contain at least one node. Initialize `maxSum` to negative infinity (never `0`) so an all-negative tree accurately returns its largest single node value.

## Fresh Dry-Run Example

Let us trace root `-5` with left child `4` and right child `9`, where `9` has children `6` and `8`. Initialize `maxSum = -Infinity`.

Leaf `4` has zero child gains, updating `maxSum = 4` and returning `4` upward.

Leaves `6` and `8` update `maxSum` to `6` and `8`, returning `6` and `8` to node `9`. At node `9`, the complete arch path `6 -> 9 -> 8` sums to `23`, setting `maxSum = 23`. When returning upward to root `-5`, node `9` must pick only one branch, returning `9 + max(6, 8) = 17`.

At root `-5`, the arch path `4 -> -5 -> 17` totals `16`, which does not beat `23`. The algorithm finishes and returns `23`.

**Complexity**: `O(n)` / `O(h)` — Each node is processed once with constant work in postorder DFS, giving O(n) time. The recursion stack reaches depth h (tree height), which is O(n) worst case.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Why is it valid to clamp child gains to 0, yet invalid to initialize `maxSum` to 0?**

Clamping a child gain to 0 simply means skipping that negative branch while still including `node` itself, so the path always has at least one node. Initializing `maxSum` to 0 would mistakenly accept an empty zero-node path on all-negative trees.

**Q: How is this problem related to Diameter of Binary Tree?**

They share the exact same Tree DP skeleton: Diameter updates the global answer with `leftDepth + rightDepth` and returns `1 + max(leftDepth, rightDepth)` upward, whereas Maximum Path Sum replaces unit edges with signed node values and clamps negative branches to zero.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
