# #101 对称二叉树 (Symmetric Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/symmetric-tree/](https://leetcode.cn/problems/symmetric-tree/)

对称二叉树用双指针镜像递归判断左右两棵子树是否互为倒影。辅助函数 isMirror(left, right) 先确认当前两个节点值相等，再交叉检查外侧节点对 (left.left, right.right) 和内侧节点对 (left.right, right.left)，在 O(n) 时间和 O(h) 空间内给出准确结果。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请判断把整棵树沿着经过根节点的中轴线左右对折后，两边的形状和对应位置的数值是不是严丝合缝完全重合。

判断一棵树是不是左右轴对称，很多新手一开始会掉进两个坑里。

第一个坑，是只检查「每个节点自己的左孩子和右孩子是不是相等」。这肯定不对，因为轴对称是整棵树沿着根节点的竖直中轴线对折，左分支的左孩子要跟右分支的右孩子去比，可不是在自己小家里内部互比。

第二个坑，是把中序遍历结果存成数组看是不是回文。一旦树里有重复数字或者缺了几个孩子，两棵长得完全不对称的树也能吐出一模一样的回文数组，立马翻车！

真正清爽的视角，就像鱼皮小时候拿红纸对折剪窗花。纸摊开后左右完全对称的唯一条件，就是「根节点的左子树和右子树互为镜子里的倒影」。

咱们写一个接收两个节点的辅助函数 `isMirror(left, right)`，专门负责盯住一对对称位置上的节点。如果两个指针同时是 `null`，说明两边一起留白，完美重合返回 `true`；如果只有一个是 `null`，或者两者的数值不一样，直接破功返回 `false`。

**确认眼前这一对节点值相等后，下一层一定要按「外侧对外侧、内侧对内侧」交叉配对！**

也就是拿左节点偏外侧的 `left.left` 去配右节点偏外侧的 `right.right`，再拿左节点偏内侧的 `left.right` 去配右节点偏内侧的 `right.left`。只有外侧和内侧两路检查同时通过，整棵树才算真正对称。

## 手算推演示例

咱们看一棵 7 个节点的对称树，根节点是 `8`，第二层左右孩子都是 `3`，第三层左边 `3` 挂着 `(1, 5)`，右边 `3` 挂着 `(5, 1)`。

入口直接调用 `isMirror(左 3, 右 3)`，两个节点都不为空且值都是 `3`，马上发起外侧和内侧两路交叉检查。

外侧检查 `isMirror(左 3 的左孩子 1, 右 3 的右孩子 1)`，两个都是 `1`，而且它们的 4 个空孩子也成对匹配，稳稳返回 `true`。

内侧检查 `isMirror(左 3 的右孩子 5, 右 3 的左孩子 5)`，两个都是 `5`，空孩子也全部匹配返回 `true`，整棵树判定为对称。要是把右边 `3` 的孩子改成 `(null, 5)`，外侧检查一比对 `1` 和 `5` 就会当场返回 `false`。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下对称树的每个节点最多被访问 1 次，时间复杂度是 O(n)。递归调用栈深度不超过树高 h，空间复杂度是 O(h)。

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

**Q: 如果想用迭代（非递归）的方式判断对称二叉树，怎么写？**

准备一个队列，一开始把 `root.left` 和 `root.right` 成对放进去。每轮从队头连续弹出两个节点 `u` 和 `v`，两个都空就跳过继续，只有一个空或者值不相等就返回 `false`，否则按顺序把外侧对 `(u.left, v.right)` 和内侧对 `(u.right, v.left)` 成对压回队列就行。

**Q: 这道题和「相同的树」（LC 100）有什么本质联系？**

两道题几乎就是亲兄弟。相同的树比对两个节点时，递归配对的是同方向的 `(p.left, q.left)` 和 `(p.right, q.right)`；而对称二叉树只是把配对方向换成了镜像交叉的 `(left.left, right.right)` 和 `(left.right, right.left)`，整体骨架一模一样。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
