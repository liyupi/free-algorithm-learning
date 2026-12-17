# #347 前 K 个高频元素 (Top K Frequent Elements)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/top-k-frequent-elements/](https://leetcode.cn/problems/top-k-frequent-elements/)

前 K 个高频元素先用哈希表一趟数清每个数的出现次数，再拿「频次当下标」做桶排序，从最高频的桶倒着收满 k 个数，直接做到 O(n) 时间和 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(n)` |

## 题目核心要求

给你一个整数数组和正整数 k，请你数清每个数字分别出现了几次，按任意顺序返回出现次数排在前 k 名的数字，要求总时间复杂度快过 O(n log n)。

## 先记账，别急着排序

平时在「编程导航」后台复盘搜索日志时，鱼皮经常想抓出被搜得最多的前 `k` 个热词编号。

第 1 步毫无悬念，先从头到尾扫一遍数组，拿哈希表 `freq` 记下每个数字一共出现了几次。要是接下来把所有「数字-频次」丢进系统排序，总耗时是 $O(n \log n)$，不满足题目的效率要求。

很多同学接着会想到建一个大小为 `k` 的小顶堆，随时淘汰掉低频元素，把耗时压到 $O(n \log k)$。这已经是挺稳的面试解法了，但我们还能把那个 $\log k$ 也拿掉，直接做到严格线性时间 $O(n)$！

## 把出现次数直接当桶的编号

突破口就藏在「出现次数的范围」里。想想看，数组总长度只有 $n$，任何一个数字最少出现 `1` 次，最多也就出现 `n` 次，绝对不可能超出去。

**只要待排序的数全是落在 `[1, n]` 里的小整数，桶排序就能不靠任何比较直接把它们排整齐！**

我们提前准备 `n + 1` 个空桶 `buckets`，约定 `buckets[f]` 专门装那些「恰好出现了 `f` 次」的数字。

## 装桶倒着收，一趟搞定

数完哈希表 `freq` 之后，顺手遍历里面的每一对 `(num, count)`，把 `num` 丢进对应的 `buckets[count]` 就行。

最后一步超级爽，直接从最高频的 `n` 号桶一路往回扫到 `1` 号桶，见到非空桶就把里面的数字装进结果数组 `result`，一旦凑够 `k` 个立马收手返回！

整套流程压根不需要写复杂的优先队列，也没有任何比较排序，代码短、跑得还飞快。

## 手算推演示例

试一组数组 `[4, 7, 4, 9, 7, 4]`（长度 `n = 6`）和 `k = 2` 亲手装一次桶。先扫一遍数清频次，得到 `4` 出现 `3` 次、`7` 出现 `2` 次、`9` 出现 `1` 次。

接着准备下标 `0` 到 `6` 一共 7 个空桶，按次数把数字对号入座。`4` 进 `buckets[3]`，`7` 进 `buckets[2]`，`9` 进 `buckets[1]`，剩下 `0、4、5、6` 号桶保持空着。

现在从 `6` 号桶开始倒着捡结果。`6`、`5`、`4` 号桶全空直接跳过；走到 `buckets[3]` 拿到 `4`，结果变成 `[4]`；走到 `buckets[2]` 拿到 `7`，结果变成 `[4, 7]`。凑满 `k = 2` 个立刻停手，返回 `[4, 7]`。

**复杂度分析**: `O(n)` / `O(n)` — 扫数组数频次花 O(n)，把不同元素扔进桶里花 O(n)，倒着扫 n + 1 个桶拿答案时每个唯一元素也只碰 1 次，总时间复杂度严格是 O(n)。哈希表和桶数组各自最多占 O(n) 空间，总空间复杂度为 O(n)。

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

**Q: 桶排序法和小顶堆法在内存占用和适用场景上有啥区别？**

桶排序拿到了理论最快的 `O(n)` 时间，但它必须开 `n + 1` 个桶，哪怕数组里全是 100 万个相同的 `1`，桶数组照样占 `O(n)` 内存。如果不同数字的种类 `u` 远小于总长度 `n`，或者数据还在持续流进来，大小 `k` 的小顶堆只占 `O(u + k)` 空间，往往更划算。

**Q: 要是同一个桶里塞着好几个出现次数一样的数，先拿谁后拿谁会影响对错吗？**

不会影响。题目已经保证了前 `k` 个高频元素的答案集合是唯一的（不会出现第 `k` 名和第 `k + 1` 名打平需要二选一），而且结果允许按任意顺序返回，所以同一桶里随便按什么次序取都完全正确。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
