# #39 组合总和 (Combination Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/combination-sum/](https://leetcode.cn/problems/combination-sum/)

组合总和通过「先排序、递归仍传当前下标 i 允许复用、遇候选数大于剩余值立即剪枝 break」的回溯策略，在不产生重复顺序组合的前提下高效找出所有和为 target 的方案。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n^(T / M + 1))` | `O(T / M)` |

## 题目核心要求

给你一个由互不相同的正整数组成的候选数组 candidates 和一个目标正整数 target。你可以从候选数组里任意挑选数字，同一个数字可以无限制地重复选用，请你找出所有数字之和恰好等于 target 的不重复组合。

这道题把组合搜索里的两个条件巧妙地拧在了一起：一方面，同一个数字可以反复拿来用（比如拿三个 2 凑成 6）；另一方面，答案要求的是「组合」而不是「排列」，所以 `[2, 4]` 和 `[4, 2]` 只能算一种方案，绝不能同时出现在结果里。

初学回溯的人很容易在「允许重复用」和「不许出重复组合」之间纠结：既然数字还能重复拿，那下一层递归到底从哪里开始循环？其实秘诀就藏在递归参数 `start` 里，只需把子集题里的 `backtrack(i + 1)` 轻轻改成 `backtrack(i)` 就全部解决了！

我们来细细品味这一个下标之差的威力。当你正在循环下标 `i` 并选中了 `candidates[i]` 时，下一层递归依然从 `i` 开始，这意味着你可以继续无限次重复选用 `candidates[i]` 自己，也可以往后挑选下标更大的数字，但是**绝对不允许再回头去选下标小于 `i` 的数字**。正因为不允许回头，选完 4 之后永远不会再去选排在前面的 2，`[4, 2]` 这类颠倒顺序的重复方案从根源上就被彻底杜绝了。

在此基础上，我们还可以加一步极其实用的**排序剪枝**优化。在启动回溯之前，我们先把 `candidates` 按从小到大排个序。随后在递归函数里维护还差多少能凑满的剩余值 `remain`：当 `remain === 0` 时立刻拷贝当前路径存入结果；在循环遍历候选数字时，一旦发现当前的 `candidates[i]` 已经大于 `remain`，由于后面的数字只会更大，它们全都不可能凑出合法解，我们可以直接 `break` 跳出整层循环，一口气砍掉一大片无效分支。

## 手算推演示例

我们来跟踪候选数组 candidates = [5, 2, 4]、目标值 target = 6 的搜索与剪枝过程。

首先我们对数组排序，得到 [2, 4, 5]。然后启动 backtrack(0, 6)，此时路径 path 为 []，剩余目标 remain 为 6。

外层循环先选下标 0 的 2，path 变成 [2]，remain 变成 4，递归调用 backtrack(0, 4)。在里面继续从下标 0 选 2，path 变成 [2, 2]，remain 变成 2，调用 backtrack(0, 2)。再选一次 2，path 变成 [2, 2, 2]，remain 恰好降为 0，立刻拷贝记录第一个答案 [2, 2, 2]！

弹出第三个 2 退回到 [2, 2]（remain = 2），循环尝试下一个数 4，发现 4 > 2，直接触发 break 剪枝跳过 4 和 5！接着弹出第二个 2 退回到 [2]（remain = 4），循环尝试下一个数 4，4 不超过 4，选入后 path 变成 [2, 4]，remain 降为 0，拷贝记录第二个答案 [2, 4]！弹出 4 之后，循环看到下一个数 5 > 4，再次触发 break 剪枝！

回到最顶层空路径（remain = 6），尝试选下标 1 的 4（remain = 2），进入 backtrack(1, 2) 立刻发现 4 > 2 直接剪枝退出；尝试选下标 2 的 5（remain = 1），进入 backtrack(2, 1) 立刻发现 5 > 1 直接剪枝退出。最终高效返回 [[2, 2, 2], [2, 4]]。

**复杂度分析**: `O(n^(T / M + 1))` / `O(T / M)` — 设 n 为候选数组长度，T 为目标值 target，M 为候选数组里的最小元素。决策树最大深度不超过 T / M，每层最多有 n 个分支，因此时间复杂度上界为 O(n^(T/M + 1))，实际加上排序剪枝后远小于该松弛上界。不计输出答案本身，递归调用栈和路径数组深度最多为 O(T / M)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    sorted_nums = sorted(candidates)
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            result.append(path[:])
            return
        for i in range(start, len(sorted_nums)):
            if sorted_nums[i] > remain:
                break
            path.append(sorted_nums[i])
            backtrack(i, remain - sorted_nums[i])
            path.pop()

    backtrack(0, target)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combinationSum(candidates, target) {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];

  function backtrack(start, remain) {
    if (remain === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      path.push(sorted[i]);
      backtrack(i, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function combinationSum(candidates: number[], target: number): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remain: number): void {
    if (remain === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      path.push(sorted[i]);
      backtrack(i, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        int[] sorted = candidates.clone();
        Arrays.sort(sorted);
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, target, path, result);
        return result;
    }

    private void backtrack(
        int[] sorted,
        int start,
        int remain,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < sorted.length; i++) {
            if (sorted[i] > remain) break;
            path.add(sorted[i]);
            backtrack(sorted, i, remain - sorted[i], path, result);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> combinationSum(vector<int> candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        backtrack(candidates, 0, target, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& sorted, size_t start, int remain,
                   vector<int>& path, vector<vector<int>>& result) {
        if (remain == 0) {
            result.push_back(path);
            return;
        }
        for (size_t i = start; i < sorted.size(); ++i) {
            if (sorted[i] > remain) break;
            path.push_back(sorted[i]);
            backtrack(sorted, i, remain - sorted[i], path, result);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "sort"

func combinationSum(candidates []int, target int) [][]int {
	sorted := append([]int(nil), candidates...)
	sort.Ints(sorted)

	result := [][]int{}
	path := []int{}

	var backtrack func(start, remain int)
	backtrack = func(start, remain int) {
		if remain == 0 {
			snapshot := make([]int, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
			return
		}
		for i := start; i < len(sorted); i++ {
			if sorted[i] > remain {
				break
			}
			path = append(path, sorted[i])
			backtrack(i, remain-sorted[i])
			path = path[:len(path)-1]
		}
	}

	backtrack(0, target)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么题目强调候选数组里都是「正整数」？如果允许包含 0 或负数会怎样？**

如果允许包含 0，且同一个数可以无限次重复选，那么在任何合法解里加上任意多个 0 都会产出无穷无尽的组合，递归永远不会终止；如果包含负数，正负相互抵消同样可能制造无限长的合法路径。正整数保证了每次选取都会让剩余值严格减小，从而确保递归有限终止。

**Q: 如果题目问的不是「列出所有组合」，而是只问「一共有多少种组合方案」，该改用什么算法？**

如果只需要方案总数而不需要输出具体路径，就可以直接升级成完全背包动态规划（零钱兑换 II）：外层遍历候选硬币，内层从小到大累加 `dp[s] += dp[s - coin]`，把指数级的回溯彻底降成 O(n * target) 的多项式时间！

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
