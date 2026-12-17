# #94 Binary Tree Inorder Traversal (二叉树的中序遍历)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/binary-tree-inorder-traversal/](https://leetcode.com/problems/binary-tree-inorder-traversal/)

Binary Tree Inorder Traversal visits nodes in left-root-right order, which naturally yields sorted output on a binary search tree. The interview-favorite iterative approach simulates recursion with an explicit stack by walking down the left spine, popping to record values, and stepping into each right subtree in O(n) time and O(h) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## Original Summary

Given the root of a binary tree, visit every node in inorder sequence—left subtree first, then the current node, then the right subtree—and return the collected values in an array.

Inorder traversal is one of the cornerstone tree walks: for every node, finish visiting its entire left subtree, record the node's own value, and then visit its right subtree. A recursive solution mirrors this definition in three lines, which is why interviewers almost always follow up by asking for an iterative version using an explicit stack.

Writing the iterative version becomes effortless once you see what the call stack is actually storing. When we stand on a node, we cannot record its value yet because its left subtree must go first. So we push each encountered node onto our stack as a pending task and keep stepping down `curr = curr.left` until we hit `null`.

The moment `curr` reaches `null`, the left subtree of the node sitting on top of the stack is completely done. We pop that node, append its value to the result list, and immediately switch `curr = node.right` so the next iteration dives down the left spine of its right subtree.

We keep looping as long as either `curr` is non-null or the stack still holds pending nodes. Once both are empty, every node has been emitted in exact left-root-right order, and because we control the stack explicitly, the traversal can easily be paused and resumed one element at a time.

## Fresh Dry-Run Example

Consider a 6-node tree rooted at `5`, whose left child is `2` (with children `1` and `4`) and whose right child is `8` (with left child `7`).

Starting at `curr = 5`, the inner loop walks left and pushes `5`, `2`, and `1` onto the stack until `1.left` is `null`.

We pop `1`, record `[1]`, and set `curr = null`. Next we pop `2`, record `[1, 2]`, and step right to `4`. Pushing and immediately popping `4` records `[1, 2, 4]` with `curr = null`.

Now we pop `5`, record `[1, 2, 4, 5]`, and step right to `8`. Walking left pushes `8` and `7`, which then pop as `7` and `8`, yielding the final inorder sequence `[1, 2, 4, 5, 7, 8]`.

**Complexity**: `O(n)` / `O(h)` — Every node is pushed and popped exactly once for O(n) time, while the stack holds at most h nodes (the tree height), giving O(log n) for balanced trees and O(n) worst case.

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


def inorder_traversal(root: Optional[TreeNode]) -> list[int]:
    result: list[int] = []
    stack: list[TreeNode] = []
    curr = root

    while curr is not None or stack:
        while curr is not None:
            stack.append(curr)
            curr = curr.left
        node = stack.pop()
        result.append(node.val)
        curr = node.right

    return result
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

function inorderTraversal(root) {
  const result = [];
  const stack = [];
  let curr = root;

  while (curr !== null || stack.length > 0) {
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }
    const node = stack.pop();
    result.push(node.val);
    curr = node.right;
  }

  return result;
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

function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let curr: TreeNode | null = root;

  while (curr !== null || stack.length > 0) {
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }
    const node = stack.pop()!;
    result.push(node.val);
    curr = node.right;
  }

  return result;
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
        TreeNode(int val) {
            this.val = val;
        }
    }

    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;

        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            TreeNode node = stack.pop();
            result.add(node.val);
            curr = node.right;
        }

        return result;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> result;
        stack<TreeNode*> st;
        TreeNode* curr = root;

        while (curr != nullptr || !st.empty()) {
            while (curr != nullptr) {
                st.push(curr);
                curr = curr->left;
            }
            TreeNode* node = st.top();
            st.pop();
            result.push_back(node->val);
            curr = node->right;
        }

        return result;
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

func inorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}
	curr := root

	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		result = append(result, node.Val)
		curr = node.Right
	}

	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can inorder traversal be done in O(1) auxiliary space without recursion or a stack?**

Yes, via Morris Traversal. For each node with a left child, temporarily link the rightmost node of its left subtree back to the current node, follow that thread back after finishing the left subtree, and remove the thread to restore the tree—achieving O(n) time and O(1) extra space.

**Q: Why do almost all Binary Search Tree problems rely on inorder traversal?**

Because every node in a BST is larger than its left subtree and smaller than its right subtree, an inorder walk visits values in strictly ascending order. That directly powers BST validation, Kth smallest lookup, and BST-to-sorted-list conversion.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
