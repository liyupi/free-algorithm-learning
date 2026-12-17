# #105 从前序与中序遍历序列构造二叉树 (Construct Binary Tree from Preorder and Inorder Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

从前序与中序遍历序列构造二叉树（LC 105）利用前序首元素锁定根节点，用哈希表以 O(1) 时间定位中序切分点并算出左子树规模，再分治递归建树，时间与空间复杂度均为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你两个不含重复数字的整数数组，分别是一棵二叉树的前序遍历结果和中序遍历结果。请你根据这两条线索，唯一还原出原来的二叉树并返回它的根节点。

做这道题的感觉特别像侦探拼拼图。只给你前序遍历，你只知道谁是开头的总老大，却摸不清左子树的小弟到底有几个；只给你中序遍历，你能看出左右两拨人怎么分边，却分不清谁才是老大。

妙就妙在，把这两条线索并排摆到桌上，所有未知信息瞬间严丝合缝地扣在一起了！

前序遍历的规则是「根节点、左子树、右子树」，所以当前前序区间里的第一个元素，铁定就是这棵子树的根节点。

拿到根节点的值以后，我们马上去中序遍历区间里找它的下标 `inRoot`。因为中序遍历遵循「左子树、根节点、右子树」，而且题目保证了所有节点数字互不重复，所以中序里站在 `inRoot` 左边的所有元素就是完整的左子树，站在右边的所有元素就是完整的右子树。

这一步最值钱的收获，是我们直接算出了左子树一共有几个节点，公式就是 `leftSize = inRoot - inLeft`。

有了这个精确人数，我们回头再看前序数组就一目了然了。紧跟在根节点后面的 `leftSize` 个元素，一定是左子树的前序序列；再往后剩下的全部元素，自然就是右子树的前序序列。

左右子树各自对应的前序区间和中序区间全切分清楚以后，我们只要把下标边界交给同一个递归函数 `build` 一路往下分治，碰到空区间就返回 `null`，整棵树就能稳稳还原出来。

还有一个不能忽略的提速关键。如果每层递归都在中序数组里从头线性扫描找根节点下标，遇到退化成链表的树时，总时间就会暴涨到 $O(n^2)$。

所以我们在递归开始前，先用一张哈希表 `indexMap` 把中序数组里「数值到下标」的对应关系一次性存好。这样每层递归定位切分点只要 $O(1)$ 时间，整棵树建完稳稳落在 $O(n)$。

## 手算推演示例

我们用一组新数据手算一遍，前序数组 `preorder = [5, 2, 1, 4, 8, 7]`，中序数组 `inorder = [1, 2, 4, 5, 7, 8]`。我们先用哈希表存好中序下标映射，分别是 `1 -> 0`、`2 -> 1`、`4 -> 2`、`5 -> 3`、`7 -> 4`、`8 -> 5`。

第 1 层拿到前序 `[0, 5]` 和中序 `[0, 5]`。前序第一个数是 `5`，于是创建根节点 `5`；查表得知 `5` 在中序里的下标是 `3`，算出左子树节点数 `leftSize = 3 - 0 = 3`。

由此切出左右两半，左子树拿前序 `[1, 3]`（也就是 `[2, 1, 4]`）和中序 `[0, 2]`（也就是 `[1, 2, 4]`），右子树拿前序 `[4, 5]`（也就是 `[8, 7]`）和中序 `[4, 5]`（也就是 `[7, 8]`）。

递归进入左子树，前序开头是 `2`，查表得中序下标 `1`，算出 `leftSize = 1 - 0 = 1`。于是节点 `2` 的左孩子拿前序 `[2, 2]` 和中序 `[0, 0]` 建出叶子 `1`，右孩子拿前序 `[3, 3]` 和中序 `[2, 2]` 建出叶子 `4`。

再递归进入右子树，前序开头是 `8`，查表得中序下标 `5`，算出 `leftSize = 5 - 4 = 1`。节点 `8` 的左孩子拿前序 `[5, 5]` 和中序 `[4, 4]` 建出叶子 `7`，右孩子中序区间变成 `[6, 5]` 直接返回空。

整棵树还原完毕，根节点 `5` 的左孩子是 `2`（下挂 `1` 和 `4`），右孩子是 `8`（下挂左孩子 `7`），两种遍历结果全都对得上。

**复杂度分析**: `O(n)` / `O(n)` — 预先建立中序下标哈希表需要 O(n) 时间，之后递归函数对每个节点恰好调用一次，内部只做 O(1) 查表和建节点操作，因此总时间复杂度是 O(n)。哈希表占 O(n) 空间，递归栈最多占 O(h) 空间，总体空间复杂度是 O(n)。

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


def build_tree(preorder: list[int], inorder: list[int]) -> Optional[TreeNode]:
    index_map = {val: idx for idx, val in enumerate(inorder)}

    def build(
        pre_left: int, pre_right: int, in_left: int, in_right: int
    ) -> Optional[TreeNode]:
        if pre_left > pre_right:
            return None
        root_val = preorder[pre_left]
        in_root = index_map[root_val]
        left_size = in_root - in_left

        return TreeNode(
            root_val,
            build(pre_left + 1, pre_left + left_size, in_left, in_root - 1),
            build(pre_left + left_size + 1, pre_right, in_root + 1, in_right),
        )

    return build(0, len(preorder) - 1, 0, len(inorder) - 1)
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

function buildTree(preorder, inorder) {
  const indexMap = new Map();
  for (let i = 0; i < inorder.length; i++) {
    indexMap.set(inorder[i], i);
  }

  function build(preLeft, preRight, inLeft, inRight) {
    if (preLeft > preRight) return null;
    const rootVal = preorder[preLeft];
    const inRoot = indexMap.get(rootVal);
    const leftSize = inRoot - inLeft;

    const root = new TreeNode(rootVal);
    root.left = build(preLeft + 1, preLeft + leftSize, inLeft, inRoot - 1);
    root.right = build(preLeft + leftSize + 1, preRight, inRoot + 1, inRight);
    return root;
  }

  return build(0, preorder.length - 1, 0, inorder.length - 1);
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

function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
  const indexMap = new Map<number, number>();
  for (let i = 0; i < inorder.length; i++) {
    indexMap.set(inorder[i], i);
  }

  function build(
    preLeft: number,
    preRight: number,
    inLeft: number,
    inRight: number
  ): TreeNode | null {
    if (preLeft > preRight) return null;
    const rootVal = preorder[preLeft];
    const inRoot = indexMap.get(rootVal)!;
    const leftSize = inRoot - inLeft;

    return new TreeNode(
      rootVal,
      build(preLeft + 1, preLeft + leftSize, inLeft, inRoot - 1),
      build(preLeft + leftSize + 1, preRight, inRoot + 1, inRight)
    );
  }

  return build(0, preorder.length - 1, 0, inorder.length - 1);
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

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        Map<Integer, Integer> indexMap = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) {
            indexMap.put(inorder[i], i);
        }
        return build(preorder, 0, preorder.length - 1, 0, inorder.length - 1, indexMap);
    }

    private TreeNode build(
        int[] preorder,
        int preLeft,
        int preRight,
        int inLeft,
        int inRight,
        Map<Integer, Integer> indexMap
    ) {
        if (preLeft > preRight) return null;
        int rootVal = preorder[preLeft];
        int inRoot = indexMap.get(rootVal);
        int leftSize = inRoot - inLeft;

        return new TreeNode(
            rootVal,
            build(preorder, preLeft + 1, preLeft + leftSize, inLeft, inRoot - 1, indexMap),
            build(preorder, preLeft + leftSize + 1, preRight, inRoot + 1, inRight, indexMap)
        );
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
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
    TreeNode* buildTree(const vector<int>& preorder, const vector<int>& inorder) {
        unordered_map<int, int> indexMap;
        for (int i = 0; i < static_cast<int>(inorder.size()); ++i) {
            indexMap[inorder[i]] = i;
        }
        return build(preorder, 0, static_cast<int>(preorder.size()) - 1,
                     0, static_cast<int>(inorder.size()) - 1, indexMap);
    }

private:
    TreeNode* build(const vector<int>& preorder, int preLeft, int preRight,
                    int inLeft, int inRight, const unordered_map<int, int>& indexMap) {
        if (preLeft > preRight) return nullptr;
        int rootVal = preorder[preLeft];
        int inRoot = indexMap.at(rootVal);
        int leftSize = inRoot - inLeft;

        return new TreeNode(
            rootVal,
            build(preorder, preLeft + 1, preLeft + leftSize, inLeft, inRoot - 1, indexMap),
            build(preorder, preLeft + leftSize + 1, preRight, inRoot + 1, inRight, indexMap)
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

func buildTree(preorder []int, inorder []int) *TreeNode {
	indexMap := make(map[int]int, len(inorder))
	for i, val := range inorder {
		indexMap[val] = i
	}

	var build func(preLeft, preRight, inLeft, inRight int) *TreeNode
	build = func(preLeft, preRight, inLeft, inRight int) *TreeNode {
		if preLeft > preRight {
			return nil
		}
		rootVal := preorder[preLeft]
		inRoot := indexMap[rootVal]
		leftSize := inRoot - inLeft

		return &TreeNode{
			Val:   rootVal,
			Left:  build(preLeft+1, preLeft+leftSize, inLeft, inRoot-1),
			Right: build(preLeft+leftSize+1, preRight, inRoot+1, inRight),
		}
	}
	return build(0, len(preorder)-1, 0, len(inorder)-1)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么只给前序遍历和后序遍历，没法唯一还原出一棵普通二叉树？**

如果某个节点只有一个孩子，前序和后序都只能看出这个孩子长在它下面，却分辨不出它到底是左孩子还是右孩子。中序遍历之所以不可替代，正是因为它把根节点夹在左右子树中间，把左右边界划得清清楚楚。

**Q: 如果树里允许出现重复的节点值，这套哈希表做法还能直接用吗？**

不能直接用。一旦有重复数字，哈希表在记录中序下标时就会互相覆盖，我们也分不清中序里哪一个同值元素才是当前前序开头对应的根节点，这也是题目特意限定所有节点值互不相同的原因。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
