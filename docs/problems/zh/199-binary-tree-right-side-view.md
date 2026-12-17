# #199 二叉树的右视图 (Binary Tree Right Side View)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-right-side-view/](https://leetcode.cn/problems/binary-tree-right-side-view/)

二叉树的右视图（LC 199）本质上是收集每一层最右侧的节点，可以通过队列层序遍历在每层末尾记录数值，也可以用先右后左的深度优先搜索记录每层首次访问的节点，时间复杂度均为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

想象你站在一棵二叉树的右侧水平向左看，每一层里最靠右的那个节点会把左边的所有节点挡住。请你从顶层到底层，依次返回你能看到的全部节点值。

想象一栋每层房间数长得奇形怪状的大楼，鱼皮站在大楼正右侧往左望，同一层里最靠右的那个房间会把左边的房间全都遮住。

不少同学刚读完题，脑子里立马蹦出一个偷懒念头，既然是从右边看，那我从根节点一路只走右孩子指针，不就把最右边一排全拿齐了吗？

千万别上当！你只要随手画一棵「左子树比右子树更深」的树，这个想法当场就露馅了。

因为右子树提前到头之后，下面那几层虽然全长在左子树下面，可从右侧望过去前面已经空无一物，所以左子树伸出来的最右端节点照样会被你看得清清楚楚。

想透这一层之后，这道题一下子就跟前面的「层序遍历」接上线了。

**站在右侧每一层能看到的节点，换句大白话说，就是「每一层从左到右数最后一个节点」。**

既然队列层序遍历本来就能把每一层按从左到右精准切分出来，我们甚至不用专门存一整层的数组。只要在内层循环走到这一层的最后一个下标 `levelSize - 1` 时，顺手把当前节点值塞进结果列表就行了。

另外你也可以顺手记一下深度优先搜索的写法，把遍历顺序改成「当前节点、右子树、左子树」。这样每到一个全新的深度 `depth === view.length`，第一个碰到的节点就一定是这一层最靠右的。两种写法时间都是 $O(n)$，但队列层序遍历把「每层最后一个」写得明明白白，面试白板上最不容易写错。

## 手算推演示例

我们拿一棵左边更深的树来验证，根节点 `7` 的左孩子是 `3`、右孩子是 `10`，其中 `10` 是叶子节点，`3` 有左孩子 `1` 和右孩子 `5`，节点 `1` 下面还挂着一个右孩子 `2`。

第 1 层队列里只有 `[7]`，长度是 `1`，最后一个节点就是 `7`。我们把 `7` 放进结果，再把 `3` 和 `10` 排进队尾。

第 2 层队列里是 `[3, 10]`，长度是 `2`。我们先取出下标 `0` 的节点 `3`，把它的孩子 `1` 和 `5` 放进队列；再取出最后一个下标 `1` 的节点 `10`，把 `10` 记入结果。到这一步，右子树已经彻底到底了。

第 3 层队列里全都是左子树伸出来的节点 `[1, 5]`，长度是 `2`。我们先取出 `1` 并把它的右孩子 `2` 入队，再取出最后一个节点 `5`，把 `5` 记入结果。

第 4 层队列里只剩 `[2]`，长度是 `1`，最后一个节点就是 `2`。把 `2` 记入结果后队列变空，最终返回 `[7, 10, 5, 2]`，穿过右子树空隙露出来的 `5` 和 `2` 一个都没漏。

**复杂度分析**: `O(n)` / `O(n)` — 整棵树的每个节点都会恰好入队一次、出队一次，时间复杂度是 O(n)。队列在最宽的一层最多存下 O(n) 个节点，所以空间复杂度是 O(n)；如果改用先右后左的递归写法，空间复杂度则是树高 O(h)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: BFS 和 DFS 两种写法在空间复杂度上有什么差别？**

BFS 队列占多少内存取决于树最宽的那一层，满二叉树最宽处接近 n / 2；先右后左的 DFS 栈深度取决于树的高度，平衡树只要 O(log n) 空间。树如果长得特别矮胖，DFS 更省内存；树如果瘦长成一条链，BFS 队列里每次反而只存 1 个节点。

**Q: 如果题目改成求「二叉树的左视图」，代码要怎么调整？**

改动超级小，在 BFS 版本里只要把记录条件从每一层的最后一个下标 `levelSize - 1` 改成下标 `0` 就行了。如果是 DFS 版本，只要把遍历顺序改回常规的先左后右即可。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
