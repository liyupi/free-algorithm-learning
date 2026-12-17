# 0-1 Knapsack (0-1 背包问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 Knapsack — Each item is taken 0 or 1 time — master the 2D table and reverse 1D rolling-array optimization. It runs in O(nW) time and O(W) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 Knapsack Whiteboard Diagram](../../../../assets/whiteboard/knapsack-en.jpg)

## Starting from Packing a Camping Suitcase

Suppose your suitcase holds at most `4` kg, and you face three indivisible items: a flashlight (weight `1`, value `15`), a tent (weight `3`, value `20`), and a generator (weight `4`, value `30`). Every item must be either fully packed (`1`) or left behind (`0`).

Greedy fails immediately: grabbing the single highest-value generator scores `30`, whereas flashlight + tent scores `35` within the exact same `4` kg limit. Even sorting by value-to-weight ratio breaks on indivisible items. Meanwhile, brute-forcing all $2^n$ subsets explodes past a trillion branches by `n = 40`.

## The Aha Moment: Build Optimal Sub-Capacities Row by Row

Dynamic Programming compresses exponential search into $O(n \cdot W)$ by defining `dp[i][w]` as the best value achievable using only the first `i` items inside capacity `w`. Facing item `i`, you have exactly two choices—skip it (copy `dp[i - 1][w]`) or pack it when `w >= wt[i]` (reserve `wt[i]` kg and earn `dp[i - 1][w - wt[i]] + val[i]`):

$$dp[i][w] = \max\big(dp[i-1][w],\; dp[i-1][w - wt_i] + val_i\big)$$

## Slow-Motion Table Fill (`W = 4`)

| Items considered | `w = 0` | `w = 1` | `w = 2` | `w = 3` | `w = 4` |
| --- | --- | --- | --- | --- | --- |
| None | `0` | `0` | `0` | `0` | `0` |
| + Flashlight (`wt=1, val=15`) | `0` | `15` | `15` | `15` | `15` |
| + Tent (`wt=3, val=20`) | `0` | `15` | `15` | `20` | `35` (`15 + 20`) |
| + Generator (`wt=4, val=30`) | `0` | `15` | `15` | `20` | `35` (`max(35, 30)`) |

## Why the 1D Space Optimization Must Loop Backward

Each row depends solely on entries from the previous row at smaller capacities `w - wt`. Compressing to one 1D array `dp[0..W]` cuts space to $O(W)$, but you **must iterate `w` from `capacity` down to `wt`**.

Watch what breaks if you loop forward on the flashlight (`wt = 1, val = 15`): `dp[1]` becomes `15`, then `dp[2]` reads the freshly overwritten `dp[1]` to become `30`, packing the exact same flashlight over and over (which actually turns the code into Unbounded Knapsack!). Looping backward guarantees `dp[w - wt]` still holds the untouched previous-row value, enforcing at most one copy per item.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(capacity, wt - 1, -1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function knapsack01(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i], val = values[i];
    // 必须倒序遍历容量，防止同一物品被重复选取
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function knapsack01(weights: number[], values: number[], capacity: number): number {
  const dp = new Array<number>(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i], val = values[i];
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Knapsack01 {
    public static int solve(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++) {
            int wt = weights[i], val = values[i];
            for (int w = capacity; w >= wt; w--) {
                dp[w] = Math.max(dp[w], dp[w - wt] + val);
            }
        }
        return dp[capacity];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

int knapsack01(const std::vector<int>& weights, const std::vector<int>& values, int capacity) {
    std::vector<int> dp(capacity + 1, 0);
    for (size_t i = 0; i < weights.size(); ++i) {
        for (int w = capacity; w >= weights[i]; --w) {
            dp[w] = std::max(dp[w], dp[w - weights[i]] + values[i]);
        }
    }
    return dp[capacity];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func Knapsack01(weights, values []int, capacity int) int {
	dp := make([]int, capacity+1)
	for i := range weights {
		wt, val := weights[i], values[i]
		for w := capacity; w >= wt; w-- {
			if cand := dp[w-wt] + val; cand > dp[w] {
				dp[w] = cand
			}
		}
	}
	return dp[capacity]
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdlib.h>

int knapsack01(const int weights[], const int values[], int n, int capacity) {
    int *dp = (int *)calloc(capacity + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int w = capacity; w >= weights[i]; w--) {
            int cand = dp[w - weights[i]] + values[i];
            if (cand > dp[w]) dp[w] = cand;
        }
    }
    int ans = dp[capacity];
    free(dp);
    return ans;
}
```

</details>

## Curated LeetCode Practice

- [#416 Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) (Medium)
- [#494 Target Sum](https://leetcode.com/problems/target-sum/) (Medium)
- [#474 Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/) (Medium)

## Frequently Asked Questions

**Q: Why does greedy by value or value-to-weight ratio fail for 0-1 Knapsack?**

Because items are indivisible. Picking a high-ratio item can leave unusable leftover capacity, losing to slightly lower-ratio items that pack the bag tightly. Greedy by ratio only works for Fractional Knapsack where items can be split.

**Q: What is the exact difference between iterating capacity backward vs forward in 1D Knapsack DP?**

Looping backward reads untouched previous-row states at dp[w - wt], enforcing at most one use per item (0-1 Knapsack). Looping forward reads already-updated current-row states, allowing unlimited copies of each item (Unbounded Knapsack).

**Q: In 1D 0-1 Knapsack, can I swap the outer item loop and inner backward capacity loop?**

No! Putting backward capacity on the outside and items on the inside means smaller slots dp[w - wt] are still zero when computing dp[w], so every capacity ends up holding at most a single item. Always keep items in the outer loop and backward capacity inside.

**Q: Which classic interview problems are secretly 0-1 Knapsack in disguise?**

Three famous disguises are Partition Equal Subset Sum (LC 416, subset summing to total/2), Target Sum (LC 494, counting subsets summing to (total + target)/2), and Ones and Zeroes (LC 474, two-dimensional capacity 0-1 Knapsack).

**Q: How does DP initialization change when the knapsack must be filled to EXACT capacity W?**

For 'at most W', initialize all dp[0..W] to 0. For 'exact capacity W', set dp[0] = 0 and initialize dp[1..W] to -Infinity (for max value), 0 (for way counts), or false (for reachability) so only exact combinations can propagate from 0.

**Q: Why is O(nW) called pseudo-polynomial time, and what if W is 10⁹?**

Because W takes only log₂ W bits to encode, O(nW) is exponential in input bit length (NP-Complete). When W is huge (10⁹) but total value is small, flip the DP state to min weight for a given value; when n <= 40, use Meet in the Middle.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
