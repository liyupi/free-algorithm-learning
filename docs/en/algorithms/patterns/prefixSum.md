# Prefix Sum (前缀和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prefix Sum — Precompute cumulative sums in O(n) for O(1) range-sum queries and O(n) Subarray Sum Equals K. It runs in O(n) / O(1) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

## Starting from a Daily Expense Ledger

Suppose you write down five days of daily spending: `[3, 1, 4, 2, 5]`. Answering one query for days 2 through 4 is easy, but answering 100,000 range-sum queries by looping each time blows up to $O(n \cdot q)$ and times out.

Instead, precompute one cumulative column—a **Prefix Sum array `pre`**—recording total spending from day 1 up to each day in a single $O(n)$ pass. Every future range query `[L, R]` collapses to one $O(1)$ subtraction!

## Why We Always Add a Leading `pre[0] = 0`

For `nums = [3, 1, 4, 2, 5]`, build `pre` of length `n + 1` where `pre[i]` stores the sum of the first `i` elements:

| Entry | `pre[0]` | `pre[1]` | `pre[2]` | `pre[3]` | `pre[4]` | `pre[5]` |
| --- | --- | --- | --- | --- | --- | --- |
| Element | (empty) | `3` | `1` | `4` | `2` | `5` |
| Cumulative `pre` | `0` | `3` | `4` | `8` | `10` | `15` |

Every closed interval sum now uses one branch-free formula:

$$\text{sum}(L, R) = pre[R + 1] - pre[L]$$

Querying `[1, 3]` yields `pre[4] - pre[1] = 10 - 3 = 7`, and querying `[0, 2]` yields `pre[3] - pre[0] = 8 - 0 = 8`—no `if (L === 0)` special case needed!

## The Interview Combo: Prefix Sum + Hash Map (Handles Negatives!)

Where Sliding Window breaks on negative numbers, **Prefix Sum + Hash Map** solves "Subarray Sum Equals K" (LeetCode 560) cleanly in $O(n)$ time. Since `pre[j + 1] - pre[i] = k` rearranges to `pre[i] = pre[j + 1] - k`, as you maintain the running sum `sum`, simply ask how many earlier positions had prefix sum `sum - k`.

Tracing `nums = [1, 2, 3, -1, 1]` with `k = 3` starting from `count = {0: 1}`:

| Step | `x` | Running `sum` | Hits for `sum - 3` | `ans` | Map `count` |
| --- | --- | --- | --- | --- | --- |
| 1 | `1` | `1` | `-2` → `0` | `0` | `{0:1, 1:1}` |
| 2 | `2` | `3` | `0` → `1` (`[1, 2]`) | `1` | `{0:1, 1:1, 3:1}` |
| 3 | `3` | `6` | `3` → `1` (`[3]`) | `2` | `{0:1, 1:1, 3:1, 6:1}` |
| 4 | `-1` | `5` | `2` → `0` | `2` | `{0:1, 1:1, 3:1, 6:1, 5:1}` |
| 5 | `1` | `6` | `3` → `1` (`[3, -1, 1]`) | `3` | `{0:1, 1:1, 3:1, 6:2, 5:1}` |

## Two Common Pitfalls

Never forget to initialize `count` with `{0: 1}` (otherwise subarrays starting at index `0` are missed), and always **query `count.get(sum - k)` before inserting `sum`** (otherwise `k = 0` wrongly matches every index with itself).

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def subarray_sum(nums: list[int], k: int) -> int:
    count = defaultdict(int, {0: 1})
    prefix = ans = 0
    for x in nums:
        prefix += x
        ans += count[prefix - k]
        count[prefix] += 1
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 560: 和为 K 的子数组个数（支持负数）
function subarraySum(nums, k) {
  const count = new Map([[0, 1]]);
  let sum = 0, ans = 0;
  for (const x of nums) {
    sum += x;
    ans += count.get(sum - k) || 0;
    count.set(sum, (count.get(sum) || 0) + 1);
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subarraySum(nums: number[], k: number): number {
  const count = new Map<number, number>([[0, 1]]);
  let sum = 0, ans = 0;
  for (const x of nums) {
    sum += x;
    ans += count.get(sum - k) ?? 0;
    count.set(sum, (count.get(sum) ?? 0) + 1);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrefixSum {
    public static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        count.put(0, 1);
        int sum = 0, ans = 0;
        for (int x : nums) {
            sum += x;
            ans += count.getOrDefault(sum - k, 0);
            count.merge(sum, 1, Integer::sum);
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <unordered_map>

int subarraySum(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> cnt{{0, 1}};
    int sum = 0, ans = 0;
    for (int x : nums) {
        sum += x;
        if (cnt.count(sum - k)) ans += cnt[sum - k];
        cnt[sum]++;
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SubarraySum(nums []int, k int) int {
	cnt := map[int]int{0: 1}
	sum, ans := 0, 0
	for _, x := range nums {
		sum += x
		ans += cnt[sum-k]
		cnt[sum]++
	}
	return ans
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* 1D Prefix Sum O(1) range query */
void buildPrefix(const int nums[], int n, int pre[]) {
    pre[0] = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
}
int rangeSum(const int pre[], int l, int r) { return pre[r + 1] - pre[l]; }
```

</details>

## Curated LeetCode Practice

- [#560 Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) (Medium)
- [#303 Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) (Easy)
- [#304 Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) (Medium)

## Frequently Asked Questions

**Q: Why allocate a prefix sum array of length n + 1 with pre[0] = 0?**

Defining pre[i] as the sum of the first i items with pre[0] = 0 unifies every query into pre[R + 1] - pre[L], eliminating L == 0 special cases and reducing off-by-one bugs.

**Q: In Subarray Sum Equals K (LC 560), why initialize the map with {0: 1} and query before updating?**

Initializing {0: 1} accounts for valid subarrays starting at index 0 (where sum - k == 0). Querying before inserting ensures that when k == 0, the current prefix sum cannot match itself to count an empty subarray.

**Q: Why does Prefix Sum + Hash Map still work with negative numbers while Sliding Window breaks?**

Sliding Window requires monotonic sums to decide when to shrink left, which negative values break. Prefix Sum + Hash Map relies purely on the algebraic identity pre[j+1] - pre[i] == k, which holds for positive, negative, and zero values alike.

**Q: What if array values are frequently updated between range-sum queries?**

Static Prefix Sum costs O(n) per update. For batch range additions followed by reads, use a Difference Array; for interleaved point updates and range sum queries, switch to a Fenwick Tree (BIT) or Segment Tree for O(log n) updates and queries.

**Q: How does 2D Prefix Sum compute any submatrix sum in O(1), and why do we add back the top-left corner?**

Subtracting the top strip pre[r1][c2+1] and left strip pre[r2+1][c1] from pre[r2+1][c2+1] subtracts the overlapping top-left corner pre[r1][c1] twice, so inclusion-exclusion adds pre[r1][c1] back once.

**Q: Beyond addition, what other operations support the Prefix Sum pattern?**

Any associative, invertible operation works! Two interview favorites are Prefix XOR (using a ^ a = 0 for O(1) range XOR queries, LC 1310) and Modulo Prefix Sums (two equal remainders mod k imply a subarray divisible by k, LC 974 & LC 523).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
