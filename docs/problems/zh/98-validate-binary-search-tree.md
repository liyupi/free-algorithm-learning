# #98 验证二叉搜索树 (Validate Binary Search Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/validate-binary-search-tree/](https://leetcode.cn/problems/validate-binary-search-tree/)

验证二叉搜索树（LC 98）不能只对比相邻父子节点，而要在深度优先遍历中向下传递严格开区间上下界 (low, high)，在 O(n) 时间与 O(h) 栈空间内确保每个节点都符合全局有序规则。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你判断它是不是一棵严格合法的二叉搜索树。合法的标准是任意节点左子树里的所有数字都必须严格小于它，右子树里的所有数字都必须严格大于它，而且左右子树自己也要遵守同样的规矩。

鱼皮以前帮面试鸭审算法题库时，见过无数新手在这道题上栽跟头。

很多人刚看完定义，顺手就会写下这样的判断，只要当前节点比左孩子大、比右孩子小，再递归检查左右子树，不就完事了吗？

可惜一提交直接翻车！

因为二叉搜索树管的不只是眼前的父子关系，而是整棵左子树和整棵右子树。你可以把这想成公司审批预算，老板（根节点 `8`）给右半区定下铁律，所有报销单必须大于 `8` 万；结果右边的总监（`12` 万）下面有个组长报了 `6` 万。

站在总监的视角看，`6` 比 `12` 小好像一点毛病没有，但这个组长明明归右半区管，报的金额却比老板定下的 `8` 万还小，整棵树的全局规矩直接就破功了。

看懂这个坑以后，修正思路就一下子明朗了。我们在往下递归时，不能只盯着直接父节点，还要给每个节点配上一个允许取值的开区间上下界 `(low, high)`。

根节点站在最顶上，上面没人管它，所以它的初始合法范围是 `(-∞, +∞)`。每当我们往左子树走一步，左子树里所有节点都必须严格小于当前节点，我们就把区间上界收紧成 `node.val`，下界原样继承。

反过来，每当我们往右子树走一步，右子树里所有节点都必须严格大于当前节点，我们就把区间下界收紧成 `node.val`，上界原样继承。

**只要某个节点的值没能严格落在 `(low, high)` 里，我们就立刻返回 `false`，一票否决。**

写代码时还要防一个隐蔽的数值坑，节点自己的值可能刚好卡在 32 位有符号整数的最小值或最大值上。所以在 Java、C++ 和 Go 这类静态类型语言里，上下界记得直接上 64 位长整型极值，避免边界撞车把合法树给误杀了。

## 手算推演示例

我们拿一棵刚好踩中全局陷阱的树来推演，根节点是 `8`，左孩子是 `4`，右孩子是 `12`，节点 `12` 的左孩子是 `6`、右孩子是 `15`。

我们从根节点 `8` 出发，初始区间是 `(-∞, +∞)`，`8` 稳稳落在区间里，检查通过。

接着兵分两路，左孩子 `4` 拿到的区间收紧为 `(-∞, 8)`，`4` 符合要求且没有孩子，左分支顺利返回 `true`。

再看右孩子 `12`，它拿到的区间收紧为 `(8, +∞)`，检查也通过了。随后节点 `12` 继续往下派发范围，它的左孩子 `6` 既把上界收紧成了 `12`，又继承了祖先 `8` 留下的下界，拿到的区间是 `(8, 12)`。

程序一检查，发现 `6 <= 8` 直接越界，立刻返回 `false`！整棵树就这样被精准揪出了毛病，判定为非法二叉搜索树。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下整棵树都是合法的，算法需要把每一个节点恰好检查一遍，所以时间复杂度是 O(n)。空间开销全来自递归调用栈，深度等于树高 h，平衡树是 O(log n)，退化成一条链时是 O(n)。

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


def is_valid_bst(root: Optional[TreeNode]) -> bool:
    def validate(node: Optional[TreeNode], low: float, high: float) -> bool:
        if not node:
            return True
        if node.val <= low or node.val >= high:
            return False
        return validate(node.left, low, node.val) and validate(
            node.right, node.val, high
        )

    return validate(root, float("-inf"), float("inf"))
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

function isValidBST(root) {
  function validate(node, low, high) {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    );
  }
  return validate(root, -Infinity, Infinity);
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

function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, low: number, high: number): boolean {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    );
  }
  return validate(root, -Infinity, Infinity);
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

    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return validate(node.left, low, node.val)
            && validate(node.right, node.val, high);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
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
    bool isValidBST(TreeNode* root) {
        return validate(root, LLONG_MIN, LLONG_MAX);
    }

private:
    bool validate(TreeNode* node, long long low, long long high) {
        if (!node) return true;
        if (node->val <= low || node->val >= high) return false;
        return validate(node->left, low, node->val) &&
               validate(node->right, node->val, high);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isValidBST(root *TreeNode) bool {
	var validate func(node *TreeNode, low, high int64) bool
	validate = func(node *TreeNode, low, high int64) bool {
		if node == nil {
			return true
		}
		v := int64(node.Val)
		if v <= low || v >= high {
			return false
		}
		return validate(node.Left, low, v) && validate(node.Right, v, high)
	}
	return validate(root, math.MinInt64, math.MaxInt64)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题用中序遍历来做可以吗？**

完全可以，面试里同样很受欢迎。合法二叉搜索树的中序遍历结果一定是严格递增的，所以我们只要边中序遍历边记住上一个访问过的节点值，一旦发现当前值小于或等于上一个值就立刻返回 `false`。

**Q: 如果树里出现相同的数字，还算合法的二叉搜索树吗？**

按这道题的严格定义是不算的。左子树必须严格小于当前节点，右子树必须严格大于当前节点，所以边界判断一定要写成 `node.val <= low || node.val >= high`，千万别漏了等号。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
