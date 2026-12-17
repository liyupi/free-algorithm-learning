# #94 二叉树的中序遍历 (Binary Tree Inorder Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-inorder-traversal/](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

二叉树的中序遍历遵循左、根、右的访问次序，对二叉搜索树执行中序遍历会直接输出递增有序序列。面试中常用的迭代写法借助显式栈模拟递归调用过程：一路向左将沿途节点压栈到底，随后弹出栈顶记录数值并转向其右子树，时间复杂度 O(n)，空间复杂度 O(h)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给定一棵二叉树的根节点，请你按照“先访问左子树、再访问根节点、最后访问右子树”的中序顺序，收集所有节点的数值并返回一个结果数组。

中序遍历是二叉树最核心的遍历顺序之一，它的规则很好记：对于树里的每一个节点，我们都先把它的整棵左子树完整访问完，再读取它自己的数值，最后再去访问它的右子树。如果用递归来写，整个函数几乎就是定义本身的直译，短短三行就能搞定，可面试官通常都会立刻追问一句：能不能不用递归，自己用栈写出迭代版本？

想把递归平稳改写成迭代，最关键的是看透系统调用栈在背后到底替我们干了什么。当我们从根节点出发试图执行中序遍历时，我们明明最先踩到了根节点，却不能立刻输出它的值，因为按照规矩我们必须先把左边的孩子全部拜访完。于是系统把沿途经过的每一个节点都先压进栈里暂存起来，然后一直顺着 `left` 指针往左下角一头扎到底。

等到指针撞到 `null` 发现左边彻底没路了，我们就可以从栈顶弹出最近暂存的那个节点。此时这个节点的左子树已经确认全部处理完毕，于是我们放心地把它的数值放进答案数组里。紧接着，我们要去处理这个节点的右子树，因此直接把当前指针切换到 `node.right`，下一轮循环又会以这棵右子树为起点继续一路向左压栈。

循环只要满足“当前指针不为空，或者栈里还有未处理的待办节点”就持续推进。一旦当前指针为空且栈也彻底清空，整棵树的所有节点就已经严格按照左、根、右的顺序全部收集完毕。相比递归写法，显式栈让我们能够随时暂停或恢复遍历进度，这正是实现二叉搜索树迭代器等工程组件的基础。

## 手算推演示例

假设我们有一棵 6 个节点的二叉树：根节点是 `5`，左孩子是 `2`（`2` 的左右孩子分别是 `1` 和 `4`），右孩子是 `8`（`8` 的左孩子是 `7`）。

刚开始 `curr = 5`，栈为空。第一轮我们沿着左边一路压栈：把 `5`、`2`、`1` 依次压入栈中，直到 `1.left` 为 `null`。

接着弹出栈顶 `1`，记录答案 `[1]`，转向 `1.right` 为 `null`。下一轮继续弹出栈顶 `2`，记录答案 `[1, 2]`，转向 `2.right` 也就是 `4`。把 `4` 压栈后其左子树为空，立刻弹出 `4`，记录 `[1, 2, 4]`，`4.right` 为 `null`。

此时弹出栈里一直等待的根节点 `5`，记录 `[1, 2, 4, 5]`，转向 `5.right` 也就是 `8`。沿着 `8` 向左把 `8` 和 `7` 压栈，随后依次弹出 `7` 与 `8`，最终得到完整的中序结果 `[1, 2, 4, 5, 7, 8]`。

**复杂度分析**: `O(n)` / `O(h)` — 每个节点恰好入栈一次、出栈一次，时间复杂度为 O(n)；栈中同时存放的节点数最多等于树的高度 h，平衡树下为 O(log n)，退化成链状时最坏为 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 能不能在不借助栈和递归的前提下，只用 O(1) 额外空间完成中序遍历？**

可以，这正是著名的 Morris 线索二叉树遍历算法。核心思想是利用左子树最右节点空闲的 right 指针临时指回当前节点，这样走完左子树就能顺着线索回到根节点，回访完成后再把临时线索断开还原，从而实现 O(n) 时间与 O(1) 额外空间。

**Q: 为什么二叉搜索树（BST）相关的题目几乎都离不开中序遍历？**

根据二叉搜索树的性质，任意节点左子树所有值都小于根节点，右子树所有值都大于根节点。按照左、根、右顺序访问时，输出的序列天然严格递增，因此校验合法 BST、找第 K 小元素以及把 BST 展开成有序链表都可以直接基于中序遍历完成。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
