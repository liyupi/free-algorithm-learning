# #46 全排列 (Permutations)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/permutations/](https://leetcode.cn/problems/permutations/)

全排列通过回溯搜索逐位尝试所有尚未使用的元素，利用路径数组与布尔访问表完成「做出选择—递归—撤销选择」的对称闭环，时间复杂度为 O(n * n!)，辅助空间为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * n!)` | `O(n)` |

## 题目核心要求

给你一个不包含重复数字的整数数组，请你把数组里的所有元素按照不同的先后顺序全部重新排一遍，收集并返回所有可能的不重复排列方案。

全排列是打开回溯算法大门最经典的第一把钥匙。如果数组长度固定只有 3 个数，你也许能硬写三层嵌套循环来凑出全部 6 种顺序；但当数组长度变成动态的 n 时，你根本没法提前写死 n 层循环。回溯的本质，就是用递归帮我们动态展开一棵「做选择—探索—撤销选择」的决策树。

想象面前摆着 n 个空位，我们要从左到右逐个填数字。每一次递归调用负责填好当前这个空位：我们从头遍历原数组，挑出一个还没用过的数字放进当前路径 `path` 里，并在布尔数组 `used` 中把它的状态标为「已使用」。填好这个空位之后，我们马上递归去填下一个空位。等路径 `path` 的长度终于等于数组总长度 `n` 时，说明所有空位都已经填满，我们赶紧把 `path` **拷贝一份快照**存进最终结果列表里。

为什么我特意强调要「拷贝一份快照」，而不能直接把 `path` 引用塞进结果里？因为回溯算法为了省内存，整棵决策树自始至终都在复用同一个 `path` 数组！等下一次递归返回以后，我们紧接着就要执行最关键的「撤销选择」步骤：把刚才放进去的最后一个数字从 `path` 末尾弹出，同时把 `used` 数组里对应的标记改回 `false`，好让循环里的下一个候选数字坐进这个空位继续尝试。如果你当初直接存了引用，最后结果列表里装的就全都会变成空数组。记住「拷贝快照」和「对称撤销」这两条铁律，后面所有的回溯题都会变得有章可循。

## 手算推演示例

我们用数组 [4, 7, 9] 来追踪决策树的前半段分支，一共应该产出 3! = 6 种排列。

初始时路径 path 为空，used 为 [false, false, false]。第一层先选下标 0 的 4，path 变成 [4]，used 变成 [true, false, false]。

进入第二层，跳过已用的 4，先选 7，path 变成 [4, 7]，used 变成 [true, true, false]。进入第三层，只剩 9 未用，选入 9 后 path 变成 [4, 7, 9]，长度达到 3，拷贝记录 [4, 7, 9]。

开始回溯：第三层弹出 9 并释放 used[2]；回到第二层弹出 7 并释放 used[1]，此时 path 回到 [4]，循环继续尝试下一个未用元素 9！选入 9 后 path 变成 [4, 9]，进入第三层选入唯一剩余的 7，长度达到 3，拷贝记录 [4, 9, 7]。随后一路回溯到最顶层释放 4，紧接着分别以 7 和 9 开头，同样对称地收集到 [7, 4, 9]、[7, 9, 4]、[9, 4, 7] 和 [9, 7, 4]，全部 6 种排列一个不落。

**复杂度分析**: `O(n * n!)` / `O(n)` — 长度为 n 的无重复数组一共有 n! 个排列，每生成一条完整排列都需要 O(n) 时间复制路径数组，因此总时间复杂度为 O(n * n!)。不算存放输出结果的内存，递归调用栈、path 数组和 used 数组各自只占用 O(n) 的辅助空间。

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

**Q: 为什么全排列每一层都要从 `i = 0` 开始循环，而不是像组合题那样从 `start` 开始？**

因为排列强调先后顺序，[4, 7] 和 [7, 4] 是两种不同的答案。选完 7 之后，我们依然需要回头再去选排在前面的 4，所以每次都必须从下标 0 重新遍历，并靠 used 数组防止同一个元素在当前路径里被选两次。

**Q: 如果输入数组里包含重复数字（例如 `[1, 1, 2]`），这套模板需要怎么改才能去除重复排列？**

先对原数组排序，让相同数字紧挨在一起。然后在循环里多加一条同一层剪枝条件：当 `i > 0 && nums[i] === nums[i - 1] && !used[i - 1]` 时直接跳过，确保值相同的元素在同一层只按从左到右的顺序使用一次。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
