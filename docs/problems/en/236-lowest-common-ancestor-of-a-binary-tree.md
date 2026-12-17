# #236 Lowest Common Ancestor of a Binary Tree (二叉树的最近公共祖先)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)

Find the Lowest Common Ancestor of a binary tree via a single postorder DFS: return immediately on null, p, or q, and whenever both child calls return non-null, the current node is the LCA in O(n) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given a binary tree with unique node values and two nodes p and q guaranteed to exist in the tree, find their lowest (deepest) common ancestor, noting that a node is allowed to be an ancestor of itself.

A straightforward way to find the lowest common ancestor is to record the full root-to-p and root-to-q paths and walk them until they diverge. Yet a single bottom-up postorder recursion solves the problem in just a few lines with no extra path arrays.

To make the recursion crystal clear, define a precise contract for `lca(root, p, q)`: within the subtree rooted at `root`, return the LCA if both `p` and `q` exist there; return whichever one is found if only one exists there; and return `null` if neither exists there.

First check the base case: if `root` is `null`, `p`, or `q`, return `root` immediately. Beginners often wonder what happens if `q` lives inside `p`'s subtree and we stop early at `p`. Because both nodes are guaranteed to exist in the tree, if `q` is under `p`, then `p` itself IS the lowest common ancestor, so returning `p` right away is exact! And if `q` lives in another branch, that other branch will report `q` up to the true meeting point.

Otherwise, ask the left and right subtrees recursively for `left` and `right`. If both are non-null, `p` and `q` sit on opposite sides of `root`, making `root` their exact lowest common ancestor. If only one side is non-null, propagate that non-null node straight upward.

## Fresh Dry-Run Example

Trace root `6` with left subtree `2 (1, 4 (3, 5))` and right subtree `8 (7, 9)`.

Case 1 (`p = 1, q = 5`): At node `2`, the left call hits `1` and returns `1`. The right call enters `4`, receives `null` from `3` and `5` from `5`, and returns `5` to node `2`. Seeing both `left = 1` and `right = 5` non-null, node `2` returns itself to root `6`. Root `6` gets `null` from right subtree `8` and returns `2`.

Case 2 (`p = 2, q = 5`): From root `6`, the left call hits `2 === p` immediately and returns `2` without scanning deeper. The right call returns `null`, so root `6` returns `2`—the exact LCA.

**Complexity**: `O(n)` / `O(h)` — In the worst case every node is visited once for O(n) time. Space is purely the recursion call stack bounded by tree height h (O(n) worst case).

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


def lowest_common_ancestor(
    root: Optional[TreeNode], p: Optional[TreeNode], q: Optional[TreeNode]
) -> Optional[TreeNode]:
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root
    return left if left else right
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

function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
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

function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left ?? right;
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

    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x = 0, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(x), left(l), right(r) {}
};

class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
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

func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}
	left := lowestCommonAncestor(root.Left, p, q)
	right := lowestCommonAncestor(root.Right, p, q)
	if left != nil && right != nil {
		return root
	}
	if left != nil {
		return left
	}
	return right
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What if p or q is NOT guaranteed to exist in the tree?**

No—returning early upon seeing `p` skips verifying whether `q` actually exists. In that variant, always recurse into both subtrees before checking `root === p || root === q`, and track two booleans confirming both nodes were found.

**Q: How does this simplify if the tree is a Binary Search Tree?**

In a BST, you never explore both branches: step left if both `p.val` and `q.val` are smaller than `curr.val`, right if both are larger, and stop at the first split point in O(h) time and O(1) space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
