# #101 Symmetric Tree (对称二叉树)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/symmetric-tree/](https://leetcode.com/problems/symmetric-tree/)

Symmetric Tree checks whether the root's left and right subtrees are mirror images of each other using a recursive helper isMirror(left, right). After verifying matching values, it compares the outer pair (left.left, right.right) and inner pair (left.right, right.left) in O(n) time and O(h) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, check whether the tree is a mirror image of itself across a vertical axis passing through its root.

Beginners sometimes check only whether every individual node has matching left and right children, or whether the inorder traversal array forms a palindrome. Both shortcuts fail: symmetry folds the whole tree across the center root axis, and asymmetric trees with repeated values can still produce palindromic inorder arrays.

The clean formulation rephrases the task as comparing two subtrees: a tree is symmetric if and only if its left subtree and right subtree are mirror images of each other.

We write a helper `isMirror(left, right)` that inspects two nodes sitting at mirrored positions. If both are `null`, they match symmetrically and we return `true`. If only one is `null`, or if `left.val !== right.val`, symmetry breaks immediately and we return `false`.

When the current pair matches, we recurse on the two mirrored child pairs: the outer pair `(left.left, right.right)` and the inner pair `(left.right, right.left)`. Both checks must succeed for the subtrees to be mirror images.

## Fresh Dry-Run Example

Consider a 7-node symmetric tree rooted at `8`, with level-2 children `3` and `3`, where left `3` has children `(1, 5)` and right `3` has children `(5, 1)`.

Calling `isMirror(left 3, right 3)` sees matching values `3` and launches two recursive checks.

The outer check compares `isMirror(1, 1)`, which matches and whose null children match as `true`.

The inner check compares `isMirror(5, 5)`, which also matches cleanly. Both branches return `true`, so the tree is confirmed symmetric. If right `3` instead had children `(null, 5)`, the outer check compares `1` against `5` and immediately fails with `false`.

**Complexity**: `O(n)` / `O(h)` — Each node is visited at most once in O(n) time, while recursion depth reaches at most tree height h for O(h) auxiliary space.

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


def is_symmetric(root: Optional[TreeNode]) -> bool:
    if root is None:
        return True

    def is_mirror(
        left: Optional[TreeNode], right: Optional[TreeNode]
    ) -> bool:
        if left is None and right is None:
            return True
        if left is None or right is None or left.val != right.val:
            return False
        return is_mirror(left.left, right.right) and is_mirror(
            left.right, right.left
        )

    return is_mirror(root.left, root.right)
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

function isSymmetric(root) {
  if (root === null) {
    return true;
  }

  function isMirror(left, right) {
    if (left === null && right === null) {
      return true;
    }
    if (left === null || right === null || left.val !== right.val) {
      return false;
    }
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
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

function isSymmetric(root: TreeNode | null): boolean {
  if (root === null) {
    return true;
  }

  function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {
    if (left === null && right === null) {
      return true;
    }
    if (left === null || right === null || left.val !== right.val) {
      return false;
    }
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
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

    public boolean isSymmetric(TreeNode root) {
        if (root == null) {
            return true;
        }
        return isMirror(root.left, root.right);
    }

    private boolean isMirror(TreeNode left, TreeNode right) {
        if (left == null && right == null) {
            return true;
        }
        if (left == null || right == null || left.val != right.val) {
            return false;
        }
        return isMirror(left.left, right.right) && isMirror(left.right, right.left);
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
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
    bool isMirror(TreeNode* left, TreeNode* right) {
        if (left == nullptr && right == nullptr) {
            return true;
        }
        if (left == nullptr || right == nullptr || left->val != right->val) {
            return false;
        }
        return isMirror(left->left, right->right) && isMirror(left->right, right->left);
    }

public:
    bool isSymmetric(TreeNode* root) {
        if (root == nullptr) {
            return true;
        }
        return isMirror(root->left, root->right);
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

func isMirror(left, right *TreeNode) bool {
	if left == nil && right == nil {
		return true
	}
	if left == nil || right == nil || left.Val != right.Val {
		return false
	}
	return isMirror(left.Left, right.Right) && isMirror(left.Right, right.Left)
}

func isSymmetric(root *TreeNode) bool {
	if root == nil {
		return true
	}
	return isMirror(root.Left, root.Right)
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we check symmetry iteratively without recursion?**

Use a queue initialized with root.left and root.right. Pop two nodes u and v at a time: skip if both are null, return false if they differ or only one is null, otherwise enqueue the outer pair (u.left, v.right) and inner pair (u.right, v.left).

**Q: How is Symmetric Tree related to Same Tree (LC 100)?**

They share the exact same two-pointer recursive skeleton. Same Tree pairs matching directions (p.left, q.left) and (p.right, q.right), whereas Symmetric Tree pairs mirrored directions (left.left, right.right) and (left.right, right.left).

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
