# #437 路径总和 III (Path Sum III)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/path-sum-iii/](https://leetcode.cn/problems/path-sum-iii/)

路径总和 III 将前缀和哈希表与深度优先遍历的回溯相结合，在单次遍历中统计每条向下路径满足 currSum - targetSum 的祖先前缀数量，从而把 O(n²) 暴力优化到 O(n) 时间与空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你一棵二叉树和一个目标和 targetSum，请你统计树里有多少条「只能从父节点一直向下走到子节点」的路径，其经过的所有节点数值之和恰好等于 targetSum。路径可以从任意节点出发，也可以在任意节点结束。

因为路径不需要从根节点出发，也不必在叶子节点结束，所以很多人的第一反应是用双重递归来暴力统计：外层递归遍历树里的每一个节点作为起点，内层递归再从这个起点一路往下累加路径和。这种写法思路很直观，但每个节点会被所有祖先反复计算一遍，当树退化成一条长链时，时间复杂度就会滑落到 O(n²)。

想要把时间复杂度降到 O(n)，我们可以把数组题里的老朋友「前缀和加哈希表」搬到树上来！你把从根节点走到当前节点的这条直路想象成一维数组：假设从根节点一直加到当前节点的前缀和是 currSum，如果在这条路上曾经出现过某个祖先节点，它的前缀和恰好等于 `currSum - targetSum`，那么从那个祖先节点的下一个节点一直走到当前节点，这一段路径的元素之和就必然严格等于 targetSum！

顺着这个洞察，我们在深度优先遍历时只需要维护一张哈希表 prefixCount，用来记录「当前这条从根出发的路线里，每一种前缀和各自出现过几次」。进入函数前，我们先把键值对 `0 -> 1` 放进表里，用来表示「一条路径恰好直接从根节点开始」的情形。每走到一个新节点，我们先把当前前缀和加上节点值，查表看看 `currSum - targetSum` 出现过多少次，直接累加到答案里；接着把当前的 `currSum` 计数加 1，再分别递归进入左子树和右子树。

这里藏着整道题最核心的细节，那就是**离开当前节点时一定要做回溯**，把 `currSum` 在哈希表里的计数减 1。为什么这一步绝对不能漏？因为题目规定路径只能严格向下走，绝不能从左子树拐个弯跳到右子树。如果不清理掉左子树留下的前缀和记录，等我们遍历右子树时，就会把左分支里出现过的前缀和错误地算成右分支的祖先，导致多算出根本不存在的跨分支路径。另外，节点数值叠加后在 Java 和 C++ 里可能超过 32 位整型上限，因此前缀和变量务必要使用 64 位长整型。

## 手算推演示例

我们用一棵包含负数的紧凑二叉树来演练：根节点是 3，左孩子是 2（2 有左孩子 1 和右孩子 3），右孩子是 -2（-2 有右孩子 4），目标值 targetSum 设为 5。

开始时哈希表是 {0: 1}。我们进入根节点 3，currSum 变成 3，查找 3 - 5 = -2 不在表里，命中 0 次；把 3 记入表，现在是 {0: 1, 3: 1}。

接着进入左孩子 2，currSum 变成 5，查找 5 - 5 = 0，表里恰好有 1 次，说明路径 [3 -> 2] 命中！把 5 记入表，变成 {0: 1, 3: 1, 5: 1}。随后探索 2 的左孩子 1，currSum 为 6，查找 6 - 5 = 1 未命中，离开 1 时撤销 6。接着探索 2 的右孩子 3，currSum 为 8，查找 8 - 5 = 3，表里正好有 1 次，说明路径 [2 -> 3] 命中！离开 3 撤销 8，离开 2 撤销 5，哈希表干干净净地退回到 {0: 1, 3: 1}。

最后我们从根节点 3 进入右孩子 -2，currSum 变成 1，查找 1 - 5 = -4 未命中，把 1 记入表。再进入右孩子 4，currSum 变成 5，查找 5 - 5 = 0 命中 1 次，说明路径 [3 -> -2 -> 4] 命中！最终一共找到 3 条合法路径，并且左子树里曾经出现的 5 和 8 完全没有干扰右子树。

**复杂度分析**: `O(n)` / `O(n)` — 每个节点只会进入一次、离开一次，进出时哈希表的查询与更新都是均摊 O(1) 操作，所以总时间复杂度是 O(n)。递归栈深度和哈希表里同时保存的前缀和数量都不会超过树的高度 h，最坏退化为链条时为 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么一开始必须在哈希表里放入 `0 -> 1`，而且要先查询再把当前前缀和放进表里？**

预先放入 0 对应 1，是为了让整条从根节点出发恰好等于目标和的路径能通过 currSum - targetSum = 0 匹配成功。而必须先查询再更新当前前缀和，是为了防止 targetSum 等于 0 时，把当前节点自己刚写入的前缀和匹配成一条包含零个节点的空路径。

**Q: 如果树里有负数节点导致某段路径和先超标又降回来，这种方法还能准确统计吗？**

完全没问题，这正是前缀和哈希表比滑动窗口强的地方。因为我们记录的是每一处前缀和出现的次数，哪怕路径中途出现负数让前缀和反复回到同一个值，哈希表也能把所有合法的起点一网打尽。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
