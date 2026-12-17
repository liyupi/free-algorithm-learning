# #230 二叉搜索树中第 K 小的元素 (Kth Smallest Element in a BST)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/kth-smallest-element-in-a-bst/](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/)

二叉搜索树中第 K 小的元素（LC 230）利用中序遍历天然升序的特性，配合显式栈在弹出第 k 个节点时提前结束，将时间复杂度压缩到 O(h + k)，空间复杂度只需 O(h)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(h + k)` | `O(h)` |

## 题目核心要求

给你一棵二叉搜索树的根节点和一个正整数 k，请你找出整棵树里按从小到大排第 k 位（从 1 开始计数）的那个节点数值。

假如给你一棵普通二叉树让你找第 `k` 小的数字，你真没什么好办法，只能把整棵树的节点全扫出来装进数组再排个序，既费时间又占内存。

好在题目给的是二叉搜索树，它天生带一个超好用的性质。只要我们按「左子树、当前节点、右子树」的顺序做中序遍历，拿到的数字本身就是从小到大排好队的！

顺着这个思路，最直白的写法是递归跑完整个中序遍历，把所有数字塞进数组，最后直接取下标 `k - 1`。

可你仔细琢磨一下，想象图书馆里有按编号排好序的 10 万本书，你只是想找编号第 3 小的那本，把后面九万九千多本全搬出来登记一遍，是不是太冤枉了？

想在数到第 `k` 个节点时当场收工下班，用显式栈来写迭代版中序遍历会漂亮得多。

我们从根节点出发，先把顺着左指针一路走过的节点统统压进栈里，直到左边无路可走。这个时候，栈顶躺着的就一定是整棵树里还没访问过的最小节点。

接下来每次从栈顶弹出一个节点，我们就把剩余计数 `k` 减 `1`。一旦 `k` 刚好归零，这个刚弹出来的节点值就是答案，直接返回就行，右半边整片树林看都不用看一眼！

如果 `k` 还没归零，我们就把当前指针 `curr` 切换到这个节点的右孩子，再重复「一路向左压栈」的动作。这样算下来，整趟流程走过的步数只取决于树高加上 `k`，遇到很小的 `k` 时跑得飞快。

## 手算推演示例

我们拿一棵根节点为 `6` 的二叉搜索树来走一遍，节点 `6` 的左孩子是 `3`、右孩子是 `9`，节点 `3` 的左孩子是 `1`、右孩子是 `4`，节点 `9` 有一个左孩子 `8`，目标 `k` 设为 `3`。

一开始指针 `curr` 指向根节点 `6`，我们顺着左分支一路把 `6`、`3`、`1` 依次压进栈里，此时栈从底到顶是 `[6, 3, 1]`。

指针走到空之后，我们弹出栈顶 `1`，把 `k` 从 `3` 减到 `2`。因为还没归零，我们把指针切换到 `1` 的右孩子，发现是空的。

下一轮直接弹出栈顶 `3`，把 `k` 从 `2` 减到 `1`，接着把指针切换到 `3` 的右孩子 `4`。节点 `4` 不为空，我们把它压入栈里，此时栈变成 `[6, 4]`，再往 `4` 的左孩子走遇到空。

紧接着我们弹出栈顶 `4`，把 `k` 从 `1` 减到 `0`！计数归零的瞬间，算法直接返回答案 `4`，右半边的节点 `6`、`8` 和 `9` 压根儿没去碰。

**复杂度分析**: `O(h + k)` / `O(h)` — 算法会先沿着最左路径一路探到树底，最多走 h 步（h 是树的高度），随后依次弹出 k 个节点就能命中答案，因此时间复杂度是 O(h + k)。显式栈里最多同时存下一条从根到叶子的左侧路径，所以空间复杂度是 O(h)。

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

**Q: 面试官追问，如果这棵二叉搜索树频繁插入和删除，还要高频查第 k 小元素，该怎么优化？**

我们可以给每个树节点多加一个字段，用来记录以它为根的子树里一共有多少个节点。每次插入或删除时沿路径顺手更新这个数字，查询第 `k` 小时就能直接拿 `k` 和左子树节点数做对比，像二分查找一样决定往左还是往右走，单次查询时间直接从 O(h + k) 降到 O(h)。

**Q: 递归版中序遍历代码不是更短吗，为什么这里推荐用栈写迭代版？**

递归版配个外部计数器也能提前停下来，但迭代版一旦数到 `k === 0` 就能直接 `return` 跳出循环，省去了逐层展开回溯栈帧的麻烦，而且面试时也更容易讲清楚 O(h + k) 的真实访问次数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
