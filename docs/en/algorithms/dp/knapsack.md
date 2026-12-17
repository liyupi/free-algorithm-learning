# 0-1 Knapsack (0-1 背包问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 Knapsack — Each item is taken 0 or 1 time — master the 2D table and reverse 1D rolling-array optimization. It runs in O(nW) time and O(W) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 Knapsack Whiteboard Diagram](../../../../assets/whiteboard/knapsack-en.jpg)

## 0-1 Knapsack in Plain English

You carry a backpack of capacity `W` and face `n` items. Each item can either be **taken (1)** or **skipped (0)**. Maximize total value without exceeding `W`.

Greedy (picking highest value-to-weight ratio) fails here because fractional items are not allowed. Dynamic Programming explores both choices cleanly without exponential recursion.

## Deriving the 2D Recurrence

Let `dp[i][w]` be the best value using the first `i` items inside capacity `w`. For item `i`:

1. **Skip item `i`**: keep `dp[i - 1][w]`.
2. **Take item `i`** (when `w >= wt[i]`): reserve `wt[i]` capacity and add its value → `dp[i - 1][w - wt[i]] + val[i]`.

$$dp[i][w] = \max\big(dp[i-1][w],\; dp[i-1][w - wt_i] + val_i\big)$$

## Why the 1D Space Optimization Must Loop Backward

When compressing to a 1D array `dp[w]`, updating `dp[w]` reads `dp[w - wt]` from the **previous row**.

- Looping **forward** overwrites `dp[w - wt]` early, allowing the same item to be picked multiple times (that's Unbounded Knapsack!).
- Looping **backward** from `W` down to `wt` guarantees `dp[w - wt]` still holds the untouched value from the previous item.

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

**Q: What are the time and space complexities of 0-1 Knapsack?**

0-1 Knapsack operates in O(nW) time and O(W) space.

**Q: What is the fastest way for beginners to master 0-1 Knapsack?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose 0-1 Knapsack over alternatives?**

Each item is taken 0 or 1 time — master the 2D table and reverse 1D rolling-array optimization. Reach for it whenever you encounter 0-1 背包问题, 0-1 Knapsack, knapsack requirements.

**Q: What is the #1 interview pitfall with 0-1 Knapsack?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
