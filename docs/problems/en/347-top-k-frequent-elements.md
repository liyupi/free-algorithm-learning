# #347 Top K Frequent Elements (前 K 个高频元素)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/top-k-frequent-elements/](https://leetcode.com/problems/top-k-frequent-elements/)

Top K Frequent Elements counts frequencies with a hash map in O(n) and groups unique values into frequency-indexed buckets (bucket sort), sweeping backward from the highest bucket to collect k winners in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(n)` |

## Original Summary

Given an integer array and an integer k, return the k most frequently occurring numbers in any order, beating O(n log n) time complexity.

The first step is straightforward: make one pass through the array using a hash map to count how often each unique number appears. Sorting all (number, count) pairs afterward would cost O(n log n), missing the stricter performance target.

A classic interview upgrade maintains a min-heap of size k ordered by frequency, trimming the cost to O(n log k). Yet we can go one step further and eliminate the logarithmic factor altogether for true linear O(n) time.

The key observation is that in an array of length n, no element can appear more than n times or fewer than 1 time. Every frequency is a bounded integer in [1, n]—the textbook condition for **bucket sort**.

We allocate an array of n + 1 buckets where buckets[f] holds all unique numbers occurring exactly f times. After filling those buckets from our frequency map, we sweep backward from bucket n down to bucket 1, appending each bucket's numbers into our result until we have gathered k items. That yields guaranteed O(n) time without any sorting or heap overhead.

## Fresh Dry-Run Example

Let us trace nums = [4, 7, 4, 9, 7, 4] with k = 2. Here n = 6. A single pass builds the frequency map: 4 -> 3, 7 -> 2, and 9 -> 1.

Next we create seven empty buckets indexed 0 through 6 and drop each number into its frequency slot: buckets[3] = [4], buckets[2] = [7], and buckets[1] = [9], while buckets 0, 4, 5, and 6 stay empty.

Sweeping backward from 6 skips empty buckets 6, 5, and 4, collects 4 from buckets[3] (result = [4]), and collects 7 from buckets[2] (result = [4, 7]). Since we now have k = 2 elements, we stop immediately and return [4, 7].

**Complexity**: `O(n)` / `O(n)` — Counting frequencies takes O(n), placing at most n distinct numbers into buckets takes O(n), and sweeping backward across n + 1 buckets touches each bucket and unique number at most once, giving O(n) total time and O(n) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How do the bucket sort and min-heap solutions compare in memory and practical use?**

Bucket sort hits the optimal O(n) time bound but allocates n + 1 buckets even if almost all elements are duplicates. When the number of unique items u is tiny relative to n—or when frequencies update over a stream—a size-k min-heap uses O(u + k) space and O(u log k) selection time.

**Q: What if multiple numbers land in the same frequency bucket—does their order matter?**

The problem guarantees that the set of top k frequent elements is unique and accepts them in any order. Therefore, iterating over each bucket in arbitrary order always produces a valid answer.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
