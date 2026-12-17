# #101 对称二叉树 (Symmetric Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/symmetric-tree/](https://leetcode.cn/problems/symmetric-tree/)

对称二叉树通过双指针同步镜像递归判断左右两棵子树是否互为镜像。辅助函数 isMirror(left, right) 在确认两个节点值相等后，交叉检查外侧节点对 (left.left, right.right) 与内侧节点对 (left.right, right.left)，从而在 O(n) 时间和 O(h) 空间内给出准确判定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给定一棵二叉树的根节点，请判断整棵树沿着经过根节点的中轴线左右对折后，两侧的节点结构和对应位置的数值是否完全重合。

判断一棵树是不是左右轴对称，很多人一开始会走弯路，想着只检查“每个节点自己的左孩子是否等于右孩子”，但这显然是不对的，因为对称看的是整棵树沿着中轴线对折之后的重合度，左边分叉的左孩子需要去跟右边分叉的右孩子比对，而不是在自己小家庭内部比对。也有人会尝试收集整棵树的中序遍历结果看数组是不是回文，可当树里出现重复数值或者缺失子节点时，不同形状的树完全可能生成一模一样的回文中序数组，从而得出错误结论。

真正严谨且优美的视角，是把问题转化为比较“两棵子树是否互为镜子里的倒影”。沿着根节点画一条竖直中轴线，整棵树对称的充要条件，就是根节点的左子树和右子树互为镜像。

于是我们设计一个接收两个节点参数的递归辅助函数 `isMirror(left, right)`，专门负责检查这一对处于对称位置的节点是否匹配。检查逻辑干脆利落：如果两个指针同时为 `null`，说明对称位置双双留白，完美重合，返回 `true`；如果只有一个为 `null`，或者两者的数值不相等，说明结构或数值出现破绽，立刻返回 `false`。

当确认眼前这一对节点的值相等之后，我们要把目光投向它们的下一层孩子，并注意镜像交叉配对的规律：左节点偏外侧的 `left.left` 必须与右节点偏外侧的 `right.right` 互为镜像，同时左节点偏内侧的 `left.right` 必须与右节点偏内侧的 `right.left` 互为镜像。只有外侧和内侧两路检查同时返回 `true`，这两棵子树才真正算得上完美对称。

## 手算推演示例

我们准备一棵 7 个节点的对称树：根节点 `8`，第二层左孩子 `3` 与右孩子 `3`，第三层左边 `3` 挂着 `(1, 5)`，右边 `3` 挂着 `(5, 1)`。

入口调用 `isMirror(左 3, 右 3)`，两者都不为空且数值同为 `3`，于是发起两路交叉检查。

外侧路径检查 `isMirror(左 3 的左孩子 1, 右 3 的右孩子 1)`，两者数值同为 `1`，而且它们的四个空孩子继续成对匹配返回 `true`。

内侧路径检查 `isMirror(左 3 的右孩子 5, 右 3 的左孩子 5)`，两者数值同为 `5`，它们的空孩子同样全部匹配返回 `true`。两路都通过后，函数返回 `true`。如果把右边 `3` 的孩子改成 `(null, 5)`，外侧检查会比对 `1` 与 `5` 立刻失败返回 `false`。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下对称树里的每个节点都会被访问一次，时间复杂度为 O(n)；递归调用栈的最大深度不超过树的高度 h，空间复杂度为 O(h)。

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


def is_symmetric(root: Optional[TreeNode]) -> bool:
    if root is None:
        return True

    def is_mirror(
        left: Optional[TreeNode], right: Optional[TreeNode]
    ) -> bool:
        if left is None and right is None:
            return True
        if left is None or right is None or left.val != right.val:
            return False
        return is_mirror(left.left, right.right) and is_mirror(
            left.right, right.left
        )

    return is_mirror(root.left, root.right)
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

function isSymmetric(root) {
  if (root === null) {
    return true;
  }

  function isMirror(left, right) {
    if (left === null && right === null) {
      return true;
    }
    if (left === null || right === null || left.val !== right.val) {
      return false;
    }
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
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

function isSymmetric(root: TreeNode | null): boolean {
  if (root === null) {
    return true;
  }

  function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {
    if (left === null && right === null) {
      return true;
    }
    if (left === null || right === null || left.val !== right.val) {
      return false;
    }
    return isMirror(left.left, right.right) && isMirror(left.right, right.left);
  }

  return isMirror(root.left, root.right);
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
        TreeNode(int val) {
            this.val = val;
        }
    }

    public boolean isSymmetric(TreeNode root) {
        if (root == null) {
            return true;
        }
        return isMirror(root.left, root.right);
    }

    private boolean isMirror(TreeNode left, TreeNode right) {
        if (left == null && right == null) {
            return true;
        }
        if (left == null || right == null || left.val != right.val) {
            return false;
        }
        return isMirror(left.left, right.right) && isMirror(left.right, right.left);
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
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
    bool isMirror(TreeNode* left, TreeNode* right) {
        if (left == nullptr && right == nullptr) {
            return true;
        }
        if (left == nullptr || right == nullptr || left->val != right->val) {
            return false;
        }
        return isMirror(left->left, right->right) && isMirror(left->right, right->left);
    }

public:
    bool isSymmetric(TreeNode* root) {
        if (root == nullptr) {
            return true;
        }
        return isMirror(root->left, root->right);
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

func isMirror(left, right *TreeNode) bool {
	if left == nil && right == nil {
		return true
	}
	if left == nil || right == nil || left.Val != right.Val {
		return false
	}
	return isMirror(left.Left, right.Right) && isMirror(left.Right, right.Left)
}

func isSymmetric(root *TreeNode) bool {
	if root == nil {
		return true
	}
	return isMirror(root.Left, root.Right)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果想用迭代（非递归）的方式判断对称二叉树，应该怎么写？**

我们只需要准备一个队列，一开始把 root.left 和 root.right 成对放进去。每次循环从队列头部连续弹出两个节点 u 和 v：如果两者都为空就跳过继续下一对；如果只有一个为空或者值不相等就返回 false；否则再按顺序把外侧对 (u.left, v.right) 和内侧对 (u.right, v.left) 成对压回队列即可。

**Q: 这道题和“相同的树”（LC 100）有什么本质联系？**

两道题几乎是亲兄弟。相同的树在比较两个节点时，递归配对的是同向的 (p.left, q.left) 和 (p.right, q.right)；而对称二叉树仅仅把配对方向改成了镜像交叉的 (left.left, right.right) 和 (left.right, right.left)，整体框架完全一致。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
