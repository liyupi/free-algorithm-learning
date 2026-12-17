# #108 Convert Sorted Array to Binary Search Tree (将有序数组转换为二叉搜索树)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)

Convert a sorted array into a height-balanced BST via divide-and-conquer recursion by always choosing the midpoint of the current index range as root, running in O(n) time and O(log n) stack space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(log n)` |

## Original Summary

Given an integer array sorted in strictly ascending order, build a height-balanced binary search tree containing all its values so that no node's left and right subtrees differ in height by more than one.

If you naively pick the first element of a sorted array as the root and insert the rest to the right, you get a valid binary search tree that collapses into a skewed linked list. To guarantee height balance, every node needs roughly the same number of descendants on its left and right.

Because the array is already sorted in strictly ascending order, the middle element splits the remaining numbers perfectly. Everything to the left of the midpoint is strictly smaller and forms the left subtree, while everything to the right is strictly larger and forms the right subtree. Recursively picking the midpoint of each half keeps subtree sizes within one node of each other at every level, guaranteeing a height-balanced BST.

A common pitfall is slicing the array on every recursive call, which needlessly copies elements and degrades time and space. Instead, pass index boundaries `left` and `right` into a helper function. Whenever `left > right`, the range is empty and we immediately return `null`.

For even-length ranges, either of the two center elements produces a valid height-balanced tree. Computing `mid = left + (right - left) / 2` picks the left-center consistently while preventing integer overflow in fixed-width integer languages.

## Fresh Dry-Run Example

Let us trace `nums = [-8, -2, 1, 5, 12]`.

Starting with range `[0, 4]`, `mid = 2`, so we create root `1`. Its left subtree uses `[0, 1]` and its right subtree uses `[3, 4]`.

For `[0, 1]`, `mid = 0` creates node `-8` as the left child of `1`. Its left range `[0, -1]` returns `null`, while its right range `[1, 1]` creates node `-2` as the right child of `-8`.

Returning to root `1`, the right range `[3, 4]` has `mid = 3`, creating node `5` as the right child of `1`. Its left range `[3, 2]` returns `null`, and its right range `[4, 4]` attaches `12` as the right child of `5`. Every node is balanced and an inorder traversal recovers `[-8, -2, 1, 5, 12]`.

**Complexity**: `O(n)` / `O(log n)` — Each array element is instantiated into a tree node exactly once, taking O(n) time. Halving the range at each step caps the recursion stack depth at O(log n), excluding the output tree itself.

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

## Interview Follow-Ups & FAQ

**Q: Why are both the left-middle and right-middle choices valid for even-length ranges?**

Height-balanced BSTs are not unique. Picking either center keeps the left and right element counts within 1 of each other, so both choices yield a valid height-balanced BST.

**Q: What if the sorted input is a singly linked list instead of an array?**

Because linked lists lack random access, you can first count the length and then simulate an inorder traversal that advances the list head pointer as it builds left, root, and right in O(n) total time.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
