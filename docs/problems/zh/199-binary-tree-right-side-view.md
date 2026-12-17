# #199 二叉树的右视图 (Binary Tree Right Side View)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-right-side-view/](https://leetcode.cn/problems/binary-tree-right-side-view/)

二叉树的右视图等价于收集每一层最右侧的节点，可通过队列层序遍历在每层末尾记录节点值，或通过先右后左的深度优先搜索记录每层首次访问的节点，时间为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

想象你站在一棵二叉树的右侧水平向左看，每一层里离你最近的那个最右边节点会挡住它左边的所有节点。请你从顶层到底层依次返回你能看到的全部节点值。

不少同学刚读完题面，脑海里立刻冒出一个很省事的念头：既然是从右边看，那我从根节点开始一路只沿着右孩子指针往下走，不就把最右边一排全拿到了吗？其实只要画一棵左子树比右子树更深的树，这个想法马上就会露馅。因为当右子树提前结束以后，下面几层虽然全长在左子树下面，可从右侧望过去并没有任何东西挡住它们，所以左子树伸出来的那些最右端节点同样会被我们看见。

认清这个本质以后，问题其实一下就和刚才学过的层序遍历打通了。所谓「站在右侧每一层能看到的节点」，翻译成树的结构语言，其实就是「每一层从左到右排列的最后一个节点」。既然层序遍历已经能把每一层的节点按从左到右的顺序精准剥离出来，我们根本不需要额外保存整层的数组，只需要在内层循环遍历到这一层的最后一个位置时，把当前节点的数值放进结果列表里就行了。

你也可以顺便记住另一种同样优雅的视角：如果我们做深度优先搜索，但是把顺序改成「先当前节点、再右子树、最后左子树」，那么每一层第一个被访问到的节点就一定是这一层最靠右的节点。只要当前深度恰好等于结果数组的长度，我们就把节点值记下来。这两种解法在时间复杂度上都是线性的，不过广度优先搜索直接把「每一层的最后一个」翻译成了直观的循环，在面试白板上非常不容易写错。

## 手算推演示例

我们用一棵左边更深的树来验证：根节点 7 有左孩子 3 和右孩子 10；节点 10 是叶子节点，而节点 3 有左孩子 1 和右孩子 5，节点 1 下面还挂着一个右孩子 2。

第一层队列里只有 [7]，长度是 1，最后一个节点就是 7，结果记入 7，随后 3 和 10 入队。

第二层队列里是 [3, 10]，长度是 2。我们先处理下标 0 的节点 3，把它的孩子 1 和 5 放进队列；接着处理最后一个下标 1 的节点 10，把 10 记入结果。此时右子树已经彻底结束了。

第三层队列里只剩下左分支贡献出来的 [1, 5]，长度是 2。我们处理节点 1 时把它的右孩子 2 入队，处理最后一个节点 5 时把 5 记入结果。

第四层队列里是 [2]，长度是 1，最后一个节点是 2，把 2 记入结果后队列清空。最终返回 [7, 10, 5, 2]，完美捕捉到了穿过右子树空隙露出来的 5 和 2。

**复杂度分析**: `O(n)` / `O(n)` — 每个节点都会入队和出队各一次，时间复杂度为 O(n)。队列在最宽的一层最多存放 O(n) 个节点，因此空间复杂度为 O(n)；若改用先右后左的递归写法，空间复杂度则为树高 O(h)。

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

**Q: BFS 和 DFS 两种写法在空间复杂度上有什么区别？**

BFS 的队列大小取决于树的最大宽度，满二叉树最宽处接近 n/2；而先右后左的 DFS 栈深度取决于树的高度，对于平衡树只需要 O(log n) 空间。如果树特别矮胖，DFS 更省内存；如果树退化成深链条，BFS 队列里每次反而只有 1 个节点。

**Q: 如果题目改成求「二叉树的左视图」，代码要怎么改？**

改动非常小：在 BFS 版本里，我们只需要把记录条件从每一层的最后一个下标改成下标 0；在 DFS 版本里，只需要改回常规的先左后右遍历即可。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
