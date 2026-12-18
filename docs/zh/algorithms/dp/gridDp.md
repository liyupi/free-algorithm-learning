# 网格路径 DP (Grid Path DP)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

网格路径 DP 是把二维棋盘、地图或表格里的每个坐标点当成动态规划状态，利用移动方向天然不走回头路的特点，逐格递推求出路径总数、最小代价或最大收益的经典方法。

因为每一步只允许往右或往下走，网格里的每个格子都只依赖正上方和正左侧两个已经算好的邻居。只要按行从左到右依次填表，就能在 $O(mn)$ 时间内一次性解完所有位置，并且借助一维滚动数组把额外内存直接压缩到 $O(n)$。

无论是图像智能缩放里的接缝裁剪、语音时序对齐里的动态时间规整，还是仓储机器人路径代价估算，工程里大量二维优化问题都脱胎于这套模型。

刚从一维动态规划过渡到二维的同学，最先要抓住的核心直觉就是「单向移动等于没有环路」。只要看清每个格子的所有合法入口，状态转移方程几乎会自动长在你眼前。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(n)` | `O(mn)` |

![网格路径 DP Whiteboard Diagram](../../../../assets/whiteboard/gridDp-zh.jpg)

## 从单向街区送咖啡认清网格路径 DP

鱼皮周末帮朋友的咖啡馆测试一款同城跑腿排班小工具，地图被整齐地划成了 `m` 行 `n` 列的方格街区。骑手从左上角 `(0, 0)` 的咖啡店出发，要把订单送到右下角 `(m - 1, n - 1)` 的写字楼。

为了不绕远路，系统规定骑手每一步**只能往右走一格，或者往下走一格**。每经过一个路口都要花对应的红绿灯等待时间，鱼皮想算出从起点走到终点最少要等多少秒，以及一共有多少条不同路线。

刚接触这类题时，不少人会下意识想写一个深度优先搜索，把每条能走的路线全都试一遍。可只要网格稍微大一点，比如 `20 × 20` 的街区，路线总数就已经突破百亿级别，暴力递归跑到电脑发烫都算不完。

换个角度站在任意一个路口 `(r, c)` 往回看，问题瞬间就变简单了。既然骑手只能向右或者向下移动，那他想要踏进 `(r, c)` 这个路口，前一步的落脚点只可能有两个地方，要么是从正上方的 `(r - 1, c)` 走下来，要么是从正左边的 `(r, c - 1)` 走过来。

这就意味着，不管之前走了多曲折的弯路，只要你提前知道到达 `(r - 1, c)` 和 `(r, c - 1)` 的最优答案，把两者合并一下，就能一步敲定 `(r, c)` 的最优答案。

**如果求不同路径总数，就把上方和左方的走法直接相加；如果求最小路径和，就从上方和左方挑一个更小的，再加上当前格子的耗时。**

$$\text{paths}[r][c] = \text{paths}[r - 1][c] + \text{paths}[r][c - 1]$$

$$\text{cost}[r][c] = \text{grid}[r][c] + \min(\text{cost}[r - 1][c], \; \text{cost}[r][c - 1])$$

你看，二维网格 DP 压根没有多神秘。它只是把 [斐波那契与 DP 入门](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的一条直线，平铺成了一张纵横交错的二维坐标系。

## 手算一遍最小路径和的填表过程

光看方程还不够踏实，我们拿一块 `3 × 3` 的真实耗时网格现场手算一遍，每个格子里的数字代表经过该路口的等待秒数。

原始网格三行分别是第 0 行 `[1, 3, 1]`、第 1 行 `[1, 5, 1]`、第 2 行 `[4, 2, 1]`。

动手填表前，先处理两条最省心的边界。第 0 行所有格子上面都没有路，只能沿着最顶上一条直线一直往右走，所以每个格子的累计耗时就是左边累加过来；第 0 列所有格子左边都没有路，只能贴着最左侧一直往下走，累计耗时就是上面累加下来。

边界定好之后，我们从 `(1, 1)` 开始按行从左到右逐格计算，每次都只看正上方和正左侧这两个已经算完的格子。

| 填表坐标 | 格子耗时 | 正上方 `dp[r-1][c]` | 正左侧 `dp[r][c-1]` | 取较小值加当前耗时 | 填表结果 |
| --- | --- | --- | --- | --- | --- |
| `(0, 0)` | `1` | 无边界 | 无边界 | 起点直接落座 | `1` |
| `(0, 1)` | `3` | 无边界 | `1` | `1 + 3` | `4` |
| `(0, 2)` | `1` | 无边界 | `4` | `4 + 1` | `5` |
| `(1, 0)` | `1` | `1` | 无边界 | `1 + 1` | `2` |
| `(1, 1)` | `5` | `4` | `2` | `min(4, 2) + 5` | `7` |
| `(1, 2)` | `1` | `5` | `7` | `min(5, 7) + 1` | `6` |
| `(2, 0)` | `4` | `2` | 无边界 | `2 + 4` | `6` |
| `(2, 1)` | `2` | `7` | `6` | `min(7, 6) + 2` | `8` |
| `(2, 2)` | `1` | `6` | `8` | `min(6, 8) + 1` | `7` |

整张表填完后，右下角 `dp[2][2] = 7` 就是全局最优解，对应路线 `(0,0) → (0,1) → (0,2) → (1,2) → (2,2)`，总计 `1 + 3 + 1 + 1 + 1 = 7` 秒。

## 把二维表压成一行滚动数组的巧思

上面的二维表非常直观，可如果题目给了一张 `1000 × 1000` 甚至更大的网格，整张二维 `dp` 表就要白白吃掉上百万个整数的内存。

![二维 DP 表压缩成一行滚动数组时 dp(c) 保存上方旧值而 dp(c-1) 为左侧新值](../../../../assets/whiteboard/gridDp-rolling-row-zh.jpg)

仔细盯着刚刚那张手算表，你会发现一个特别浪费的现象。我们在算第 `2` 行的时候，只用到了第 `1` 行的数据，第 `0` 行早就被彻底冷落在一边，后面再也不会被看一眼！

既然算当前行永远只需要「上一行同列」和「当前行前一列」，我们完全可以只申请长度等于列数 `n` 的**一维数组 `dp`**，沿着每一行从左往右原地滚动刷新。

这个原地更新的过程妙在时间差。当你准备覆盖 `dp[c]` 的那一瞬间，格子 `dp[c]` 里此刻留着的还是**上一行正上方**的旧值，而左边相邻的 `dp[c - 1]` 刚刚在上一轮循环里已经更新成了**当前行正左侧**的新值！

所以一行代码就能完成完整二维转移。

$$\text{dp}[c] = \text{grid}[r][c] + \min(\text{dp}[c], \; \text{dp}[c - 1])$$

我们把三种实现方案的时空消耗汇总在一起，差异一目了然。

| 实现方式 | 时间复杂度 | 额外空间复杂度 | 是否支持路径还原 | 适用场合 |
| --- | --- | --- | --- | --- |
| 朴素递归穷举 | $O(2^{m+n})$ | $O(m + n)$ | 支持 | 仅用于理解递归树，工程严禁使用 |
| 二维完整 DP 表 | $O(mn)$ | $O(mn)$ | 直接沿父方向回溯 | 需要输出具体路径坐标或初学调试 |
| 一维滚动数组 DP | $O(mn)$ | $O(\min(m, n))$ | 需额外记录方向位 | 只需要最优数值、追求低内存开销 |

如果网格行数比列数少很多，你甚至可以按列外层滚动，把空间进一步压到 $O(\min(m, n))$。而且因为一维滚动数组紧挨着躺在一段连续内存里，和 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 顺行遍历一样非常契合 CPU 缓存行预取，运行速度常常比二维数组还快。

## 真实工程里网格 DP 都在解决什么问题

网格路径 DP 绝不仅仅用来算「机器人在棋盘上有几种走法」，大量看起来高大上的工业级算法，剥开外壳后都是这套二维填表骨架。

第一个非常惊艳的落地场景是**图像内容感知缩放（Seam Carving 接缝裁剪）**。像 Photoshop 的内容识别缩放功能，想把一张风景照横向缩窄却不能把中间的人物压扁。系统会先给每个像素算出「视觉能量值」（边缘和人物轮廓能量高，蓝天草地能量低），然后从顶行到底行跑一遍网格路径 DP，找出一条从上到下每次允许偏移左中右 1 格的「最低能量接缝」整条抽掉，照片变窄的同时主体丝毫不变形。

第二个核心场景是**语音识别与传感器信号里的动态时间规整（DTW）**。同一个人说「编程导航」四个字，今天说得快花 0.8 秒，明天说得慢花 1.3 秒，直接逐帧硬比对根本对不上。工程里把两段音频帧分别铺成网格的行和列，每个格子存两帧特征的距离，用网格路径 DP 从左上角走到右下角寻找最小累计失真路径，就能精准对齐忽快忽慢的语音波形。

第三个高频场景是**自动化立体仓库与单向流水线调度**。在电商分拣中心，为了防止 AGV 小车迎头相撞造成拥堵死锁，很多货架通道会被规划成严格单向通行网格。调度系统利用带障碍物的网格 DP 实时估算单车经过不同拥堵热区的最小耗时，也能在 [面试鸭](https://www.mianshiya.com) 或后台大屏的网格热力分析里快速定位最优穿行通道。

第四个常见场景是**基因序列局部比对与双字符串匹配**。仔细看一眼 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [编辑距离](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，它们其实都是在两个字符串拼出的二维字符网格上做向右、向下和向右下斜走的网格路径 DP。吃透了纯数值网格，后面学双串 DP 基本一通百通。

## 网格 DP、BFS 和 Dijkstra 别再傻傻分不清

刷题和做项目时，只要看到二维矩阵迷宫，新手最容易犯迷糊的问题就是：这道题到底该用网格 DP，还是该上 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或者 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)？

![仅向右向下的无环 DAG 网格适用 DP 对比四方向含环网格需用 BFS 或 Dijkstra](../../../../assets/whiteboard/gridDp-vs-bfs-zh.jpg)

判断标准其实特别干脆，就看**允许移动的方向会不会走成环**。

如果题目明确限定只能往右、往下（或者在三角形里只能往下、往右下），整张网格就是一张天然无环的 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。每个格子的所有前置依赖都严格排在它左上方，绝不会出现「A 依赖 B、B 又反过来依赖 A」的死循环。这时候用网格 DP 是绝对的王者，既不用队列也不用堆，纯两层循环 $O(mn)$ 跑得飞快。

可一旦允许**上下左右四个方向自由穿行**，环路立刻就冒出来了。比如绕着障碍物往左走一格再往上走一格，你根本找不到一个固定的循环顺序能把所有依赖提前算完。碰到四方向移动时，如果每步代价都是 `1`（无权迷宫找最少步数），立刻切换成 BFS；如果每个格子权重不同且非负（四方向最小耗时），就换用优先队列驱动的 Dijkstra。想顺手复习图遍历选型，可以对照看一遍 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现二维完整表与一维滚动优化版

下面我们分两步亲手把网格 DP 写扎实。第一份代码保留完整二维 `dp` 表并还原出真实的最小耗时路径坐标，方便你亲眼看清每一步怎么决策；第二份代码升级成 $O(n)$ 空间的一维滚动数组，并把真实业务里常见的「障碍物封路」边界一起妥善处理掉。

### 1、先写二维表求解最小路径和并还原路径

很多同学写完数值答案后，面试官会立刻追问一句：「能不能把你走的那条最优路径坐标打印出来？」保留二维表后，从右下角 `(m - 1, n - 1)` 倒着往左上角回推，每次看正上方和正左侧谁更小就往哪边退一步，十行代码就能把整条轨迹完整还原。

下面这份代码支持在六种主流编程语言之间自由切换，点开 JavaScript 标签页点击「运行代码」就能看到路径还原与边界自测结果。

#### 💻 二维表最小路径和与最优路径还原（O(mn) 清晰版）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple


def min_path_sum_with_trace(grid: List[List[int]]) -> Tuple[int, List[Tuple[int, int]]]:
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]

    dp[0][0] = grid[0][0]
    for c in range(1, n):
        dp[0][c] = dp[0][c - 1] + grid[0][c]
    for r in range(1, m):
        dp[r][0] = dp[r - 1][0] + grid[r][0]

    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])

    path: List[Tuple[int, int]] = []
    r, c = m - 1, n - 1
    while r > 0 or c > 0:
        path.append((r, c))
        if r == 0:
            c -= 1
        elif c == 0:
            r -= 1
        elif dp[r - 1][c] <= dp[r][c - 1]:
            r -= 1
        else:
            c -= 1
    path.append((0, 0))
    path.reverse()
    return dp[m - 1][n - 1], path


if __name__ == "__main__":
    cost, route = min_path_sum_with_trace([[1, 3, 1], [1, 5, 1], [4, 2, 1]])
    assert cost == 7 and len(route) == 5
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二维完整表：求最小路径和，并从右下角回溯还原最优路径坐标
function minPathSumWithTrace(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dp = Array.from({ length: m }, () => new Array(n).fill(0));

  dp[0][0] = grid[0][0];
  for (let c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
  for (let r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
    }
  }

  // 从终点 (m - 1, n - 1) 逆向回溯到起点 (0, 0)
  const path = [];
  let r = m - 1;
  let c = n - 1;
  while (r > 0 || c > 0) {
    path.push([r, c]);
    if (r === 0) {
      c--;
    } else if (c === 0) {
      r--;
    } else if (dp[r - 1][c] <= dp[r][c - 1]) {
      r--;
    } else {
      c--;
    }
  }
  path.push([0, 0]);
  path.reverse();

  return { minCost: dp[m - 1][n - 1], path };
}

// 运行演示与自测校验
const sample = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
];
const res = minPathSumWithTrace(sample);
console.log("最小路径和:", res.minCost, "最优路径:", JSON.stringify(res.path));

const singleCell = minPathSumWithTrace([[9]]);
const flatRow = minPathSumWithTrace([[2, 4, 6]]);
const ok =
  res.minCost === 7 &&
  res.path.length === 5 &&
  singleCell.minCost === 9 &&
  flatRow.minCost === 12;
console.log(ok ? "✅ 二维网格 DP 与路径还原自测全部通过" : "❌ 自测失败，请检查边界初始化");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface GridPathResult {
  minCost: number;
  path: Array<[number, number]>;
}

export function minPathSumWithTrace(grid: number[][]): GridPathResult {
  const m = grid.length;
  const n = grid[0].length;
  const dp: number[][] = Array.from({ length: m }, () => new Array(n).fill(0));

  dp[0][0] = grid[0][0];
  for (let c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
  for (let r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
    }
  }

  const path: Array<[number, number]> = [];
  let r = m - 1;
  let c = n - 1;
  while (r > 0 || c > 0) {
    path.push([r, c]);
    if (r === 0) c--;
    else if (c === 0) r--;
    else if (dp[r - 1][c] <= dp[r][c - 1]) r--;
    else c--;
  }
  path.push([0, 0]);
  path.reverse();

  return { minCost: dp[m - 1][n - 1], path };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class GridMinPath2D {
    public static int minPathSum(int[][] grid, List<int[]> pathOut) {
        int m = grid.length, n = grid[0].length;
        int[][] dp = new int[m][n];

        dp[0][0] = grid[0][0];
        for (int c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
        for (int r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
            }
        }

        int r = m - 1, c = n - 1;
        while (r > 0 || c > 0) {
            pathOut.add(new int[]{r, c});
            if (r == 0) c--;
            else if (c == 0) r--;
            else if (dp[r - 1][c] <= dp[r][c - 1]) r--;
            else c--;
        }
        pathOut.add(new int[]{0, 0});
        Collections.reverse(pathOut);
        return dp[m - 1][n - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

std::pair<int, std::vector<std::pair<int, int>>> minPathSumWithTrace(
    const std::vector<std::vector<int>>& grid) {
    int m = static_cast<int>(grid.size());
    int n = static_cast<int>(grid[0].size());
    std::vector<std::vector<int>> dp(m, std::vector<int>(n, 0));

    dp[0][0] = grid[0][0];
    for (int c = 1; c < n; ++c) dp[0][c] = dp[0][c - 1] + grid[0][c];
    for (int r = 1; r < m; ++r) dp[r][0] = dp[r - 1][0] + grid[r][0];

    for (int r = 1; r < m; ++r) {
        for (int c = 1; c < n; ++c) {
            dp[r][c] = grid[r][c] + std::min(dp[r - 1][c], dp[r][c - 1]);
        }
    }

    std::vector<std::pair<int, int>> path;
    int r = m - 1, c = n - 1;
    while (r > 0 || c > 0) {
        path.emplace_back(r, c);
        if (r == 0) --c;
        else if (c == 0) --r;
        else if (dp[r - 1][c] <= dp[r][c - 1]) --r;
        else --c;
    }
    path.emplace_back(0, 0);
    std::reverse(path.begin(), path.end());
    return {dp[m - 1][n - 1], path};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func minPathSumWithTrace(grid [][]int) (int, [][2]int) {
	m, n := len(grid), len(grid[0])
	dp := make([][]int, m)
	for r := range dp {
		dp[r] = make([]int, n)
	}

	dp[0][0] = grid[0][0]
	for c := 1; c < n; c++ {
		dp[0][c] = dp[0][c-1] + grid[0][c]
	}
	for r := 1; r < m; r++ {
		dp[r][0] = dp[r-1][0] + grid[r][0]
	}

	for r := 1; r < m; r++ {
		for c := 1; c < n; c++ {
			best := dp[r-1][c]
			if dp[r][c-1] < best {
				best = dp[r][c-1]
			}
			dp[r][c] = grid[r][c] + best
		}
	}

	path := make([][2]int, 0, m+n-1)
	r, c := m-1, n-1
	for r > 0 || c > 0 {
		path = append(path, [2]int{r, c})
		if r == 0 {
			c--
		} else if c == 0 {
			r--
		} else if dp[r-1][c] <= dp[r][c-1] {
			r--
		} else {
			c--
		}
	}
	path = append(path, [2]int{0, 0})
	for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
		path[i], path[j] = path[j], path[i]
	}
	return dp[m-1][n-1], path
}
```

</details>


二维表虽然思路直白、方便还原路径，可如果遇到只需要返回最终数值的大规模网格，保留整张表就会白白占用 $O(mn)$ 内存。

### 2、再升级成一维滚动数组处理障碍物网格

升级成一维滚动数组时，有两个细节最容易让老手都翻车。第一是遇到障碍物格子 `obstacleGrid[r][c] === 1` 时，千万不能跳过不管，必须显式把 `dp[c] = 0` 清零！因为不覆写的话，`dp[c]` 里留着的还是上一行的路径数，相当于穿墙走过去了。第二是每行第 `0` 列没有左邻居，所以如果第 `0` 列某个格子碰到障碍物，把 `dp[0]` 清零后，下面整列自然全变成 `0`，连单独初始化第一列都不需要。

#### 💻 一维滚动数组求解带障碍物路径与最小路径和（O(n) 空间）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def unique_paths_with_obstacles(obstacle_grid: List[List[int]]) -> int:
    m, n = len(obstacle_grid), len(obstacle_grid[0])
    if obstacle_grid[0][0] == 1 or obstacle_grid[m - 1][n - 1] == 1:
        return 0

    dp = [0] * n
    dp[0] = 1
    for r in range(m):
        for c in range(n):
            if obstacle_grid[r][c] == 1:
                dp[c] = 0
            elif c > 0:
                dp[c] += dp[c - 1]
    return dp[n - 1]


def min_path_sum_rolling(grid: List[List[int]]) -> int:
    m, n = len(grid), len(grid[0])
    dp = [float("inf")] * n
    dp[0] = 0
    for r in range(m):
        dp[0] += grid[r][0]
        for c in range(1, n):
            dp[c] = grid[r][c] + min(dp[c], dp[c - 1])
    return int(dp[n - 1])


if __name__ == "__main__":
    assert unique_paths_with_obstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2
    assert min_path_sum_rolling([[1, 2, 3], [4, 5, 6]]) == 12
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 一维滚动数组解决带障碍物的不同路径数（LC 63，空间复杂度 O(n)）
function uniquePathsWithObstacles(obstacleGrid) {
  const m = obstacleGrid.length;
  const n = obstacleGrid[0].length;
  if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) return 0;

  const dp = new Array(n).fill(0);
  dp[0] = 1; // 起点落座

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (obstacleGrid[r][c] === 1) {
        dp[c] = 0; // 关键：遇到障碍物必须显式清零，不能跳过！
      } else if (c > 0) {
        dp[c] += dp[c - 1]; // 旧 dp[c] 是上方路径数，新 dp[c - 1] 是左侧路径数
      }
    }
  }
  return dp[n - 1];
}

// 同样用 O(n) 一维滚动数组求最小路径和（LC 64）
function minPathSumRolling(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;

  for (let r = 0; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
    }
  }
  return dp[n - 1];
}

// 运行演示与自测校验
const obs1 = [
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
];
const obsBlockedCol = [
  [0, 0],
  [1, 0],
  [0, 0],
];
const obsStartBlocked = [[1, 0]];
const costGrid = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log("中心有障碍物 3x3 路径数:", uniquePathsWithObstacles(obs1));
console.log("2x3 网格最小路径和:", minPathSumRolling(costGrid));

const ok =
  uniquePathsWithObstacles(obs1) === 2 &&
  uniquePathsWithObstacles(obsBlockedCol) === 1 &&
  uniquePathsWithObstacles(obsStartBlocked) === 0 &&
  minPathSumRolling(costGrid) === 12;
console.log(ok ? "✅ 一维滚动数组与障碍物边界自测全部通过" : "❌ 自测失败，请检查障碍物清零逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function uniquePathsWithObstacles(obstacleGrid: number[][]): number {
  const m = obstacleGrid.length;
  const n = obstacleGrid[0].length;
  if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) return 0;

  const dp = new Array<number>(n).fill(0);
  dp[0] = 1;

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (obstacleGrid[r][c] === 1) {
        dp[c] = 0;
      } else if (c > 0) {
        dp[c] += dp[c - 1];
      }
    }
  }
  return dp[n - 1];
}

export function minPathSumRolling(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const dp = new Array<number>(n).fill(Number.POSITIVE_INFINITY);
  dp[0] = 0;

  for (let r = 0; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class GridRollingDP {
    public static int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int m = obstacleGrid.length, n = obstacleGrid[0].length;
        if (obstacleGrid[0][0] == 1 || obstacleGrid[m - 1][n - 1] == 1) return 0;

        int[] dp = new int[n];
        dp[0] = 1;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (obstacleGrid[r][c] == 1) {
                    dp[c] = 0;
                } else if (c > 0) {
                    dp[c] += dp[c - 1];
                }
            }
        }
        return dp[n - 1];
    }

    public static int minPathSumRolling(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] dp = new int[n];
        Arrays.fill(dp, Integer.MAX_VALUE / 2);
        dp[0] = 0;
        for (int r = 0; r < m; r++) {
            dp[0] += grid[r][0];
            for (int c = 1; c < n; c++) {
                dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
            }
        }
        return dp[n - 1];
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

int uniquePathsWithObstacles(const std::vector<std::vector<int>>& obstacleGrid) {
    int m = static_cast<int>(obstacleGrid.size());
    int n = static_cast<int>(obstacleGrid[0].size());
    if (obstacleGrid[0][0] == 1 || obstacleGrid[m - 1][n - 1] == 1) return 0;

    std::vector<long long> dp(n, 0);
    dp[0] = 1;
    for (int r = 0; r < m; ++r) {
        for (int c = 0; c < n; ++c) {
            if (obstacleGrid[r][c] == 1) {
                dp[c] = 0;
            } else if (c > 0) {
                dp[c] += dp[c - 1];
            }
        }
    }
    return static_cast<int>(dp[n - 1]);
}

int minPathSumRolling(const std::vector<std::vector<int>>& grid) {
    int m = static_cast<int>(grid.size());
    int n = static_cast<int>(grid[0].size());
    const int INF = std::numeric_limits<int>::max() / 2;
    std::vector<int> dp(n, INF);
    dp[0] = 0;
    for (int r = 0; r < m; ++r) {
        dp[0] += grid[r][0];
        for (int c = 1; c < n; ++c) {
            dp[c] = grid[r][c] + std::min(dp[c], dp[c - 1]);
        }
    }
    return dp[n - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func uniquePathsWithObstacles(obstacleGrid [][]int) int {
	m, n := len(obstacleGrid), len(obstacleGrid[0])
	if obstacleGrid[0][0] == 1 || obstacleGrid[m-1][n-1] == 1 {
		return 0
	}
	dp := make([]int, n)
	dp[0] = 1
	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if obstacleGrid[r][c] == 1 {
				dp[c] = 0
			} else if c > 0 {
				dp[c] += dp[c-1]
			}
		}
	}
	return dp[n-1]
}

func minPathSumRolling(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dp := make([]int, n)
	for c := range dp {
		dp[c] = math.MaxInt32 / 2
	}
	dp[0] = 0
	for r := 0; r < m; r++ {
		dp[0] += grid[r][0]
		for c := 1; c < n; c++ {
			prev := dp[c]
			if dp[c-1] < prev {
				prev = dp[c-1]
			}
			dp[c] = grid[r][c] + prev
		}
	}
	return dp[n-1]
}
```

</details>


点击「运行代码」观察障碍物封死第一行、第一列以及起点就是障碍物的极端情况，你会发现一维滚动数组既干净又极其节省内存。

## 常见衍生变种与下一步学习路线

掌握了标准矩形网格后，面试和竞赛里还藏着四款高频变种值得提前眼熟。

第一种是**障碍物与不可达网格**（LeetCode 63），记住「遇到墙就强行把当前格路径数归零，路径和则置为无穷大」，防止后续格子借用穿墙脏数据。

第二种是**三角形与斜向移动网格**（LeetCode 120、931），每个格子允许从正上方、左上方或右上方三个方向落下来。压缩成一维数组时要格外小心，如果你要用到左上方旧值，遍历顺序记得改成像 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 那样的**从右往左倒序更新**，或者提前用一个变量暂存旧的左上角值。

第三种是**逆向倒推的网格 DP**（LeetCode 174 地下城游戏）。当题目要求骑士在途中任意一步血量都不能掉到 0 以下时，从左上角顺推会同时牵扯「当前剩余血量」和「历史最低血量」两个互相打架的维度，根本没法做最优子结构取舍；只要反过来从右下角终点倒推到左上角起点，状态瞬间简化成「从当前格活到终点至少需要多少起步血量」，迎刃而解。

第四种是**双路径同步摘樱桃（三维网格 DP）**。要求从左上到右下再返回左上且同一格樱桃只能摘一次时，等价于派出两个机器人同时从左上出发走相同的步数 `k = r1 + c1 = r2 + c2`，用三维状态 `dp[k][r1][r2]` 就能完美解决重合扣重的问题。

学完网格路径 DP 后，推荐顺着这条平滑曲线继续闯关。

第一步先刷两道站内最经典的入门真题巩固手感，先做 [不同路径](https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟二维转一维滚动压缩，再做 [最小路径和](https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 验证带权转移与边界初始化。

第二步趁着二维填表直觉还热乎，顺势攻克同样在二维表格上做转移的 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [编辑距离](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再回头巩固 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的滚动数组遍历方向。

## 配套 LeetCode 真题

- [#62 不同路径](https://leetcode.cn/problems/unique-paths/) (Medium)
- [#63 不同路径 II](https://leetcode.cn/problems/unique-paths-ii/) (Medium)
- [#64 最小路径和](https://leetcode.cn/problems/minimum-path-sum/) (Medium)
- [#120 三角形最小路径和](https://leetcode.cn/problems/triangle/) (Medium)
- [#174 地下城游戏](https://leetcode.cn/problems/dungeon-game/) (Hard)

## 常见问题 (FAQ)

**Q: 网格路径 DP 和图论里的 BFS、Dijkstra 到底怎么快速区分？**

核心看两点，一是方向有没有环，二是边权相不相等。只能往右和往下走绝不回头，直接上 O(mn) 网格 DP；允许上下左右四个方向走且每步代价相同（如求最少步数），选 BFS；允许四方向走且每个格子权值不同但非负，就选堆优化 Dijkstra。

**Q: 求「不同路径」除了动态规划，能不能直接用组合数学公式 O(min(m, n)) 算出来？**

无障碍物的标准矩形网格确实可以！从 (0, 0) 到 (m - 1, n - 1) 总共要走 m + n - 2 步，其中挑 m - 1 步往下走，答案正好是组合数 C(m + n - 2, m - 1)。但一旦网格里出现障碍物、权重不同或路径限制，组合公式就失效了，依然要靠通用性极强的网格 DP 来解。

**Q: 为什么写网格 DP 时，很多人喜欢把 dp 数组多开一行一列（尺寸 (m + 1) × (n + 1)）？**

多开一行一列当作「虚拟哨兵边界」后，求路径数时哨兵全填 0，求最小路径和时哨兵全填正无穷（只把起点入口处设为 0），这样第 0 行和第 0 列就能直接复用统一的状态转移方程，完全省掉单独写两段初始化循环的代码，也极大降低了下标越界风险。

**Q: 压缩成一维滚动数组之后，如果需要返回最优路径的完整坐标怎么办？**

单纯的一维数组覆盖掉了历史行的数值，无法直接还原路径。如果业务需要输出完整路径，可以保留二维 DP 表，或者只为每个格子存 1 个比特的方向标记（0 代表来自上方、1 代表来自左方），内存比存完整 32 位整型二维表省下 32 倍。

**Q: 地下城游戏（LeetCode 174）为什么从左上角正着推不行，非要从右下角倒推？**

因为正着推时，两条到达同一格的路线里，A 路线当前血量高但中途最低血量很危险，B 路线当前血量略低但全程很稳，你无法单独靠一个数值裁定谁更优，破坏了无后效性。改为从右下角终点倒推「从当前格活到终点所需最少起步血量」后，只剩单一目标，最优子结构立刻成立。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
