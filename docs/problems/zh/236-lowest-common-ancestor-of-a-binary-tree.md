# #236 二叉树的最近公共祖先 (Lowest Common Ancestor of a Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/)

二叉树的最近公共祖先（LC 236）借助一次后序深度优先遍历自底向上汇报查找结果，碰到空或目标节点立即返回，左右子树返回值均非空时当前节点就是答案，时间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵所有节点值互不相同的普通二叉树，还有树里一定存在的两个节点 p 和 q。请你找出它们深度最大的共同祖先节点，注意一个节点也能算作它自己的祖先。

假如在鱼厂的组织架构树里，你想找出两位同事 `p` 和 `q` 最近的共同直属领导，笨办法当然是把两人的汇报线从 CEO 开始各抄一份，再并排比对找到最后一个重合的名字。

搬到二叉树里，用两次深度优先搜索记下从根到 `p` 和从根到 `q` 的两条路径确实能解。但这道题最妙的地方，是只要一次后序遍历，短短五六行递归就能把答案直接从树底托上来！

想一眼看穿这几行递归，咱先给递归函数 `lowestCommonAncestor(root, p, q)` 定一条铁律般的「汇报协议」。

每个节点接到任务后，要在自己的地盘里找 `p` 和 `q`。如果同时找到了俩人，就汇报他们的最近公共祖先；如果只找到了其中一个，就把找到的那个人直接往上报；如果俩人都不在，就老实汇报 `null`。

有了这条协议，代码逻辑一下子顺滑了。走到当前节点 `root` 时，如果它是空的，或者它本人就已经等于 `p` 或 `q`，我们就直接把 `root` 汇报给上级。

很多零基础同学看到这里会嘀咕，万一 `q` 就藏在 `p` 下面，你一碰到 `p` 就立刻返回、不再往下找 `q`，不会漏掉情况吗？

**完全不会出事！因为题目保证了 `p` 和 `q` 都在树里，如果 `q` 真藏在 `p` 下面，那 `p` 自己就是最近公共祖先，直接返回 `p` 刚刚好。**

反过来，如果 `q` 藏在另一边的分支里，另一边的递归自然会把 `q` 一路汇报上来，两个结果迟早会在真正的共同祖先那里会师！

当当前节点既不为空也不是 `p` 或 `q` 时，我们先分别问左子树和右子树要汇报结果 `left` 和 `right`。如果 `left` 和 `right` 都不为空，说明 `p` 和 `q` 一左一右分居两侧，那当前节点就是最近的共同领导，直接返回 `root`；如果只有一边非空，顺手把非空的那边原样继续往上报就行了。

## 手算推演示例

我们来跟一棵根节点为 `6` 的二叉树，`6` 的左孩子是 `2`、右孩子是 `8`，`2` 的左孩子是 `1`、右孩子是 `4`（`4` 下面挂着 `3` 和 `5`），`8` 的左孩子是 `7`、右孩子是 `9`。

先看第一种情况，找 `p = 1` 和 `q = 5` 的最近公共祖先。从根 `6` 出发，左分支走进节点 `2`；节点 `2` 问左孩子 `1` 立刻拿到 `1`，问右孩子 `4` 时，`4` 从左边 `3` 拿到空、从右边 `5` 拿到 `5`，于是 `4` 把 `5` 报给 `2`。

节点 `2` 看到左右两边分别交上来了 `1` 和 `5`，双双非空，当场确认自己就是答案，向根节点 `6` 汇报 `2`。根节点 `6` 的右分支 `8` 排查完 `7` 和 `9` 全都返回空，于是 `6` 直接把非空的左结果 `2` 返回。

再看第二种情况，找 `p = 2` 和 `q = 5`。从根 `6` 出发，左分支刚碰到节点 `2` 就命中了基准条件，压根儿不用再往下翻找 `5`，直接把 `2` 报给根节点 `6`。右分支 `8` 照样返回空，根节点 `6` 稳稳返回 `2`，和真实位置完全一致。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下算法需要遍历整棵树的所有节点才能汇合答案，因此时间复杂度是 O(n)。额外空间全用在递归调用栈上，最大深度等于树高 h，树退化成链表时最坏为 O(n)。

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


def lowest_common_ancestor(
    root: Optional[TreeNode], p: Optional[TreeNode], q: Optional[TreeNode]
) -> Optional[TreeNode]:
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root
    return left if left else right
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

function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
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

function lowestCommonAncestor(
  root: TreeNode | null,
  p: TreeNode | null,
  q: TreeNode | null
): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left ?? right;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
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

    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x = 0, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(x), left(l), right(r) {}
};

class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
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

func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}
	left := lowestCommonAncestor(root.Left, p, q)
	right := lowestCommonAncestor(root.Right, p, q)
	if left != nil && right != nil {
		return root
	}
	if left != nil {
		return left
	}
	return right
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官改了前提，说 p 或 q 有可能根本不在这棵树里，这段代码还能直接用吗？**

不能直接照搬。因为当前写法一撞见 `p` 就提前返回了，压根儿没去核实 `q` 到底存不存在。遇到这种变体，必须改成完整后序遍历（先把左右子树都搜完再判断当前节点），并且额外用两个布尔变量确认 `p` 和 `q` 真的都出现过。

**Q: 如果题目给的是一棵二叉搜索树，找最近公共祖先能更快吗？**

在二叉搜索树里快多了，咱根本不用左右两边一起搜。只要 `p` 和 `q` 的值都小于当前节点就往左走，都大于当前节点就往右走，第一次分岔或者撞上其中一个节点的位置就是答案，时间只要 O(h)，迭代写法空间还能省到 O(1)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
