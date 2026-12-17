# #94 二叉树的中序遍历 (Binary Tree Inorder Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/binary-tree-inorder-traversal/](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

二叉树的中序遍历遵循左、根、右的顺序，对二叉搜索树做中序遍历会直接输出递增有序序列。面试常考的迭代写法靠显式栈模拟递归过程，先一路向左把沿途节点压栈到底，接着弹出栈顶记下数值并转向它的右子树，时间复杂度 O(n)，空间复杂度 O(h)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你按照「先走左子树、再记录根节点、最后走右子树」的中序顺序，把所有节点的数值收集起来放进一个数组里返回。

中序遍历是二叉树最核心的遍历顺序之一，口诀特别好记，就是「左、根、右」。意思是每遇到一个节点，都先把它的整棵左子树逛完，再记下它自己的数字，最后再去逛它的右子树。

要是用递归来写，几乎就是把定义直译成 3 行代码，闭着眼都能敲出来。所以面试官通常看完直接追问一句，能不能不用递归，自己拿个栈写出迭代版本？

想把递归稳稳改成迭代，关键在于看懂系统调用栈在背后到底替咱们干了啥。你可以把这个显式栈想象成鱼皮逛迷宫时随身揣着的一沓「待办便签」。

刚从根节点出发时，咱们虽然最先踩到了根节点，却不能立刻记下它的数字，因为规矩是先把左边的路全走完。于是咱们把沿途经过的每个岔路口都写进便签压进栈里暂存，然后顺着 `left` 指针一头扎往左下角，直到撞见 `null` 发现左边彻底没路了。

**一旦左边走到头，栈顶那张最新的便签就轮到出场了！**

咱们把栈顶节点弹出来，因为它的左子树早就确认逛完了，所以放心地把它的数值收进结果数组里。紧接着该轮到它的右子树，咱们把当前指针切换到 `node.right`，下一轮循环又会以这棵右子树为起点，继续一路向左压便签。

只要「当前指针还没空，或者栈里还压着没撕完的便签」，循环就继续往前推。等到指针空了、栈也清零了，整棵树就严格按左、根、右收集完毕。和递归比起来，显式栈还能随时暂停和继续，这正是写二叉搜索树迭代器这类工程组件的底层套路。

## 手算推演示例

咱们看一棵 6 个节点的二叉树，根节点是 `5`，左孩子是 `2`（`2` 的左右孩子分别是 `1` 和 `4`），右孩子是 `8`（`8` 的左孩子是 `7`）。

刚开始 `curr = 5`，栈是空的。第 1 轮顺着左边一路往深处扎，把 `5`、`2`、`1` 依次压进栈里，直到 `1.left` 撞到 `null`。

接着弹出栈顶 `1`，记下答案 `[1]`，转向 `1.right` 为 `null`。下一轮弹出栈顶 `2`，记下 `[1, 2]`，转向 `2.right` 也就是 `4`。把 `4` 压栈后发现它左子树为空，立刻弹出 `4`，记下 `[1, 2, 4]`。

现在轮到在栈底等了好久的根节点 `5` 出栈，记下 `[1, 2, 4, 5]`，转向 `5.right` 也就是 `8`。沿着 `8` 向左把 `8` 和 `7` 压栈，再依次弹出 `7` 和 `8`，最终拿到完整的中序结果 `[1, 2, 4, 5, 7, 8]`。

**复杂度分析**: `O(n)` / `O(h)` — 每个节点刚好入栈 1 次、出栈 1 次，时间复杂度是 O(n)。栈里最多同时存着树的高度 h 个节点，平衡树下是 O(log n)，退化成单链时最坏是 O(n)。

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

**Q: 能不能不用栈也不用递归，只花 O(1) 额外空间做完中序遍历？**

可以，这就是大名鼎鼎的 Morris 线索二叉树遍历。它会借用左子树最右节点闲着的 `right` 指针临时指回当前节点，这样走完左子树就能顺着这根线索自动摸回根节点，回访完再把临时线索拆掉复原，实现 O(n) 时间和 O(1) 空间。

**Q: 为什么二叉搜索树（BST）相关的题几乎全都离不开中序遍历？**

按照二叉搜索树的规矩，每个节点的左子树全都比它小、右子树全都比它大。按左、根、右顺序走下来，吐出来的序列天然严格从小到大排好队，所以验证合法 BST、找第 K 小的数、把 BST 拉成有序链表，全都能直接套中序遍历。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
