# Binary Search on Answer (二分答案模板)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search on Answer — Binary search directly over the monotonic answer space with a greedy feasibility check — ideal for min-max problems. It runs in O(n log U) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n log U)` | `O(1)` | `O(n log U)` |

## Starting from Buying a Coffee Machine

Imagine running a café facing `4` group orders of `[3, 6, 7, 11]` cups that must all finish within `8` hours, where each hour can only work on a single batch. Faster machines cost more money, so you want the **minimum cups-per-hour speed** that still completes everything within `8` hours (the exact structure of LeetCode 875, Koko Eating Bananas).

Trying speeds `1, 2, 3, ...` linearly until one works takes $O(n \cdot M)$ time and times out whenever order sizes reach $10^9$.

## The Aha Moment: Turn Optimization into a Yes/No Feasibility Check

Binary Search on Answer flips the question upside down. Instead of computing the exact minimum speed directly, ask a far simpler question: **if I pick speed `mid`, can I finish all batches within `8` hours?** Checking that takes one $O(n)$ scan summing $\lceil p / \text{mid} \rceil$.

Even better, feasibility is monotonic: if speed `4` finishes on time, every faster speed (`5, 6, ..., 11`) also finishes on time; if speed `3` fails, `2` and `1` also fail. Candidate answers form a clean `[false, false, false, true, true, ...]` cliff, and binary searching the numeric range `[1, max(piles)]` finds the first `true` in $O(n \log M)$ time!

## Slow-Motion Trace on `[3, 6, 7, 11]` (`h = 8`)

Start with `lo = 1` and `hi = 11`:

| Round | Range `[lo, hi]` | Test `mid` | Total hours $\sum \lceil p / \text{mid} \rceil$ | Feasible (`<= 8`)? | Update |
| --- | --- | --- | --- | --- | --- |
| 1 | `[1, 11]` | `6` | `1 + 1 + 2 + 2 = 6` | Yes | Keep `6`, try slower: `hi = 6` |
| 2 | `[1, 6]` | `3` | `1 + 2 + 3 + 4 = 10` | No | Too slow: `lo = 4` |
| 3 | `[4, 6]` | `5` | `1 + 2 + 2 + 3 = 8` | Yes | Try slower: `hi = 5` |
| 4 | `[4, 5]` | `4` | `1 + 2 + 2 + 3 = 8` | Yes | Try slower: `hi = 4` |

The bounds meet at `lo = hi = 4`, proving `4` is the exact minimum feasible speed in just four checks.

## Three Crucial Edge Cases

First, set `[lo, hi]` tightly to the problem physics. In Ship Packages (LC 1011) and Split Array Largest Sum (LC 410), a single item cannot be split across days, so `lo` must be `max(weights)` (not `1`) and `hi` must be `sum(weights)`.

Second, distinguish **minimize the maximum** (find leftmost `true`: floor `mid`, `hi = mid` vs `lo = mid + 1`) from **maximize the minimum** (find rightmost `true`, such as LC 1552 Magnetic Force: whenever you branch with `lo = mid`, you MUST round `mid` upward using `lo + ((hi - lo + 1) >> 1)` or you will infinite-loop when `hi == lo + 1`).

Third, use integer ceiling division `(p + mid - 1) / mid` and a 64-bit accumulator in Java/C++ to avoid floating-point inaccuracy and 32-bit overflow.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 875: 爱吃香蕉的珂珂 — 最小化每小时吃香蕉速度
function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  const canFinish = (speed) => {
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / speed);
    return hours <= h;
  };
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEatingSpeed(piles: number[], h: number): number {
  let lo = 1, hi = Math.max(...piles);
  const canFinish = (speed: number) =>
    piles.reduce((acc, p) => acc + Math.ceil(p / speed), 0) <= h;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchAnswer {
    public static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

int minEatingSpeed(const std::vector<int>& piles, int h) {
    int lo = 1, hi = *std::max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + ((hi - lo) >> 1);
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MinEatingSpeed(piles []int, h int) int {
	lo, hi := 1, 0
	for _, p := range piles {
		if p > hi { hi = p }
	}
	for lo < hi {
		mid := lo + (hi-lo)/2
		hours := 0
		for _, p := range piles {
			hours += (p + mid - 1) / mid
		}
		if hours <= h {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int minEatingSpeed(const int piles[], int n, int h) {
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) if (piles[i] > hi) hi = piles[i];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int i = 0; i < n; i++) hours += (piles[i] + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

## Curated LeetCode Practice

- [#875 Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) (Medium)
- [#1011 Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) (Medium)
- [#410 Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) (Hard)

## Frequently Asked Questions

**Q: What problem signals immediately point to Binary Search on Answer?**

Watch for phrases like 'minimize the maximum', 'maximize the minimum', or 'minimum capacity/speed to finish within D days'. If the answer lies in a numeric range [lo, hi] and you can verify whether a guess mid works in O(n) with monotonic true/false behavior, Binary Search on Answer is almost certainly the intended solution.

**Q: What is the time complexity of Binary Search on Answer, and why does it handle values up to 10⁹ effortlessly?**

Total time is O(n log M), where O(n) is one feasibility check and M = hi - lo + 1 is the answer range. Because log₂(10⁹) is only ~30, even billion-scale value domains require at most 30 linear checks.

**Q: How should I choose the exact lo and hi bounds for Binary Search on Answer?**

Set lo to the smallest physically valid answer and hi to a guaranteed feasible upper bound. For LC 875, lo = 1 and hi = max(piles); for LC 1011 where items can't split, lo = max(weights) and hi = sum(weights). Slightly loosening hi costs only one extra iteration and prevents missing the answer.

**Q: What is the code difference between 'minimize the maximum' and 'maximize the minimum'?**

Minimize-maximum seeks the leftmost true: floor mid, set hi = mid when feasible, else lo = mid + 1. Maximize-minimum seeks the rightmost true: set lo = mid when feasible, else hi = mid - 1, and crucially round mid UP via lo + ((hi - lo + 1) >> 1) to avoid infinite loops.

**Q: Why is (p + mid - 1) / mid better than floating-point Math.ceil(p / mid)?**

For positive integers, (p + mid - 1) / mid computes exact ceiling division using pure integer arithmetic. It avoids conversion overhead and prevents IEEE-754 floating-point precision loss on large 64-bit numbers above 2⁵³.

**Q: Can Binary Search on Answer solve continuous floating-point optimization problems?**

Yes! Update bounds directly with lo = mid or hi = mid (no ± 1). To prevent floating-point infinite loops, prefer running a fixed 60–100 iterations instead of while (hi - lo > eps); 2⁻¹⁰⁰ already exceeds 64-bit float precision and always terminates cleanly.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
