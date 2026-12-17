# #98 Validate Binary Search Tree (验证二叉搜索树)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/validate-binary-search-tree/](https://leetcode.com/problems/validate-binary-search-tree/)

Validate a Binary Search Tree by passing strict open bounds (low, high) down a DFS traversal rather than checking only immediate children, verifying global BST ordering in O(n) time and O(h) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, determine whether it forms a valid binary search tree where every node in the left subtree is strictly smaller than the node, every node in the right subtree is strictly larger, and both subtrees obey the same rule.

This problem contains one of the most famous beginner traps in tree interviews. It is tempting to check only whether `node.left.val < node.val < node.right.val` and recurse, yet that local check misses global violations. Imagine root `8` with right child `12`, and `12` has left child `6`: locally `6 < 12` looks valid, yet `6` sits inside the right subtree of `8` and breaks the BST invariant.

Once you see that ancestors constrain entire subtrees, the clean fix clicks immediately. Pass a strict open interval `(low, high)` down the recursion. The root starts unconstrained at `(-Infinity, +Infinity)`. Stepping into the left child tightens the upper bound to `node.val`, while stepping into the right child tightens the lower bound to `node.val`.

At every node, if `node.val <= low` or `node.val >= high`, we immediately return `false`. Otherwise we validate both subtrees under their tightened ranges. Be careful with integer limits in languages like Java, C++, and Go: a valid node can hold the exact 32-bit minimum or maximum integer, so using 64-bit `long` / `int64` sentinels avoids false negatives.

## Fresh Dry-Run Example

Let us trace the deceptive tree rooted at `8`, with left child `4`, right child `12`, and `12` having children `6` and `15`.

At root `8` with bounds `(-∞, +∞)`, the check passes. Its left child `4` receives `(-∞, 8)`, passes, and has no children, returning `true`.

Its right child `12` receives `(8, +∞)` and passes. When recursing to `12`'s left child `6`, the upper bound tightens to `12` while keeping ancestor `8` as the lower bound, giving `(8, 12)`. Since `6 <= 8`, the check fails immediately and propagates `false` back up to the root.

**Complexity**: `O(n)` / `O(h)` — Every node is checked at most once, giving O(n) time. The recursion stack grows to the height h of the tree, which is O(log n) for balanced trees and O(n) for skewed trees.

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


def is_valid_bst(root: Optional[TreeNode]) -> bool:
    def validate(node: Optional[TreeNode], low: float, high: float) -> bool:
        if not node:
            return True
        if node.val <= low or node.val >= high:
            return False
        return validate(node.left, low, node.val) and validate(
            node.right, node.val, high
        )

    return validate(root, float("-inf"), float("inf"))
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

function isValidBST(root) {
  function validate(node, low, high) {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    );
  }
  return validate(root, -Infinity, Infinity);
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

function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, low: number, high: number): boolean {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    );
  }
  return validate(root, -Infinity, Infinity);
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

    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return validate(node.left, low, node.val)
            && validate(node.right, node.val, high);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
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
    bool isValidBST(TreeNode* root) {
        return validate(root, LLONG_MIN, LLONG_MAX);
    }

private:
    bool validate(TreeNode* node, long long low, long long high) {
        if (!node) return true;
        if (node->val <= low || node->val >= high) return false;
        return validate(node->left, low, node->val) &&
               validate(node->right, node->val, high);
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

func isValidBST(root *TreeNode) bool {
	var validate func(node *TreeNode, low, high int64) bool
	validate = func(node *TreeNode, low, high int64) bool {
		if node == nil {
			return true
		}
		v := int64(node.Val)
		if v <= low || v >= high {
			return false
		}
		return validate(node.Left, low, v) && validate(node.Right, v, high)
	}
	return validate(root, math.MinInt64, math.MaxInt64)
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can we solve this with an inorder traversal instead?**

Yes, and interviewers love it too. The inorder sequence of any valid BST is strictly increasing, so tracking the previously visited value and returning `false` whenever `curr <= prev` works in the same O(n) time.

**Q: Does a tree with duplicate values count as a valid BST?**

No under this problem's strict definition. Left nodes must be strictly less and right nodes strictly greater, so make sure your boundary comparison uses `<=` and `>=`.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
