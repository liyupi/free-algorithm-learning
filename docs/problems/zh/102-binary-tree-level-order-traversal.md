# #102 二叉树的层序遍历 (Binary Tree Level Order Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-level-order-traversal/](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

二叉树的层序遍历使用队列执行广度优先搜索，通过在每轮循环开头锁住当前队列长度来精准划分每一层的节点，从而在 O(n) 时间和 O(n) 空间内按层返回所有节点值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你一棵二叉树的根节点，请按照从上到下、每一层内部从左到右的顺序收集所有节点的数值，并把每一层的数值单独放进一个子列表里，最终返回由这些子列表组成的二维列表。

刚开始接触二叉树时，大家最先学会的通常是前序、中序和后序这三种深度优先遍历。不过深度优先遍历会沿着一条分支一路扎到底，没办法自然地把同一高度的节点聚在一起。如果你强行用递归记录每个节点所在的层号，虽然也能完成分组，但从直觉上讲，我们更希望像水波一圈一圈向外扩散那样，一层一层地把节点整齐地收进结果里。

这时候队列就派上了大用场，因为它天然满足先进先出的规律。我们可以先把根节点放进队列里，代表第零层的所有成员。接下来每一次从队列头部取出一个节点，我们就顺手把它的左孩子和右孩子依次排到队列尾部，这样一来，上一层的节点一定会全部排在下一层节点的前面，整棵树的访问顺序就自然变成了标准的广度优先搜索。

光把节点按顺序取出来还不够，题目还要求把不同层的节点切分成独立的数组。很多初学者容易在这里卡壳，因为上一层的节点刚出队，下一层的子节点就已经进队了，队列里同时混着两层的数据。其实化解这个难题只需要一行非常巧妙的动作，那就是在每一轮循环刚开始时，我们先锁住当前队列的长度，记为这一层的节点个数。随后我们用内层循环严格只处理这么多个节点，把它们的值放进当前层的临时列表，同时把它们的孩子推进队列尾部。当内层循环结束时，当前层的所有成员恰好全部处理完毕，而队列里剩下的又恰好是完整的新一层节点。

实际写代码时还要留心两个小细节。首先，如果传入的根节点本身就是空的，我们应该直接返回一个空数组，不要把空指针塞进队列里。其次，在 JavaScript 和 TypeScript 这类语言里，如果反复调用数组的头部移除方法，每次都会搬动后面所有元素，最坏会让整段代码变慢；因此我们可以维护一个指向队头的游标下标，用常数时间向前推进，既好写又高效。

## 手算推演示例

我们拿一棵小巧的树来走一遍完整流程：根节点是 4，它的左孩子是 2，右孩子是 7；节点 2 只有左孩子 1，节点 7 有左孩子 6 和右孩子 9。

一开始我们把根节点 4 放进队列，此时队列里是 [4]。第一轮外层循环开始时，我们测得队列长度为 1，于是只取出 1 个节点，也就是 4，把它记入第一层结果 [4]，并把它的左孩子 2 和右孩子 7 放进队列。第一轮结束，结果列表变成 [[4]]，队列变成 [2, 7]。

第二轮开始时，我们测得队列长度为 2。我们连续取出 2 个节点：先取出 2，把它的左孩子 1 放入队列；再取出 7，把它的左孩子 6 和右孩子 9 放入队列。这一层收集到 [2, 7]，结果列表更新为 [[4], [2, 7]]，队列里此时恰好整齐地排着 [1, 6, 9]。

第三轮开始时，我们测得队列长度为 3。我们依次取出 1、6 和 9，这三个节点都没有孩子，因此不会再有新节点入队。这一层收集到 [1, 6, 9]，队列随后变为空，循环顺利终止，最终返回 [[4], [2, 7], [1, 6, 9]]。

**复杂度分析**: `O(n)` / `O(n)` — 整棵树的每个节点都会恰好入队一次、出队一次，因此总时间复杂度是 O(n)。队列里同一时刻最多存放树中最宽那一层的全部节点，对于满二叉树来说最后一层大约有 n/2 个节点，因此空间复杂度是 O(n)。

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

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题能不能用深度优先搜索（递归）来写？**

完全可以。我们可以在递归函数里多传一个表示当前深度的参数，只要结果列表的长度等于当前深度，就新建一个子数组，再把当前节点的值追加到对应深度的子数组末尾。因为递归先访问左子树再访问右子树，所以同一层内部的顺序依然是从左到右。

**Q: 为什么在循环里必须先用变量存下队列长度，而不能直接写 `i < queue.length`？**

因为内层循环每取出一个节点，就会把它的子节点追加进队列，导致队列长度在循环过程中不断变大。如果不提前锁定这一层的节点数量，内层循环就会把下一层甚至整棵树的所有节点都混进同一个数组里。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
