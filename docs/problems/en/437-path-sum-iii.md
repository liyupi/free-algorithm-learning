# #437 Path Sum III (路径总和 III)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/path-sum-iii/](https://leetcode.com/problems/path-sum-iii/)

Path Sum III combines DFS backtracking with a prefix-sum frequency map to count valid downward segments matching currSum - targetSum in a single O(n) pass using O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## Original Summary

Given a binary tree and a target integer targetSum, count how many downward-only paths (from any ancestor node to any descendant node, including single-node paths) have node values summing to targetSum.

Because valid paths can begin and end anywhere as long as they travel strictly downward, the brute-force approach starts a fresh DFS from every node to test all downward sums. On a skewed tree, that re-sums the same branches repeatedly and runs in $O(n^2)$ time.

The key to reaching $O(n)$ is lifting the classic "Prefix Sum + Hash Map" trick from 1D arrays onto root-to-node paths in a tree. Think of the current path from the root down to `node` as an array. If the running sum from the root to `node` is `currSum`, then any ancestor along this same path whose prefix sum equals `currSum - targetSum` defines a valid downward segment ending at `node` with sum exactly `targetSum`.

As we DFS down the tree, we maintain a frequency map `prefixCount` tracking how many times each prefix sum appears on the **active** root-to-current path. Seed the map with `{0: 1}` so paths starting directly at the root are counted automatically. At each node, update `currSum += node.val`, add `prefixCount[currSum - targetSum]` to our total, increment `prefixCount[currSum]`, and recurse on both children.

The one non-negotiable step is **backtracking on exit**: decrement `prefixCount[currSum]` right before returning from `node`. Without undoing that count, prefix sums from the left subtree would bleed into the right subtree and fabricate illegal cross-branch paths. Also store `currSum` as a 64-bit integer in Java, C++, and Go because large node values can overflow 32-bit signed ints.

## Fresh Dry-Run Example

Let us trace root `3`, left child `2` (with children `1` and `3`), right child `-2` (with right child `4`), and `targetSum = 5`.

Start with `prefixCount = {0: 1}`. At root `3`, `currSum = 3`; looking up `3 - 5 = -2` yields `0`. Map becomes `{0: 1, 3: 1}`.

Move to left child `2`: `currSum = 5`. Looking up `5 - 5 = 0` finds `1` match (path `3 -> 2`). Map becomes `{0: 1, 3: 1, 5: 1}`. Child `1` gives `currSum = 6` (0 matches) and backtracks. Child `3` gives `currSum = 8`; looking up `8 - 5 = 3` finds `1` match (path `2 -> 3`) and backtracks. Leaving node `2` decrements `5`, restoring the map cleanly to `{0: 1, 3: 1}`.

Now enter right child `-2`: `currSum = 1` (0 matches), map becomes `{0: 1, 3: 1, 1: 1}`. Enter right child `4`: `currSum = 5`; looking up `5 - 5 = 0` finds `1` match (path `3 -> -2 -> 4`). Total valid paths = `3`, with zero cross-branch leakage.

**Complexity**: `O(n)` / `O(n)` — Each node is visited once with O(1) amortized hash map lookups and updates, giving O(n) time. Both the recursion stack and active prefix entries are bounded by tree height h, which is O(n) in the worst case.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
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


def path_sum(root: Optional[TreeNode], target_sum: int) -> int:
    prefix_count: dict[int, int] = defaultdict(int)
    prefix_count[0] = 1

    def dfs(node: Optional[TreeNode], curr_sum: int) -> int:
        if not node:
            return 0
        curr_sum += node.val
        count = prefix_count[curr_sum - target_sum]

        prefix_count[curr_sum] += 1
        count += dfs(node.left, curr_sum)
        count += dfs(node.right, curr_sum)
        prefix_count[curr_sum] -= 1
        return count

    return dfs(root, 0)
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

function pathSum(root, targetSum) {
  const prefixCount = new Map();
  prefixCount.set(0, 1);

  function dfs(node, currSum) {
    if (!node) return 0;
    currSum += node.val;
    let count = prefixCount.get(currSum - targetSum) || 0;

    prefixCount.set(currSum, (prefixCount.get(currSum) || 0) + 1);
    count += dfs(node.left, currSum);
    count += dfs(node.right, currSum);
    prefixCount.set(currSum, prefixCount.get(currSum) - 1);
    return count;
  }

  return dfs(root, 0);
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

function pathSum(root: TreeNode | null, targetSum: number): number {
  const prefixCount = new Map<number, number>([[0, 1]]);

  function dfs(node: TreeNode | null, currSum: number): number {
    if (!node) return 0;
    currSum += node.val;
    let count = prefixCount.get(currSum - targetSum) ?? 0;

    prefixCount.set(currSum, (prefixCount.get(currSum) ?? 0) + 1);
    count += dfs(node.left, currSum);
    count += dfs(node.right, currSum);
    prefixCount.set(currSum, prefixCount.get(currSum)! - 1);
    return count;
  }

  return dfs(root, 0);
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

    public int pathSum(TreeNode root, int targetSum) {
        Map<Long, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0L, 1);
        return dfs(root, 0L, targetSum, prefixCount);
    }

    private int dfs(TreeNode node, long currSum, int targetSum, Map<Long, Integer> prefixCount) {
        if (node == null) return 0;
        currSum += node.val;
        int count = prefixCount.getOrDefault(currSum - targetSum, 0);

        prefixCount.put(currSum, prefixCount.getOrDefault(currSum, 0) + 1);
        count += dfs(node.left, currSum, targetSum, prefixCount);
        count += dfs(node.right, currSum, targetSum, prefixCount);
        prefixCount.put(currSum, prefixCount.get(currSum) - 1);
        return count;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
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
    int pathSum(TreeNode* root, int targetSum) {
        unordered_map<long long, int> prefixCount;
        prefixCount[0] = 1;
        return dfs(root, 0LL, targetSum, prefixCount);
    }

private:
    int dfs(TreeNode* node, long long currSum, int targetSum,
            unordered_map<long long, int>& prefixCount) {
        if (!node) return 0;
        currSum += node->val;
        int count = 0;
        auto it = prefixCount.find(currSum - targetSum);
        if (it != prefixCount.end()) {
            count += it->second;
        }

        prefixCount[currSum]++;
        count += dfs(node->left, currSum, targetSum, prefixCount);
        count += dfs(node->right, currSum, targetSum, prefixCount);
        prefixCount[currSum]--;
        return count;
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

func pathSum(root *TreeNode, targetSum int) int {
	prefixCount := map[int64]int{0: 1}
	target := int64(targetSum)

	var dfs func(node *TreeNode, currSum int64) int
	dfs = func(node *TreeNode, currSum int64) int {
		if node == nil {
			return 0
		}
		currSum += int64(node.Val)
		count := prefixCount[currSum-target]

		prefixCount[currSum]++
		count += dfs(node.Left, currSum)
		count += dfs(node.Right, currSum)
		prefixCount[currSum]--
		return count
	}

	return dfs(root, 0)
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must we initialize `{0: 1}` and query the map BEFORE inserting `currSum`?**

Seeding `{0: 1}` matches paths starting directly at the root when `currSum === targetSum`. Querying before incrementing `prefixCount[currSum]` prevents counting an empty zero-node path whenever `targetSum === 0`.

**Q: Does prefix-sum counting still handle negative values that fluctuate above and below the target?**

Yes, completely! Unlike sliding windows that require non-negative values, storing prefix sum frequencies handles arbitrary positive, negative, and zero values seamlessly.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
