# #102 Binary Tree Level Order Traversal (二叉树的层序遍历)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/binary-tree-level-order-traversal/](https://leetcode.com/problems/binary-tree-level-order-traversal/)

Binary Tree Level Order Traversal uses queue-based BFS, snapshotting the queue length at the start of each round to group nodes cleanly by depth in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## Original Summary

Given the root of a binary tree, collect all node values top-to-bottom and left-to-right within each depth level, grouping every level into its own subarray.

When people first learn binary trees, they usually start with preorder, inorder, and postorder traversals. Those depth-first traversals plunge straight down a single branch, which makes it awkward to gather nodes sitting at the same depth. While you could track depth indices recursively, a much cleaner mental model is a ripple expanding outward one ring at a time.

A first-in, first-out queue gives us that ripple behavior automatically. We start by pushing the root node into the queue as the initial level. Whenever we pop a node from the front, we append its non-null left and right children to the back. Because parents always enter before their children, every node on level d leaves the queue before any node on level d + 1.

The only remaining question is how to separate one level from the next when children are continuously entering the back of the same queue. The trick is beautifully simple: at the start of each outer loop iteration, we snapshot the current queue length as `levelSize`. That exact count tells us how many nodes belong to the current layer. Running an inner loop exactly `levelSize` times drains every node of the current layer into a fresh subarray while lining up the entire next layer behind them.

Watch out for two practical details when implementing this. Always handle an empty root up front so `null` never enters the queue. In languages like JavaScript and TypeScript, calling `Array.prototype.shift()` repeatedly takes linear time per pop, so advancing a `head` index pointer instead keeps every dequeue strictly $O(1)$.

## Fresh Dry-Run Example

Let us trace a compact tree whose root is 4, with children 2 and 7; node 2 has a left child 1, and node 7 has children 6 and 9.

We initialize the queue with `[4]`. At the start of round 1, `levelSize = 1`. We pop `4`, record `[4]`, and enqueue its children `2` and `7`. After round 1, `result = [[4]]` and the queue holds `[2, 7]`.

At the start of round 2, `levelSize = 2`. We pop `2` and enqueue `1`, then pop `7` and enqueue `6` and `9`. That finishes the second layer `[2, 7]`, updating `result = [[4], [2, 7]]` while the queue holds `[1, 6, 9]`.

At the start of round 3, `levelSize = 3`. We pop `1`, `6`, and `9`. None of them have children, so the queue becomes empty and we return `[[4], [2, 7], [1, 6, 9]]`.

**Complexity**: `O(n)` / `O(n)` — Every node enters and leaves the queue exactly once, yielding O(n) time. In the worst case (a full binary tree), the queue holds the entire bottom level of roughly n/2 nodes, giving O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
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


def level_order(root: Optional[TreeNode]) -> list[list[int]]:
    if not root:
        return []
    result: list[list[int]] = []
    queue: deque[TreeNode] = deque([root])

    while queue:
        level_size = len(queue)
        level: list[int] = []
        for _ in range(level_size):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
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

function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    const level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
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
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    const level: number[] = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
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
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;

        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> level = new ArrayList<>(levelSize);
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            result.add(level);
        }
        return result;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>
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
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> result;
        if (!root) return result;

        queue<TreeNode*> q;
        q.push(root);

        while (!q.empty()) {
            int levelSize = static_cast<int>(q.size());
            vector<int> level;
            level.reserve(levelSize);
            for (int i = 0; i < levelSize; ++i) {
                TreeNode* node = q.front();
                q.pop();
                level.push_back(node->val);
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
            result.push_back(std::move(level));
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

func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}
	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		level := make([]int, 0, levelSize)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		result = append(result, level)
	}
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can this problem also be solved using DFS recursion?**

Yes. Pass a `depth` parameter during preorder DFS, append a new subarray whenever `depth === result.length`, and push `node.val` into `result[depth]`. Visiting left before right preserves left-to-right ordering within every layer.

**Q: Why must we store `levelSize` before the inner loop instead of checking `queue.length` directly?**

Because enqueueing children inside the inner loop constantly grows `queue.length`. Without freezing the initial snapshot for that layer, the loop would consume nodes from deeper levels into the same subarray.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
