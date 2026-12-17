# #105 从前序与中序遍历序列构造二叉树 (Construct Binary Tree from Preorder and Inorder Traversal)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

从前序与中序遍历构造二叉树利用前序首元素确定根节点、哈希表 O(1) 定位中序切分点并算出左子树规模，再分治递归构建左右子树，整体时间与空间复杂度均为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你两个不含重复数字的整数数组，它们分别代表同一棵二叉树的前序遍历结果和中序遍历结果，请你根据这两条线索唯一还原出原来的二叉树并返回其根节点。

只看前序遍历，我们知道谁是老大，却不知道左子树到哪里结束；只看中序遍历，我们知道左右分界，却不知道谁是根节点。妙就妙在把两条线索拼在一起，所有未知信息会像拼图一样严丝合缝地扣在一起。

前序遍历的规则是「根节点、左子树、右子树」，因此前序区间里的第一个元素必定是当前子树的根节点。拿到根节点的值以后，我们立刻去中序遍历区间里找到它的位置。由于中序遍历的规则是「左子树、根节点、右子树」，而且题目保证了所有节点数值互不相同，所以中序数组里位于根节点左边的所有元素就构成了完整的左子树，位于根节点右边的所有元素就构成了完整的右子树。

这一步最关键的收获，是我们直接算出了左子树的节点数量 `leftSize = inRoot - inLeft`。有了这个精确的数量，我们再回头看前序数组，紧跟在根节点后面的 `leftSize` 个元素就一定是左子树的前序序列，而再往后剩下的元素自然就是右子树的前序序列。左右子树各自的前序区间和中序区间全部划分清楚之后，我们就可以把它们交给同一个递归函数，一路分治到底，直到区间为空时返回空节点。

不过如果你在每一层递归里都从头到尾在线性查找根节点在中序数组里的下标，整棵树退化成单链表时，时间复杂度就会膨胀到 O(n²)。为了彻底消除重复查找的开销，我们在递归启动前先用一张哈希表，把中序数组里每个数值对应的下标一次性记录下来。这样一来，每一层递归定位中序切分点只需要 O(1) 时间，整棵树的重构耗时就稳稳落在了 O(n)。

## 手算推演示例

我们用一组全新的遍历序列来手算一遍：前序数组 preorder = [5, 2, 1, 4, 8, 7]，中序数组 inorder = [1, 2, 4, 5, 7, 8]。我们先用哈希表记好中序下标映射：1->0, 2->1, 4->2, 5->3, 7->4, 8->5。

第一层区间是前序 [0, 5] 与中序 [0, 5]。前序开头是 5，所以我们创建根节点 5。查表得知 5 在中序里的下标是 3，由此算出左子树节点数 leftSize = 3 - 0 = 3。于是左子树对应前序 [1, 3]（即 [2, 1, 4]）与中序 [0, 2]（即 [1, 2, 4]）；右子树对应前序 [4, 5]（即 [8, 7]）与中序 [4, 5]（即 [7, 8]）。

递归进入左子树：前序开头是 2，查表得中序下标 1，leftSize = 1 - 0 = 1。于是节点 2 的左孩子拿前序 [2, 2] 和中序 [0, 0]，直接建出叶子节点 1；右孩子拿前序 [3, 3] 和中序 [2, 2]，直接建出叶子节点 4。

再递归进入右子树：前序开头是 8，查表得中序下标 5，leftSize = 5 - 4 = 1。节点 8 的左孩子拿前序 [5, 5] 和中序 [4, 4]，建出叶子节点 7；右孩子中序区间变成 [6, 5]，直接返回空。整棵树还原完成，根节点 5 的左孩子是 2（下挂 1 和 4），右孩子是 8（下挂左孩子 7）。

**复杂度分析**: `O(n)` / `O(n)` — 构建中序索引哈希表耗时 O(n)，之后递归函数对每个节点恰好调用一次且内部只做常数级查表和建节点操作，总时间复杂度为 O(n)。哈希表需要 O(n) 空间，递归栈最多占用 O(h) 空间，总体空间复杂度为 O(n)。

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

**Q: 为什么前序遍历和后序遍历不能唯一还原出一棵普通二叉树？**

当某个节点只有一个孩子时，前序和后序都只知道那个孩子在根节点下面，却无法分辨它究竟是左孩子还是右孩子。中序遍历之所以不可替代，正是因为它把根节点夹在左右子树中间，明确区分了左右边界。

**Q: 如果树里存在重复的节点值，这套算法还能直接工作吗？**

不能。如果存在重复数值，哈希表在记录中序位置时就会发生覆盖，我们也无法确认中序序列里哪一个同值元素才是当前前序首元素对应的根节点，这也是题目特意约定节点值互不相同的原因。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
