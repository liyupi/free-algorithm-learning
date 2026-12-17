# 0-1 背包问题 (0-1 Knapsack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 背包问题（0-1 Knapsack）是每件物品只能选或不选，掌握二维表与一维倒序遍历精髓，通杀海量组合装包变型题。时间复杂度为 O(nW)，空间复杂度为 O(W)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 背包问题 Whiteboard Diagram](../../../../assets/whiteboard/knapsack-zh.jpg)

## 一句话听懂 0-1 背包

你背着一个最多承重 `W` 公斤的背包去寻宝，地上有 `n` 件宝物，每件只有 **选（1）** 或 **不选（0）** 两种选择，怎么装才能让总价值最高？

很多人一上来就想用「按性价比排序贪心」，结果立马翻车！比如背包容量 4：物品 A（重 1 价值 15）、物品 B（重 3 价值 20）、物品 C（重 4 价值 30）。A + B 装满得 35，比直接拿 C 的 30 更高。

## 二维 DP 状态转移怎么推？

定义 `dp[i][w]`：面对前 `i` 件物品，背包容量为 `w` 时能装出的最大价值。面对第 `i` 件物品，只有两条路：

1. **不选它**：最大价值直接照抄上一行 `dp[i - 1][w]`。
2. **选它**（前提是装得下 `w >= weight[i]`）：腾出 `weight[i]` 的空间给它，收益是 `dp[i - 1][w - weight[i]] + value[i]`。

两者取 `max` 就写完了状态转移方程：

$$dp[i][w] = \max\big(dp[i-1][w],\; dp[i-1][w - wt_i] + val_i\big)$$

## 为什么一维滚动数组必须「倒序遍历容量」？

这是面试官最爱追问的问题！因为计算 `dp[w]` 时，我们需要用到**上一行左边**的旧值 `dp[w - wt]`。

- 如果从左往右正序覆盖，`dp[w - wt]` 已经被当前物品更新过了，相当于同一件物品被放进包里好几次（那就变成完全背包了！）。
- 从右往左倒序遍历时，左边的 `dp[w - wt]` 还是上一行没被碰过的旧数据，保证每件物品最多只用 1 次！

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#416 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/) (Medium)
- [#494 目标和](https://leetcode.cn/problems/target-sum/) (Medium)
- [#474 一和零](https://leetcode.cn/problems/ones-and-zeroes/) (Medium)

## 常见问题 (FAQ)

**Q: 0-1 背包问题 的时间和空间复杂度分别是多少？**

0-1 背包问题 的核心时间复杂度为 O(nW)，空间复杂度为 O(W)。

**Q: 零基础怎么最快掌握 0-1 背包问题？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 0-1 背包问题？**

每件物品只能选或不选，掌握二维表与一维倒序遍历精髓，通杀海量组合装包变型题。 遇到 0-1 背包问题、0-1 Knapsack、knapsack 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 0-1 背包问题 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
