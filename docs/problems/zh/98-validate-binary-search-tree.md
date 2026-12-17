# #98 验证二叉搜索树 (Validate Binary Search Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/validate-binary-search-tree/](https://leetcode.cn/problems/validate-binary-search-tree/)

验证二叉搜索树不能只比较父子节点，而应在深度优先遍历中向下传递严格开区间上下界 (low, high)，在 O(n) 时间与 O(h) 栈空间内确保每个节点都满足全局有序约束。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你判断它是否是一棵严格合法的二叉搜索树：任意节点左子树中的所有数值都必须严格小于它，右子树中的所有数值都必须严格大于它，而且左右子树本身也要满足同样的规则。

这道题有一个让无数人栽过跟头的经典陷阱。很多同学看到定义以后，顺手就写出这样的递归逻辑：只要当前节点比左孩子大、比右孩子小，再去递归检查左右子树，不就行了？可惜这是错的！因为二叉搜索树约束的不是相邻的父子关系，而是整棵左子树和整棵右子树。假如根节点是 8，右孩子是 12，而节点 12 的左孩子是 6，站在节点 12 的视角看，6 比 12 小好像毫无问题，但 6 位于根节点 8 的右子树里，却比 8 还小，这就彻底破坏了整棵树的有序性。

想明白症结所在以后，修正思路就豁然开朗了。我们在向下递归的过程中，不能只盯着直接父节点，而要为每一个节点维护一个允许取值的开区间下界和上界。根节点一开始没有任何祖先限制，它的合法范围是负无穷到正无穷。每当我们往左子树走一步，左子树里所有节点都必须严格小于当前节点，于是区间上界就收紧为当前节点的值，下界保持不变；每当我们往右子树走一步，右子树里所有节点都必须严格大于当前节点，于是区间下界就收紧为当前节点的值，上界保持不变。

只要某一个节点的值没有严格落在当前的上下界之间，我们就可以立刻返回假，整棵树直接判定不合法。如果它通过了检验，我们就带着收紧后的区间继续向左右子树递归，直到遇见空节点返回真。这里还要特别留意一个边界坑点：节点本身的值可能正好等于 32 位有符号整数的最小值或最大值，所以在 Java、C++ 和 Go 这类静态类型语言里，上下界应该使用 64 位长整型极值，避免因为边界值撞车而把合法树误判成非法树。

## 手算推演示例

我们来跟踪一棵刚好踩中全局陷阱的树：根节点是 8，左孩子是 4，右孩子是 12，节点 12 的左孩子是 6、右孩子是 15。

我们从根节点 8 出发，初始区间是 (-∞, +∞)。8 严格落在这个区间内，检查通过。接下来我们兵分两路：左孩子 4 拿到的区间收紧为 (-∞, 8)，4 满足条件并且没有子节点，左分支返回真。

再看右孩子 12，它拿到的区间收紧为 (8, +∞)，12 满足条件。随后节点 12 继续向下派发区间，它的左孩子 6 拿到的区间把上界收紧为 12，同时继承了来自祖先 8 的下界，也就是 (8, 12)。算法在这里判断 6 是否大于 8，发现 6 小于 8，立刻触发失败并返回假。整棵树最终准确地被识别为非法的二叉搜索树。

**复杂度分析**: `O(n)` / `O(h)` — 最坏情况下整棵树都是合法的，我们需要访问每一个节点恰好一次，时间复杂度是 O(n)。空间消耗来自递归调用栈，与树的高度 h 成正比，平衡树时为 O(log n)，退化成链条时为 O(n)。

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

当然可以，这也是面试中同样受欢迎的写法。二叉搜索树的中序遍历结果一定是严格递增的，所以我们只需要在中序遍历时记住上一个访问过的节点值，只要发现当前节点值小于或等于上一个值就立刻返回假。

**Q: 如果树里出现重复的数值，还算合法的二叉搜索树吗？**

在这道题的严格定义下不算合法。左右子树必须分别严格小于和严格大于当前节点，因此判断条件一定要写成小于等于下界或大于等于上界，不能漏掉等号。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
