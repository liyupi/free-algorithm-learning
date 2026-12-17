# #78 子集 (Subsets)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/subsets/](https://leetcode.cn/problems/subsets/)

子集问题通过传入递增起始下标 start 的回溯搜索避免重复组合，并在递归树的每个节点入口处收集当前路径快照，以 O(n * 2^n) 时间和 O(n) 辅助栈空间生成全部 2^n 个子集。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 2^n)` | `O(n)` |

## 题目核心要求

给你一个由互不相同的整数组成的数组，请你找出它所有的子集（包括空集和它本身），结果里不能出现元素完全相同的重复子集，输出顺序任意。

拿「子集」和刚刚做完的「全排列」放在一起对比，你会瞬间摸清回溯家族的两大核心套路。在全排列里，元素顺序不同就算两个新答案，所以每次递归都要从下标 0 重新遍历，而且只有等路径装满 n 个数才在叶子节点收集结果。但子集完全不讲究顺序——`[2, 5]` 和 `[5, 2]` 其实是同一个集合，而且长度为 0、1、2 一直到 n 的所有中间状态统统都是合法子集！

顺着这两个区别，改造回溯模板只需要改两处地方。第一，为了防止选出 `[2, 5]` 之后又回头选出重复的 `[5, 2]`，我们给递归函数增加一个起点参数 `start`，规定这一层循环只能从 `start` 开始往右挑数字。每次选定下标 `i` 的元素后，下一层递归传入 `i + 1`，强迫所选元素的下标严格递增，这样每一种元素组合就只会出现唯一一次，连 `used` 数组都省了！

第二，因为空集和每一个半路形成的组合都是有效子集，所以我们不再等到叶子节点才收割答案，而是在每次刚进入递归函数时，就立刻把当前 `path` 拷贝一份放进结果列表里。整棵递归树上的每一个节点（不只是叶子）都恰好对应一个独一无二的子集。

当 `start` 到达数组末尾时，循环自然不会执行，递归会自动触底返回并逐层弹出末尾元素进行回溯。对于长度为 n 的数组，每个元素都有「选中」和「不选」两种命运，整套算法恰好不重不漏地生成全部 $2^n$ 个子集。

## 手算推演示例

我们来跟踪数组 [2, 5, 8]，它应该一共生成 2 的 3 次方也就是 8 个子集。

一开始调用 backtrack(0)，path 是空的，进门立刻记入空集 []。接着循环选入下标 0 的 2，path 变成 [2]，进入 backtrack(1) 立刻记入 [2]。

在 backtrack(1) 里先选下标 1 的 5，path 变成 [2, 5]，进入 backtrack(2) 记入 [2, 5]；接着再选下标 2 的 8，path 变成 [2, 5, 8]，进入 backtrack(3) 记入 [2, 5, 8]。因为 start = 3 已经越界，循环结束并弹出 8，退回 [2, 5]，再弹出 5 退回 [2]。

回到 backtrack(1) 的循环下一轮，选入下标 2 的 8，path 变成 [2, 8]，进入 backtrack(3) 记入 [2, 8]，随后弹出 8 并弹出 2，退回空路径 []。

接下来最外层循环从下标 1 的 5 开始，依次记入 [5] 和 [5, 8]；最后从下标 2 的 8 开始，记入 [8]。全部 8 个子集 [[], [2], [2, 5], [2, 5, 8], [2, 8], [5], [5, 8], [8]] 精准收集完毕。

**复杂度分析**: `O(n * 2^n)` / `O(n)` — 长度为 n 的数组共有 2^n 个子集，把每个子集从共享路径复制到结果列表平均需要 O(n) 时间，因此总时间复杂度为 O(n * 2^n)。如果不计入返回结果占用的内存，递归调用栈和 path 数组的最大长度都不会超过 n，辅助空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def subsets(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subsets(nums) {
  const result = [];
  const path = [];

  function backtrack(start) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(nums, 0, path, result);
        return result;
    }

    private void backtrack(
        int[] nums,
        int start,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1);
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
    vector<vector<int>> subsets(const vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        backtrack(nums, 0, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& nums, size_t start,
                   vector<int>& path, vector<vector<int>>& result) {
        result.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, result);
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

func subsets(nums []int) [][]int {
	result := [][]int{}
	path := make([]int, 0, len(nums))

	var backtrack func(start int)
	backtrack = func(start int) {
		snapshot := make([]int, len(path))
		copy(snapshot, path)
		result = append(result, snapshot)

		for i := start; i < len(nums); i++ {
			path = append(path, nums[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 除了回溯递归，子集题用二进制位掩码迭代怎么写？**

我们可以让整数 mask 从 0 枚举到 (1 << n) - 1，把 mask 的第 i 个二进制位看作是否选中 nums[i]：如果该位为 1 就把 nums[i] 加入当前子集。这种写法不需要递归栈，适合数组规模较小的场景。

**Q: 如果数组里存在重复元素（子集 II），应该怎么去重？**

先给数组排序，然后在回溯循环里加一句判断：如果 `i > start && nums[i] === nums[i - 1]` 就直接跳过。这样同一个数字在树的同一层分支里只会被选一次，而在不同深度（纵向延伸）依然允许重复选取。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
