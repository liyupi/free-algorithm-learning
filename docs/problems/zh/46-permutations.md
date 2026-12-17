# #46 全排列 (Permutations)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/permutations/](https://leetcode.cn/problems/permutations/)

全排列（LC 46）用回溯搜索逐个空位尝试所有未使用的数字，配合共享路径数组 path 和访问标记 used 完成「选择、递归、撤销」闭环，时间复杂度 O(n * n!)，辅助空间 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * n!)` | `O(n)` |

## 题目核心要求

给你一个没有重复数字的整数数组，请你把里面的所有数字按不同先后顺序重新排列，收集并返回全部不重复的排列方案。

全排列是推开回溯算法大门最经典的第一把钥匙。

假如只有 `3` 位同学排队拍合照，你大不了硬写三层嵌套循环，把全部 `6` 种站法全打印出来。可要是人数变成不确定的 `n` 个，你压根儿没法提前写死 `n` 层循环！

回溯干的事其实特别接地气，就是请递归帮我们动态铺开一棵决策树，每走一步严格按「做选择、往下探索、撤销选择」的节奏循环。

想象面前摆着 `n` 个空座位，我们要从左到右逐个安排数字入座。每一层递归专注填好当前这一个空位，从头遍历原数组，挑一个还没坐过的数字放进路径数组 `path`，顺手在布尔数组 `used` 里把它标成 `true`。

填好这个座位之后，我们马上递归去安排下一个空位。等 `path` 的长度终于等于数组总长度 `n` 时，说明所有座位全坐满了，我们赶紧把 `path` **拷贝一份快照**存进结果列表。

为什么非得强调「拷贝一份快照」，不能直接把 `path` 原样塞进结果里呢？因为回溯为了省内存，整棵决策树从头到尾都在反复共用同一个 `path` 数组！

等下层递归一返回，我们马上要执行「撤销选择」来复原现场，把刚才塞进去的最后一个数字从 `path` 末尾弹出，同时把 `used` 里对应的标记改回 `false`，好让循环里的下一个候选数字坐进这个空位继续试。

要是你当初直接把 `path` 的引用存进了结果，等全部回溯退回起点把 `path` 弹空时，结果列表里装的就全变成一堆空数组了！**记住「拷贝快照」和「对称撤销」这两条铁律，后面所有的回溯题你一下就能举一反三。**

## 手算推演示例

我们拿数组 `[4, 7, 9]` 来走一遍决策树的前半段，三个数一共应该产出 `3! = 6` 种排列。

刚开始 `path` 是空的，`used` 是 `[false, false, false]`。第 1 层先挑下标 `0` 的 `4`，`path` 变成 `[4]`，`used` 变成 `[true, false, false]`。

进入第 2 层，跳过已用的 `4`，先挑 `7`，`path` 变成 `[4, 7]`，`used` 变成 `[true, true, false]`。进入第 3 层只剩 `9` 可选，挑进 `9` 后 `path` 变成 `[4, 7, 9]`，长度凑满 `3`，立刻拷贝记下 `[4, 7, 9]`。

接着开始回溯复原现场，第 3 层弹出 `9` 并把 `used[2]` 改回 `false`；退回第 2 层弹出 `7` 并把 `used[1]` 改回 `false`，此时 `path` 回到 `[4]`。

第 2 层循环接着试下一个没用过的数 `9`，`path` 变成 `[4, 9]`；再进第 3 层挑进唯一剩下的 `7`，凑满长度 `3`，拷贝记下 `[4, 9, 7]`。随后一路退回顶层释放 `4`，接着分别以 `7` 和 `9` 打头，对称地收齐 `[7, 4, 9]`、`[7, 9, 4]`、`[9, 4, 7]` 和 `[9, 7, 4]`，全部 `6` 种排列一个不落。

**复杂度分析**: `O(n * n!)` / `O(n)` — 长度为 n 的无重复数组一共有 n! 种排列，每攒齐一条完整排列都要花 O(n) 时间拷贝一份路径数组，所以总时间复杂度是 O(n * n!)。不算结果列表本身占用的内存，递归调用栈、path 数组和 used 数组各自只占 O(n) 辅助空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def permute(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permute(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function backtrack() {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(nums.length).fill(false);

  function backtrack(): void {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, used, path, result);
        return result;
    }

    private void backtrack(
        int[] nums,
        boolean[] used,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> permute(const vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& nums, vector<bool>& used,
                   vector<int>& path, vector<vector<int>>& result) {
        if (path.size() == nums.size()) {
            result.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, result);
            path.pop_back();
            used[i] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func permute(nums []int) [][]int {
	result := [][]int{}
	path := make([]int, 0, len(nums))
	used := make([]bool, len(nums))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(nums) {
			snapshot := make([]int, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
			return
		}
		for i := 0; i < len(nums); i++ {
			if used[i] {
				continue
			}
			used[i] = true
			path = append(path, nums[i])
			backtrack()
			path = path[:len(path)-1]
			used[i] = false
		}
	}

	backtrack()
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么全排列每一层都要从 `i = 0` 重新循环，不能像组合题那样从 `start` 往后选？**

因为排列讲究先后顺序，`[4, 7]` 和 `[7, 4]` 算两种不同答案。先选了 `7` 之后，后面还得回头去选排在前面的 `4`，所以每层都得从下标 `0` 从头扫，靠 `used` 数组防着同一个数在当前路径里被选两次。

**Q: 如果输入数组里有重复数字（比如 `[1, 1, 2]`），这套代码怎么改才能去掉重复排列？**

先把原数组排好序，让相同的数字紧挨在一起。然后在循环里多加一句同层去重判断，碰到 `i > 0 && nums[i] === nums[i - 1] && !used[i - 1]` 时直接跳过，确保相同数字在同一层只按从左到右用一次。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
