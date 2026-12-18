# 区间 DP (Interval DP)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

区间 DP 是以一段连续子区间 `[i, j]` 作为动态规划状态，通过把大区间拆分成更短的左右子区间合并求解的高阶动态规划范式，专门攻克石子合并、戳气球、切木棍与最长回文子序列这类「顺序影响全局代价」的难题。

因为计算长区间 `dp[i][j]` 必须提前拿到里面所有更短子区间的答案，自底向上填表绝不能按左端点 `i` 正序傻扫，而必须坚持「外层按区间长度 `len` 从短到长枚举」的黄金铁律，整张二维表呈现出沿着主对角线一层层向右上角推进的独特形态。

从自然语言处理的 CYK 句法解析、生物信息学的 RNA 碱基折叠预测，到编译原理里的最优二叉搜索树与矩阵链加括号优化，工程界大量树形合并与切分决策都依赖区间 DP。

初学区间 DP 只要死死记住两件事就能通关，小区间先算好、大区间枚举分界点 `k` 拼起来，典型复杂度为 $O(n^3)$ 时间与 $O(n^2)$ 空间。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n³)` | `O(n²)` | `O(n³)` |

![区间 DP Whiteboard Diagram](../../../../assets/whiteboard/intervalDp-zh.jpg)

## 从一排石子合并认清区间 DP

鱼皮在书桌上排了 4 堆小积木，重量分别是 `[3, 2, 4, 1]`。游戏规则是每次只能把**相邻的两堆**合成一堆，每次合并消耗的体力等于这两堆的重量总和，目标是用最少的体力把 4 堆全部合并成 1 大堆。

你会马上发现，合并顺序不同，体力消耗差别非常大。

如果贪心地先合最小的 `(2 + 1)` 行不行？不行，`2` 和 `1` 根本不相邻！如果按相邻里挑最小的先合 `(3, 2)` 得 `5`，再合 `(4, 1)` 得 `5`，再把 `5` 和 `5` 合成 `10`，总计消耗 `5 + 5 + 10 = 20`。可要是反过来先合 `(2, 4)` 得 `6`、再合 `(6, 1)` 得 `7`、再合 `(3, 7)` 得 `10`，体力直接涨到了 `23`！

如果照着线性 DP 的习惯只设一维 `dp[i]`，很快就会撞墙。因为把整排 `[0, 3]` 合成最终那一堆之前，**倒数第一步**必然是把左半段 `[0, k]` 合成的一大堆，和右半段 `[k + 1, 3]` 合成的一大堆拼在一起！这里断点 `k` 可以落在 `0`、`1` 或 `2` 任意一处，右半段 `[k + 1, 3]` 根本是从中间开始的区间，一维前缀状态压根表示不出来。

于是**区间 DP**顺理成章地登场了。我们直接把连续闭区间 `[i, j]` 作为状态，定义 `dp[i][j]` 表示「把第 `i` 堆到第 `j` 堆全部合成 1 堆所需要的最小体力」。

不管 `[i, j]` 内部经历过多少花里胡哨的合并，压轴那一次合并消耗的体力永远是整个区间 `[i, j]` 的重量总和 `sum(i, j)`（用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能 $O(1)$ 算出来），再叠加左半段和右半段各自提前合成的最小体力，状态转移方程干净极了。

$$\text{dp}[i][j] = \min_{i \le k < j} \Big( \text{dp}[i][k] + \text{dp}[k + 1][j] \Big) + \text{sum}(i, j)$$

**凡是看到「合并相邻元素」「反复切割一段区间」「消去子串两端或中间元素」且合并顺序会牵动后续代价的题目，脑海里第一反应就应该亮起区间 DP 的信号灯。**

## 为什么外层循环必须按区间长度从小到大

区间 DP 的转移方程写出来往往只有短短三行，可绝大多数新手第一次写自底向上循环时，都会栽在**填表顺序**上。

![区间 DP 二维上三角矩阵沿主对角线按长度 len = 1 到 n 逐层向右上角推进填表](../../../../assets/whiteboard/intervalDp-diag-order-zh.jpg)

如果习惯性地写 `for (i = 0..n-1) for (j = i..n-1)`，算 `dp[0][3]` 时代码马上要去读 `dp[1][3]` 和 `dp[2][3]`。可外层循环此刻才走到 `i = 0`，`i = 1` 和 `i = 2` 压根还没算，全都是初始值 `0` 或无穷大，结果瞬间算废！

看清依赖方向就恍然大悟了。`dp[i][j]` 依赖的 `dp[i][k]`（在正左侧）和 `dp[k + 1][j]`（在正下方），它们的共同特征是**区间长度都严格小于 `j - i + 1`**。

所以区间 DP 自底向上有两条完全等价的合法填表路线。

第一条最清晰不易错的路线，是**外层按区间长度 `len` 从 `2` 递增到 `n`**，中层枚举左端点 `i`（右端点自动算出 `j = i + len - 1`），内层枚举分割点 `k`。在二维矩阵里看，这相当于从主对角线（`len = 1` 全为 `0`）出发，斜着一条一条对角线往右上角平推，等推到右上角 `dp[0][n - 1]` 时整张表正好功德圆满。

第二条路线是**外层 `i` 从 `n - 1` 倒序到 `0`，内层 `j` 从 `i + 1` 正序到 `n - 1`**。因为从下往上、从左往右填表时，正下方和正左侧同样早就提前算完了，很多老手写最长回文子序列时会用这种极简写法。

## 手算石子合并按长度填表的全过程

我们把开头 `[3, 2, 4, 1]` 这 4 堆石子按长度 `len = 1 → 2 → 3 → 4` 亲手填一遍，区间重量和随时可读。

| 区间长度 `len` | 区间 `[i, j]` | 区间总重 `sum` | 枚举所有断点 `k` 的拆分比较 | 最优 `dp[i][j]` |
| --- | --- | --- | --- | --- |
| `len = 1` | `[0,0],[1,1],[2,2],[3,3]` | 各自重量 | 原本就是 1 堆，无需合并 | 全为 `0` |
| `len = 2` | `[0, 1]` | `5` | `k=0`: `0 + 0 + 5 = 5` | `5` |
| `len = 2` | `[1, 2]` | `6` | `k=1`: `0 + 0 + 6 = 6` | `6` |
| `len = 2` | `[2, 3]` | `5` | `k=2`: `0 + 0 + 5 = 5` | `5` |
| `len = 3` | `[0, 2]` | `9` | `k=0`: `0+6+9=15`；`k=1`: `5+0+9=14` | `14` |
| `len = 3` | `[1, 3]` | `7` | `k=1`: `0+5+7=12`；`k=2`: `6+0+7=13` | `12` |
| `len = 4` | `[0, 3]` | `10` | `k=0`: `0+12+10=22`；`k=1`: `5+5+10=20`；`k=2`: `14+0+10=24` | `20` |

整张上三角矩阵推到终点 `dp[0][3] = 20`，恰好对应在 `k = 1` 处一分为二，先把 `[3, 2]` 和 `[4, 1]` 各自合完再总合并。

刷题时顺手区分一下区间 DP 的两种典型复杂度量级，心里立刻有底。

| 区间 DP 子类型 | 典型代表题目 | 转移是否枚举断点 `k` | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- | --- |
| 两端收缩扩张型 | 最长回文子序列（LC 516）、最长回文子串 | 否，只比对两端 `s[i]` 与 `s[j]` | $O(n^2)$ | $O(n^2)$（可滚成 $O(n)$） |
| 枚举分割点型 | 石子合并、戳气球（LC 312）、切木棍（LC 1547） | 是，枚举区间内全部 `k` | $O(n^3)$ | $O(n^2)$ |
| 破环成链型 | 环形石子合并、多边形三角剖分 | 是，原数组复制拼接为 `2n` | $O(n^3)$ | $O(n^2)$ |

## 企业级工程里区间 DP 都在解决哪些难题

虽然 $O(n^3)$ 复杂度看起来偏高，但在处理句法结构、分子序列和小型编译优化这类 `n` 在几十到几百之间的核心场景里，区间 DP 拥有无可替代的精确最优保证。

第一个教科书级的工业应用是**自然语言处理与编译器的 CYK 句法解析算法**。把一个英语句子拆成 `n` 个单词后，语法解析器需要判断整句话能否按上下文无关文法归约成一棵合法语法树。CYK 算法把状态 `dp[i][j]` 设为「第 `i` 到第 `j` 个词能归约成哪些非终结符」，按短语跨度 `len` 从短到长枚举切分点 `k`，把左右两棵子树拼成大短语，本质就是标准的区间 DP。

第二个前沿科研与生物工程场景是**RNA 二级结构折叠预测（Nussinov 与 Zuker 算法）**。单链 RNA 分子会在三维空间里自我回折，让互补的碱基（A-U、C-G）两两配对形成最小自由能结构，同时要求碱基配对连线不能互相交叉。这个「区间内配对不交叉」的几何约束，完美对应区间 DP 的两端配对加中间切分 `dp[i][k] + dp[k + 1][j]`。

第三个常见后端与编译器工程场景是**最优二叉搜索树（Optimal BST）构造与静态路由切分**。当词典或高频路由表各个键的查询概率极不均匀且几乎只读不改时，通过区间 DP 枚举每个子区间里由谁当根节点，能造出平均查找期望比较次数绝对最小的静态搜索树。

第四个直接衔接下一篇教程的重磅工程场景，是**深度学习框架与数据库里的多对象结合律重排**。比如一长串张量或矩阵按什么顺序加括号连乘最省算力，正是区间 DP 最负盛名的代表作 [矩阵链乘法](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 区间 DP、矩阵链乘法和区间贪心怎么分清

不少同学一看到题目里带着「区间」两个字就犯懵，不知道该用区间 DP、排序贪心还是双指针。

先看**区间 DP vs [活动选择与区间调度](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。给你一堆 `[start, end]` 会议时间段求最多能参加几场，区间本身是**已经给死的输入对象**，按右端点排个序贪心一趟 $O(n \log n)$ 就能搞定，压根不需要 $O(n^3)$ 区间 DP。而区间 DP 面对的是把一整条序列反复「合并」或「切开」，操作顺序会让中间产物不断变形，贪心挑眼下最小合并往往会掉坑（比如合并完生成的超大堆被后面反复计费），可以结合 [动态规划 DP vs 贪心算法](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会差异。

再看**区间 DP vs [矩阵链乘法](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。矩阵链乘法其实就是区间 DP 大家族里最具代表性的标准样板，区别只在合并代价公式换成了相邻维度乘积 `dims[i - 1] * dims[k] * dims[j]`，学会一个就能顺滑打通另一个。

## 动手实现记忆化石子合并与自底向上戳气球

下面两份递进代码带你经历一次完整的思维升级。第一份用**自顶向下记忆化搜索**实现石子合并，让你完全不用操心填表顺序就能直观把方程跑通；第二份升级成大厂 Hard 级高频名题**戳气球（LeetCode 312）**的自底向上按长度填表法，专门攻克「顺向思考子问题互相耦合、逆向思维瞬间解耦」的顶级技巧。

### 1、先用记忆化搜索轻松拿下石子合并

写区间 DP 初学者如果一时绕不过对角线填表顺序，自顶向下记忆化搜索是绝佳的脚手架。只要递归函数 `dfs(i, j)` 定义清楚，出口写好 `i === j` 返回 `0`，配合二维 `memo` 缓存和前缀和数组，写出来的代码几乎和数学公式长得一模一样。

#### 💻 记忆化搜索配合前缀和解石子合并（O(n³) 入门版）

<details open>
<summary><b>Python</b></summary>

```python
from functools import lru_cache
from typing import List


def merge_stones_min_cost(stones: List[int]) -> int:
    n = len(stones)
    if n <= 1:
        return 0
    prefix = [0] * (n + 1)
    for i, w in enumerate(stones):
        prefix[i + 1] = prefix[i] + w

    @lru_cache(maxsize=None)
    def dfs(i: int, j: int) -> int:
        if i == j:
            return 0
        total = prefix[j + 1] - prefix[i]
        return min(dfs(i, k) + dfs(k + 1, j) + total for k in range(i, j))

    return dfs(0, n - 1)


if __name__ == "__main__":
    assert merge_stones_min_cost([3, 2, 4, 1]) == 20
    assert merge_stones_min_cost([1, 3, 5, 2]) == 22
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 自顶向下记忆化区间 DP：合并相邻石子的最小总体力
function mergeStonesMinCost(stones) {
  const n = stones.length;
  if (n <= 1) return 0;

  // 预处理前缀和，O(1) 计算任意闭区间 [i, j] 的重量总和
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
  const rangeSum = (i, j) => prefix[j + 1] - prefix[i];

  const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

  function dfs(i, j) {
    if (i === j) return 0; // 单堆石子无需合并
    if (memo[i][j] !== -1) return memo[i][j];

    let best = Number.POSITIVE_INFINITY;
    const mergeWeight = rangeSum(i, j);
    for (let k = i; k < j; k++) {
      const cost = dfs(i, k) + dfs(k + 1, j) + mergeWeight;
      if (cost < best) best = cost;
    }
    memo[i][j] = best;
    return best;
  }

  return dfs(0, n - 1);
}

// 运行演示与自测校验
console.log("石子 [3, 2, 4, 1] 最小合并体力:", mergeStonesMinCost([3, 2, 4, 1]));
console.log("石子 [1, 3, 5, 2] 最小合并体力:", mergeStonesMinCost([1, 3, 5, 2]));

const ok =
  mergeStonesMinCost([3, 2, 4, 1]) === 20 &&
  mergeStonesMinCost([1, 3, 5, 2]) === 22 &&
  mergeStonesMinCost([7]) === 0 &&
  mergeStonesMinCost([4, 6]) === 10;
console.log(ok ? "✅ 记忆化石子合并区间 DP 全部自测通过" : "❌ 自测失败，请检查前缀和与切分边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeStonesMinCost(stones: number[]): number {
  const n = stones.length;
  if (n <= 1) return 0;

  const prefix = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];

  const memo: number[][] = Array.from({ length: n }, () => new Array(n).fill(-1));

  const dfs = (i: number, j: number): number => {
    if (i === j) return 0;
    if (memo[i][j] !== -1) return memo[i][j];

    let best = Number.POSITIVE_INFINITY;
    const mergeWeight = prefix[j + 1] - prefix[i];
    for (let k = i; k < j; k++) {
      best = Math.min(best, dfs(i, k) + dfs(k + 1, j) + mergeWeight);
    }
    memo[i][j] = best;
    return best;
  };

  return dfs(0, n - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class StoneMergeMemoDP {
    private static int[] prefix;
    private static int[][] memo;

    public static int mergeStonesMinCost(int[] stones) {
        int n = stones.length;
        if (n <= 1) return 0;
        prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
        memo = new int[n][n];
        for (int[] row : memo) Arrays.fill(row, -1);
        return dfs(0, n - 1);
    }

    private static int dfs(int i, int j) {
        if (i == j) return 0;
        if (memo[i][j] != -1) return memo[i][j];
        int best = Integer.MAX_VALUE;
        int total = prefix[j + 1] - prefix[i];
        for (int k = i; k < j; k++) {
            best = Math.min(best, dfs(i, k) + dfs(k + 1, j) + total);
        }
        return memo[i][j] = best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <functional>
#include <limits>
#include <vector>

int mergeStonesMinCost(const std::vector<int>& stones) {
    int n = static_cast<int>(stones.size());
    if (n <= 1) return 0;
    std::vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; ++i) prefix[i + 1] = prefix[i] + stones[i];
    std::vector<std::vector<int>> memo(n, std::vector<int>(n, -1));

    std::function<int(int, int)> dfs = [&](int i, int j) -> int {
        if (i == j) return 0;
        if (memo[i][j] != -1) return memo[i][j];
        int best = std::numeric_limits<int>::max();
        int total = prefix[j + 1] - prefix[i];
        for (int k = i; k < j; ++k) {
            best = std::min(best, dfs(i, k) + dfs(k + 1, j) + total);
        }
        return memo[i][j] = best;
    };
    return dfs(0, n - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func mergeStonesMinCost(stones []int) int {
	n := len(stones)
	if n <= 1 {
		return 0
	}
	prefix := make([]int, n+1)
	for i, w := range stones {
		prefix[i+1] = prefix[i] + w
	}
	memo := make([][]int, n)
	for i := range memo {
		memo[i] = make([]int, n)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i == j {
			return 0
		}
		if memo[i][j] != -1 {
			return memo[i][j]
		}
		best := math.MaxInt32
		total := prefix[j+1] - prefix[i]
		for k := i; k < j; k++ {
			cost := dfs(i, k) + dfs(k+1, j) + total
			if cost < best {
				best = cost
			}
		}
		memo[i][j] = best
		return best
	}
	return dfs(0, n-1)
}
```

</details>


跑通石子合并后，我们马上挑战面试官最爱拿来筛人的区间 DP 压轴大题「戳气球」。

### 2、再升级成按长度自底向上攻克戳气球（LC 312）

戳气球为什么让无数刷题高手头疼？因为如果你正向思考「先戳破哪一个气球 `k`」，戳完之后原本不相邻的 `k - 1` 和 `k + 1` 立刻粘到了一起，导致左右两个子区间**互相干扰、不再独立**，DP 彻底失效！

![戳气球逆向枚举开区间 (i, j) 里留到压轴戳破的气球 k 彻底解耦左右子区间](../../../../assets/whiteboard/intervalDp-balloon-reverse-zh.jpg)

想要破解这把死锁，靠的就是**逆向思考**。我们放弃正向枚举开区间 `(i, j)` 里**最先**戳破谁，直接反过来枚举**留到压轴末尾才戳破的那一个气球 `k`**！

想一想，当气球 `k` 成为开区间 `(i, j)` 里留到末尾压轴被戳破的气球时，说明 `(i, k)` 里的气球早就全戳光了，`(k, j)` 里的气球也全戳光了。此时 `k` 左边紧贴着的邻居一定是边界 `i`，右边紧贴着的邻居一定是边界 `j`！不仅这一步赚到的硬币精准锁死为 `vals[i] * vals[k] * vals[j]`，而且前面戳光左侧 `(i, k)` 和右侧 `(k, j)` 时，`k` 一直像一堵稳固的墙立在正中间，左右两半完全互不干扰！

我们在原数组首尾各补一个虚拟数字 `1` 当哨兵边界，按开区间跨度 `len` 从 `2` 递增到 `n + 1` 填表，十行核心循环直接秒杀 Hard 难题。

#### 💻 自底向上长度优先逆向解戳气球（LC 312 进阶版）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_coins(nums: List[int]) -> int:
    vals = [1] + nums + [1]
    m = len(vals)
    dp = [[0] * m for _ in range(m)]

    for span in range(2, m):
        for i in range(0, m - span):
            j = i + span
            best = 0
            for k in range(i + 1, j):
                coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j]
                if coins > best:
                    best = coins
            dp[i][j] = best
    return dp[0][m - 1]


if __name__ == "__main__":
    assert max_coins([3, 1, 5, 8]) == 167
    assert max_coins([1, 5]) == 10
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 自底向上区间 DP：戳气球最大硬币（LC 312）
// 核心技巧：首尾补 1 当边界哨兵，dp[i][j] 表示戳光开区间 (i, j) 全部气球的最大得分
function maxCoins(nums) {
  const n = nums.length;
  const vals = [1, ...nums, 1];
  const m = vals.length; // m = n + 2
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));

  // 外层按开区间跨度 span = j - i 从 2 递增到 n + 1（span < 2 时区间内无气球）
  for (let span = 2; span < m; span++) {
    for (let i = 0; i + span < m; i++) {
      const j = i + span;
      let best = 0;
      // 逆向枚举 k：让气球 k 成为开区间 (i, j) 里压轴被戳破的那一个
      for (let k = i + 1; k < j; k++) {
        const coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
        if (coins > best) best = coins;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][m - 1];
}

// 运行演示与自测校验
console.log("戳气球 [3, 1, 5, 8] 最高硬币:", maxCoins([3, 1, 5, 8]));
console.log("戳气球 [1, 5] 最高硬币:", maxCoins([1, 5]));

const ok =
  maxCoins([3, 1, 5, 8]) === 167 &&
  maxCoins([1, 5]) === 10 &&
  maxCoins([7]) === 7 &&
  maxCoins([9, 76, 64, 21]) === 116718;
console.log(ok ? "✅ 自底向上长度优先戳气球区间 DP 全部自测通过" : "❌ 自测失败，请检查开区间跨度与哨兵");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxCoins(nums: number[]): number {
  const vals = [1, ...nums, 1];
  const m = vals.length;
  const dp: number[][] = Array.from({ length: m }, () => new Array(m).fill(0));

  for (let span = 2; span < m; span++) {
    for (let i = 0; i + span < m; i++) {
      const j = i + span;
      let best = 0;
      for (let k = i + 1; k < j; k++) {
        const coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
        if (coins > best) best = coins;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][m - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BurstBalloonsDP {
    public static int maxCoins(int[] nums) {
        int n = nums.length;
        int m = n + 2;
        int[] vals = new int[m];
        vals[0] = 1;
        vals[m - 1] = 1;
        System.arraycopy(nums, 0, vals, 1, n);

        int[][] dp = new int[m][m];
        for (int span = 2; span < m; span++) {
            for (int i = 0; i + span < m; i++) {
                int j = i + span;
                int best = 0;
                for (int k = i + 1; k < j; k++) {
                    int coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
                    if (coins > best) best = coins;
                }
                dp[i][j] = best;
            }
        }
        return dp[0][m - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int maxCoins(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    int m = n + 2;
    std::vector<int> vals(m, 1);
    for (int i = 0; i < n; ++i) vals[i + 1] = nums[i];

    std::vector<std::vector<int>> dp(m, std::vector<int>(m, 0));
    for (int span = 2; span < m; ++span) {
        for (int i = 0; i + span < m; ++i) {
            int j = i + span;
            int best = 0;
            for (int k = i + 1; k < j; ++k) {
                int coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
                if (coins > best) best = coins;
            }
            dp[i][j] = best;
        }
    }
    return dp[0][m - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxCoins(nums []int) int {
	n := len(nums)
	m := n + 2
	vals := make([]int, m)
	vals[0], vals[m-1] = 1, 1
	copy(vals[1:], nums)

	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, m)
	}
	for span := 2; span < m; span++ {
		for i := 0; i+span < m; i++ {
			j := i + span
			best := 0
			for k := i + 1; k < j; k++ {
				coins := dp[i][k] + dp[k][j] + vals[i]*vals[k]*vals[j]
				if coins > best {
					best = coins
				}
			}
			dp[i][j] = best
		}
	}
	return dp[0][m-1]
}
```

</details>


点击「运行代码」验证戳气球的经典样例 `[3, 1, 5, 8] → 167`，仔细品味「枚举最先操作会耦合，改枚举压轴操作瞬间解耦」这招神来之笔。

## 常见衍生变种与下一步学习路线

区间 DP 还有三款经常在笔试和面试里现身的经典变种。

第一种是**环形区间破环成链**。比如石子排成一个圆圈首尾相邻合并，只要把长度为 `n` 的数组复制一份拼在后面变成长度 `2n` 的直线数组，正常跑一遍区间 DP，再在所有长度为 `n` 的区间 `dp[i][i + n - 1]` 里挑最优值即可。

第二种是**带区间博弈的零和区间 DP**（如 LeetCode 486 预测赢家、877 石子游戏）。状态 `dp[i][j]` 设为「先手面对区间 `[i, j]` 时，比后手最多多拿多少分」，先手选左边得 `nums[i] - dp[i + 1][j]`，选右边得 `nums[j] - dp[i][j - 1]`，两行转移就能看透博弈论里的极小极大思想。

第三种是**四边形不等式优化**。在石子合并、最优二叉搜索树这类满足单调性的区间 DP 里，最优分割点 `opt[i][j]` 必然夹在 `opt[i][j - 1]` 和 `opt[i + 1][j]` 之间，只在这个狭窄范围里枚举 `k`，能把时间复杂度神奇地从 $O(n^3)$ 压到 $O(n^2)$！

学完区间 DP 后，推荐马上顺着这条路线趁热进阶。

第一步直接进入下一篇 [矩阵链乘法](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把区间 DP 与最优切分树还原亲手练透。

第二步对照刷两道站内回文与二维字符串真题，先做 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练手 $O(n^2)$ 两端扩张区间 DP，再做 [分割回文串](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验区间 DP 预处理表格为回溯搜索加速的经典配合。

## 配套 LeetCode 真题

- [#312 戳气球](https://leetcode.cn/problems/burst-balloons/) (Hard)
- [#516 最长回文子序列](https://leetcode.cn/problems/longest-palindromic-subsequence/) (Medium)
- [#1547 切棍子的最小成本](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/) (Hard)
- [#1000 合并石头的最低成本](https://leetcode.cn/problems/minimum-cost-to-merge-stones/) (Hard)
- [#486 预测赢家](https://leetcode.cn/problems/predict-the-winner/) (Medium)

## 常见问题 (FAQ)

**Q: 区间 DP 的时间复杂度一般都是 O(n³)，面试时数据规模 n 大概在什么范围会提示考区间 DP？**

这是一个非常实用的读题暗号！对于枚举分割点 k 的 O(n³) 区间 DP，题目给定的数组或字符串长度 n 通常在 100 到 500 之间（如戳气球 n <= 300、切木棍切点数 <= 100）；而不需要枚举 k 的 O(n²) 区间 DP（如最长回文子序列）的 n 通常在 1000 到 3000 之间。

**Q: 写区间 DP 时，自顶向下记忆化搜索和自底向上按长度填表该选哪一种？**

面试白板或限时笔试中，两者时间复杂度完全相同都是 O(n³)。记忆化搜索不需要操心填表顺序，遇到像切棍子、消除盒子这类复杂状态时思维负担更小；自底向上按 len 循环没有递归栈开销、常数速度通常快 2 到 3 倍，且更容易配合滚动数组或四边形不等式优化。建议两种都练熟。

**Q: 为什么普通相邻合并石子不能用哈夫曼编码那样的小根堆贪心来解决？**

哈夫曼编码允许你从全局任意挑选最小的两堆合并，不受位置相邻限制；而石子合并严格要求只能合并「物理位置紧挨着的两堆」。一旦相邻两堆被限制，局部先合并最小相邻堆可能会把一个大数字卡在中间导致后面反复累加，必须靠区间 DP 枚举所有切分点才能保证全局最优。

**Q: 最长回文子序列（LC 516）和最长回文子串（LC 5）的区间 DP 转移区别在哪？**

两者都只看两端字符 s[i] 和 s[j]，时间复杂度都是 O(n²)。区别在于子串必须连续，所以 s[i] != s[j] 时 isPal[i][j] 直接为 false；而子序列允许跳过字符，s[i] != s[j] 时可以从较优的短区间继承 max(dp[i + 1][j], dp[i][j - 1])。

**Q: 切棍子的最小成本（LeetCode 1547）棍子长度高达 10⁶，怎么用区间 DP 不超时？**

秘诀是离散化坐标！我们完全避开按 10⁶ 个整数位置建 DP 表，直接把所有切点坐标排序后，在首尾补上 0 和 n 构成长度只有 m + 2（m <= 100）的切点数组 cuts。状态 dp[i][j] 代表切完开区间 (cuts[i], cuts[j]) 内所有切点的最小成本，表尺寸瞬间缩成 102 × 102，O(m³) 毫秒级通过。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
