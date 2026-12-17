# #199 Binary Tree Right Side View (二叉树的右视图)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/binary-tree-right-side-view/](https://leetcode.com/problems/binary-tree-right-side-view/)

Binary Tree Right Side View collects the rightmost node of every depth level, solved cleanly by recording the last node per BFS layer (or the first node per depth in root-right-left DFS) in O(n) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## Original Summary

Imagine standing to the right of a binary tree and looking straight across each level. Return the values of the nodes visible from that side, ordered from top to bottom.

A classic first reaction to this problem is to follow `root.right` pointers straight down. That breaks as soon as the left subtree extends deeper than the right subtree: once the right side ends, the rightmost nodes dangling from the deeper left subtree sit completely unobstructed and remain visible from the right.

Reframing the visual geometry makes the exact rule obvious: the node you see on each level is simply the very last node visited on that level when scanning left to right. Building directly on BFS level-order traversal, we snapshot `levelSize` at the start of every layer, push children in normal left-to-right order, and record `node.val` whenever the inner loop index reaches `levelSize - 1`.

There is also a neat DFS mirror of this idea: traverse in root-right-left order while tracking `depth`. The first time you reach any new depth (`depth === result.length`), that node is guaranteed to be the rightmost node on that level. Both run in linear time, while the BFS version maps directly onto the level-by-level mental image with minimal chance of off-by-one bugs.

## Fresh Dry-Run Example

Let us trace a tree whose left side grows deeper than its right side: root `7` has children `3` and `10`; `10` is a leaf; `3` has children `1` and `5`; and `1` has right child `2`.

Level 0 holds `[7]`. Its last element `7` enters `result`, and `3, 10` are enqueued.

Level 1 holds `[3, 10]`. Popping `3` enqueues `1` and `5`; popping the last element `10` records `10`. The right branch of the root is now finished.

Level 2 holds `[1, 5]`, both coming from the left subtree. Popping `1` enqueues `2`; popping the last element `5` records `5`.

Level 3 holds `[2]`. Recording `2` empties the queue and gives `[7, 10, 5, 2]`, correctly capturing `5` and `2` peeking out beneath `10`.

**Complexity**: `O(n)` / `O(n)` — Every node is processed once for O(n) time. The BFS queue holds up to one full level of O(n) nodes (whereas the root-right-left DFS alternative uses O(h) recursion stack space).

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


def right_side_view(root: Optional[TreeNode]) -> list[int]:
    if not root:
        return []
    view: list[int] = []
    queue: deque[TreeNode] = deque([root])

    while queue:
        level_size = len(queue)
        for i in range(level_size):
            node = queue.popleft()
            if i == level_size - 1:
                view.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return view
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

function rightSideView(root) {
  if (!root) return [];
  const view = [];
  const queue = [root];
  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      if (i === levelSize - 1) view.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return view;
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

function rightSideView(root: TreeNode | null): number[] {
  if (!root) return [];
  const view: number[] = [];
  const queue: TreeNode[] = [root];
  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      if (i === levelSize - 1) view.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return view;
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

    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> view = new ArrayList<>();
        if (root == null) return view;

        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                if (i == levelSize - 1) view.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
        }
        return view;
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
    vector<int> rightSideView(TreeNode* root) {
        vector<int> view;
        if (!root) return view;

        queue<TreeNode*> q;
        q.push(root);

        while (!q.empty()) {
            int levelSize = static_cast<int>(q.size());
            for (int i = 0; i < levelSize; ++i) {
                TreeNode* node = q.front();
                q.pop();
                if (i == levelSize - 1) view.push_back(node->val);
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
        }
        return view;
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

func rightSideView(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	view := []int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			if i == levelSize-1 {
				view = append(view, node.Val)
			}
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}
	return view
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How do the BFS and DFS solutions differ in space complexity?**

BFS uses space proportional to the tree's maximum width (up to n/2 for a full tree), whereas root-right-left DFS uses space proportional to height (O(log n) for a balanced tree, O(n) for a skewed chain).

**Q: How would we adapt the code if asked for the left side view instead?**

Simply change the recording check in BFS from `i === levelSize - 1` to `i === 0` (or traverse left before right in the DFS variant).

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
