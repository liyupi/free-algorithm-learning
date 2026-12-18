# Unbounded Knapsack (完全背包问题)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Unbounded Knapsack extends 0-1 Knapsack by allowing unlimited copies of every item type inside a fixed capacity $W$.

Two core insights unlock the entire family. First, an algebraic collapse shrinks the naive $O(n \cdot W^2)$ copy-count loop down to $O(n \cdot W)$—in 1D space, simply flipping the inner capacity loop from backward to **forward** lets each item chain infinitely. Second, when counting ways, loop order decides everything: iterating items outside counts **combinations**, while iterating capacity outside counts **permutations**.

This pattern powers industrial rod/cutting-stock optimization, homogeneous cloud instance provisioning, loyalty-point redemptions, and interview classics like Coin Change II, Perfect Squares, and Word Break.

Keep one crisp rule front and center: 1D forward capacity loops allow unlimited reuse, outer-items counts combinations, and outer-capacity counts permutations.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

![Unbounded Knapsack Whiteboard Diagram](../../../../assets/whiteboard/unboundedKnapsack-en.jpg)

## Stocking a Snack Cart From Unlimited Shelves

Imagine stocking a `5`-liter snack cart for a team retreat from shelves with **unlimited stock**: mini nut packs (size `1`, score `3`), chip bags (size `2`, score `7`), and gift boxes (size `3`, score `11`). Unlike [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), you may grab any item as many times as you like.

Even with unlimited copies, sorting by value-per-liter greedily still fails whenever indivisible sizes leave unusable leftover space (for example, capacity `4` with size `3` worth `10` and size `2` worth `6`: greedy grabs `3` for `10`, whereas two size-`2` items score `12`).

## Collapsing the Naive $O(n \cdot W^2)$ Copy Loop to $O(n \cdot W)$

The naive 2D recurrence explicitly enumerates taking `k = 0, 1, 2, ...` copies of item `i`:

![Same-row dp(i)(w - wt) + val algebraically absorbs all k = 1, 2, 3... copy branches in one lookup](../../../../assets/whiteboard/unboundedKnapsack-2d-collapse-en.jpg)

$$dp[i][w] = \max_{0 \le k \cdot wt_i \le w} \big(dp[i - 1][w - k \cdot wt_i] + k \cdot val_i\big)$$

Expanding `dp[i][w]` alongside `dp[i][w - wt]` reveals a clean algebraic collapse: adding `val` to every term inside `dp[i][w - wt]` reproduces every `k >= 1` branch of `dp[i][w]` in one shot!

**One single lookup on the current row—`dp[i][w - wt] + val`—absorbs the entire `k` loop, cutting time from $O(n \cdot W^2)$ straight back to $O(n \cdot W)$.**

$$dp[i][w] = \max\big(dp[i - 1][w],\; dp[i][w - wt_i] + val_i\big)$$

Notice the lone subscript difference from 0-1 Knapsack: the right term reads row `i` instead of row `i - 1`.

## Why Flipping the 1D Loop Forward Unlocks Unlimited Reuse

Compressing to a 1D array `dp[0..W]`, looping capacity **forward from `wt` up to `capacity`** guarantees that when computing `dp[w]`, `dp[w - wt]` has **already been updated with item `i`** during the current pass—naturally chaining 1 copy, 2 copies, 3 copies, and beyond.

![Forward sweep chaining Chips (wt=2, val=7) from dp(0) -> dp(2)=7 -> dp(4)=14 in a single pass](../../../../assets/whiteboard/unboundedKnapsack-forward-chain-en.jpg)

| Pass / Item Added | `dp[0]` | `dp[1]` | `dp[2]` | `dp[3]` | `dp[4]` | `dp[5]` |
| --- | --- | --- | --- | --- | --- | --- |
| Initial | `0` | `0` | `0` | `0` | `0` | `0` |
| + Nuts (`wt=1, val=3`) | `0` | `3` | `6` | `9` | `12` | `15` |
| + Chips (`wt=2, val=7`) | `0` | `3` | `7` | `10` | `14` | `17` |
| + Gift Box (`wt=3, val=11`) | `0` | `3` | `7` | `11` | `14` | `18` |

On the Chips row, `dp[2]` updates to `7`, and two steps later `dp[4]` reads that fresh `dp[2]` to reach `14` (two bags of chips). On the Gift Box row, `dp[5] = dp[2] + 11 = 18` locks in one Chips + one Gift Box.

## The Interview Superpower Loop Order Controls Combinations vs. Permutations

When computing a maximum value or minimum count, either forward loop order yields the same optimum. The moment you switch to **counting ways** (`dp[w] += dp[w - coin]`, `dp[0] = 1`), loop order changes the mathematical meaning completely.

![Coins (1, 2) making 3: outer-items yields 2 combinations vs. outer-capacity yielding 3 permutations](../../../../assets/whiteboard/unboundedKnapsack-comb-vs-perm-en.jpg)

Compare both orders on `coins = [1, 2]` and `target = 3`:

| Loop Order | Intuition | `dp[0..3]` Evolution | Ways Counted for `3` |
| --- | --- | --- | --- |
| Items outer, Capacity inner | Finalize all `1`s before adding `2`s | After `1`: `[1,1,1,1]`; After `2`: `[1,1,2,2]` | `2` combinations: `{1,1,1}`, `{1,2}` |
| Capacity outer, Items inner | Any coin can be appended as the final step | `w=1:[1,1,0,0]`; `w=2:[1,1,2,0]`; `w=3:[1,1,2,3]` | `3` permutations: `1+1+1`, `1+2`, `2+1` |

**Keep items in the outer loop to count unordered combinations (LC 518), and put capacity in the outer loop to count ordered permutations (LC 377).**

| Implementation | Time | Space | Primary Role |
| --- | --- | --- | --- |
| Naive 3-Loop Copy Enum | $O(n \cdot W^2)$ | $O(n \cdot W)$ | Initial derivation only |
| Collapsed 2D Table | $O(n \cdot W)$ | $O(n \cdot W)$ | Clear state lineage & path reconstruction |
| 1D Forward (Items Outer) | $O(n \cdot W)$ | $O(W)$ | Max value, min count, combination count (LC 518) |
| 1D Forward (Capacity Outer) | $O(n \cdot W)$ | $O(W)$ | Ordered permutation count (LC 377), Word Break (LC 139) |

## Where Unbounded Knapsack Powers Real-World Engineering

**Industrial Rod Cutting & Cutting-Stock Optimization**: Steel, lumber, and fabric plants cut standard raw lengths into repeatable customer sizes; Unbounded Knapsack maximizes sale value while minimizing scrap.

**Cloud Instance Fleet Provisioning**: Provisioning repeatable instance tiers (2C4G, 4C8G, 8C16G) inside a fixed monthly budget maximizes cluster QPS throughput directly via unbounded packing.

**Payment Denomination & Channel Splitting**: Settlement routers split large payouts into reusable standard channel limits or fixed voucher denominations to minimize transaction fees.

**Loyalty Points Redemption Engines**: Reward storefronts where users can redeem multiple copies of perks or compute vouchers find the highest-value bundle for any point balance.

## Unbounded Knapsack vs. 0-1 Knapsack vs. Backtracking

The sole code delta between [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and Unbounded Knapsack in 1D is reversing the capacity loop direction. [Coin Change](https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) specializes Unbounded Knapsack to minimum exact-fill count. If a prompt demands listing every concrete subset explicitly (such as LC 39 Combination Sum), switch to [Combinations Backtracking](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning); whenever only counts or optima are required, DP wins by orders of magnitude.

## Build Max-Value Rod Cutting and Combinations vs. Permutations

Let's test both halves in two progressive runnable labs.

### 1. 1D Forward Unbounded Knapsack & Rod Cutting

#### 💻 1D Forward Unbounded Knapsack & Rod Cutting

<details open>
<summary><b>Python</b></summary>

```python
def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(wt, capacity + 1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]


def rod_cutting(prices: list[int], rod_len: int) -> int:
    lengths = list(range(1, len(prices) + 1))
    return unbounded_knapsack(lengths, prices, rod_len)


if __name__ == "__main__":
    assert unbounded_knapsack([1, 2, 3], [3, 7, 11], 5) == 18
    assert unbounded_knapsack([3, 2], [10, 6], 4) == 12
    assert rod_cutting([1, 5, 8, 9, 10, 17, 17, 20], 8) == 22
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function unboundedKnapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    // 正序遍历容量，让同一件物品在本轮内可以无限次重复叠加
    for (let w = wt; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

// 经典应用：钢条切割（长度 1..n 分别对应 prices[0..n-1]）
function rodCutting(prices, rodLen) {
  const lengths = prices.map((_, idx) => idx + 1);
  return unboundedKnapsack(lengths, prices, rodLen);
}

const snackBest = unboundedKnapsack([1, 2, 3], [3, 7, 11], 5);
const antiGreedy = unboundedKnapsack([3, 2], [10, 6], 4);
const rodBest = rodCutting([1, 5, 8, 9, 10, 17, 17, 20], 8);
console.log("团建零食最高满意度 (W=5):", snackBest);
console.log("反贪心例最高价值 (W=4):  ", antiGreedy);
console.log("钢条切割最大收益 (L=8):  ", rodBest);
console.log(
  snackBest === 18 && antiGreedy === 12 && rodBest === 22
    ? "✅ 完全背包与钢条切割校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function unboundedKnapsack(
  weights: number[],
  values: number[],
  capacity: number
): number {
  const dp = new Array<number>(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    for (let w = wt; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

export function rodCutting(prices: number[], rodLen: number): number {
  const lengths = prices.map((_, idx) => idx + 1);
  return unboundedKnapsack(lengths, prices, rodLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class UnboundedKnapsack {
    public static int solve(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++) {
            int wt = weights[i], val = values[i];
            for (int w = wt; w <= capacity; w++) {
                dp[w] = Math.max(dp[w], dp[w - wt] + val);
            }
        }
        return dp[capacity];
    }

    public static int rodCutting(int[] prices, int rodLen) {
        int[] lengths = new int[prices.length];
        for (int i = 0; i < prices.length; i++) lengths[i] = i + 1;
        return solve(lengths, prices, rodLen);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

int unboundedKnapsack(const std::vector<int>& weights, const std::vector<int>& values, int capacity) {
    std::vector<int> dp(capacity + 1, 0);
    for (size_t i = 0; i < weights.size(); ++i) {
        for (int w = weights[i]; w <= capacity; ++w) {
            dp[w] = std::max(dp[w], dp[w - weights[i]] + values[i]);
        }
    }
    return dp[capacity];
}

int rodCutting(const std::vector<int>& prices, int rodLen) {
    std::vector<int> lengths(prices.size());
    for (size_t i = 0; i < prices.size(); ++i) lengths[i] = static_cast<int>(i) + 1;
    return unboundedKnapsack(lengths, prices, rodLen);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func UnboundedKnapsack(weights, values []int, capacity int) int {
	dp := make([]int, capacity+1)
	for i := range weights {
		wt, val := weights[i], values[i]
		for w := wt; w <= capacity; w++ {
			if cand := dp[w-wt] + val; cand > dp[w] {
				dp[w] = cand
			}
		}
	}
	return dp[capacity]
}

func RodCutting(prices []int, rodLen int) int {
	lengths := make([]int, len(prices))
	for i := range prices {
		lengths[i] = i + 1
	}
	return UnboundedKnapsack(lengths, prices, rodLen)
}
```

</details>


### 2. Loop-Order Proof Combinations (LC 518) vs. Permutations (LC 377)

#### 💻 Combinations (LC 518) vs. Permutations (LC 377) Loop Order

<details open>
<summary><b>Python</b></summary>

```python
def count_combinations(coins: list[int], target: int) -> int:
    dp = [0] * (target + 1)
    dp[0] = 1
    for coin in coins:
        for w in range(coin, target + 1):
            dp[w] += dp[w - coin]
    return dp[target]


def count_permutations(coins: list[int], target: int) -> int:
    dp = [0] * (target + 1)
    dp[0] = 1
    for w in range(1, target + 1):
        for coin in coins:
            if w >= coin:
                dp[w] += dp[w - coin]
    return dp[target]


if __name__ == "__main__":
    assert count_combinations([1, 2], 3) == 2
    assert count_permutations([1, 2], 3) == 3
    assert count_combinations([1, 2, 5], 5) == 4
    assert count_permutations([1, 2, 5], 5) == 9
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 外层物品、内层正序容量 -> 无序组合数（LC 518 零钱兑换 II）
function countCombinations(coins, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) {
    for (let w = coin; w <= target; w++) {
      dp[w] += dp[w - coin];
    }
  }
  return dp[target];
}

// 2. 外层正序容量、内层物品 -> 有序排列数（LC 377 组合总和 IV）
function countPermutations(coins, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let w = 1; w <= target; w++) {
    for (const coin of coins) {
      if (w >= coin) dp[w] += dp[w - coin];
    }
  }
  return dp[target];
}

const c1 = countCombinations([1, 2], 3);
const p1 = countPermutations([1, 2], 3);
const c2 = countCombinations([1, 2, 5], 5);
const p2 = countPermutations([1, 2, 5], 5);
console.log("[1, 2] 凑 3    -> 组合数:", c1, "| 排列数:", p1);
console.log("[1, 2, 5] 凑 5 -> 组合数:", c2, "| 排列数:", p2);
console.log(
  c1 === 2 && p1 === 3 && c2 === 4 && p2 === 9
    ? "✅ 完全背包组合数与排列数循环顺序校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function countCombinations(coins: number[], target: number): number {
  const dp = new Array<number>(target + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) {
    for (let w = coin; w <= target; w++) {
      dp[w] += dp[w - coin];
    }
  }
  return dp[target];
}

export function countPermutations(coins: number[], target: number): number {
  const dp = new Array<number>(target + 1).fill(0);
  dp[0] = 1;
  for (let w = 1; w <= target; w++) {
    for (const coin of coins) {
      if (w >= coin) dp[w] += dp[w - coin];
    }
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CombVsPermKnapsack {
    public static int countCombinations(int[] coins, int target) {
        int[] dp = new int[target + 1];
        dp[0] = 1;
        for (int coin : coins) {
            for (int w = coin; w <= target; w++) {
                dp[w] += dp[w - coin];
            }
        }
        return dp[target];
    }

    public static int countPermutations(int[] coins, int target) {
        int[] dp = new int[target + 1];
        dp[0] = 1;
        for (int w = 1; w <= target; w++) {
            for (int coin : coins) {
                if (w >= coin) dp[w] += dp[w - coin];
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

int countCombinations(const std::vector<int>& coins, int target) {
    std::vector<int> dp(target + 1, 0);
    dp[0] = 1;
    for (int coin : coins) {
        for (int w = coin; w <= target; ++w) {
            dp[w] += dp[w - coin];
        }
    }
    return dp[target];
}

int countPermutations(const std::vector<int>& coins, int target) {
    std::vector<int> dp(target + 1, 0);
    dp[0] = 1;
    for (int w = 1; w <= target; ++w) {
        for (int coin : coins) {
            if (w >= coin) dp[w] += dp[w - coin];
        }
    }
    return dp[target];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func CountCombinations(coins []int, target int) int {
	dp := make([]int, target+1)
	dp[0] = 1
	for _, coin := range coins {
		for w := coin; w <= target; w++ {
			dp[w] += dp[w-coin]
		}
	}
	return dp[target]
}

func CountPermutations(coins []int, target int) int {
	dp := make([]int, target+1)
	dp[0] = 1
	for w := 1; w <= target; w++ {
		for _, coin := range coins {
			if w >= coin {
				dp[w] += dp[w-coin]
			}
		}
	}
	return dp[target]
}
```

</details>


## Common Variants & What to Learn Next

Two famous interview classics drop straight out of this template: [Perfect Squares](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (minimum exact-fill Unbounded Knapsack using `1, 4, 9...`) and [Word Break](https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (order-sensitive boolean permutation Unbounded Knapsack with prefix length in the outer loop).

Next steps:

1. Master minimum-count sentinel handling in [Coin Change](https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Solve [Perfect Squares](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Word Break](https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to practice both min-count and order-sensitive variants.
3. Explore [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) next to contrast independent cuts against subinterval merging.

## Curated LeetCode Practice

- [#518 Coin Change II](https://leetcode.com/problems/coin-change-ii/) (Medium)
- [#377 Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) (Medium)
- [#279 Perfect Squares](https://leetcode.com/problems/perfect-squares/) (Medium)
- [#139 Word Break](https://leetcode.com/problems/word-break/) (Medium)
- [#322 Coin Change](https://leetcode.com/problems/coin-change/) (Medium)

## Frequently Asked Questions

**Q: Does swapping outer and inner loop order change the result when maximizing value in Unbounded Knapsack?**

No — for max value or min count, either forward loop order computes the exact same optimum. Loop order only changes the answer when counting distinct ways (combinations vs. permutations).

**Q: What is the easiest mental model to remember why outer-item gives combinations and outer-capacity gives permutations?**

Think of the outer loop as the decision timeline: items-outer locks all copies of coin A before ever touching coin B (fixed canonical order = combinations); capacity-outer lets every target sum end with any coin (every order counted = permutations).

**Q: How does the classic Rod Cutting problem map onto Unbounded Knapsack?**

Rod Cutting is a 1-to-1 instance of Unbounded Knapsack where rod length n is capacity W, each cut length L is item weight, and price[L] is item value with unlimited cuts per length.

**Q: Can you optimize Unbounded Knapsack with huge capacity by greedily taking the best-ratio item first?**

Yes in competitive optimization: beyond a bounded threshold proportional to maxWeight², the highest value-to-weight item dominates. For typical interview capacities (W <= 10^5), standard O(nW) 1D DP is fast and completely exact.

**Q: How do you handle Bounded Knapsack where item i has a finite stock limit count[i]?**

Use binary splitting: break stock count[i] into powers of two plus remainder (e.g., 13 -> 1, 2, 4, 6), creating bundled 0-1 items that span every quantity 0..count[i], then run standard backward 0-1 Knapsack in O(W · sum(log count)).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
