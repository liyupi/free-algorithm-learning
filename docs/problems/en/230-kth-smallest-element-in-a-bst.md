# #230 Kth Smallest Element in a BST (二叉搜索树中第 K 小的元素)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/kth-smallest-element-in-a-bst/](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

Find the k-th smallest element in a BST using an iterative stack-based inorder traversal that stops immediately on the k-th pop, achieving O(h + k) time and O(h) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(h + k)` | `O(h)` |

## Original Summary

Given the root of a binary search tree and a positive integer k, return the k-th smallest value (1-indexed) among all nodes in the tree.

Finding the k-th smallest value in an arbitrary binary tree forces you to gather every node and sort. A binary search tree gives us a huge shortcut: its inorder traversal (left, node, right) visits values in strictly ascending order automatically.

Collecting the full inorder array and indexing `arr[k - 1]` works, yet it wastes time traversing the entire tree even when `k = 2` on a million-node tree. We want to stop the moment we visit the k-th node.

An iterative inorder traversal with an explicit stack gives us clean early termination. Starting from the root, we walk down the left spine pushing every node onto the stack until we hit `null`. The top of the stack is always the smallest unvisited node. Each time we pop a node, we decrement `k`. The instant `k` reaches zero, we return that node's value immediately without touching the rest of the tree; otherwise, we shift our cursor to `node.right` and repeat the leftward descent. This visits only $O(h + k)$ nodes.

## Fresh Dry-Run Example

Consider a BST rooted at `6` with children `3` and `9`, where `3` has children `1` and `4`, `9` has left child `8`, and `k = 3`.

Starting at `6`, we descend left and push `6`, `3`, and `1` onto the stack (`[6, 3, 1]`). Hitting `null`, we pop `1` and decrement `k` to `2`; `1.right` is `null`.

Next we pop `3`, decrement `k` to `1`, and move to `3.right` which is `4`. We push `4` onto the stack (`[6, 4]`) and hit `null` on `4.left`.

We pop `4` and decrement `k` to `0`. The traversal terminates on the spot and returns `4`, completely skipping `6`, `8`, and `9`.

**Complexity**: `O(h + k)` / `O(h)` — Descending to the leftmost leaf takes at most h steps, followed by k pops to reach the answer, giving O(h + k) time. The stack stores at most one root-to-leaf path, taking O(h) space.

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


def kth_smallest(root: Optional[TreeNode], k: int) -> int:
    stack: list[TreeNode] = []
    curr = root

    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right
    return -1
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

function kthSmallest(root, k) {
  const stack = [];
  let curr = root;

  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    k -= 1;
    if (k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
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

function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let curr: TreeNode | null = root;

  while (curr !== null || stack.length > 0) {
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    k -= 1;
    if (k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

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

    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;

        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            if (--k == 0) return curr.val;
            curr = curr.right;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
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
    int kthSmallest(TreeNode* root, int k) {
        stack<TreeNode*> st;
        TreeNode* curr = root;

        while (curr || !st.empty()) {
            while (curr) {
                st.push(curr);
                curr = curr->left;
            }
            curr = st.top();
            st.pop();
            if (--k == 0) return curr->val;
            curr = curr->right;
        }
        return -1;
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

func kthSmallest(root *TreeNode, k int) int {
	stack := []*TreeNode{}
	curr := root

	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		curr = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		k--
		if k == 0 {
			return curr.Val
		}
		curr = curr.Right
	}
	return -1
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Follow-up: How can we optimize frequent k-th smallest queries if the BST is constantly modified?**

Augment every node with a `subtreeSize` field updated during insertions and deletions. Then each query compares `k` against `left.subtreeSize` to branch left or right directly in O(h) time instead of O(h + k).

**Q: Why prefer iterative stack traversal over recursive inorder here?**

Recursion with an outer counter also works, but the iterative loop exits cleanly the exact moment `k` reaches zero without unwinding pending stack frames and makes the O(h + k) traversal bound crystal clear.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
