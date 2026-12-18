# Prefix Sum (前缀和)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prefix Sum precomputes a cumulative sum array in O(n) so any contiguous range-sum query over [L, R] finishes with a single O(1) subtraction instead of an O(n) loop. Trading O(n) extra space for constant-time queries—and pairing it with a hash map—also cracks subarray-sum counting even when negative numbers are present.

It powers BI analytics range dashboards, computer vision summed-area tables (integral images), and weighted random load balancers.

The #1 rule for beginners is to allocate length n + 1 with pre[0] = 0: that single sentinel collapses every edge case into one bug-free formula, pre[R + 1] - pre[L].

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

![Prefix Sum Whiteboard Diagram](../../../../assets/whiteboard/prefixSum-en.jpg)

## The Running-Ledger Trick Behind Fast Range Queries

Suppose your analytics service records four consecutive days of revenue: `[2, 1, 4, 3]` (indices `0..3`). Answering a single query for days `1..3` (`1 + 4 + 3 = 8`) takes a blink. Yet when dashboards fire hundreds of thousands of arbitrary `[L, R]` queries per second, looping from `L` to `R` on every call blows up to $O(n \cdot q)$.

Instead of recomputing overlapping additions, build one cumulative ledger—a **Prefix Sum** array `pre`—in a single $O(n)$ pass. Every future range sum then reduces to one instant $O(1)$ subtraction.

![Prefix Sum O(1) range queries and Difference Array O(1) batch range updates](../../../../assets/whiteboard/array-prefix-diff-en.jpg)

## Why Length n + 1 With a Leading Zero Changes Everything

Look at the whiteboard above: `nums = [2, 1, 4, 3]` has length `4`, yet `pre = [0, 2, 3, 7, 10]` allocates length `5` with `pre[0] = 0`. Defining `pre[i]` as the sum of the first `i` elements (`nums[0 .. i - 1]`) collapses every inclusive range query `[L, R]` into one universal formula with zero `if (L === 0)` branches:

$$\text{sum}(L, R) = \text{pre}[R + 1] - \text{pre}[L]$$

| Query `[L, R]` | Elements | Formula `pre[R + 1] - pre[L]` | Result |
| --- | --- | --- | --- |
| `[1, 3]` | `1, 4, 3` | `pre[4] - pre[1] = 10 - 2` | `8` |
| `[0, 2]` | `2, 1, 4` | `pre[3] - pre[0] = 7 - 0` | `7` |
| `[2, 2]` | `4` | `pre[3] - pre[2] = 7 - 3` | `4` |
| `[0, 3]` | `2, 1, 4, 3` | `pre[4] - pre[0] = 10 - 0` | `10` |

## Prefix Sum + HashMap: Solving Subarray Sum With Negatives

When negative numbers enter an array, [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) loses monotonicity. Prefix Sum + HashMap solves **Subarray Sum Equals K (LC 560)** effortlessly by rewriting the range condition:

![Prefix Sum + HashMap querying curSum - K counts to solve Subarray Sum Equals K with negatives](../../../../assets/whiteboard/prefixSum-hashmap-k-en.jpg)

$$\text{pre}[j + 1] - \text{pre}[i] = K \iff \text{pre}[i] = \text{pre}[j + 1] - K$$

As you sweep left to right accumulating `curSum`, simply ask a hash map how many earlier prefixes equaled `curSum - K`, add that count to the answer, and then record `curSum` in the map.

**Always seed the map with `map.set(0, 1)` before the loop** so subarrays starting at index `0` whose sum equals `K` are counted properly.

| Technique | Build Time | Range Query | Point Update | Best Fit |
| --- | --- | --- | --- | --- |
| Direct loop | $O(1)$ | $O(n)$ | $O(1)$ | Tiny input or rare queries |
| 1D Prefix Sum | $O(n)$ | $O(1)$ | $O(n)$ | Static array with heavy range queries |
| 2D Prefix Sum | $O(mn)$ | $O(1)$ | $O(mn)$ | Static grid submatrix sums |
| Prefix Sum + HashMap | $O(n)$ online | $O(n)$ total | N/A | Exact subarray sum counts with negatives |
| Fenwick / Segment Tree | $O(n)$ | $O(\log n)$ | $O(\log n)$ | Interleaved frequent updates and queries |

## Where Prefix Sums Power Real-World Engineering

**Computer Vision Integral Images (Summed-Area Tables)** power Viola-Jones face detectors, OpenCV box filters, and GPU area sampling by turning any rectangular pixel-block average into four $O(1)$ table lookups regardless of kernel radius.

**BI & Financial Time-Series Dashboards** pre-aggregate cumulative daily totals so arbitrary user-selected date ranges resolve with a single subtraction. **Weighted Random Load Balancers & Ad Auctions** convert server weights `[10, 30, 60]` into prefix sums `[10, 40, 100]` and use [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to pick a weighted bucket in $O(\log n)$. Genomics pipelines also precompute A/C/G/T prefix counts for $O(1)$ GC-content queries across chromosomes.

## Prefix Sum vs. Difference Array vs. Fenwick Tree

Prefix Sum and [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) are exact inverses: Prefix Sum optimizes frequent reads on static arrays, whereas Difference Array optimizes frequent batch range updates read once at the end—see [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). When heavy updates and queries are interleaved, upgrade to a [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (compare them in [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

## Hands-On: Basic Range Sum and Subarray Sum Equals K

### 1. Immutable 1D Range Sum Query

#### 💻 1D Prefix Sum: O(1) Range Sum Queries (LC 303)

<details open>
<summary><b>Python</b></summary>

```python
class PrefixSumArray:
    def __init__(self, nums: list[int]):
        self.pre = [0] * (len(nums) + 1)
        for i, val in enumerate(nums):
            self.pre[i + 1] = self.pre[i] + val

    def sum_range(self, left: int, right: int) -> int:
        return self.pre[right + 1] - self.pre[left]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class PrefixSumArray {
  constructor(nums) {
    // 多留一个零号哨兵位 pre[0] = 0，消灭 L = 0 边界特判
    this.pre = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.pre[i + 1] = this.pre[i] + nums[i];
    }
  }

  // O(1) 查询闭区间 [left, right] 的元素总和
  sumRange(left, right) {
    return this.pre[right + 1] - this.pre[left];
  }
}

// 运行白板样例 [2, 1, 4, 3] 自测
const ps = new PrefixSumArray([2, 1, 4, 3]);
const q1 = ps.sumRange(1, 3); // 1 + 4 + 3 = 8
const q2 = ps.sumRange(0, 2); // 2 + 1 + 4 = 7
const q3 = ps.sumRange(2, 2); // 4
console.log("前缀和 pre:", JSON.stringify(ps.pre), "| 区间查询:", { q1, q2, q3 });
console.log(q1 === 8 && q2 === 7 && q3 === 4 ? "✅ 一维前缀和区间查询自测通过" : "❌ 请检查公式下标");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class PrefixSumArray {
  private pre: number[];

  constructor(nums: number[]) {
    this.pre = new Array<number>(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.pre[i + 1] = this.pre[i] + nums[i];
    }
  }

  sumRange(left: number, right: number): number {
    return this.pre[right + 1] - this.pre[left];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class PrefixSumArray {
    private final long[] pre;

    public PrefixSumArray(int[] nums) {
        this.pre = new long[nums.length + 1];
        for (int i = 0; i < nums.length; i++) {
            pre[i + 1] = pre[i] + nums[i];
        }
    }

    public long sumRange(int left, int right) {
        return pre[right + 1] - pre[left];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class PrefixSumArray {
    std::vector<long long> pre;

public:
    explicit PrefixSumArray(const std::vector<int>& nums) : pre(nums.size() + 1, 0) {
        for (size_t i = 0; i < nums.size(); ++i) {
            pre[i + 1] = pre[i] + nums[i];
        }
    }

    long long sumRange(int left, int right) const {
        return pre[right + 1] - pre[left];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

type PrefixSumArray struct {
	pre []int64
}

func NewPrefixSumArray(nums []int) *PrefixSumArray {
	pre := make([]int64, len(nums)+1)
	for i, val := range nums {
		pre[i+1] = pre[i] + int64(val)
	}
	return &PrefixSumArray{pre: pre}
}

func (p *PrefixSumArray) SumRange(left, right int) int64 {
	return p.pre[right+1] - p.pre[left]
}
```

</details>


### 2. Prefix Sum + HashMap: Subarray Sum Equals K (LC 560)

Notice the ordering inside the loop: query `curSum - k` **before** inserting `curSum`, so `k = 0` never falsely counts empty subarrays.

#### 💻 Prefix Sum + HashMap: Subarray Sum Equals K (LC 560)

<details open>
<summary><b>Python</b></summary>

```python
def subarray_sum(nums: list[int], k: int) -> int:
    prefix_count: dict[int, int] = {0: 1}
    cur_sum = 0
    total = 0

    for num in nums:
        cur_sum += num
        total += prefix_count.get(cur_sum - k, 0)
        prefix_count[cur_sum] = prefix_count.get(cur_sum, 0) + 1
    return total
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subarraySum(nums, k) {
  // 初始化空前缀 0 出现 1 次，确保从下标 0 开始凑出 k 的子数组被计入
  const prefixCount = new Map([[0, 1]]);
  let curSum = 0;
  let total = 0;

  for (const num of nums) {
    curSum += num;
    // 先查历史前缀表再写入 curSum，避免 k = 0 时把自己算进去
    total += prefixCount.get(curSum - k) || 0;
    prefixCount.set(curSum, (prefixCount.get(curSum) || 0) + 1);
  }
  return total;
}

// 运行包含负数与零的多组自测
const s1 = subarraySum([1, 1, 1], 2);       // [1,1] 两段 -> 2
const s2 = subarraySum([1, 2, 3], 3);       // [1,2], [3] -> 2
const s3 = subarraySum([3, -3, 3], 3);      // [3], [3,-3,3], [3] -> 3
const s4 = subarraySum([0, 0, 0], 0);       // 6 个子数组 -> 6
console.log("和为 K 子数组个数:", { s1, s2, s3, s4 });
console.log(s1 === 2 && s2 === 2 && s3 === 3 && s4 === 6 ? "✅ 前缀和配哈希表自测全部通过" : "❌ 请检查哈希表更新顺序");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>([[0, 1]]);
  let curSum = 0;
  let total = 0;

  for (const num of nums) {
    curSum += num;
    total += prefixCount.get(curSum - k) ?? 0;
    prefixCount.set(curSum, (prefixCount.get(curSum) ?? 0) + 1);
  }
  return total;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class SubarraySumEqualsK {
    public static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int curSum = 0, total = 0;

        for (int num : nums) {
            curSum += num;
            total += prefixCount.getOrDefault(curSum - k, 0);
            prefixCount.put(curSum, prefixCount.getOrDefault(curSum, 0) + 1);
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>

int subarraySum(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> prefixCount;
    prefixCount[0] = 1;
    int curSum = 0, total = 0;

    for (int num : nums) {
        curSum += num;
        auto it = prefixCount.find(curSum - k);
        if (it != prefixCount.end()) total += it->second;
        ++prefixCount[curSum];
    }
    return total;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SubarraySum(nums []int, k int) int {
	prefixCount := map[int]int{0: 1}
	curSum, total := 0, 0

	for _, num := range nums {
		curSum += num
		total += prefixCount[curSum-k]
		prefixCount[curSum]++
	}
	return total
}
```

</details>


## Classic Variants and What to Learn Next

Four extensions build straight on this foundation: **2D Prefix Sum** (`pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]`), **Prefix XOR** (`pxor[R+1] ^ pxor[L]`), **Prefix/Suffix Product Decomposition** (LC 238 avoiding division by zero), and **Tree Path Prefix Sum** (LC 437 with DFS backtracking).

![2D Prefix Sum inclusion-exclusion: full block minus top minus left plus top-left overlap](../../../../assets/whiteboard/prefixSum-2d-inclusion-en.jpg)

Next, learn its inverse [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), read [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and solve [Subarray Sum Equals K](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Product of Array Except Self](https://algo.codefather.cn/en/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Path Sum III](https://algo.codefather.cn/en/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#303 Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) (Easy)
- [#304 Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) (Medium)
- [#560 Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) (Medium)
- [#238 Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) (Medium)
- [#437 Path Sum III](https://leetcode.com/problems/path-sum-iii/) (Medium)

## Frequently Asked Questions

**Q: Does Prefix Sum only work for addition, or can it compute range products and XOR?**

Prefix queries work for any associative operation with an inverse: addition (inverse: subtraction) and XOR (self-inverse). Multiplication breaks on zeroes (use prefix/suffix product decomposition like LC 238), and max/min has no inverse (use Sparse Table or Segment Tree).

**Q: Does Subarray Sums Divisible by K (LC 974) also use Prefix Sum + HashMap, and how do you handle negative remainders?**

Yes—two prefixes yield a sum divisible by K iff they share the same remainder mod K. In JS, Java, and C++, normalize negative remainders with ((curSum % k) + k) % k before hashing, and seed {0: 1}.

**Q: What if the array receives frequent point updates alongside range-sum queries?**

Updating nums[i] invalidates all trailing prefix entries in O(n). Switch to a Fenwick Tree or Segment Tree to perform both point updates and range-sum queries in O(log n).

**Q: How does Path Sum III (LC 437) apply 1D Prefix Sum to a binary tree?**

Each root-to-node DFS path behaves like a 1D array: add curSum to the prefix-frequency map on entry, query curSum - target, recurse into children, and decrement curSum on backtrack so sibling branches never pollute each other.

**Q: What dimensions should a 2D prefix sum table use, and how do I remember its build formula?**

Allocate (m + 1) x (n + 1) with zero top row and left column. Build via pre[r+1][c+1] = mat[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c], and query with pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1].

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
