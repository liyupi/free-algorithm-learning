# Binary Search on Answer (二分答案模板)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search on Answer — Binary search directly over the monotonic answer space with a greedy feasibility check — ideal for min-max problems. It runs in O(n log U) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n log U)` | `O(1)` | `O(n log U)` |

## Binary Search on Answer in Plain English

Binary search isn't limited to sorted arrays. Whenever a problem asks to **"minimize the maximum"** or **"maximize the minimum"** (like Koko Eating Bananas or Split Array Largest Sum), search directly over the answer's numeric range!

Follow 3 simple steps:

1. **Bound the answer range `[lo, hi]`** (e.g., speed from `1` to `max(piles)`).
2. **Write a monotonic `feasible(mid)` check** in $O(n)$ time.
3. **Binary search for the boundary**: if `mid` works, try smaller (`hi = mid`); otherwise increase (`lo = mid + 1`).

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

**Q: What are the time and space complexities of Binary Search on Answer?**

Binary Search on Answer operates in O(n log U) time and O(1) space.

**Q: What is the fastest way for beginners to master Binary Search on Answer?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Binary Search on Answer over alternatives?**

Binary search directly over the monotonic answer space with a greedy feasibility check — ideal for min-max problems. Reach for it whenever you encounter 二分答案模板, Binary Search on Answer, binarySearchAnswer requirements.

**Q: What is the #1 interview pitfall with Binary Search on Answer?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
