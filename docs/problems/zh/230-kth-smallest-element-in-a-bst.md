# #230 二叉搜索树中第 K 小的元素 (Kth Smallest Element in a BST)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/kth-smallest-element-in-a-bst/](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/)

求二叉搜索树第 K 小的元素可利用中序遍历天然升序的性质，借助显式栈在弹出第 k 个节点时提前终止，将时间复杂度优化至 O(h + k)，空间复杂度为 O(h)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(h + k)` | `O(h)` |

## 题目核心要求

给你一棵二叉搜索树的根节点和一个正整数 k，请你找出这棵树里按从小到大排第 k 位的那个节点数值。

遇到普通二叉树求第 k 小的数，你不得不遍历整棵树把所有数字收集起来再排序，既费时间又占空间。然而题目给的是二叉搜索树，它有一个最宝贵的性质：只要我们按照「左子树、当前节点、右子树」的顺序做中序遍历，访问到的节点数值天生就是从小到大严格排好队的。

顺着这个性质，最直白的办法是递归做完整的中序遍历，把所有数值存进数组里，最后取下标为 k 减 1 的元素。可你仔细一想，如果这棵树有十万个节点，而题目只需要找第 3 小的元素，我们把剩下九万九千多个节点全都遍历一遍岂不是很冤枉？

为了在数到第 k 个节点时立刻收工，用显式栈来写迭代版中序遍历是更漂亮的选择。我们从根节点出发，先把一路向左走过的节点全部压进栈里，直到无左可走，这时栈顶存放的正是当前还没访问过的最小节点。每次我们从栈顶弹出一个节点，就把剩余计数 k 减 1；如果此时 k 恰好归零，这个刚弹出的节点值就是最终答案，我们可以直接返回，连右子树都不用再看一眼。如果 k 还没归零，我们就把当前指针移动到该节点的右孩子，重复一路向左入栈的动作。这样一来，算法走过的步数只取决于树的高度加上 k，遇到较小的 k 时速度极快。

## 手算推演示例

我们来跟踪一棵根节点为 6 的二叉搜索树：节点 6 的左孩子是 3、右孩子是 9，节点 3 的左孩子是 1、右孩子是 4，节点 9 有一个左孩子 8，目标 k 等于 3。

开始时指针指向根节点 6，我们顺着左分支一路把 6、3、1 依次压入栈中，此时栈从底到顶是 [6, 3, 1]。指针遇到空以后，我们弹出栈顶元素 1，把 k 从 3 减到 2，因为还没归零，我们将指针切换到 1 的右孩子，发现为空。

下一轮直接弹出栈顶元素 3，把 k 从 2 减到 1，随后将指针切换到 3 的右孩子 4。指针不为空，于是把 4 压入栈中，此时栈是 [6, 4]，再往 4 的左孩子走遇到空。

紧接着我们弹出栈顶元素 4，把 k 从 1 减到 0！计数归零的这一刻，算法直接返回答案 4，根本没有去触碰右半边的节点 6、8 和 9。

**复杂度分析**: `O(h + k)` / `O(h)` — 我们首先沿着最左路径下探到树底，最多经过 h 个节点（h 为树高），之后再依次弹出 k 个节点就能得到答案，因此时间复杂度是 O(h + k)。栈里最多同时保存一条从根到叶子的左侧路径，所以空间复杂度是 O(h)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 面试官追问：如果这棵二叉搜索树频繁插入和删除，同时还要高频查询第 k 小元素，该怎么优化？**

我们可以改造树节点的结构，在每个节点里额外维护一个表示其子树节点总数的字段。插入或删除时沿路径顺手更新计数，查询第 k 小时就能直接比较左子树大小与 k，像二分查找一样决定往左还是往右走，把单次查询时间从 O(h + k) 降到 O(h)。

**Q: 为什么不用递归写中序遍历？递归不是更短吗？**

递归当然也能通过外部计数器实现提前返回，不过迭代版中序遍历在命中第 k 个元素时可以直接跳出循环，完全不需要一层层展开回溯栈帧，而且更容易和面试官清晰讨论 O(h + k) 的真实访问开销。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
