# #543 Diameter of Binary Tree (二叉树的直径)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/diameter-of-binary-tree/](https://leetcode.com/problems/diameter-of-binary-tree/)

Diameter of Binary Tree piggybacks on a single post-order height calculation in O(n) time and O(h) space. For every node acting as the turning point of a path, the longest path passing through it has leftHeight + rightHeight edges, so updating a running maximum during DFS captures the global diameter even when it bypasses the root.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, compute the length of the longest path between any two nodes in the tree measured by the number of edges. Note that this longest path does not necessarily pass through the root.

Despite its Easy tag, Diameter of Binary Tree trips up plenty of candidates because of one seductive misconception: assuming the answer is simply `height(root.left) + height(root.right)`. Whenever a tree is lopsided—say the root has no right child while its left subtree branches wide and deep—the longest path stays entirely inside the left subtree and never touches the root at all.

A brute-force fix computes `leftHeight + rightHeight` from scratch at every node, yet recalculating subtree heights repeatedly degrades runtime to $O(n^2)$.

The clean $O(n)$ solution does two jobs in one post-order DFS pass. Whenever our helper finishes evaluating a node's children, it already holds `leftHeight` and `rightHeight`. The longest path that bends at this node climbs `leftHeight` edges up from the deepest left leaf and descends `rightHeight` edges down to the deepest right leaf, giving exactly `leftHeight + rightHeight` edges.

So before returning `1 + max(leftHeight, rightHeight)` upward as this node's own height for its parent, we update a running `maxDiameter` with `leftHeight + rightHeight`. Every node gets evaluated as a candidate turning point in a single linear pass, and notice how adding the two node-count heights yields the exact edge count automatically without any off-by-one subtraction.

## Fresh Dry-Run Example

Let us trace a 6-node tree whose longest path skips the root: root `1` has only a left child `2` (no right child); node `2` has left child `4` (with left child `6`) and right child `5` (with right child `7`).

Post-order DFS visits leaf `6` (returns height `1`), then node `4` (`left = 1, right = 0`, updates `maxDiameter = 1`, returns height `2`).

Next it visits leaf `7` (returns height `1`), then node `5` (`left = 0, right = 1`, `maxDiameter` stays `1`, returns height `2`).

At node `2`, `left = 2` and `right = 2`, representing the 4-edge path `6 - 4 - 2 - 5 - 7`. We update `maxDiameter = 4` and return height `1 + max(2, 2) = 3`.

Finally, root `1` sees `left = 3` and `right = 0` (only 3 edges), leaving `maxDiameter` at `4`. Returning `4` captures the true diameter hidden inside the left subtree.

**Complexity**: `O(n)` / `O(h)` — A single post-order DFS visits each node once in O(n) time, using O(h) recursion stack space for tree height h.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Why does the function return 1 + max(leftHeight, rightHeight) to its parent while updating maxDiameter with leftHeight + rightHeight?**

A simple path cannot branch in three directions. When the current node acts as the peak turning point, it can join both its left and right chains together (leftHeight + rightHeight). When extending upward to its parent, however, it may contribute only one branch—whichever side is deeper—plus 1 for itself.

**Q: Can this exact pattern generalize if the interviewer asks for the diameter of an N-ary tree?**

Yes, seamlessly. For an N-ary tree, track the two largest heights top1 and top2 among all children of a node, update maxDiameter with top1 + top2, and return 1 + top1 to the parent—still in strict O(n) time.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
