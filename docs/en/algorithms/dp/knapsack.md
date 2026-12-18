# 0-1 Knapsack (0-1 背包问题)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 Knapsack is the flagship resource-allocation model in Dynamic Programming: given indivisible items that can each be taken at most once, it selects the subset that maximizes total value without exceeding capacity $W$.

Rather than brute-forcing $O(2^n)$ subsets, 0-1 Knapsack solves the problem in $O(n \cdot W)$ pseudo-polynomial time with a 2D state table, then collapses memory down to $O(W)$ using a backward-iterating 1D rolling array.

This take-or-skip recurrence powers cloud container bin packing, ad-budget allocation, e-commerce coupon bundling, and disguised interview classics like Partition Equal Subset Sum and Target Sum.

Lock in two core intuitions first: every state chooses the better of skipping or packing item $i$, and the 1D space optimization must iterate capacity **backward** so each item is never reused twice.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 Knapsack Whiteboard Diagram](../../../../assets/whiteboard/knapsack-en.jpg)

## Packing a Camping Suitcase Without Falling for Greedy

Picture packing a suitcase with a strict `4` kg weight limit from three indivisible items: a flashlight (weight `1`, score `15`), a tent (weight `3`, score `20`), and a portable generator (weight `4`, score `30`). Every item is either packed whole (`1`) or left behind (`0`).

Greedy fails immediately here. Grabbing the highest-value generator fills all `4` kg for only `30` points, whereas flashlight + tent fits the exact same `4` kg and scores `35`. Even sorting by value-per-kg fails when an indivisible high-ratio item leaves unusable leftover space. Meanwhile, testing all $2^n$ subsets blows past a trillion branches by `n = 40`.

## Breaking Choices Down Into a 2D State Table

Dynamic Programming compresses $O(2^n)$ search to $O(n \cdot W)$ by tracking every intermediate capacity `0..W`. Define `dp[i][w]` as **the maximum value achievable using only the first `i` items inside capacity `w`**.

![2D 0-1 Knapsack cell dp(i)(w) taking the max of top (skip) and top-left + val (pack)](../../../../assets/whiteboard/knapsack-2d-transition-en.jpg)

When considering item `i` with weight `wt` and value `val`, you have exactly two choices:

Skip item `i` and inherit the previous row's answer `dp[i - 1][w]`, or—when `w >= wt`—reserve `wt` kg for item `i` and add the best result achievable with the remaining capacity `dp[i - 1][w - wt] + val`.

$$dp[i][w] = \max\big(dp[i - 1][w],\; dp[i - 1][w - wt_i] + val_i\big)$$

## Slow-Motion 2D Table Trace (`W = 4`)

Tracing `weights = [1, 3, 4]` and `values = [15, 20, 30]` row by row reveals how `35` emerges cleanly:

| Items Considered | `w = 0` | `w = 1` | `w = 2` | `w = 3` | `w = 4` |
| --- | --- | --- | --- | --- | --- |
| First `0` items | `0` | `0` | `0` | `0` | `0` |
| + Flashlight (`wt=1, val=15`) | `0` | `15` | `15` | `15` | `15` |
| + Tent (`wt=3, val=20`) | `0` | `15` | `15` | `20` | `35` (`15 + 20`) |
| + Generator (`wt=4, val=30`) | `0` | `15` | `15` | `20` | `35` (`max(35, 0 + 30)`) |

Look at cell `(Tent, w = 4)`: skipping keeps `15`; taking reserves `3` kg, looks up `dp[1][1] = 15` from the previous row, and adds `20` to hit `35`. Keeping the full 2D table also lets you walk backward from `dp[n][W]` to reconstruct the exact chosen items.

## Why the 1D Space Optimization Must Loop Backward

Every row reads only the row directly above it (`i - 1`) at strictly smaller columns `w - wt`. Collapsing the 2D table into a single 1D array `dp[0..W]` cuts space to $O(W)$—provided the inner capacity loop walks **backward from `capacity` down to `wt`**.

![1D 0-1 Knapsack forward loop packing the flashlight four times vs. backward loop reading untouched previous-row slots](../../../../assets/whiteboard/knapsack-1d-reverse-loop-en.jpg)

Watch what happens if you mistakenly loop **forward** on the flashlight (`wt = 1, val = 15`) starting from `[0, 0, 0, 0, 0]`: `dp[1]` updates to `15`, then `dp[2]` reads the freshly updated `dp[1]` and becomes `30`, and by `dp[4]` you reach `60`—packing the exact same flashlight four times!

**Looping backward (`w = 4, 3, 2, 1`) ensures `dp[w - wt]` still holds the untouched value from row `i - 1`, strictly enforcing at most one copy per item.**

Never swap the outer item loop and inner backward capacity loop in 1D 0-1 Knapsack either—doing so leaves every smaller `dp[w - wt]` at `0` when computing `dp[w]`, capping each capacity to at most one single item.

| Strategy | Time | Space | Reconstructs Items | Best Use Case |
| --- | --- | --- | --- | --- |
| Brute-Force Subsets | $O(2^n)$ | $O(n)$ | Yes | Sanity checking tiny inputs (`n <= 20`) |
| 2D DP Table | $O(n \cdot W)$ | $O(n \cdot W)$ | Yes (backtrack) | Reporting exact chosen items & teaching |
| 1D Backward Rolling Array | $O(n \cdot W)$ | $O(W)$ | Value / count only | Standard interview & production choice |
| Value-Indexed Flipped DP | $O(n \cdot V)$ | $O(V)$ | Yes | Huge capacity `W` ($10^9$) with small total value `V` |

Because encoding `W` takes only $\log_2 W$ bits, $O(n \cdot W)$ is **pseudo-polynomial**; when `W` reaches $10^9$, flip the state dimension to value or switch to Meet-in-the-Middle.

## Where 0-1 Knapsack Powers Real-World Engineering

**Cloud Container & Batch Job Packing**: When a physical node has 32 GB of free memory and pending batch jobs require indivisible memory reservations, schedulers maximize priority throughput without breaching RAM limits using knapsack-style packing.

**Marketing & Ad-Budget Allocation**: Growth platforms choosing among indivisible sponsorship packages under a fixed quarterly budget maximize projected conversion ROI via 0-1 Knapsack optimization.

**E-Commerce Bundle & Coupon Checkout**: Checkout engines pick the optimal subset of discrete cart items or courses to cross a discount threshold cleanly or maximize total promotional savings.

**CDN Edge Cache Selection**: Edge servers with fixed SSD quotas decide which indivisible asset bundles or model shards to pin locally to maximize hit-rate value per gigabyte.

## 0-1 Knapsack vs. Unbounded vs. Fractional Knapsack

Use **0-1 Knapsack** (1D backward loop) when each item is indivisible and available once. Switch to [Unbounded Knapsack](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (1D forward loop) when items have unlimited copies. When items can be split arbitrarily—like grain or divisible bandwidth—skip DP completely and sort greedily by value-to-weight ratio in $O(n \log n)$ (**Fractional Knapsack**; see [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). For tiny `n <= 20` requiring every valid combination explicitly, [Subsets Backtracking](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) works directly.

## Build the 2D Table With Backtracking, Then Compress to 1D

Let's implement the full 2D table with exact item reconstruction first, then compress memory to $O(W)$ and apply the exact-fill template to Partition Equal Subset Sum (LC 416).

### 1. 2D DP Table With Selected-Item Reconstruction

#### 💻 2D 0-1 Knapsack Table With Item Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
def knapsack_2d_with_items(
    weights: list[int], values: list[int], capacity: int
) -> tuple[int, list[int]]:
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        wt, val = weights[i - 1], values[i - 1]
        for w in range(capacity + 1):
            dp[i][w] = dp[i - 1][w]
            if w >= wt:
                dp[i][w] = max(dp[i][w], dp[i - 1][w - wt] + val)

    chosen: list[int] = []
    rem = capacity
    for i in range(n, 0, -1):
        if dp[i][rem] != dp[i - 1][rem]:
            chosen.append(i - 1)
            rem -= weights[i - 1]
    chosen.reverse()
    return dp[n][capacity], chosen


if __name__ == "__main__":
    val, picked = knapsack_2d_with_items([1, 3, 4], [15, 20, 30], 4)
    assert val == 35 and picked == [0, 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function knapsack2DWithItems(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w]; // 不选第 i 件
      if (w >= wt) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
      }
    }
  }

  // 从右下角回溯还原选中的物品下标
  const chosen = [];
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (dp[i][rem] !== dp[i - 1][rem]) {
      chosen.push(i - 1);
      rem -= weights[i - 1];
    }
  }
  chosen.reverse();
  return { maxValue: dp[n][capacity], chosen };
}

// 运行露营装箱示例与贪心反例校验
const camp = knapsack2DWithItems([1, 3, 4], [15, 20, 30], 4);
const antiGreedy = knapsack2DWithItems([3, 2, 2], [18, 11, 11], 4);
console.log("露营装箱 -> 最大分:", camp.maxValue, "选中下标:", camp.chosen);
console.log("反贪心例 -> 最大分:", antiGreedy.maxValue, "选中下标:", antiGreedy.chosen);
console.log(
  camp.maxValue === 35 && camp.chosen.join(",") === "0,1" && antiGreedy.maxValue === 22
    ? "✅ 二维 0-1 背包与方案还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface KnapsackResult {
  maxValue: number;
  chosen: number[];
}

export function knapsack2DWithItems(
  weights: number[],
  values: number[],
  capacity: number
): KnapsackResult {
  const n = weights.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    new Array<number>(capacity + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (w >= wt) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
      }
    }
  }

  const chosen: number[] = [];
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (dp[i][rem] !== dp[i - 1][rem]) {
      chosen.push(i - 1);
      rem -= weights[i - 1];
    }
  }
  chosen.reverse();
  return { maxValue: dp[n][capacity], chosen };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Knapsack2D {
    public static int solve(int[] weights, int[] values, int capacity, List<Integer> chosen) {
        int n = weights.length;
        int[][] dp = new int[n + 1][capacity + 1];
        for (int i = 1; i <= n; i++) {
            int wt = weights[i - 1], val = values[i - 1];
            for (int w = 0; w <= capacity; w++) {
                dp[i][w] = dp[i - 1][w];
                if (w >= wt) {
                    dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
                }
            }
        }
        int rem = capacity;
        for (int i = n; i >= 1; i--) {
            if (dp[i][rem] != dp[i - 1][rem]) {
                chosen.add(i - 1);
                rem -= weights[i - 1];
            }
        }
        Collections.reverse(chosen);
        return dp[n][capacity];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <utility>

std::pair<int, std::vector<int>> knapsack2DWithItems(
    const std::vector<int>& weights,
    const std::vector<int>& values,
    int capacity
) {
    int n = static_cast<int>(weights.size());
    std::vector<std::vector<int>> dp(n + 1, std::vector<int>(capacity + 1, 0));

    for (int i = 1; i <= n; ++i) {
        int wt = weights[i - 1], val = values[i - 1];
        for (int w = 0; w <= capacity; ++w) {
            dp[i][w] = dp[i - 1][w];
            if (w >= wt) {
                dp[i][w] = std::max(dp[i][w], dp[i - 1][w - wt] + val);
            }
        }
    }

    std::vector<int> chosen;
    int rem = capacity;
    for (int i = n; i >= 1; --i) {
        if (dp[i][rem] != dp[i - 1][rem]) {
            chosen.push_back(i - 1);
            rem -= weights[i - 1];
        }
    }
    std::reverse(chosen.begin(), chosen.end());
    return {dp[n][capacity], chosen};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func Knapsack2DWithItems(weights, values []int, capacity int) (int, []int) {
	n := len(weights)
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, capacity+1)
	}
	for i := 1; i <= n; i++ {
		wt, val := weights[i-1], values[i-1]
		for w := 0; w <= capacity; w++ {
			dp[i][w] = dp[i-1][w]
			if w >= wt && dp[i-1][w-wt]+val > dp[i][w] {
				dp[i][w] = dp[i-1][w-wt] + val
			}
		}
	}
	var chosen []int
	rem := capacity
	for i := n; i >= 1; i-- {
		if dp[i][rem] != dp[i-1][rem] {
			chosen = append(chosen, i-1)
			rem -= weights[i-1]
		}
	}
	for l, r := 0, len(chosen)-1; l < r; l, r = l+1, r-1 {
		chosen[l], chosen[r] = chosen[r], chosen[l]
	}
	return dp[n][capacity], chosen
}
```

</details>


### 2. 1D Backward Space Optimization & Exact-Fill Partition (LC 416)

![Initialization contrast between at-most-W (all zeros) and exact-W (only dp(0) valid)](../../../../assets/whiteboard/knapsack-exact-vs-atmost-en.jpg)

#### 💻 1D Backward Rolling Array & Partition Equal Subset Sum

<details open>
<summary><b>Python</b></summary>

```python
def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(capacity, wt - 1, -1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]


def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for w in range(target, num - 1, -1):
            if dp[w - num]:
                dp[w] = True
    return dp[target]


if __name__ == "__main__":
    assert knapsack_01([1, 3, 4], [15, 20, 30], 4) == 35
    assert can_partition([1, 5, 11, 5]) is True
    assert can_partition([1, 2, 3, 5]) is False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function knapsack01(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    // 必须倒序遍历容量，防止同一件物品被重复放入
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

// 经典变种 LC 416：恰好装满总和一半（布尔型 0-1 背包）
function canPartition(nums) {
  const sum = nums.reduce((acc, x) => acc + x, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true; // 只有空集和为 0 是合法起点
  for (const num of nums) {
    for (let w = target; w >= num; w--) {
      if (dp[w - num]) dp[w] = true;
    }
  }
  return dp[target];
}

const maxVal = knapsack01([1, 3, 4], [15, 20, 30], 4);
const ok1 = canPartition([1, 5, 11, 5]);
const ok2 = canPartition([1, 2, 3, 5]);
console.log("一维 0-1 背包最大价值:", maxVal);
console.log("分割等和子集 [1,5,11,5]:", ok1, "| [1,2,3,5]:", ok2);
console.log(
  maxVal === 35 && ok1 === true && ok2 === false
    ? "✅ 一维倒序 0-1 背包与等和子集校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function knapsack01(weights: number[], values: number[], capacity: number): number {
  const dp = new Array<number>(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

export function canPartition(nums: number[]): boolean {
  const sum = nums.reduce((acc, x) => acc + x, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array<boolean>(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let w = target; w >= num; w--) {
      if (dp[w - num]) dp[w] = true;
    }
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Knapsack1D {
    public static int knapsack01(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++) {
            int wt = weights[i], val = values[i];
            for (int w = capacity; w >= wt; w--) {
                dp[w] = Math.max(dp[w], dp[w - wt] + val);
            }
        }
        return dp[capacity];
    }

    public static boolean canPartition(int[] nums) {
        int sum = 0;
        for (int x : nums) sum += x;
        if (sum % 2 != 0) return false;
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int num : nums) {
            for (int w = target; w >= num; w--) {
                if (dp[w - num]) dp[w] = true;
            }
        }
        return dp[target];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <numeric>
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

bool canPartition(const std::vector<int>& nums) {
    int sum = std::accumulate(nums.begin(), nums.end(), 0);
    if (sum % 2 != 0) return false;
    int target = sum / 2;
    std::vector<char> dp(target + 1, 0);
    dp[0] = 1;
    for (int num : nums) {
        for (int w = target; w >= num; --w) {
            if (dp[w - num]) dp[w] = 1;
        }
    }
    return dp[target] != 0;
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

func CanPartition(nums []int) bool {
	sum := 0
	for _, x := range nums {
		sum += x
	}
	if sum%2 != 0 {
		return false
	}
	target := sum / 2
	dp := make([]bool, target+1)
	dp[0] = true
	for _, num := range nums {
		for w := target; w >= num; w-- {
			if dp[w-num] {
				dp[w] = true
			}
		}
	}
	return dp[target]
}
```

</details>


## Disguised Interview Variants & What to Learn Next

Interviewers love disguising 0-1 Knapsack in four forms: **Exact-fill reachability** ([Partition Equal Subset Sum](https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), initializing `dp[0] = true` and rest `false`), **Subset way counting** (Target Sum LC 494, replacing `max` with `+=` and `dp[0] = 1`), **2D-cost knapsack** (Ones and Zeroes LC 474, two backward inner loops), and **Bounded Knapsack** (binary splitting finite item counts `1, 2, 4...` back into 0-1 items).

Continue your progression here:

1. Advance directly to [Unbounded Knapsack](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master forward loops and combination vs. permutation ordering.
2. Solve [Coin Change](https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to practice minimum-count DP initialization.
3. Practice [Partition Equal Subset Sum](https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away to lock in exact-fill 0-1 Knapsack.

## Curated LeetCode Practice

- [#416 Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) (Medium)
- [#494 Target Sum](https://leetcode.com/problems/target-sum/) (Medium)
- [#879 Profitable Schemes](https://leetcode.com/problems/profitable-schemes/) (Hard)
- [#474 Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/) (Medium)

## Frequently Asked Questions

**Q: Why does greedy by value or value-to-weight ratio fail for 0-1 Knapsack?**

Because items are indivisible. Picking a high-ratio item can leave unusable leftover capacity, losing to lower-ratio items that pack the capacity tightly. Ratio-greedy works only for Fractional Knapsack.

**Q: What is the exact difference between iterating capacity backward vs. forward in 1D Knapsack?**

Backward iteration reads untouched previous-row states at dp[w - wt], enforcing at most one use per item (0-1 Knapsack). Forward iteration reads freshly updated current-row states, allowing unlimited copies (Unbounded Knapsack).

**Q: Can you swap the outer item loop and inner backward capacity loop in 1D 0-1 Knapsack?**

No. With backward capacity outside, smaller slots dp[w - wt] are still zero when computing dp[w], capping every capacity at a single item. Always keep items outer and backward capacity inner.

**Q: How does initialization differ between 'at most W' and 'exact capacity W'?**

For 'at most W', initialize dp[0..W] to 0. For 'exact W', set dp[0] = 0 (or 1 / true) and dp[1..W] to -Infinity (or 0 / false) so only exact combinations propagate from 0.

**Q: Why is O(nW) called pseudo-polynomial time, and how do you handle W = 10^9?**

Because W occupies only log2 W input bits, O(nW) is exponential in bit length (NP-Complete). When W is huge (10^9) but total value V is small, flip DP to compute min weight per value in O(nV); when n <= 40, use Meet-in-the-Middle.

**Q: Which popular coding interview problems are secretly 0-1 Knapsack?**

Four famous disguises are Partition Equal Subset Sum (LC 416), Target Sum (LC 494), Last Stone Weight II (LC 1049), and Ones and Zeroes (LC 474, two-dimensional capacity).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
