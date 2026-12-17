# #108 将有序数组转换为二叉搜索树 (Convert Sorted Array to Binary Search Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/)

将有序数组转换为二叉搜索树（LC 108）采用分治递归思路，每次都选取当前区间的中间元素作为根节点，再对左右半区间递归建树，时间复杂度为 O(n)，递归栈空间为 O(log n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(log n)` |

## 题目核心要求

给你一个严格从小到大排好序的整数数组，请你把里面的所有数字搭成一棵高度平衡的二叉搜索树。所谓高度平衡，就是整棵树里每个节点的左右子树高度差都不能超过 1。

想象面前站着一排已经按身高从小到大排好队的同学，让你挑一个人当总领队，把队伍搭成一棵左右尽量齐平的树。

要是你图省事，直接抓最矮的第一个人当根节点，剩下的所有人就全都只能挤到右边去了。这样搭出来的树虽然也算合法的二叉搜索树，但直接歪成了一条细长的单边链表，完全不符合「高度平衡」的要求。

想让左右两棵子树尽量一样高，最自然的思路就是让左右两边的节点数量尽量对半均分。

好在输入数组本身已经严格递增，这个均分动作简直像量身定做一样省心。我们只要挑出当前区间最正中间的那个元素当根节点，它左边的所有数字一定全部小于它，刚好拿去搭左子树，它右边的所有数字一定全部大于它，刚好拿去搭右子树。

因为中点把区间平分成了几乎相等的两半，左右两边的节点数量相差最多只有 1 个。我们顺着这个规律一层层递归拆分下去，最终得到的就一定是一棵高度平衡的二叉搜索树。

动手写递归的时候，顺手养成一个好习惯能省不少性能。有些初学者会直接调用数组切片，把左半边和右半边复制成两个新数组传给下一层，这样写虽然好懂，但每次递归都在反复拷贝数组，既费时间又占内存。

其实我们只要把原数组加上左右闭区间下标 `left` 和 `right` 传给辅助函数 `build` 就够了。一旦发现 `left > right`，就说明这段区间已经空了，直接返回 `null` 即可。

当区间长度是偶数时，正中间其实有两个挨着的数字，选偏左的还是偏右的都能搭出合法的平衡树。代码里我们统一用 `left + Math.floor((right - left) / 2)` 来算中点，既能防止在 Java 和 C++ 这类语言里出现整数相加溢出，写出来也干脆利落。

## 手算推演示例

我们拿有序数组 `[-8, -2, 1, 5, 12]` 来走一遍完整的建树过程。

一开始区间是 `[0, 4]`，算出中间下标是 `2`，对应数字 `1`，于是我们创建根节点 `1`。接下来左子树负责区间 `[0, 1]`，右子树负责区间 `[3, 4]`。

我们先处理左区间 `[0, 1]`，中间下标是 `0`，对应数字 `-8`，于是把 `-8` 挂成 `1` 的左孩子。节点 `-8` 的左区间变成 `[0, -1]`，直接返回空；它的右区间是 `[1, 1]`，中间下标是 `1`，我们创建节点 `-2` 挂在 `-8` 的右边。

接着回到根节点 `1` 处理右区间 `[3, 4]`，中间下标是 `3`，对应数字 `5`，把 `5` 挂成 `1` 的右孩子。节点 `5` 的左区间 `[3, 2]` 为空，右区间 `[4, 4]` 创建出节点 `12` 挂在 `5` 的右边。

整棵树搭完以后，根节点是 `1`，左分支是 `-8` 连着右孩子 `-2`，右分支是 `5` 连着右孩子 `12`。做一次中序遍历刚好还原出 `[-8, -2, 1, 5, 12]`，而且左右两边高度一模一样。

**复杂度分析**: `O(n)` / `O(log n)` — 数组里的每个数字都会恰好被创建成树节点一次，因此时间复杂度是 O(n)。因为我们每次都把区间对半切分，递归调用栈的最大深度等于平衡树的高度，所以额外空间复杂度是 O(log n)（不算最终返回的树本身）。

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

**Q: 为什么区间长度是偶数时，选偏左或偏右的中点都算正确答案？**

高度平衡的二叉搜索树本来就不止一种形态。不管你挑偏左还是偏右的中点，左右两半的元素个数差都不会超过 1，递归搭出来的树都同时满足二叉搜索树性质和高度平衡条件。

**Q: 如果题目给的不是数组，而是升序单链表怎么办？**

链表没法用下标一步跳到中点，不过中序遍历的访问顺序和升序链表是完全一致的。我们先数出链表总长度，再按「左子树、当前节点、右子树」的顺序边递归边往前推进链表指针，照样能在 O(n) 时间内建好树。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
