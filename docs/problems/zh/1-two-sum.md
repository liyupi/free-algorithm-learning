# #1 两数之和 (Two Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/two-sum/](https://leetcode.cn/problems/two-sum/)

两数之和（LC 1）是哈希表空间换时间的经典入门题。通过在单次遍历中维护「数值到下标」的哈希映射，每一步以 O(1) 均摊时间查询补数 target - nums[i]，整体时间复杂度从 O(n²) 降至 O(n)，空间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | hash | `O(n)` | `O(n)` |

![#1 两数之和 Whiteboard](../../../assets/whiteboard/prob-two-sum-zh.jpg)

## 题目核心要求

假设我们手里有一组无序整数和一个目标总和，任务是在这组数字里找出两个不同位置的数，使它们相加恰好等于目标总和，并返回这两个数字各自的下标。题目保证每组有效输入只存在一对符合条件的答案，而且我们不能重复使用同一个位置上的元素。

面对这道题，初学者最自然的想法是使用两层循环去尝试所有配对。外层循环先固定第一个数字，内层循环再依次向后遍历寻找能和它凑成目标总和的另一个数字。这种做法虽然直观，但是当数组长度达到几万甚至几十万时，最坏情况下的比较次数会接近平方级别，整体执行效率会明显变慢。

我们仔细观察内层循环在做什么，就会发现它的真正目的其实只有一件事，那就是在已经看过的或者剩下的数字里，快速确认「目标总和减去当前数字」这个补数到底有没有出现过。既然数组查找需要逐个比对，我们完全可以引入一张哈希表来充当实时备忘录，把每个已经遍历过的数字当作键，把它对应的下标当作值存起来。

有了这张备忘录以后，我们只需要从左到右遍历数组一次。每当我们来到一个新数字时，我们先计算出它需要的补数，再去哈希表里查询这个补数是否已经存在。如果哈希表里正好记录了这个补数，我们就立刻把备忘录里的旧下标和当前下标组成答案返回。如果暂时还没找到，我们再把当前数字和它的下标存入哈希表，继续走向下一个位置。

这个「先查询、后存入」的顺序非常关键，它能帮我们轻松避开重复使用同一个元素的陷阱。举个例子，当目标总和是 10 而当前数字恰好是 5 时，如果我们先存入再查询，程序就会错误地把同一个位置的 5 和它自己配对。遵循先查后存的习惯，只有数组里真的存在另一个 5 时才会配对成功，即使遇到负数或者重复数字也能稳妥处理。

## 手算推演示例

我们拿数组 `[4, 9, 13, 6]` 和目标总和 `15` 来走一遍全过程。刚开始时哈希表是空的，我们从下标 `0` 出发。数字 `4` 需要的补数是 `15 - 4 = 11`，哈希表里没有 `11`，于是我们记录 `4 -> 0`。

接着我们来到下标 `1`，数字是 `9`，它需要的补数是 `15 - 9 = 6`。此时哈希表里只有 `4`，依然没有找到，于是我们把 `9 -> 1` 也记进哈希表。走到下标 `2` 时，数字 `13` 需要的补数是 `2`，查询同样落空，我们存入 `13 -> 2`。

最后我们到达下标 `3`，数字是 `6`，它需要的补数是 `15 - 6 = 9`。这一次我们查询哈希表，立刻命中了之前存下的 `9 -> 1`。程序马上返回 `[1, 3]`，验证 `9 + 6 = 15`，一次遍历就拿到了准确答案。

**复杂度分析**: `O(n)` / `O(n)` — 我们最多遍历数组中的每个元素一次，每次在哈希表中执行查询和插入操作的均摊时间都是 O(1)，因此总时间复杂度是 O(n)。哈希表在最坏情况下需要保存前 n - 1 个元素，所以额外空间复杂度是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def two_sum(nums: List[int], target: int) -> List[int]:
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const prevIndex = seen.get(need);
    if (prevIndex !== undefined) {
      return [prevIndex, i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[] { seen.get(need), i };
            }
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); i++) {
            int need = target - nums[i];
            auto it = seen.find(need);
            if (it != seen.end()) {
                return {it->second, i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums))
	for i, num := range nums {
		need := target - num
		if j, ok := seen[need]; ok {
			return []int{j, i}
		}
		seen[num] = i
	}
	return nil
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么不先把数组排序，再用左右双指针去找两个数？**

题目要求返回原始数组的下标，如果我们直接对原数组排序，元素原来的位置顺序就会被打乱。就算额外打包记录原始下标再排序，整体时间复杂度也会变成 O(n log n)，不如单次遍历配合哈希表的 O(n) 方案更快更简洁。

**Q: 如果数组中出现重复数字，哈希表覆盖旧下标会不会导致漏解？**

不会漏解。如果这两个相同的数字本身就是正确答案，那么我们在遍历到第二个数字时，先查询哈希表就会直接命中第一个数字的下标并返回结果。如果它们不是答案的一部分，说明答案至多只会用到这个值一次，那么保留较新的下标同样能和未来的补数配对成功。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
