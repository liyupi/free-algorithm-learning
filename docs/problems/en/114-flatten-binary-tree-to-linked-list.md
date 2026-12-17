# #114 Flatten Binary Tree to Linked List (二叉树展开为链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/flatten-binary-tree-to-linked-list/](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/)

Flatten a binary tree to a preorder linked list in O(n) time and O(1) extra space by finding the rightmost node of each left subtree, attaching the current right subtree to it, and moving the left subtree to the right.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(1)` |

## Original Summary

Given the root of a binary tree, rearrange its pointers in place into a right-skewed linked list following preorder traversal order, setting every node's left pointer to null.

With extra memory, flattening is straightforward: collect all nodes in preorder into a list and rewire each node's `left` to `null` and `right` to the next node. That takes $O(n)$ space, whereas interviewers almost always ask for the $O(1)$ extra-space in-place solution.

To eliminate both the array and the recursion stack, look closely at how preorder traversal transitions from the left subtree to the right subtree. At any current node `curr`, preorder visits `curr`, then every node inside `curr.left`, and finally `curr.right`. Therefore, `curr.right` belongs immediately after the very last node visited in `curr.left`.

Where does that last node of `curr.left` sit? Following `.right` pointers as far as possible from `curr.left` lands directly on it—let us call it `predecessor`. Once we locate `predecessor`, three pointer updates rewire the whole subtree without losing a single node: attach `curr.right` to `predecessor.right`, move `curr.left` over to `curr.right`, and clear `curr.left = null`.

After that splice, `curr` has no left child and the remaining preorder sequence is completely intact along `curr.right`. Simply advance `curr = curr.right` and repeat until `curr` becomes `null`. Even though there is a nested `while` loop searching for `predecessor`, each edge is traversed at most twice in total—once during a predecessor search and once by `curr`—guaranteeing $O(n)$ time and $O(1)$ auxiliary space.

## Fresh Dry-Run Example

Let us trace root `10` with children `5` and `14`, where `5` has children `2` and `7`, and `14` has right child `18`. Preorder order is `10 -> 5 -> 2 -> 7 -> 14 -> 18`.

At `curr = 10`, `curr.left` is `5`. Walking right from `5` stops at `predecessor = 7`. We attach `14` to `7.right`, move `5` to `10.right`, and set `10.left = null`.

Advancing to `curr = 5`, `curr.left` is `2`. Node `2` has no right child, so `predecessor = 2`. We attach `7 -> 14 -> 18` to `2.right`, move `2` to `5.right`, and set `5.left = null`.

Advancing through `2`, `7`, `14`, and `18`, none have left children, so `curr` glides straight to `null`. The tree is now flattened in place into `10 -> 5 -> 2 -> 7 -> 14 -> 18`.

**Complexity**: `O(n)` / `O(1)` — Each node is visited at most once by `curr` and at most once while scanning for a predecessor, yielding O(n) time. Only two pointer variables are allocated, so auxiliary space is strictly O(1).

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


def flatten(root: Optional[TreeNode]) -> None:
    curr = root
    while curr:
        if curr.left:
            predecessor = curr.left
            while predecessor.right:
                predecessor = predecessor.right
            predecessor.right = curr.right
            curr.right = curr.left
            curr.left = None
        curr = curr.right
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

function flatten(root) {
  let curr = root;
  while (curr) {
    if (curr.left) {
      let predecessor = curr.left;
      while (predecessor.right) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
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

function flatten(root: TreeNode | null): void {
  let curr: TreeNode | null = root;
  while (curr !== null) {
    if (curr.left !== null) {
      let predecessor: TreeNode = curr.left;
      while (predecessor.right !== null) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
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

    public void flatten(TreeNode root) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left != null) {
                TreeNode predecessor = curr.left;
                while (predecessor.right != null) {
                    predecessor = predecessor.right;
                }
                predecessor.right = curr.right;
                curr.right = curr.left;
                curr.left = null;
            }
            curr = curr.right;
        }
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
    void flatten(TreeNode* root) {
        TreeNode* curr = root;
        while (curr) {
            if (curr->left) {
                TreeNode* predecessor = curr->left;
                while (predecessor->right) {
                    predecessor = predecessor->right;
                }
                predecessor->right = curr->right;
                curr->right = curr->left;
                curr->left = nullptr;
            }
            curr = curr->right;
        }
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

func flatten(root *TreeNode) {
	curr := root
	for curr != nil {
		if curr.Left != nil {
			predecessor := curr.Left
			for predecessor.Right != nil {
				predecessor = predecessor.Right
			}
			predecessor.Right = curr.Right
			curr.Right = curr.Left
			curr.Left = nil
		}
		curr = curr.Right
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why is the rightmost node of the left subtree guaranteed to be its last preorder node?**

Even if the rightmost node has its own left child, attaching the original right subtree to its right pointer still preserves preorder order: once `curr` later arrives at that node, its left child will be spliced cleanly right between that node and the attached right subtree.

**Q: Is there also a clean recursive way to solve this?**

Yes! Traversing in reverse preorder (right, left, root) while keeping a `prev` pointer lets you wire `node.right = prev; node.left = null; prev = node;` in a few lines, at the cost of O(h) call stack space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
