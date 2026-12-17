# #226 Invert Binary Tree (翻转二叉树)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/invert-binary-tree/](https://leetcode.com/problems/invert-binary-tree/)

Invert Binary Tree mirrors a tree in place by swapping every node's left and right child pointers via DFS or BFS. Visiting each node once in either pre-order or post-order swaps every subtree cleanly in O(n) time and O(h) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, mirror the entire tree horizontally so that every node's left and right subtrees swap places, and return the root.

Invert Binary Tree is famous in software engineering lore, yet once you view mirroring recursively, its logic could not be cleaner.

Hold a binary tree up to a vertical mirror and look at the root: its new left subtree must be the mirrored version of its old right subtree, and its new right subtree must be the mirrored version of its old left subtree. Equivalently, if every node in the tree swaps its own `left` and `right` pointers once, the entire tree mirrors itself from top to bottom.

You can write this cleanly in either post-order (recursively invert both children, then assign `root.left = right` and `root.right = left`) or pre-order (swap `root.left` and `root.right` first, then recurse on both children).

Just watch out for one subtle bug: never swap in the middle of an inorder traversal! If you invert `root.left`, swap `root.left` and `root.right`, and then recurse on `root.right`, you will invert the original left subtree twice and completely skip the original right subtree. Sticking to pre-order, post-order, or iterative BFS completely avoids that pitfall.

## Fresh Dry-Run Example

Suppose our tree has root `6`, left subtree `3` (children `1`, `4`), and right subtree `9` (children `7`, `11`).

Using post-order recursion, we first invert subtree `3`: leaves `1` and `4` stay unchanged, and node `3` swaps them to become left `4`, right `1`.

Next we invert subtree `9`: leaves `7` and `11` stay unchanged, and node `9` swaps them to become left `11`, right `7`.

Finally, root `6` assigns inverted subtree `9` to `6.left` and inverted subtree `3` to `6.right`. Level-by-level, `[6, 3, 9, 1, 4, 7, 11]` becomes `[6, 9, 3, 11, 7, 4, 1]`.

**Complexity**: `O(n)` / `O(h)` — Each node swaps its child pointers once in O(n) total time, and recursion stack space equals tree height h (O(log n) balanced, O(n) worst case).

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


def invert_tree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if root is None:
        return None
    inverted_left = invert_tree(root.left)
    inverted_right = invert_tree(root.right)
    root.left = inverted_right
    root.right = inverted_left
    return root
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

function invertTree(root) {
  if (root === null) {
    return null;
  }
  const invertedLeft = invertTree(root.left);
  const invertedRight = invertTree(root.right);
  root.left = invertedRight;
  root.right = invertedLeft;
  return root;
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

function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) {
    return null;
  }
  const invertedLeft = invertTree(root.left);
  const invertedRight = invertTree(root.right);
  root.left = invertedRight;
  root.right = invertedLeft;
  return root;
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

    public TreeNode invertTree(TreeNode root) {
        if (root == null) {
            return null;
        }
        TreeNode invertedLeft = invertTree(root.left);
        TreeNode invertedRight = invertTree(root.right);
        root.left = invertedRight;
        root.right = invertedLeft;
        return root;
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
public:
    TreeNode* invertTree(TreeNode* root) {
        if (root == nullptr) {
            return nullptr;
        }
        TreeNode* invertedLeft = invertTree(root->left);
        TreeNode* invertedRight = invertTree(root->right);
        root->left = invertedRight;
        root->right = invertedLeft;
        return root;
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

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	invertedLeft := invertTree(root.Left)
	invertedRight := invertTree(root.Right)
	root.Left = invertedRight
	root.Right = invertedLeft
	return root
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we invert the tree iteratively if we worry about recursion stack overflow?**

Use a queue for BFS (or an explicit stack for DFS): pop a node, swap its left and right references, and enqueue any non-null children until the queue empties.

**Q: How should we adjust the function if we must leave the input tree unchanged and return a brand-new mirrored tree?**

Instead of mutating root in place, construct and return a fresh node: new TreeNode(root.val, invertTree(root.right), invertTree(root.left)). That keeps the original tree immutable while returning an independent mirrored clone.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
