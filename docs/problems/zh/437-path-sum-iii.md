# #437 路径总和 III (Path Sum III)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/path-sum-iii/](https://leetcode.cn/problems/path-sum-iii/)

路径总和 III（LC 437）把前缀和哈希表和深度优先遍历回溯结合在一起，在单次遍历中统计祖先路径上满足 currSum - targetSum 的前缀次数，将 O(n²) 暴力降到 O(n) 时间与空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(n)` |

## 题目核心要求

给你一棵二叉树和一个目标和 targetSum，请你数出树里有多少条「只能从父节点一路向下走到子节点」的路径，路径上所有节点的值加起来恰好等于 targetSum。路径可以从任意节点出发，也能在任意节点结束。

因为路径既不用从根节点出发，也不用非得走到叶子节点结束，很多人第一反应就是写双重递归暴力硬算。外层递归把树里每个节点轮流当起点，内层递归再从这个起点一路往下累加判断。

这种办法虽然好想，但越靠近底层的节点会被上面所有祖先反复算一遍，万一树退化成一条长链，时间复杂度就会掉到 $O(n^2)$。

想把速度压回 $O(n)$，我们可以把数组题里的老搭档「前缀和 + 哈希表」搬到树上来用！

想象鱼皮记了一整年的零花钱流水账，账本每一天记的不是当天花了多少，而是「从年初到今天一共花了多少」（这就是前缀和）。想知道中间某连续几天是不是正好花了 `50` 块，你根本不用把每段区间重新加一遍，只要看今天累计额减去 `50` 之后，那个数字以前在账本里出现过几次就行了。

把树上「从根节点一直走到当前节点」的这条直路当成一本流水账，思路一模一样！假设从根加到当前节点的累计和是 `currSum`，只要这条路上之前有某个祖先的前缀和恰好等于 `currSum - targetSum`，那么从那个祖先的下一个节点到当前节点这一段，总和就必然正好等于 `targetSum`。

于是我们在深度优先遍历时维护一张哈希表 `prefixCount`，专门记「当前这条从根出发的路线里，每个前缀和各自出现过几次」。动手前记得先把 `0 -> 1` 放进表里，用来兜底「路径刚好直接从根节点出发」的情况。

每走进一个新节点，我们先把 `currSum` 加上当前节点值，接着查表看看 `currSum - targetSum` 出现过多少次并累加进答案。查完之后，再把当前的 `currSum` 计数加 `1`，然后分别递归进入左子树和右子树。

**整道题最要命的细节，就是离开当前节点前必须做回溯，把 `currSum` 在哈希表里的计数减 `1`。**

为什么这一步绝对不能省呢？因为题目规定路径只能严格向下走，不能从左子树拐个弯跑到右子树。如果不撤掉左子树留下的账本记录，等我们逛到右子树时，就会把左分支的前缀和错认成右分支的祖先，多算出一堆不存在的跨分支路径！

顺手提一句，节点值一路累加在 Java 和 C++ 里有可能撑爆 32 位整数上限，所以存前缀和的变量记得开成 64 位长整型。

## 手算推演示例

我们拿一棵带负数的紧凑二叉树来手算，根节点是 `3`，左孩子是 `2`（`2` 有左孩子 `1` 和右孩子 `3`），右孩子是 `-2`（`-2` 有右孩子 `4`），目标和 `targetSum` 设为 `5`。

开始时哈希表里只有 `0 -> 1`。进入根节点 `3` 后，`currSum` 变成 `3`，查 `3 - 5 = -2` 命中 `0` 次，随后把 `3` 记入表，表里现在有 `0 -> 1`、`3 -> 1`。

接着进入左孩子 `2`，`currSum` 变成 `5`，查 `5 - 5 = 0` 命中 `1` 次，说明路径 `3 -> 2` 找到啦！把 `5` 记入表后，表里现在有 `0 -> 1`、`3 -> 1`、`5 -> 1`。

往下走 `2` 的左孩子 `1` 时，`currSum = 6`，查 `6 - 5 = 1` 没命中，离开 `1` 时撤销 `6`。再走 `2` 的右孩子 `3` 时，`currSum = 8`，查 `8 - 5 = 3` 命中 `1` 次，说明路径 `2 -> 3` 找到啦！离开 `3` 撤销 `8`，离开 `2` 撤销 `5`，哈希表干干净净退回到 `0 -> 1`、`3 -> 1`。

最后从根节点 `3` 走进右孩子 `-2`，`currSum` 变成 `1`，查 `1 - 5 = -4` 没命中，把 `1` 记入表。再走到它的右孩子 `4`，`currSum` 变成 `5`，查 `5 - 5 = 0` 命中 `1` 次，说明路径 `3 -> -2 -> 4` 也命中了！

全部遍历结束，一共找出 `3` 条合法路径，左子树里曾经出现的 `5` 和 `8` 一点儿也没串到右子树里。

**复杂度分析**: `O(n)` / `O(n)` — 每个节点只会进入一次、离开一次，进出时操作哈希表都是均摊 O(1) 耗时，因此总时间复杂度是 O(n)。递归调用栈深度和哈希表里同时保存的前缀和个数都不会超过树高 h，树退化成链表时最坏是 O(n)。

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

**Q: 为什么一开始必须在哈希表里塞进 `0 -> 1`，而且一定要先查表再写入当前 `currSum`？**

提前放进 `0 -> 1`，是为了让从根节点直接出发就凑够目标和的路径能靠 `currSum - targetSum = 0` 顺利命中。必须先查表再更新当前 `currSum`，则是为了防着 `targetSum` 等于 0 时，节点把自己刚写进去的前缀和匹配成一条 0 个节点的空路径。

**Q: 树里如果有负数节点，让路径和忽高忽低，前缀和哈希表还能算准吗？**

完全能算准，这正是前缀和哈希表比滑动窗口厉害的地方。因为表里记的是每种前缀和具体出现过几次，就算中途冒出负数让累加和反复回到同一个数字，哈希表照样能把所有合法起点一次全捞出来。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
