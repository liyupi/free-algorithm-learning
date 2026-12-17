# #105 Construct Binary Tree from Preorder and Inorder Traversal (从前序与中序遍历序列构造二叉树)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

Reconstruct a binary tree from preorder and inorder arrays by taking the preorder head as root, looking up its inorder split index via a hash map in O(1) to compute left subtree size, and recursing in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## Original Summary

Given two integer arrays with unique values representing the preorder and inorder traversals of the same binary tree, reconstruct and return the original binary tree.

Preorder alone tells you the root but not where the left subtree ends; inorder alone separates left from right once you know the root. Put them together and every single subtree boundary locks into place uniquely.

Because preorder always visits `[root, ...left, ...right]`, the very first element of the current preorder slice is guaranteed to be the root. Since all node values are distinct, locating that root value inside the inorder slice `[...left, root, ...right]` immediately tells us how many nodes belong to the left subtree: `leftSize = inRoot - inLeft`.

That exact count lets us split the preorder slice cleanly as well: the next `leftSize` elements after the root form the left subtree's preorder range, and everything remaining forms the right subtree's preorder range. Passing index boundaries instead of copying subarrays keeps memory tight while recursion builds both subtrees down to empty ranges.

One optimization makes the difference between $O(n^2)$ and $O(n)$: instead of scanning the inorder array on every recursive call to locate the root, pre-populate a hash map from value to inorder index before starting recursion so every split lookup runs in $O(1)$ time.

## Fresh Dry-Run Example

Let us trace `preorder = [5, 2, 1, 4, 8, 7]` and `inorder = [1, 2, 4, 5, 7, 8]` with index map `{1:0, 2:1, 4:2, 5:3, 7:4, 8:5}`.

At ranges `pre[0..5]` and `in[0..5]`, the first preorder value `5` becomes the root. Its inorder index is `3`, so `leftSize = 3 - 0 = 3`. The left call receives `pre[1..3]` (`[2,1,4]`) and `in[0..2]` (`[1,2,4]`); the right call receives `pre[4..5]` (`[8,7]`) and `in[4..5]` (`[7,8]`).

In the left call, root is `2` at inorder index `1` (`leftSize = 1`), spawning leaf `1` on its left and leaf `4` on its right.

In the right call, root is `8` at inorder index `5` (`leftSize = 1`), spawning leaf `7` on its left and an empty right range `[6..5]` returning `null`. The reconstructed tree matches both traversals exactly.

**Complexity**: `O(n)` / `O(n)` — Building the inorder index map takes O(n), and each of the n nodes is constructed once with O(1) work, totaling O(n) time. The hash map occupies O(n) space alongside O(h) call stack space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Why cannot preorder and postorder traversals uniquely determine an arbitrary binary tree?**

Whenever a node has only one child, neither preorder nor postorder reveals whether that single child is a left child or a right child. Inorder resolves that ambiguity by placing the root strictly between its left and right subtrees.

**Q: Does this algorithm still work if the tree contains duplicate node values?**

No. Duplicate values collide in the inorder lookup table and make the split point ambiguous, which is why the problem guarantees all node values are distinct.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
