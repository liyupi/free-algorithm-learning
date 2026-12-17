# #102 二叉树的层序遍历 (Binary Tree Level Order Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-level-order-traversal/](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

二叉树的层序遍历（LC 102）借助先进先出的队列执行广度优先搜索，在每轮循环开头锁住队列长度来精准切分每一层节点，最终在 O(n) 时间和 O(n) 空间内按层返回所有数值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你一棵二叉树的根节点，请按从上到下、每一层内部从左到右的顺序收集所有节点的数值。最后把同一层的数字各自放进一个子列表，返回由这些子列表组成的二维列表。

刚开始学二叉树，大家最先摸熟的一般是前序、中序和后序这三种深度优先遍历。不过深度优先遍历会顺着一条分支一头扎到底，没法自然地把同一层的节点聚在一起。

这就好比鱼皮在鱼厂开全员大会点名，总不能从老板顺着一条汇报线一路点到实习生，再回头点另一个部门吧？最顺手的办法，就是按职级一层一层点，先点老板，再点所有总监，再点所有组长。

想在代码里实现这种「像水波一样一圈圈往外扩」的效果，**队列**就派上大用场了。队列天生遵循先进先出的规矩，就像会议室门口的排号机，先排队的先被叫号。

我们先把根节点放进队列，代表第 0 层的所有成员。接下来每次从队列头部取出一个节点，我们就顺手把它的左孩子和右孩子依次排到队尾。这样一来，上一层的节点一定会全部排在下一层前面，整棵树的访问顺序就自然变成了标准的广度优先搜索。

不过光按顺序取出来还不够，题目还要求把不同层的节点拆成独立数组。很多零基础同学会卡在这里，因为上一层刚出队，下一层的子节点就已经跟在屁股后面进队了，队列里同时混着两层的人。

其实化解这个麻烦只需要一行很巧的操作。在每一轮循环刚开始时，我们先锁住当前队列的长度 `levelSize`，相当于在排好队的队伍后面拉一条警戒线，规定这一轮只处理线前面的这 `levelSize` 个节点。

随后我们用内层循环严格只处理这么多个节点，把它们的值放进当前层的临时列表，同时把它们的左右孩子推进队尾。等内层循环跑完，当前层所有成员刚好全部收工，而队列里剩下的又恰好是完整的新一层。

写代码时顺手留意两个小坑就好。如果传入的根节点本身就是空的，我们直接返回空数组就行，别把空指针塞进队列。

另外在 JavaScript 和 TypeScript 里，反复调用数组头部移除方法 `shift()` 每次都会把后面的元素整体往前搬，数据一大就会变慢。所以我们维护一个指向队头的下标 `head`，每次取出节点只要把 `head` 往后移一格，就能稳稳做到 $O(1)$ 出队，既好写又高效。

## 手算推演示例

我们拿一棵小树来手算一遍，根节点是 `4`，左孩子是 `2`，右孩子是 `7`，其中节点 `2` 只有左孩子 `1`，节点 `7` 有左孩子 `6` 和右孩子 `9`。

一开始我们把根节点 `4` 放进队列，此时队列里只有 `[4]`。第 1 轮外层循环开始时，我们测得队列长度是 `1`，于是只取出 `1` 个节点 `4` 放进第一层结果 `[4]`，并把它的左孩子 `2` 和右孩子 `7` 排进队尾。

第 1 轮结束，结果列表变成 `[[4]]`，队列里剩下 `[2, 7]`。

第 2 轮开始时，我们锁住队列长度 `2`。我们连续取出 `2` 个节点，先取出 `2` 并把它的左孩子 `1` 放进队列，再取出 `7` 并把它的左孩子 `6` 和右孩子 `9` 放进队列。这一层收到 `[2, 7]`，结果更新为 `[[4], [2, 7]]`，队列里刚好整齐地排着 `[1, 6, 9]`。

第 3 轮开始时，队列长度变成 `3`。我们依次取出 `1`、`6` 和 `9`，这三个节点都没有孩子，不会再有新成员入队。这一层收到 `[1, 6, 9]`，随后队列清空、循环结束，最终返回 `[[4], [2, 7], [1, 6, 9]]`。

**复杂度分析**: `O(n)` / `O(n)` — 整棵树的每个节点都会恰好入队一次、出队一次，因此总时间复杂度是 O(n)。队列在同一时刻最多存下树里最宽那一层的全部节点，满二叉树最后一层大约有 n / 2 个节点，所以空间复杂度是 O(n)。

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

完全可以。我们在递归函数里多传一个表示当前层数的参数，只要结果列表的长度等于当前层数，就新建一个子数组，再把当前节点的值追加到对应层数的子数组末尾。因为递归总是先访问左子树再访问右子树，所以同一层内部的顺序照样是从左到右。

**Q: 为什么内层循环必须提前存下队列长度 `levelSize`，不能直接写 `i < queue.length`？**

因为内层循环每取出一个节点，就会顺手把它的左右孩子追加进队列，队列长度在循环过程中会不断变大。如果不提前锁住当前层的节点数，内层循环就会把下一层甚至整棵树的节点全都混进同一个数组里。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
