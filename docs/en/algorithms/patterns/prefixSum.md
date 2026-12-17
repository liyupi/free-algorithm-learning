# Prefix Sum (前缀和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prefix Sum — Precompute cumulative sums in O(n) for O(1) range-sum queries and O(n) Subarray Sum Equals K. It runs in O(n) / O(1) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

## Prefix Sum in Plain English

If you face 100,000 queries asking for the sum of `nums[L..R]`, summing linearly every time takes $O(nq)$ and times out.

Precompute a cumulative ledger `pre[i]` (sum of the first `i` elements) in one $O(n)$ pass. Every range query becomes one $O(1)$ subtraction:

$$\text{sum}(L, R) = pre[R + 1] - pre[L]$$

## The Interview Combo: Prefix Sum + Hash Map (LC 560)

To count contiguous subarrays summing to `k` even with negative numbers, rewrite `pre[j+1] - pre[i] = k` as `pre[i] = pre[j+1] - k`. Store seen prefix-sum frequencies in a HashMap as you scan — $O(n)$ total time!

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

**Q: What are the time and space complexities of Prefix Sum?**

Prefix Sum operates in O(n) / O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Prefix Sum?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Prefix Sum over alternatives?**

Precompute cumulative sums in O(n) for O(1) range-sum queries and O(n) Subarray Sum Equals K. Reach for it whenever you encounter 前缀和, Prefix Sum, prefixSum requirements.

**Q: What is the #1 interview pitfall with Prefix Sum?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
