# #39 组合总和 (Combination Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/combination-sum/](https://leetcode.cn/problems/combination-sum/)

组合总和（LC 39）采用「先排序、递归仍传当前下标 i 允许无限复用、遇候选数大于剩余值直接 break 剪枝」的回溯策略，在不生成重复顺序组合的前提下高效找出所有和为 target 的方案。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n^(T / M + 1))` | `O(T / M)` |

## 题目核心要求

给你一个由互不相同的正整数组成的数组 candidates 和一个目标正整数 target。你可以从里面随便挑数字，同一个数字能无限次重复选用，请你找出所有数字加起来恰好等于 target 的不重复组合。

你可以把这道题想象成买东西凑整，手里有面额各不相同、数量管够的硬币（比如 `2` 元、`4` 元、`5` 元），想刚好凑出 `6` 元，看看一共有几种不同的凑法。

这里有两个条件拧在一起，特别容易把新手绕懵。一方面，同一面额可以无限次重复拿（比如拿三个 `2` 元凑 `6` 元）；另一方面，题目要的是「组合」不是「排列」，`[2, 4]` 和 `[4, 2]` 只能算同一种方案，绝不能同时塞进结果里。

既然数字还能重复拿，那下一层递归到底该从哪个下标开始循环呢？

**秘诀小到让你不敢信，只要把「子集」模板里的 `backtrack(i + 1)` 轻轻改成 `backtrack(i)`，问题当场就全解决了！**

我们来细品一下这 1 个下标的威力。当你循环到下标 `i` 并挑中了 `candidates[i]`，下一层递归依然从 `i` 开始，意思就是你可以继续无限次拿 `candidates[i]` 自己，也能往后拿下标更大的数字，但**绝不允许再回头去拿下标小于 `i` 的数字**。

正因为绝不回头，挑完 `4` 以后压根儿没机会再回头去挑前面的 `2`，`[4, 2]` 这种顺序颠倒的重复方案从根上就被掐断了！

在这之上，顺手加一步**排序剪枝**能让搜索快出一大截。启动回溯前，我们先按从小到大把 `candidates` 排好序，再在递归里维护还差多少能凑满的剩余值 `remain`。

当 `remain === 0` 时，我们立刻把当前 `path` 拷贝一份存进结果。而在循环里，一旦发现当前的 `candidates[i]` 已经大于 `remain`，由于后面的数字只会更大，它们肯定全都超标了，直接一行 `break` 跳出整层循环，一口气砍掉后面一大片没希望的分支！

## 手算推演示例

我们来跟一遍候选数组 `candidates = [5, 2, 4]`、目标值 `target = 6` 的搜索和剪枝过程。

一开始先把数组从小到大排好序，得到 `[2, 4, 5]`，然后调用 `backtrack(0, 6)`，此时 `path = []`，剩余值 `remain = 6`。

外层循环先挑下标 `0` 的 `2`，`path` 变成 `[2]`，`remain` 降到 `4`，递归调用 `backtrack(0, 4)`。继续从下标 `0` 挑 `2` 得到 `[2, 2]`（`remain = 2`），再挑一次 `2` 得到 `[2, 2, 2]`（`remain = 0`），立刻拷贝记下第 1 个答案 `[2, 2, 2]`！

弹出第三个 `2` 退回 `[2, 2]`（`remain = 2`），循环试下一个数 `4`，发现 `4 > 2`，直接触发 `break` 剪枝跳过 `4` 和 `5`！接着弹出第二个 `2` 退回 `[2]`（`remain = 4`），试下一个数 `4` 刚好够凑，`path` 变成 `[2, 4]`（`remain = 0`），记下第 2 个答案 `[2, 4]`！弹出 `4` 以后看到 `5 > 4`，再次 `break` 剪枝。

退回顶层空路径（`remain = 6`），试挑下标 `1` 的 `4`（`remain = 2`），进 `backtrack(1, 2)` 迎面撞上 `4 > 2` 立刻剪枝退出；试挑下标 `2` 的 `5`（`remain = 1`），进 `backtrack(2, 1)` 撞上 `5 > 1` 也直接退出。最终利落返回 `[[2, 2, 2], [2, 4]]`。

**复杂度分析**: `O(n^(T / M + 1))` / `O(T / M)` — 设 n 为候选数组长度，T 为目标值 target，M 为数组里的最小数字。决策树最大深度不超过 T / M，每层最多 n 个分支，时间复杂度松弛上界为 O(n^(T / M + 1))，加上排序剪枝后实战远快于这个上界。不算输出结果本身，递归栈和路径数组深度最多是 O(T / M)。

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

**Q: 为什么题目特意强调候选数组全都是「正整数」？要是允许有 0 或负数会出什么事？**

如果允许包含 0 且能无限复用，在任何合法解后面随便补一堆 0 就能凑出无穷多个答案，递归永远停不下来；要是包含负数，正负互相抵消同样会造出无限长的路径。全正整数保证了每挑一个数，剩余值 `remain` 都在严格变小，递归一定会有限结束。

**Q: 如果题目不让你列出具体组合，只问「一共有多少种凑法」，该换什么算法？**

只要方案总数不用输出具体路径时，直接换成完全背包动态规划（也就是零钱兑换 II）最香。外层遍历候选硬币，内层从小到大累加 `dp[s] += dp[s - coin]`，时间复杂度一下从指数级降成 O(n * target)！

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
