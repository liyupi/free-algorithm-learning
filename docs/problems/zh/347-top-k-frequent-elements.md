# #347 前 K 个高频元素 (Top K Frequent Elements)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/top-k-frequent-elements/](https://leetcode.cn/problems/top-k-frequent-elements/)

前 K 个高频元素先用哈希表在 O(n) 内统计频次，再按「出现频次作桶下标」执行桶排序并从高频桶倒序收集前 k 个元素，将复杂度直接推进到最优的 O(n) 时间与 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(n)` |

## 题目核心要求

给定一个整数数组和正整数 k，请你统计每个数字出现的次数，并以任意顺序返回出现频率排名前 k 的数字，要求整体时间复杂度优于 O(n log n)。

解决前 k 高频问题，第一步几乎没有悬念：我们遍历一遍数组，用哈希表 freqMap 记录每个不同数字出现的总次数。如果接下来直接把所有「数字-频次」键值对扔进系统排序，总耗时是 O(n log n)，没有达到题目要求的更优界限。

很多同学会立刻想到用大小为 k 的小顶堆来维护当前频次最高的 k 个元素，每次把新元素和堆顶比较淘汰低频者，这样可以把时间降到 O(n log k)，已经是非常标准的面试解法。但我们还能再往前迈出惊艳的一步，把那个 log k 也彻底去掉，拿到真正的严格线性时间 O(n)！

关键洞察藏在「出现频次的取值范围」里：对于长度为 n 的数组，任何一个数字最多也只能出现 n 次，最少出现 1 次。也就是说，频次本身就是严格落在 [1, n] 之间的整数！每当我们遇到值域受限于 O(n) 的整数排序需求时，桶排序（Bucket Sort）就会大放异彩。

我们创建一个长度为 n + 1 的二维数组 buckets，约定下标 f 对应的桶 buckets[f] 专门收纳所有恰好出现 f 次的数字。统计完哈希表后，我们遍历每个键值对 (num, count)，顺手把 num 丢进 buckets[count] 里即可。最后，我们从最高频的桶下标 n 一路倒序遍历到 1，依次把非空桶里的数字装进结果数组 result，一旦 result 的长度凑满 k 个就立刻终止循环返回答案。整套流程没有任何比较排序，也不需要手写复杂的优先队列，既极速又整洁。

## 手算推演示例

让我们用数组 [4, 7, 4, 9, 7, 4] 和 k = 2 来完整走一遍桶排序过程。数组长度 n = 6，先遍历数组构建频次哈希表，得到 4 出现 3 次、7 出现 2 次、9 出现 1 次。

接下来初始化包含下标 0 到 6 的七个空桶。依次把哈希表里的记录投放到对应频次编号的桶里：数字 4 放进 buckets[3]，数字 7 放进 buckets[2]，数字 9 放进 buckets[1]，其余下标为 0、4、5、6 的桶保持为空。

现在从下标 6 开始倒序收集：buckets[6]、buckets[5]、buckets[4] 全为空直接跳过；来到 buckets[3]，取出数字 4，结果列表变为 [4]；来到 buckets[2]，取出数字 7，结果列表变为 [4, 7]。此时结果列表长度已经等于 k = 2，循环提前结束，直接返回 [4, 7]。

**复杂度分析**: `O(n)` / `O(n)` — 统计频次遍历原数组耗费 O(n)，把最多 n 个不同元素装桶耗费 O(n)，倒序遍历 n + 1 个桶并收集元素总共也只访问每个唯一元素一次，因此总时间复杂度严格为 O(n)。频次哈希表与桶数组各自最多占用 O(n) 空间，总空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    freq = Counter(nums)
    buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
    for num, count in freq.items():
        buckets[count].append(num)

    result: list[int] = []
    for f in range(len(buckets) - 1, 0, -1):
        for num in buckets[f]:
            result.append(num)
            if len(result) == k:
                return result
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq.entries()) {
    buckets[count].push(num);
  }

  const result = [];
  for (let f = buckets.length - 1; f >= 1 && result.length < k; f--) {
    for (const num of buckets[f]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const num of nums) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq.entries()) {
    buckets[count].push(num);
  }

  const result: number[] = [];
  for (let f = buckets.length - 1; f >= 1 && result.length < k; f--) {
    for (const num of buckets[f]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }

        List<List<Integer>> buckets = new ArrayList<>(nums.length + 1);
        for (int i = 0; i <= nums.length; i++) {
            buckets.add(new ArrayList<>());
        }
        for (Map.Entry<Integer, Integer> entry : freq.entrySet()) {
            buckets.get(entry.getValue()).add(entry.getKey());
        }

        int[] result = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 1 && idx < k; f--) {
            for (int num : buckets.get(f)) {
                result[idx++] = num;
                if (idx == k) break;
            }
        }
        return result;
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
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> freq;
        for (int num : nums) {
            ++freq[num];
        }

        int n = static_cast<int>(nums.size());
        vector<vector<int>> buckets(n + 1);
        for (const auto& [num, count] : freq) {
            buckets[count].push_back(num);
        }

        vector<int> result;
        result.reserve(k);
        for (int f = n; f >= 1 && static_cast<int>(result.size()) < k; --f) {
            for (int num : buckets[f]) {
                result.push_back(num);
                if (static_cast<int>(result.size()) == k) break;
            }
        }
        return result;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func topKFrequent(nums []int, k int) []int {
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	buckets := make([][]int, len(nums)+1)
	for num, count := range freq {
		buckets[count] = append(buckets[count], num)
	}

	result := make([]int, 0, k)
	for f := len(buckets) - 1; f >= 1 && len(result) < k; f-- {
		for _, num := range buckets[f] {
			result = append(result, num)
			if len(result) == k {
				break
			}
		}
	}
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 桶排序法和小顶堆法在空间与适用场景上有什么差异？**

桶排序的时间复杂度达到理论最优 O(n)，但它必须开辟长度为 n + 1 的桶数组，即使原数组里不同数字很少（例如 100 万个相同的 1），桶数组依然占用 O(n) 空间。如果不同元素种类 u 远小于总长度 n，或者需要处理动态持续到达的数据流，维护大小为 k 的小顶堆只占 O(u) 的哈希表加 O(k) 堆空间，往往更省内存。

**Q: 如果同一个频次桶里有多个并列元素，收集顺序会影响答案正确性吗？**

题目明确保证前 k 个高频元素的集合是唯一的（不会出现第 k 名和第 k + 1 名频次相同却只能二选一的歧义），并且允许按任意顺序返回答案，因此同一桶内无论按什么次序取出元素，最终结果集合都完全正确。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
