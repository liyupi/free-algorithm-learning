# 状态压缩 DP (Bitmask DP)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

状态压缩 DP（状压 DP）是当问题中的元素规模很小（通常 $n \le 20$）且需要记住「哪些元素已经访问或选过」这类集合状态时，把一整组布尔开关压缩进一个整数的二进制位里当作 DP 下标的高阶动态规划技巧。

用一个整数 `mask`（取值 `0` 到 `2ⁿ - 1`）替代数组或哈希集合后，检查成员、点亮新成员和枚举子集全都退化成单条 CPU 位运算指令，硬生生把旅行商（TSP）和任务指派问题的阶乘级 $O(n!)$ 暴搜大幅降维到 $O(n^2 \cdot 2^n)$ 或 $O(n \cdot 2^n)$。

在同城外卖小批次派单路径规划、数据库多表连接顺序优化、编译器寄存器与并发任务分配，以及游戏棋盘轮廓线铺砖等真实场景里，状态压缩 DP 都是处理小规模组合优化的精准利器。

初学状压 DP 只要抓住两个硬指标就能一眼认题，看到「集合规模 $n \le 20$」并且需要记住「用过哪些元素」，立刻把集合画成一排 `0/1` 二进制灯，状态转移思路马上水落石出。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

![状态压缩 DP Whiteboard Diagram](../../../../assets/whiteboard/bitmaskDp-zh.jpg)

## 从一排二进制灯开关认清状态压缩 DP

鱼皮帮朋友优化一款同城生鲜小车派单程序，一辆冷链配送车从 `0` 号仓库出发，要把全城 `15` 个社区站点的生鲜全部送完再开回仓库，求总里程最短的路线。这就是计算机科学史上赫赫有名的**旅行商问题（TSP）**。

如果用 [全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 暴力穷举这 `15` 个站点的所有访问顺序，路线总数高达 $14! \approx 8.7 \times 10^{10}$ 条，哪怕电脑每秒跑一亿次也得算上十几分钟。

动脑筋想想，暴力搜索到底把时间浪费在哪了？

假设配送车先走 `0 → 1 → 2 → 3`，另一条路线走 `0 → 2 → 1 → 3`。两条路线走到 `3` 号站点时，**已经送过的站点集合完全一样**（都是 `{0, 1, 2, 3}`），而且**当前停靠的位置也完全一样**（都是 `3` 号站点）！至于接下来怎么走完剩下的 `11` 个站点，压根不在乎你前面是先去的 `1` 还是先去的 `2`，唯一有价值的只有「两条前序路线里谁更短」。

既然我们只需要记住「去过哪些站点的集合 `S`」和「当前停在哪个站点 `u`」，为什么直接写 `dp[S][u]` 看着那么别扭？因为集合 `S` 在代码里通常是一个布尔数组 `[true, false, true, true]`，既不能直接拿来做数组下标，拷贝和做哈希键又慢又费内存。

**状态压缩的绝招特别利落，直接把这排布尔开关压成一个普通整数的二进制位！**

如果一共有 `4` 个站点 `0, 1, 2, 3`，我们把第 `i` 个二进制位代表「第 `i` 号站点有没有去过」，去过亮 `1`，没去过灭 `0`。比如已经去过 `0`、`2`、`3` 号站点，二进制写成 `1101`，十进制就是一个干干净净的整数 `13`！

借助 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，原本繁琐的集合操作全部缩成一条机器级指令。

| 集合日常操作 | 二进制位运算写法 | 含义示例（以 4 位为例） |
| --- | --- | --- |
| 空集合 / 全集合 | `0` 与 `(1 << n) - 1` | `0000` 与 `1111`（十进制 `15`） |
| 判断 `i` 是否在集合里 | `(mask >> i) & 1` 或 `mask & (1 << i)` | 检查第 `i` 盏灯亮没亮 |
| 把 `i` 加入集合 | `mask \| (1 << i)` | 把第 `i` 盏灯强行拨亮 |
| 把 `i` 移出集合 | `mask & ~(1 << i)` | 把第 `i` 盏灯拨灭 |
| 统计集合元素个数 | `popcount(mask)` | 数一数有几盏灯是亮的 |
| 枚举 `mask` 的全部非空子集 | `for (sub = mask; sub > 0; sub = (sub - 1) & mask)` | 精准遍历所有子集合，跳过无关位 |

## 为什么 $n \le 20$ 是状压 DP 的黄金信号线

刷题和做工程时，看一眼数据规模往往就能提前猜中解法。我们把暴力阶乘 $O(n!)$ 和状压 DP 的 $O(n^2 \cdot 2^n)$ 摆在一起算笔实账，冲击力立刻就出来了。

| 节点数量 `n` | 暴力全排列 `(n - 1)!` | 状压 DP 运算量 `n² · 2ⁿ` | 耗时体感差距 |
| --- | --- | --- | --- |
| `n = 10` | `362,880` | `102,400` | 两者皆毫秒级，状压已领先 3 倍 |
| `n = 14` | `6.2 × 10⁹`（彻底超时） | `3.2 × 10⁶` | 状压 10 毫秒秒杀，暴搜卡死 |
| `n = 16` | `1.3 × 10¹²`（算几小时） | `1.6 × 10⁷` | 状压几十毫秒出精确最优解 |
| `n = 20` | `1.2 × 10¹⁷`（宇宙毁灭） | `4.2 × 10⁸`（任务指派 `n·2ⁿ ≈ 2×10⁷`） | 状压精准触达单机上限边界 |

看到这张表你就明白了，只要题目里某个维度的规模卡在 `n <= 15` 到 `n <= 20` 这个极小范围，十有八九就是在冲你眨眼：「快用二进制位掩码做状态压缩吧！」

## 手算一遍 4 城旅行商（TSP）的位掩码填表

我们用 4 座城市 `0, 1, 2, 3` 的对称距离矩阵走一遍真实转移：`0-1: 10`、`0-2: 15`、`0-3: 20`、`1-2: 35`、`1-3: 25`、`2-3: 30`。

![多条不同顺序的排列路径在相同已访集合 mask 与落点 u 合并成唯一最优状态 dp(mask)(u)](../../../../assets/whiteboard/bitmaskDp-tsp-merge-zh.jpg)

状态 `dp[mask][u]` 表示「从 `0` 号起点出发，已经访问过的城市集合恰好是 `mask`，且当前正停在城市 `u` 时的最短路程」。初始只有 `dp[0001][0] = 0`，其余不可达状态一律填正无穷 `∞`。

这里藏着一个极其丝滑的遍历福利，每往集合里点亮一个新城市 `v`，新掩码 `nextMask = mask | (1 << v)` 的整数值**严格大于旧掩码 `mask`**！所以外层循环只需要简简单单按整数 `mask` 从 `1` 递增到 `(1 << n) - 1`，天然完全满足有向无环拓扑序，根本不用费心找填表方向！

| 当前掩码 `mask`（二进制） | 已访城市集合 | 当前落点 `u` 与最短路 `dp[mask][u]` | 向未访城市 `v` 刷表转移 |
| --- | --- | --- | --- |
| `0001`（`1`） | `{0}` | `u=0: 0` | 点亮 `1→10`、`2→15`、`3→20` |
| `0011`（`3`） | `{0, 1}` | `u=1: 10` | 去 `2` 更新 `dp[0111][2]=45`；去 `3` 更新 `dp[1011][3]=35` |
| `0101`（`5`） | `{0, 2}` | `u=2: 15` | 去 `1` 更新 `dp[0111][1]=50`；去 `3` 更新 `dp[1101][3]=45` |
| `1001`（`9`） | `{0, 3}` | `u=3: 20` | 去 `1` 更新 `dp[1011][1]=45`；去 `2` 更新 `dp[1101][2]=50` |
| `1011`（`11`） | `{0, 1, 3}` | `u=1: 45`, `u=3: 35` | `u=3` 去 `2` 刷新 `dp[1111][2] = 35 + 30 = 65` |
| `1101`（`13`） | `{0, 2, 3}` | `u=2: 50`, `u=3: 45` | `u=3` 去 `1` 刷新 `dp[1111][1] = 45 + 25 = 70` |
| `1111`（`15`） | 全部 4 城 | `u=1: 70`, `u=2: 65`, `u=3: 75` | 加上各自返回 `0` 号仓路程：`70+10=80`、`65+15=80`、`75+20=95` |

收尾加上回到起点 `0` 的回程距离后，全局最优回路总里程锁定为 **80**（路线 `0 → 1 → 3 → 2 → 0` 或反方向对称回路）。

## 企业级工程里状态压缩 DP 都在解决哪些问题

虽然 $2^n$ 看起来是指数级，但在工程界大量「小批量高精度决策」模块里，状压 DP 是无可替代的精确求解器。

第一个天天发生在你身边的场景是**同城外卖骑手与生鲜快递的小批次派单路径规划**。一名骑手同一波次手上通常只背着 5 到 12 个订单，大平台调度系统在分配好订单组之后，会立刻在微区域内对这十几个取送点跑一遍带时间窗的 TSP 状压 DP，十几毫秒内就能给出绝对最短配送路线，既不超时又省电。

第二个数据库核心引擎里的王牌应用是 **PostgreSQL 与经典 System R 的多表 Join 顺序优化器**。当 SQL 查询涉及 8 到 12 张表的复杂连接时，优化器用整数二进制位 `mask` 表示「已经 Join 在一起的表集合」，通过子集枚举 `sub = (sub - 1) & mask` 拆分左右连接子树，精准找出中间结果集最小的物理执行计划，这正是 [矩阵链乘法](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 升级到任意集合重排的工业版！

第三个软件工程与底层编译场景是**任务指派与小规模资源独占匹配**。比如把 `n` 个计算密集型微服务任务一对一指派给 `n` 台性能各异的边缘服务器，或者在游戏排位赛里把 10 名候选玩家按位置熟练度最优配对到 5 个固定位置，状态压缩 DP 只需 $O(n \cdot 2^n)$ 就能毫秒级产出全局最优指派表。

第四个算法与业务组合场景是**最小团队技能覆盖（类似 LeetCode 1125）与广告素材包覆盖**。系统要求凑齐全部 `m` 项核心能力标签（`m <= 16`），每个候选人或推广位附带一个能力位掩码，用 `dp[mask]` 一步步按位或叠加，就能挑出成本最低的精锐小队组合。

## 状态压缩 DP、回溯暴搜和 Dijkstra 怎么分清

遇到路径和集合分配题时，分清这三个工具能省掉大量弯路。

碰到需要把所有元素排成一列或分组时，先扫一眼 $n$ 的范围和题目问法。如果题目要求「输出全部合法排列方案」（如 [全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [子集](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)），只能老老实实用回溯；如果只要求「最优数值」且 $n \le 20$，状压 DP 通过合并拥有相同已选集合的分支，能瞬间甩开回溯几个数量级。

至于状压 DP 与 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别也很清晰。普通单源最短路只需要从起点到达终点，不必把中间节点全走一遍，直接用 Dijkstra 跑 $O((V + E) \log V)$ 即可；一旦要求「**必须经过全部（或指定）节点集合**」，单一节点位置就不再满足无后效性，必须把 `(mask, u)` 拼成扩展状态，要么跑状压 DP，要么在无权图上跑「状压 + BFS」（如 LeetCode 847 访问所有节点的最短路径）。

## 动手实现旅行商 TSP 与极致一维任务指派 DP

下面两份递进代码带你彻底打通状压 DP 最核心的两套写法。第一份是经典二维 `dp[mask][u]` 旅行商问题，采用清晰直观的「刷表法」（从已知状态往外推新状态）；第二份利用 `popcount(mask)` 把二维任务指派问题直接压成一维 `dp[mask]`，把时间和空间同时再砍掉一个 $n$ 因子！

### 1、先写经典二维状压 DP 攻克旅行商问题（TSP）

留意代码里的「刷表法」写法。只要发现当前 `dp[mask][u] === Infinity`（说明这个状态压根没到达过），立刻 `continue` 跳过，能白捡一大波剪枝提速；另外在 JavaScript 等动态语言里，千万注意**按位与 `&`、按位或 `|` 的运算符优先级低于 `===` 比较符**，写判断时老老实实打上括号 `(mask & (1 << v)) !== 0` 最安全！

#### 💻 二维状压 DP 求解旅行商问题（TSP，O(n² · 2ⁿ)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def tsp_min_tour(dist: List[List[int]]) -> int:
    n = len(dist)
    if n <= 1:
        return 0
    full_mask = (1 << n) - 1
    inf = 10**15
    dp = [[inf] * n for _ in range(1 << n)]
    dp[1][0] = 0

    for mask in range(1, full_mask + 1):
        if (mask & 1) == 0:
            continue
        for u in range(n):
            cur = dp[mask][u]
            if cur == inf:
                continue
            for v in range(1, n):
                if (mask & (1 << v)) != 0:
                    continue
                nxt = mask | (1 << v)
                cand = cur + dist[u][v]
                if cand < dp[nxt][v]:
                    dp[nxt][v] = cand

    return min(dp[full_mask][u] + dist[u][0] for u in range(1, n))


if __name__ == "__main__":
    assert tsp_min_tour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]) == 80
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 状态压缩 DP：旅行商问题（TSP），从 0 号城市出发走遍所有城市再回到 0 的最短回路
function tspMinTour(dist) {
  const n = dist.length;
  if (n <= 1) return 0;

  const fullMask = (1 << n) - 1;
  const INF = Number.POSITIVE_INFINITY;
  // dp[mask][u]：访问过集合 mask 且当前停在 u 时的最短路程
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
  dp[1][0] = 0; // 初始 mask = 0001（仅访问起点 0），停在 0，路程 0

  for (let mask = 1; mask <= fullMask; mask++) {
    // 起点 0 必须在集合内
    if ((mask & 1) === 0) continue;
    for (let u = 0; u < n; u++) {
      const curCost = dp[mask][u];
      if (curCost === INF) continue; // 不可达状态直接剪枝跳过
      // 刷表：尝试前往尚未访问的城市 v
      for (let v = 1; v < n; v++) {
        if ((mask & (1 << v)) !== 0) continue;
        const nextMask = mask | (1 << v);
        const cand = curCost + dist[u][v];
        if (cand < dp[nextMask][v]) {
          dp[nextMask][v] = cand;
        }
      }
    }
  }

  // 所有城市全走完后，结算从停靠点 u 返回起点 0 的回程距离
  let best = INF;
  for (let u = 1; u < n; u++) {
    best = Math.min(best, dp[fullMask][u] + dist[u][0]);
  }
  return best;
}

// 运行演示与自测校验
const cityDist = [
  [0, 10, 15, 20],
  [10, 0, 35, 25],
  [15, 35, 0, 30],
  [20, 25, 30, 0],
];
const asymDist = [
  [0, 2, 9, 10],
  [1, 0, 6, 4],
  [15, 7, 0, 8],
  [6, 3, 12, 0],
];
console.log("4 城对称 TSP 最短回路:", tspMinTour(cityDist));
console.log("4 城非对称 TSP 最短回路:", tspMinTour(asymDist));

const ok = tspMinTour(cityDist) === 80 && tspMinTour(asymDist) === 21 && tspMinTour([[0]]) === 0;
console.log(ok ? "✅ 旅行商（TSP）二维状压 DP 全部自测通过" : "❌ 自测失败，请检查位掩码括号与回程结算");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function tspMinTour(dist: number[][]): number {
  const n = dist.length;
  if (n <= 1) return 0;

  const fullMask = (1 << n) - 1;
  const INF = Number.POSITIVE_INFINITY;
  const dp: number[][] = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
  dp[1][0] = 0;

  for (let mask = 1; mask <= fullMask; mask++) {
    if ((mask & 1) === 0) continue;
    for (let u = 0; u < n; u++) {
      const curCost = dp[mask][u];
      if (curCost === INF) continue;
      for (let v = 1; v < n; v++) {
        if ((mask & (1 << v)) !== 0) continue;
        const nextMask = mask | (1 << v);
        const cand = curCost + dist[u][v];
        if (cand < dp[nextMask][v]) dp[nextMask][v] = cand;
      }
    }
  }

  let best = INF;
  for (let u = 1; u < n; u++) {
    best = Math.min(best, dp[fullMask][u] + dist[u][0]);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class TspBitmaskDP {
    public static int tspMinTour(int[][] dist) {
        int n = dist.length;
        if (n <= 1) return 0;
        int fullMask = (1 << n) - 1;
        int INF = Integer.MAX_VALUE / 4;
        int[][] dp = new int[1 << n][n];
        for (int[] row : dp) Arrays.fill(row, INF);
        dp[1][0] = 0;

        for (int mask = 1; mask <= fullMask; mask++) {
            if ((mask & 1) == 0) continue;
            for (int u = 0; u < n; u++) {
                if (dp[mask][u] >= INF) continue;
                for (int v = 1; v < n; v++) {
                    if ((mask & (1 << v)) != 0) continue;
                    int nextMask = mask | (1 << v);
                    dp[nextMask][v] = Math.min(dp[nextMask][v], dp[mask][u] + dist[u][v]);
                }
            }
        }
        int best = INF;
        for (int u = 1; u < n; u++) {
            best = Math.min(best, dp[fullMask][u] + dist[u][0]);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int tspMinTour(const std::vector<std::vector<int>>& dist) {
    int n = static_cast<int>(dist.size());
    if (n <= 1) return 0;
    int fullMask = (1 << n) - 1;
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<std::vector<int>> dp(1 << n, std::vector<int>(n, INF));
    dp[1][0] = 0;

    for (int mask = 1; mask <= fullMask; ++mask) {
        if ((mask & 1) == 0) continue;
        for (int u = 0; u < n; ++u) {
            if (dp[mask][u] >= INF) continue;
            for (int v = 1; v < n; ++v) {
                if ((mask & (1 << v)) != 0) continue;
                int nextMask = mask | (1 << v);
                dp[nextMask][v] = std::min(dp[nextMask][v], dp[mask][u] + dist[u][v]);
            }
        }
    }
    int best = INF;
    for (int u = 1; u < n; ++u) {
        best = std::min(best, dp[fullMask][u] + dist[u][0]);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func tspMinTour(dist [][]int) int {
	n := len(dist)
	if n <= 1 {
		return 0
	}
	fullMask := (1 << n) - 1
	const inf = math.MaxInt32 / 4
	dp := make([][]int, 1<<n)
	for m := range dp {
		dp[m] = make([]int, n)
		for u := range dp[m] {
			dp[m][u] = inf
		}
	}
	dp[1][0] = 0

	for mask := 1; mask <= fullMask; mask++ {
		if (mask & 1) == 0 {
			continue
		}
		for u := 0; u < n; u++ {
			if dp[mask][u] >= inf {
				continue
			}
			for v := 1; v < n; v++ {
				if (mask & (1 << v)) != 0 {
					continue
				}
				nextMask := mask | (1 << v)
				if cand := dp[mask][u] + dist[u][v]; cand < dp[nextMask][v] {
					dp[nextMask][v] = cand
				}
			}
		}
	}
	best := inf
	for u := 1; u < n; u++ {
		if cand := dp[fullMask][u] + dist[u][0]; cand < best {
			best = cand
		}
	}
	return best
}
```

</details>


拿下 $O(n^2 \cdot 2^n)$ 的旅行商之后，接下来看看怎样靠一个小观察把很多状压 DP 从二维压成极致一维。

### 2、再升级成 popcount 一维状压 DP 解决任务最优指派

假设有 `n` 位工程师和 `n` 项任务，`cost[i][j]` 表示第 `i` 位工程师做第 `j` 项任务的耗时，要求一人一项且总耗时最小。

![任务指派中用 popcount(mask) 自动确定下一位待分配工程师编号从而把二维状压降成一维](../../../../assets/whiteboard/bitmaskDp-popcount-1d-zh.jpg)

朴素想法会设二维状态 `dp[i][mask]` 表示「前 `i` 位工程师分配了任务集合 `mask`」。可转念一想，`mask` 的二进制里亮着多少个 `1`（也就是 `popcount(mask)`），就铁定代表**已经有多少位工程师领走了任务**！维度 `i` 和 `popcount(mask)` 完全绑定在一起，根本是多余信息！

直接扔掉第一维，只留一维数组 `dp[mask]`，每次数出 `worker = popcount(mask)`，枚举还没被分配的任务 `j` 去刷 `dp[mask | (1 << j)]`，时间立刻从 $O(n^2 \cdot 2^n)$ 压扁到 $O(n \cdot 2^n)$，空间压到 $O(2^n)$！

#### 💻 一维 popcount 状压求解任务最优指派（O(n · 2ⁿ)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def min_assignment_cost(cost: List[List[int]]) -> int:
    n = len(cost)
    total = 1 << n
    inf = 10**15
    dp = [inf] * total
    dp[0] = 0

    for mask in range(total):
        cur = dp[mask]
        if cur == inf:
            continue
        worker = mask.bit_count()
        if worker == n:
            continue
        for task in range(n):
            if (mask & (1 << task)) != 0:
                continue
            nxt = mask | (1 << task)
            cand = cur + cost[worker][task]
            if cand < dp[nxt]:
                dp[nxt] = cand
    return dp[total - 1]


if __name__ == "__main__":
    assert min_assignment_cost([[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]) == 13
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 进阶子集状压 DP：n 位工程师一对一指派 n 项任务，总耗时最小
// 妙招：popcount(mask) 自动给出下一个待分配工程师编号，直接省掉第一维！
function countBits(x) {
  let cnt = 0;
  while (x > 0) {
    x &= x - 1; // Brian Kernighan 技巧：每次消去最低位的 1
    cnt++;
  }
  return cnt;
}

function minAssignmentCost(cost) {
  const n = cost.length;
  const totalStates = 1 << n;
  const INF = Number.POSITIVE_INFINITY;
  const dp = new Array(totalStates).fill(INF);
  dp[0] = 0;

  for (let mask = 0; mask < totalStates; mask++) {
    if (dp[mask] === INF) continue;
    const worker = countBits(mask); // 已分配任务数 === 下一位工程师下标
    if (worker === n) continue;

    for (let task = 0; task < n; task++) {
      if ((mask & (1 << task)) !== 0) continue; // 该任务已被前面工程师领走
      const nextMask = mask | (1 << task);
      const cand = dp[mask] + cost[worker][task];
      if (cand < dp[nextMask]) {
        dp[nextMask] = cand;
      }
    }
  }
  return dp[totalStates - 1];
}

// 运行演示与自测校验
const costMatrix = [
  [9, 2, 7, 8],
  [6, 4, 3, 7],
  [5, 8, 1, 8],
  [7, 6, 9, 4],
];
const smallCost = [
  [3, 8],
  [2, 4],
];
console.log("4 工程师 x 4 任务最小总耗时:", minAssignmentCost(costMatrix));
console.log("2 工程师 x 2 任务最小总耗时:", minAssignmentCost(smallCost));

const ok =
  minAssignmentCost(costMatrix) === 13 &&
  minAssignmentCost(smallCost) === 7 &&
  minAssignmentCost([[5]]) === 5;
console.log(ok ? "✅ 一维 popcount 任务指派状压 DP 全部自测通过" : "❌ 自测失败，请检查 popcount 与位掩码转移");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function countBits(x: number): number {
  let cnt = 0;
  while (x > 0) {
    x &= x - 1;
    cnt++;
  }
  return cnt;
}

export function minAssignmentCost(cost: number[][]): number {
  const n = cost.length;
  const totalStates = 1 << n;
  const INF = Number.POSITIVE_INFINITY;
  const dp = new Array<number>(totalStates).fill(INF);
  dp[0] = 0;

  for (let mask = 0; mask < totalStates; mask++) {
    if (dp[mask] === INF) continue;
    const worker = countBits(mask);
    if (worker === n) continue;
    for (let task = 0; task < n; task++) {
      if ((mask & (1 << task)) !== 0) continue;
      const nextMask = mask | (1 << task);
      const cand = dp[mask] + cost[worker][task];
      if (cand < dp[nextMask]) dp[nextMask] = cand;
    }
  }
  return dp[totalStates - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class TaskAssignmentBitmaskDP {
    public static int minAssignmentCost(int[][] cost) {
        int n = cost.length;
        int total = 1 << n;
        int INF = Integer.MAX_VALUE / 4;
        int[] dp = new int[total];
        Arrays.fill(dp, INF);
        dp[0] = 0;

        for (int mask = 0; mask < total; mask++) {
            if (dp[mask] >= INF) continue;
            int worker = Integer.bitCount(mask);
            if (worker == n) continue;
            for (int task = 0; task < n; task++) {
                if ((mask & (1 << task)) != 0) continue;
                int nextMask = mask | (1 << task);
                dp[nextMask] = Math.min(dp[nextMask], dp[mask] + cost[worker][task]);
            }
        }
        return dp[total - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int minAssignmentCost(const std::vector<std::vector<int>>& cost) {
    int n = static_cast<int>(cost.size());
    int total = 1 << n;
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<int> dp(total, INF);
    dp[0] = 0;

    for (int mask = 0; mask < total; ++mask) {
        if (dp[mask] >= INF) continue;
        int worker = __builtin_popcount(mask);
        if (worker == n) continue;
        for (int task = 0; task < n; ++task) {
            if ((mask & (1 << task)) != 0) continue;
            int nextMask = mask | (1 << task);
            dp[nextMask] = std::min(dp[nextMask], dp[mask] + cost[worker][task]);
        }
    }
    return dp[total - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/bits"
)

func minAssignmentCost(cost [][]int) int {
	n := len(cost)
	total := 1 << n
	const inf = math.MaxInt32 / 4
	dp := make([]int, total)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = 0

	for mask := 0; mask < total; mask++ {
		if dp[mask] >= inf {
			continue
		}
		worker := bits.OnesCount(uint(mask))
		if worker == n {
			continue
		}
		for task := 0; task < n; task++ {
			if (mask & (1 << task)) != 0 {
				continue
			}
			nextMask := mask | (1 << task)
			if cand := dp[mask] + cost[worker][task]; cand < dp[nextMask] {
				dp[nextMask] = cand
			}
		}
	}
	return dp[total-1]
}
```

</details>


点击「运行代码」观察 4 工程师 × 4 任务的最优指派耗时 `13`，你会惊叹一个 `popcount` 省掉整整一个维度的精妙设计。

## 常见衍生变种与下一步学习路线

掌握 TSP 和任务指派之后，状压 DP 还有三招高阶变种在竞赛和压轴面试里经常亮相。

第一种是**枚举子集的 $O(3^n)$ 经典循环**（如 LeetCode 698 划分为 `k` 个相等子集、1986 完成任务的最少工作时间段）。把当前掩码 `mask` 拆成子集 `sub` 和补集 `mask ^ sub` 时，写成 `for (let sub = mask; sub > 0; sub = (sub - 1) & mask)`，别看它是两层循环，由二项式定理 $\sum_{k=0}^n \binom{n}{k} 2^k = (1 + 2)^n = 3^n$ 严格保证总迭代次数只是 $3^n$，远小于直观误以为的 $4^n$！

第二种是**状压 + BFS 最短路（LeetCode 847 访问所有节点的最短路径）**。当图允许重复经过同一个节点和同一条边时，直接以 `(mask, u)` 作为 BFS 队列状态节点，辅以二维 `visited[mask][u]` 去重，第一次弹出 `mask === (1 << n) - 1` 时就是严格最短步数。

第三种是**棋盘铺砖与轮廓线状压 DP**。在宽度很小（如 `m <= 10`）的长条棋盘上铺多米诺骨牌时，把上一行凸出来占用当前行的格子压成一个 `m` 位二进制掩码，逐行转移即可解决海量组合计数难题。

学完状态压缩 DP，你的动态规划进阶版图已经全部拼齐了！推荐按下面这条路径收官复盘。

第一步先去巩固 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把移位、清零最低位 `x & (x - 1)` 和 `lowbit = x & -x` 练到肌肉记忆级别。

第二步刷几道站内高频基础与组合真题，先用 [只出现一次的数字](https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟位运算直觉，再对照 [子集](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [全排列](https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会回溯暴搜与状压 DP 合并状态的本质飞跃。

## 配套 LeetCode 真题

- [#847 访问所有节点的最短路径](https://leetcode.cn/problems/shortest-path-visiting-all-nodes/) (Hard)
- [#698 划分为k个相等的子集](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/) (Medium)
- [#943 最短超级串](https://leetcode.cn/problems/find-the-shortest-superstring/) (Hard)
- [#1125 最小的必要团队](https://leetcode.cn/problems/smallest-sufficient-team/) (Hard)
- [#1986 完成任务的最少工作时间段](https://leetcode.cn/problems/minimum-number-of-work-sessions-to-finish-the-tasks/) (Medium)

## 常见问题 (FAQ)

**Q: 状压 DP 的复杂度是指数级 O(n² · 2ⁿ)，一般 n 最大能跑到多少而不超时？**

按常见 1 秒约执行 10⁷ 到 10⁸ 次简单运算估算：O(n² · 2ⁿ) 的旅行商类题目一般支持到 n <= 16 ~ 18；O(n · 2ⁿ) 的任务指派或集合覆盖一般支持到 n <= 20 ~ 22；需要枚举子集的 O(3ⁿ) 状压 DP 一般支持到 n <= 14 ~ 16。读题时看一眼数据范围几乎能瞬间锁定是不是状压 DP。

**Q: 为什么写状压 DP 时，刷表法（从当前状态推向新状态）常常比填表法更顺手？**

在刷表法里，如果当前状态 dp[mask][u] 还是正无穷（不可达），一句 continue 就能直接跳过内层所有转移，既避免无效计算又省去判断合法前驱边界；尤其是集合覆盖（如 LC 1125）中多条不同路径都能按位或到达同一个 nextMask，往外刷表逻辑直观得多。

**Q: 如何理解子集枚举技巧 sub = (sub - 1) & mask 的底层原理？**

把 sub 减 1 会把最低位的 1 变成 0，并把它右边所有的 0 全翻转成 1；紧接着再和 mask 做一次按位与 &，就会把 mask 中原本就是 0 的那些位置重新清零，只留下属于 mask 的合法低位！因此每执行一次，sub 都会精准跳到字典序紧挨着的下一个严格更小的合法子集，绝不浪费一步在无关位上。

**Q: 如果旅行商问题允许重复访问同一座城市或同一条边（如 LeetCode 847），还能用普通状压 DP 吗？**

允许重复走节点时，同一个 mask 内部会出现 u -> v -> u 的同层环路，普通按 mask 递增的循环可能没法一趟定值。工程上有两种标准解法：要么先用 Floyd-Warshall 预处理任意两点最短距离转化成完全图再跑标准 TSP 状压 DP；要么在无权图上直接把 (mask, u) 当成图节点跑 BFS，首次凑满全 1 掩码即最短步数。

**Q: JavaScript 里的位运算超过 31 位会出问题，如果集合规模需要超过 20 但不到 30 怎么办？**

JavaScript 的按位运算符（<<、&、|）会把操作数强制转成 32 位有符号整数，所以在 n <= 30 时 1 << n 都是安全的正数，到了 n = 31 会溢出成负数。好在状压 DP 本身受 2ⁿ 内存上限约束，单机通常最多跑到 n = 22 左右（数组长度约 419 万），远在 30 位安全红线以内，而且用 Int32Array 或 Float64Array 存储 dp 表还能进一步节省内存并提速。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
