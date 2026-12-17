# #104 Maximum Depth of Binary Tree (二叉树的最大深度)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/maximum-depth-of-binary-tree/](https://leetcode.com/problems/maximum-depth-of-binary-tree/)

Maximum Depth of Binary Tree is the canonical divide-and-conquer tree recursion problem. An empty tree has depth 0, and every non-empty node has depth 1 plus the larger depth of its left and right subtrees, solved in O(n) time and O(h) stack space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, find the maximum number of nodes along any downward path from the root to a leaf node, where an empty tree has depth 0.

Finding the maximum depth of a binary tree is the cleanest introduction to recursive divide-and-conquer on trees. Trying to trace every root-to-leaf path simultaneously in your head quickly becomes overwhelming.

Tree recursion frees you from tracking the entire tree at once. Standing at any node, assume you already know the maximum depth of its left subtree and the maximum depth of its right subtree. Then the maximum depth rooted at the current node is simply the larger of those two numbers plus 1 for the current node itself.

All that remains is the base case: when a pointer reaches `null`, an empty tree contains zero nodes, so its depth is 0.

With those two facts in place, post-order DFS lets heights bubble cleanly from leaves up to the root—every leaf combines `0` and `0` into `1`, and each parent takes `1 + max(left, right)`. You can also solve the same problem iteratively with level-order BFS using a queue, incrementing a counter once per level.

## Fresh Dry-Run Example

Consider a 6-node tree rooted at `10`, with left branch `5 -> 2` (left child) and right branch `15 -> 20 -> 25` (right children).

On the left side, leaf `2` returns `1 + max(0, 0) = 1`, so node `5` returns `1 + max(1, 0) = 2` to root `10`.

On the right side, leaf `25` returns `1`, node `20` returns `1 + max(0, 1) = 2`, and node `15` returns `1 + max(0, 2) = 3` to root `10`.

Finally, root `10` combines left depth `2` and right depth `3` into `1 + max(2, 3) = 4`, matching the longest path `10 -> 15 -> 20 -> 25`.

**Complexity**: `O(n)` / `O(h)` — Every node is visited once in O(n) time, while recursion stack space equals the tree height h—O(log n) for balanced trees and O(n) for skewed trees.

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

## Interview Follow-Ups & FAQ

**Q: How do DFS recursion and BFS level-order traversal compare in space usage?**

DFS space depends on tree height h, whereas BFS queue space depends on maximum level width w. On a skewed chain, BFS uses O(1) space versus O(n) for DFS; on a full binary tree, DFS uses O(log n) stack space while BFS holds up to n / 2 bottom-level nodes in O(n) space.

**Q: If the problem asks for Minimum Depth instead, can we simply replace Math.max with Math.min?**

No! Minimum depth measures distance to a true leaf (a node with no children). If a node has only one child, taking min would pick 0 from the missing child even though this node is not a leaf; instead, you must follow the non-null subtree and add 1.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
