# #236 二叉树的最近公共祖先 (Lowest Common Ancestor of a Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/)

二叉树的最近公共祖先通过一次后序深度优先遍历自底向上汇报查找结果：遇到空或目标节点即返回，当某节点的左右子树返回值均非空时，该节点就是最近公共祖先，时间为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵所有节点值互不相同的普通二叉树，以及树里真实存在的两个指定节点 p 和 q，请你找出深度最大的那个共同祖先节点（一个节点也可以被看作它自己的祖先）。

如果是找两个人的最近共同长辈，笨办法是把两个人的家谱分别从老祖宗一直抄下来，然后把两份名单并排对齐，找到最后一个相同的名字。搬到二叉树里，你确实可以先用两次深度优先搜索记录从根到 p 和从根到 q 的两条路径，再对比找出最后一个重合节点。不过这道题最迷人的地方在于，我们只需要一次后序遍历，用短短几行递归就能直接把答案从树底托上来。

想透彻这几行递归，你只需要先给递归函数定下一条清晰的汇报契约：函数 `lowestCommonAncestor(root, p, q)` 负责在以 `root` 为根的子树里寻找 `p` 和 `q`。如果这棵子树里既找到了 `p` 又找到了 `q`，它就汇报它们的最近公共祖先；如果只找到了其中一个，它就把找到的那个节点直接汇报上去；如果两个都没找到，就汇报空指针。

顺着这条契约往下推演，整个过程变得异常清楚。当我们走到当前节点 `root` 时，如果 `root` 是空的，或者 `root` 本身就已经等于 `p` 或 `q`，我们直接把 `root` 返回给上级。有的同学看到这里会忍不住提问：万一 `q` 就藏在 `p` 的子树里，你碰到 `p` 就立刻返回，不去往下找 `q` 不会出事吗？其实完全不会！因为题目已经保证 `p` 和 `q` 都一定存在于树中，如果 `q` 藏在 `p` 的下面，那么 `p` 本身就是它们的最近公共祖先，直接返回 `p` 正好就是正确答案；如果 `q` 在另一边的分支里，另一边递归自然会把 `q` 汇报上来，两个结果在共同祖先处会师！

如果当前节点既不为空也不等于 `p` 或 `q`，我们就先分别问左子树和右子树要汇报结果 `left` 和 `right`。假如 `left` 和 `right` 都不为空，说明 `p` 和 `q` 恰好一左一右分居当前节点两侧，那么当前节点就是它们的最近公共祖先，我们直接返回 `root`；假如只有一边不为空，说明两个节点都在那一边（或者只在那一边找到了一个），我们顺手把不为空的那边原封不动地继续向上传递即可。

## 手算推演示例

我们来跟踪一棵根节点为 6 的二叉树：6 的左孩子是 2、右孩子是 8；2 的左孩子是 1、右孩子是 4（4 下面挂着 3 和 5）；8 的左孩子是 7、右孩子是 9。

先看第一种情形，寻找 p = 1 和 q = 5 的最近公共祖先。从根 6 出发，左分支进入节点 2。节点 2 派人去左孩子 1，立刻命中返回 1；又派人去右孩子 4，4 问左边 3 拿到空，问右边 5 拿到 5，于是 4 把 5 汇报给节点 2。节点 2 此时发现左右两边分别汇报了 1 和 5，双双非空，于是节点 2 确认自己就是答案，向根节点 6 汇报 2。根节点 6 的右分支 8 一路排查 7 和 9 全部返回空，于是 6 把非空的左结果 2 最终返回。

再看第二种情形，寻找 p = 2 和 q = 5。从根 6 出发，左分支刚碰到节点 2 就触发了基准条件，根本不用继续往下翻找 5，直接把 2 汇报给根节点 6。右分支 8 依然返回空，于是根节点 6 顺利返回 2，与事实完全吻合。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下我们需要遍历整棵树的所有节点才能确定位置，时间复杂度为 O(n)。空间开销全部来自递归调用栈，深度不超过树的高度 h，最坏情况为 O(n)。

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

**Q: 如果面试官改了条件，说 p 或 q 可能并不存在于这棵树里，这段代码还能直接用吗？**

不能直接照搬。因为碰到 p 就提前返回时，我们并没有验证 q 是否真的存在。如果可能缺失节点，我们需要把递归改为完整后序遍历（先递归左右子树再判断当前节点），并额外用两个布尔标记记录 p 和 q 是否都真正出现过。

**Q: 如果题目给的是一棵二叉搜索树，求解最近公共祖先会更快吗？**

在二叉搜索树里我们根本不需要同时搜索左右两边。只要 p 和 q 的值都小于当前节点，就一路向左走；都大于当前节点，就一路向右走；第一次出现分岔（或者命中其中一个节点）的位置就是最近公共祖先，时间只需 O(h) 且空间可做到 O(1)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
