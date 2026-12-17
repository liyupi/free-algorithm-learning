# #560 和为 K 的子数组 (Subarray Sum Equals K)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/subarray-sum-equals-k/](https://leetcode.cn/problems/subarray-sum-equals-k/)

和为 K 的子数组（LC 560）是前缀和加哈希表计数的标准模板题。由于数组可能含负数导致滑动窗口失效，算法通过将区间和转化为 prefix[i] - prefix[j] = k 并用哈希表实时统计历史前缀和频次，在 O(n) 时间与 O(n) 空间内求得全部解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | substring | `O(n)` | `O(n)` |

## 题目核心要求

给定一个包含正数、零或负数的整数数组，以及一个目标整数 `k`，我们需要统计数组里总共有多少个非空连续子数组，它们内部所有元素的总和恰好等于 `k`。

很多刚学完滑动窗口的同学看到「连续子数组求和」会本能地想拉一个双指针窗口来解，但只要数组里出现了负数或零，滑动窗口就会立刻失效。因为窗口扩大时区间和不一定变大，窗口缩小时区间和也不一定变小，我们根本没法根据当前和与 `k` 的大小关系来决定移动哪一侧的指针。如果退回两层循环枚举所有起点和终点，时间复杂度又会是 O(n²)。

破解含负数子数组求和问题的利器是「前缀和配合哈希表」。我们定义前缀和 `prefix[i]` 为从数组开头一直累加到下标 `i` 的总和。那么任意一段连续子数组 `[j + 1, i]` 的元素总和，就恰好等于两个前缀和之差 `prefix[i] - prefix[j]`。题目要求寻找总和等于 `k` 的子数组，翻译成等式就是 `prefix[i] - prefix[j] = k`，把未知项移到一边就变成了 `prefix[j] = prefix[i] - k`。

看到这个等式，整道题瞬间就转化成了我们最熟悉的「两数之和」模型！我们从左到右一边累加当前的前缀和 `prefix`，一边用一张哈希表记录「每种前缀和在之前一共出现过多少次」。每当我们走到一个新位置，就去哈希表里查询 `prefix - k` 之前出现过几次；它出现过多少次，就代表前面有多少个合法的左端点能和当前位置凑出和为 `k` 的连续子数组，我们直接把那个频次加进总答案里，然后再把当前 `prefix` 的出现次数加一。

实现时有两个细节决定成败。第一，在遍历开始之前，我们必须提前在哈希表里放入 `{0: 1}`，代表「空前缀的和为 0 且已经出现过 1 次」，这样当某一段从下标 0 开始的子数组本身前缀和就恰好等于 `k` 时，`prefix - k = 0` 才能顺利命中并计入答案。第二，我们在每一轮循环里一定要先查询 `prefix - k`，再把当前的 `prefix` 放进哈希表，否则当目标 `k` 恰好等于 `0` 时，程序就会把自己算作前面出现过的前缀和，凭空多统计出空子数组。

## 手算推演示例

我们拿包含负数的数组 `[2, -1, 3, -2, 2]` 和目标 `k = 2` 来逐步推演。初始时哈希表放入 `{0: 1}`，`prefix = 0`，计数 `count = 0`。

读取下标 `0` 的 `2`，`prefix` 变成 `2`，查询 `2 - 2 = 0` 命中 `1` 次，`count` 变为 `1`（对应 `[2]`），哈希表更新为 `{0:1, 2:1}`。读取下标 `1` 的 `-1`，`prefix` 变成 `1`，查询 `1 - 2 = -1` 落空，哈希表更新为 `{0:1, 2:1, 1:1}`。读取下标 `2` 的 `3`，`prefix` 变成 `4`，查询 `4 - 2 = 2` 命中 `1` 次，`count` 变为 `2`（对应 `[-1, 3]`），哈希表记入 `4:1`。

接着读取下标 `3` 的 `-2`，`prefix` 回到 `2`，查询 `2 - 2 = 0` 命中 `1` 次，`count` 变为 `3`（对应 `[2, -1, 3, -2]`），哈希表中 `2` 的次数升到 `2`。最后读取下标 `4` 的 `2`，`prefix` 来到 `4`，查询 `4 - 2 = 2` 一次性命中 `2` 次，`count` 跃升至 `5`（同时贡献了 `[-1, 3, -2, 2]` 和末尾单独的 `[2]`）。全部遍历结束，精确返回 `5`。

**复杂度分析**: `O(n)` / `O(n)` — 算法只需单次遍历整个数组，每个位置上执行常数次加法与哈希表查询更新，因此总时间复杂度为 O(n)。最坏情况下每个位置的前缀和各不相同，哈希表最多存储 n + 1 个键值对，额外空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
from typing import List

def subarray_sum(nums: List[int], k: int) -> int:
    prefix_count = defaultdict(int)
    prefix_count[0] = 1
    prefix = 0
    count = 0
    for num in nums:
        prefix += num
        count += prefix_count[prefix - k]
        prefix_count[prefix] += 1
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subarraySum(nums, k) {
  const prefixCount = new Map();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) || 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) ?? 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            count += prefixCount.getOrDefault(prefix - k, 0);
            prefixCount.put(prefix, prefixCount.getOrDefault(prefix, 0) + 1);
        }
        return count;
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
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> prefixCount;
        prefixCount[0] = 1;
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            auto it = prefixCount.find(prefix - k);
            if (it != prefixCount.end()) {
                count += it->second;
            }
            prefixCount[prefix]++;
        }
        return count;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func subarraySum(nums []int, k int) int {
	prefixCount := map[int]int{0: 1}
	prefix := 0
	count := 0
	for _, num := range nums {
		prefix += num
		if hit, ok := prefixCount[prefix-k]; ok {
			count += hit
		}
		prefixCount[prefix]++
	}
	return count
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么必须在哈希表里提前存入 `{0: 1}`？忘了这一行会漏掉哪些答案？**

如果没有 `{0: 1}`，所有「从数组第 0 个元素直接开始、总和恰好等于 `k`」的前缀子数组都会被漏掉。因为这类子数组的前面没有任何元素，它对应的左边界就是虚拟的空前缀，和为 `0`。预先放入 `{0: 1}` 正是为了让 `prefix - k = 0` 时能够被准确统计到。

**Q: 如果题目改成「所有元素都是正整数」，还需要哈希表吗？**

如果所有元素都是正整数，窗口向右扩张时区间和严格单调递增，左边界收缩时严格单调递减，这时就可以用滑动窗口把额外空间进一步从 O(n) 降到 O(1)。不过只要数组中允许出现负数或者 0，前缀和加哈希表就是最通用且稳妥的解法。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
