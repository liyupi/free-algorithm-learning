# 0-1 背包问题 (0-1 Knapsack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 背包问题（0-1 Knapsack），每件物品只能选或不选，掌握二维表与一维倒序遍历精髓，通杀海量组合装包变型题。它的典型时间复杂度为 O(nW)，空间复杂度为 O(W)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 背包问题 Whiteboard Diagram](../../../../assets/whiteboard/knapsack-zh.jpg)

## 去海岛露营怎么装箱

鱼皮周末准备去海岛露营，行李箱最大承重只有 `4` 公斤。地上摆着 `3` 件不能劈成两半带的装备，分别是手电筒（重 `1` 公斤、实用分 `15`）、帐篷（重 `3` 公斤、实用分 `20`）和便携发电机（重 `4` 公斤、实用分 `30`）。

每件装备都只有两个选择，要么整件装进箱子（记作 `1`），要么干脆放弃（记作 `0`）。怎么挑选组合，才能在不超过 `4` 公斤的前提下拿到最高实用分？

不少初学者第一次遇上 0-1 背包，下意识会想拿贪心偷懒。比如盯着分值最高的发电机拿，只能拿 `30` 分；可「手电筒 + 帐篷」刚好也是 `4` 公斤，总分却高达 `35` 分！

那改成按「单位重量性价比」从高到低选行不行？照样会翻车。假如箱子承重 `4` 公斤，物品甲重 `3` 值 `18`（性价比 `6`），物品乙和丙各重 `2` 值 `11`（性价比 `5.5`），优先拿甲只得 `18` 分，剩下的 `1` 公斤全浪费了，远不如拿「乙 + 丙」的 `22` 分。

既然贪心靠不住，那干脆暴力递归把「选或不选」的全部分支都试一遍呢？`3` 件装备确实只有 $2^3 = 8$ 种方案，可一旦物品涨到 `40` 件，方案数就会飙破一万亿，什么电脑都得当场卡死。

## 用一张表格拆解决策

动态规划能把 $O(2^n)$ 指数爆炸压成 $O(n \cdot W)$，靠的是把大问题拆成一连串能复用的小问题。我们画一张二维表格 `dp[i][w]`，表示「**只考虑前 `i` 件物品、箱子承重只有 `w` 公斤时，能装出的最高价值**」。

站在表格第 `i` 行面对第 `i` 件物品时，决策瞬间清晰得只剩两条路。

如果不选这件物品，最高价值直接照抄上一行同一列的 `dp[i - 1][w]`。如果箱子装得下（`w >= wt[i]`）并且决定选它，就要先空出 `wt[i]` 公斤给它，剩下的 `w - wt[i]` 公斤交给前 `i - 1` 件物品发挥最高水平，总收益就是 `dp[i - 1][w - wt[i]] + val[i]`。

两条路里挑分值更高的那条，就写出了 0-1 背包最核心的状态转移方程。

$$dp[i][w] = \max\big(dp[i-1][w],\; dp[i-1][w - wt_i] + val_i\big)$$

## 一步步手算填表过程

我们把露营装备 `weights = [1, 3, 4]`、`values = [15, 20, 30]` 逐行填进表里，亲眼看看最佳答案 `35` 是怎么浮出来的。

| 考虑的物品范围 | 容量 `w = 0` | 容量 `w = 1` | 容量 `w = 2` | 容量 `w = 3` | 容量 `w = 4` |
| --- | --- | --- | --- | --- | --- |
| 前 `0` 件（空选） | `0` | `0` | `0` | `0` | `0` |
| 加入手电筒（重 `1` 值 `15`） | `0` | `15` | `15` | `15` | `15` |
| 加入帐篷（重 `3` 值 `20`） | `0` | `15` | `15` | `20` | `35`（`15 + 20`） |
| 加入发电机（重 `4` 值 `30`） | `0` | `15` | `15` | `20` | `35`（`max(35, 0+30)`） |

盯紧第三行最右边那一格（加入帐篷、`w = 4`）。不选帐篷继承上一行的 `15` 分；选帐篷要腾出 `3` 公斤，剩余 `4 - 3 = 1` 公斤去查上一行的 `dp[1][1] = 15`，加上帐篷的 `20` 分正好凑出 `35` 分！

到了第四行面对发电机时，`max(35, dp[2][0] + 30) = 35`，表格干脆利落地证明了发电机并不划算。

## 滚动数组为何倒序遍历

仔细瞧瞧上面那张表，算第 `i` 行时永远只用得到**紧邻的上一行 `i - 1`**，而且查的列坐标 `w - wt` 永远落在当前 `w` 的**左边**。所以我们完全能把二维表压成一条长度为 `W + 1` 的一维数组 `dp`，空间复杂度从 $O(nW)$ 直降到 $O(W)$。

可写成一维数组后，内层容量循环**必须从右往左倒序遍历（`for (let w = capacity; w >= wt; w--)`）**。为什么正序遍历会当场翻车？拿手电筒（重 `1` 值 `15`）从初始全零数组 `[0, 0, 0, 0, 0]` 现场试错一遍你就全懂了。

要是错误地**从左往右正序遍历** `w = 1, 2, 3, 4`，算 `w = 1` 时 `dp[1]` 刚被改成 `15`；紧接着算 `w = 2` 时程序去读 `dp[1]`，读到的早就不是上一行的 `0`，而是刚才被手电筒刷新过的 `15`，结果算出 `dp[2] = 30`！等算到 `w = 4` 时 `dp[4]` 竟然飙到了 `60`，等于把同一把手电筒塞进了箱子四次。顺便提一句，这种允许同一件物品无限次拿的写法，恰好对应另一大经典模型**完全背包**。

**反过来从右往左倒序遍历 `w = 4, 3, 2, 1`，算 `dp[4]` 时左侧的 `dp[3]` 还没被本轮碰过，里面稳稳存着上一行的旧数据 `0`，于是算出 `dp[4] = 15`。**

后面依次更新 `dp[3]`、`dp[2]`、`dp[1]` 全都读的是上一行的旧值，稳稳保证了每件装备最多只装一次。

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

**Q: 为什么 0-1 背包不能按「价值最高」或「性价比最高」做贪心？**

因为 0-1 背包里的物品不可拆分。贪心选了性价比高的大件物品后，剩下的零头空间可能放不下任何其他物品而被白白浪费，反而输给几件性价比稍低却恰好把空间填满的组合。只有物品允许切分成任意小数的「分数背包（Fractional Knapsack）」才能用性价比贪心拿到最优解。

**Q: 一维滚动数组写 0-1 背包时，倒序遍历容量和正序遍历容量有什么本质区别？**

倒序遍历时，计算 dp[w] 读取的 dp[w - wt] 还没有被当前物品覆盖，它代表上一行的旧状态，因此每件物品严格最多只用 1 次（0-1 背包）。正序遍历时，dp[w - wt] 刚刚被当前物品更新过，再次使用相当于把同一件物品又塞了一次，因此正序遍历恰好对应每件物品无限供应的「完全背包」。

**Q: 一维 0-1 背包里，能不能把外层「遍历物品」和内层「倒序遍历容量」两层循环颠倒过来？**

绝对不能！如果把容量循环放在外层、物品循环放在内层，由于容量从大到小推进，当你处理每个容量 w 时，比它小的 dp[w - wt] 全都还是初始值 0，结果每个背包容量 dp[w] 里最多只能装下 1 件物品！在 1D 0-1 背包里，必须固定「外层遍历物品、内层倒序遍历容量」。

**Q: 面试里遇到哪些伪装题，其实底层都是 0-1 背包模型？**

最著名的三道伪装题是：「分割等和子集（LC 416）」（问能否挑出若干数恰好凑出 sum / 2，把每个数字同时当作重量和价值）、「目标和（LC 494）」（给数字加正负号凑出 target，推导出正数子集和为 (sum + target) / 2，转化为 0-1 背包求方案数）以及「一和零（LC 474）」（同时受限于 0 的个数和 1 的个数的二维费用 0-1 背包）。

**Q: 如果题目要求「恰好装满容量 W」而不是「不超过容量 W」，初始化代码要怎么改？**

求「不超过容量 W 的最大价值」时，所有容量都合法，因此整个 dp 数组全部初始化为 0。但要求「恰好装满 W」时，初始只有容量 0 是合法的（dp[0] = 0），其余 dp[1..W] 必须全部初始化为负无穷（-Infinity，求方案数时为 0，求布尔可行性时为 false），确保最终状态一定是从 dp[0] 精确累加转移过来的。

**Q: 为什么 0-1 背包的 O(nW) 被称为「伪多项式时间复杂度」？当容量 W 高达 10⁹ 时怎么办？**

因为输入中表示整数 W 只需要 log₂ W 个比特位，O(nW) 实际上相对于输入比特长度是指数级的，因此 0-1 背包本质上属于 NP-Complete 问题。当容量 W 高达 10⁹ 而物品数量 n 或总价值 V 很小时，不能按容量开数组，可以翻转状态定义（以总价值为下标求最小重量），或当 n <= 40 时改用折半搜索（Meet in the Middle）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
