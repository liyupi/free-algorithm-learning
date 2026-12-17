# #108 将有序数组转换为二叉搜索树 (Convert Sorted Array to Binary Search Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/)

将有序数组转换为高度平衡的二叉搜索树可通过分治递归实现：始终选取当前区间的中间元素作为根节点，再对左右半区间递归建树，时间为 O(n)，递归栈空间为 O(log n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(log n)` |

## 题目核心要求

给你一个严格递增排列的整数数组，请你用里面的所有数字构造一棵高度平衡的二叉搜索树，也就是说每个节点的左右子树高度之差都不能超过 1。

如果我们顺手拿有序数组的第一个元素当根节点，然后把剩下的元素一个接一个插进右子树，构造出来的确实是一棵合法的二叉搜索树，不过它退化成了一条长长的单边链表，完全不符合高度平衡的要求。想要让左右两边的子树尽量一样高，最自然的想法就是让左右两边的节点数量尽量均分。

由于输入数组本身已经严格递增，这个均分动作简直像量身定做一样简单。我们只要挑出当前区间最正中间的那个元素作为根节点，那么这个元素左边的所有数字一定全部小于它，刚好用来构造左子树；它右边的所有数字一定全部大于它，刚好用来构造右子树。而且因为中点把区间平分成了几乎相等的两半，左右子树的节点数量相差最多只有 1 个，我们沿着这个规律一直递归下去，得到的必然是一棵高度平衡的二叉搜索树。

在递归实现的时候，有一个很值得养成的工程习惯。有些初学者会直接调用数组切片方法，把左半边和右半边复制成两个新数组传给下一层递归，这样做虽然语义直观，但会平白消耗大量的拷贝时间和内存。其实我们只需要把原数组加上左右闭区间下标 `left` 和 `right` 传给辅助函数，当 `left > right` 时就说明这段区间已经空了，直接返回空节点即可。

当区间长度是偶数时，中间位置其实有两个挨着的数字，选偏左的还是偏右的都可以。两种选法都会构造出合法的高度平衡二叉搜索树，我们采用常规的向下取整公式 `left + Math.floor((right - left) / 2)`，既能避免在强类型语言里发生整数相加溢出，又让整段代码干净利落。

## 手算推演示例

我们用有序数组 [-8, -2, 1, 5, 12] 来演练整个建树过程。

一开始区间是 [0, 4]，中间下标是 2，对应数值 1，于是我们创建根节点 1。它的左子树对应区间 [0, 1]，右子树对应区间 [3, 4]。

我们先处理左区间 [0, 1]，中间下标是 0，对应数值 -8，于是节点 1 的左孩子就是 -8。节点 -8 的左区间变成 [0, -1]，直接返回空；它的右区间是 [1, 1]，中间下标是 1，创建节点 -2 挂在 -8 的右边。

接着我们回到节点 1 处理右区间 [3, 4]，中间下标是 3，对应数值 5，于是节点 1 的右孩子就是 5。节点 5 的左区间 [3, 2] 为空，右区间 [4, 4] 创建出节点 12 挂在 5 的右边。整棵树搭建完成：根是 1，左分支是 -8 连着右孩子 -2，右分支是 5 连着右孩子 12，中序遍历正好还原出 [-8, -2, 1, 5, 12]，而且左右高度完全一致。

**复杂度分析**: `O(n)` / `O(log n)` — 数组里的每个元素都会恰好被创建成树节点一次，因此时间复杂度是 O(n)。因为我们每次都把区间对半拆分，递归调用栈的最大深度等于平衡树的高度，也就是 O(log n)（不计入最终返回的树本身所占用的空间）。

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


def sorted_array_to_bst(nums: list[int]) -> Optional[TreeNode]:
    def build(left: int, right: int) -> Optional[TreeNode]:
        if left > right:
            return None
        mid = left + (right - left) // 2
        return TreeNode(
            nums[mid],
            build(left, mid - 1),
            build(mid + 1, right),
        )

    return build(0, len(nums) - 1)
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

function sortedArrayToBST(nums) {
  function build(left, right) {
    if (left > right) return null;
    const mid = left + Math.floor((right - left) / 2);
    const node = new TreeNode(nums[mid]);
    node.left = build(left, mid - 1);
    node.right = build(mid + 1, right);
    return node;
  }
  return build(0, nums.length - 1);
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

function sortedArrayToBST(nums: number[]): TreeNode | null {
  function build(left: number, right: number): TreeNode | null {
    if (left > right) return null;
    const mid = left + Math.floor((right - left) / 2);
    return new TreeNode(
      nums[mid],
      build(left, mid - 1),
      build(mid + 1, right)
    );
  }
  return build(0, nums.length - 1);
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

    public TreeNode sortedArrayToBST(int[] nums) {
        return build(nums, 0, nums.length - 1);
    }

    private TreeNode build(int[] nums, int left, int right) {
        if (left > right) return null;
        int mid = left + (right - left) / 2;
        return new TreeNode(
            nums[mid],
            build(nums, left, mid - 1),
            build(nums, mid + 1, right)
        );
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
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
    TreeNode* sortedArrayToBST(const vector<int>& nums) {
        return build(nums, 0, static_cast<int>(nums.size()) - 1);
    }

private:
    TreeNode* build(const vector<int>& nums, int left, int right) {
        if (left > right) return nullptr;
        int mid = left + (right - left) / 2;
        return new TreeNode(
            nums[mid],
            build(nums, left, mid - 1),
            build(nums, mid + 1, right)
        );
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

func sortedArrayToBST(nums []int) *TreeNode {
	var build func(left, right int) *TreeNode
	build = func(left, right int) *TreeNode {
		if left > right {
			return nil
		}
		mid := left + (right-left)/2
		return &TreeNode{
			Val:   nums[mid],
			Left:  build(left, mid-1),
			Right: build(mid+1, right),
		}
	}
	return build(0, len(nums)-1)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么偶数长度时选偏左或偏右的中点都是正确答案？**

高度平衡的二叉搜索树并不是唯一的。无论选择偏左还是偏右的中点，左右两半的元素个数差都不会超过 1，递归下去得到的树都同时满足二叉搜索树性质与高度平衡条件。

**Q: 如果输入不是数组，而是升序单链表怎么办？**

链表无法通过下标直接定位中点，这时我们可以利用中序遍历的顺序与链表顺序完全一致的特点，先算出链表总长度，然后按左子树、当前节点、右子树的次序边递归边推动链表头指针，依然可以做到 O(n) 时间建树。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
