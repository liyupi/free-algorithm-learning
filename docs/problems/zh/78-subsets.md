# #78 子集 (Subsets)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/subsets/](https://leetcode.cn/problems/subsets/)

子集（LC 78）通过传入递增起点下标 start 避免选出顺序颠倒的重复组合，并在每个递归节点入口处收集当前路径快照，以 O(n * 2^n) 时间和 O(n) 辅助空间生成全部 2^n 个子集。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 2^n)` | `O(n)` |

## 题目核心要求

给你一个所有数字互不相同的整数数组，请你找出它的全部子集，包含空集和它自己。最终结果里不能出现元素完全一样的重复子集，顺序随便排就行。

把「子集」和刚才做完的「全排列」放一块儿对比，你很快就能摸透回溯家族的两套核心打法。

想象鱼皮去吃自助餐夹水果盘，全排列在乎你先夹草莓还是先夹蓝莓，顺序不同就算两种方案，而且盘子必须装满 `n` 样才算数。可子集完全不在乎顺序，`[2, 5]` 和 `[5, 2]` 本来就是同一盘水果，而且空盘子、装 1 样、装 2 样一直到全装满统统都是合法答案！

顺着这两个差别，把全排列的回溯代码改造成子集，只需要动两处地方。

第一处是为了防着挑出 `[2, 5]` 之后又回头挑出重复的 `[5, 2]`。我们给递归函数加上一个起点参数 `start`，规定当前这一层循环只能从 `start` 开始往右挑数字。

每挑中下标 `i` 的数字后，下一层递归就传 `i + 1`，强迫所选元素的下标严格递增。这样每一种组合就只会撞见一次，连 `used` 数组都省掉了！

第二处是因为空集和半路上拼出来的每一种组合都是合法子集，所以我们不再傻等叶子节点才收割答案。**每次刚一进 `backtrack(start)`，我们就立刻把当前 `path` 拷贝一份存进结果列表。**

这样整棵递归树上的每一个节点（不只是最底下的叶子），都刚好对应一个独一无二的子集。当 `start` 走到数组末尾时，循环自然不会执行，递归自动触底返回并弹出末尾元素复原现场。

对长度为 `n` 的数组来说，每个元素都有「选进盘子」和「不选」两种命运，这套写法刚好不重不漏地收齐全部 $2^n$ 个子集。

## 手算推演示例

我们来跟一遍数组 `[2, 5, 8]`，它一共应该产出 $2^3 = 8$ 个子集。

一开始调用 `backtrack(0)`，此时 `path` 为空，进门立刻记下空集 `[]`。接着循环选进下标 `0` 的 `2`，`path` 变成 `[2]`，进入 `backtrack(1)` 进门就记下 `[2]`。

在 `backtrack(1)` 里先选下标 `1` 的 `5`，`path` 变成 `[2, 5]`，进入 `backtrack(2)` 记下 `[2, 5]`；再选下标 `2` 的 `8`，`path` 变成 `[2, 5, 8]`，进入 `backtrack(3)` 记下 `[2, 5, 8]`。此时 `start = 3` 已经走到头，循环跳过，退回时先弹出 `8` 回到 `[2, 5]`，再弹出 `5` 回到 `[2]`。

回到 `backtrack(1)` 的下一轮循环，选进下标 `2` 的 `8`，`path` 变成 `[2, 8]`，进入 `backtrack(3)` 记下 `[2, 8]`。随后弹出 `8` 再弹出 `2`，彻底退回空路径 `[]`。

接下来最外层循环从下标 `1` 的 `5` 出发，依次记下 `[5]` 和 `[5, 8]`；最后从下标 `2` 的 `8` 出发，记下 `[8]`。全部 `8` 个子集 `[[], [2], [2, 5], [2, 5, 8], [2, 8], [5], [5, 8], [8]]` 一个不差地收齐了。

**复杂度分析**: `O(n * 2^n)` / `O(n)` — 长度为 n 的数组一共有 2^n 个子集，每次把共享路径拷贝进结果列表最多需要 O(n) 时间，因此总时间复杂度是 O(n * 2^n)。不算返回结果本身占的内存，递归栈和 path 数组的最大长度都是 n，辅助空间复杂度是 O(n)。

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

**Q: 除了递归回溯，子集问题用二进制位掩码怎么迭代写？**

我们可以让整数 `mask` 从 `0` 枚举到 `(1 << n) - 1`，把 `mask` 的第 `i` 个二进制位当成开关，这一位是 `1` 就把 `nums[i]` 放进当前子集，是 `0` 就不放。这种写法完全不用递归栈，数组长度不大时写起来特别利落。

**Q: 如果原数组里有重复数字（子集 II），应该怎么去重？**

先把数组从小到大排序，再在循环里加一句同层去重条件，碰到 `i > start && nums[i] === nums[i - 1]` 时直接跳过。这样同一个数字在树的同一层分支里只会被挑一次，而顺着一条路线往下延伸时依然允许重复选。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
