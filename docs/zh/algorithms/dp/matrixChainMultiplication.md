# 矩阵链乘法 (Matrix Chain Multiplication)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

矩阵链乘法是区间 DP 最经典、最纯粹的教科书样板问题。给定一连串维度兼容的矩阵相乘，它在保持矩阵原有排列顺序不变的前提下，通过动态规划找出最优加括号结合方式，让整条链算完所需的标量乘法总次数降到最低。

矩阵乘法满足结合律，不同加括号顺序算出的结果矩阵一字不差，但计算量却可能相差几十甚至上千倍。把 $n$ 个矩阵的尺寸压成一个长度为 $n + 1$ 的维度数组后，按区间长度递增枚举切分点 `k`，就能在 $O(n^3)$ 时间与 $O(n^2)$ 空间内算出最小代价，并借助切分记录表完整还原出最优括号树。

在 PyTorch 和 NumPy 的多矩阵连乘优化函数、关系型数据库多表连接顺序规划，以及 3D 图形管线变换矩阵合并中，这套算法都在幕后默默替硬件省下海量算力。

刚开始接触矩阵链乘法的同学，只要把「第 `i` 个矩阵尺寸固定是 `dims[i - 1] × dims[i]`」记牢，就能把最容易写错的下标一次理顺。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n³)` | `O(n²)` | `O(n³)` |

![矩阵链乘法 Whiteboard Diagram](../../../../assets/whiteboard/matrixChainMultiplication-zh.jpg)

## 换个括号位置就能提速 6 倍的真实反差

鱼皮在本地调试一个轻量化 3 层神经网络的前向推理，需要把三个矩阵依次连乘起来，尺寸分别是 $A_1 (10 \times 30)$、$A_2 (30 \times 5)$ 和 $A_3 (5 \times 60)$。

回忆一下线性代数里最基础的规矩。把一个 $r \times m$ 的矩阵乘上一个 $m \times c$ 的矩阵，结果矩阵的尺寸是 $r \times c$，一共要做 $r \times m \times c$ 次标量乘法。

因为矩阵乘法满足结合律，先算左边 $(A_1 A_2) A_3$ 和先算右边 $A_1 (A_2 A_3)$，最终得到的结果矩阵里的每一个数值都分毫不差。可你动笔算一下两者的计算量，差距会让你大吃一惊。

如果先算 $(A_1 A_2)$，得到一个 $10 \times 5$ 的瘦小中间矩阵，花费 $10 \times 30 \times 5 = 1,500$ 次乘法；再拿它去乘 $A_3 (5 \times 60)$，花费 $10 \times 5 \times 60 = 3,000$ 次乘法。两条账一加，总共只要 **4,500 次乘法**。

可如果你先算 $(A_2 A_3)$，产出一个 $30 \times 60$ 的庞大中间矩阵，先花掉 $30 \times 5 \times 60 = 9,000$ 次乘法；再拿 $A_1 (10 \times 30)$ 去乘它，又猛烧 $10 \times 30 \times 60 = 18,000$ 次乘法。总共暴涨到 **27,000 次乘法**！

**算的是完全相同的三个矩阵，仅仅把一对括号从右边挪到左边，耗时就直接拉开了整整 6 倍！**

到了真实 AI 工程里，如果一连串有 20 个不同维度的权重矩阵连乘，随手乱乘和最优加括号的差距甚至能拉大到几百上千倍。如果暴力穷举所有合法的加括号方式，方案总数等于第 $n - 1$ 个卡特兰数，增长速度高达 $\Omega(4^n / n^{3/2})$，20 个矩阵就超过 17 亿种括号方案，必须请出动态规划来收场。

## 用一根维度数组理顺最容易乱的下标

写矩阵链乘法时，九成新手最先绕晕的地方是尺寸下标。其实把输入压成一根长度 `n + 1` 的数组 `dims = [p_0, p_1, p_2, ..., p_n]` 就能一劳永逸。

![将 n 个矩阵压缩为长度 n+1 的 dims 数组及左右合并代价 dims(i-1)·dims(k)·dims(j)](../../../../assets/whiteboard/mcm-dims-mapping-zh.jpg)

只要相邻两个矩阵能合法相乘，前一个矩阵的列数必然等于后一个矩阵的行数，所以我们压根不需要存 `n` 对宽高，共享中间维度就行。按 `1` 开始给矩阵编号，第 `i` 个矩阵 $A_i$ 的尺寸永远固定为 `dims[i - 1] × dims[i]`。

比如前面三个矩阵 $10 \times 30$、$30 \times 5$、$5 \times 60$，整条链直接压成四个数字 `dims = [10, 30, 5, 60]`。

现在定义状态 `dp[i][j]` 表示「算完从第 `i` 个到第 `j` 个矩阵连乘 $A_i \cdots A_j$ 所需的最少标量乘法次数」。

不管括号怎么打，整段 $A_i \cdots A_j$ 压轴收尾那一次矩阵乘法，一定是把左半段算出来的单个矩阵 $(A_i \cdots A_k)$（尺寸 `dims[i - 1] × dims[k]`）和右半段算出来的单个矩阵 $(A_{k+1} \cdots A_j)$（尺寸 `dims[k] × dims[j]`）相乘！

这一步合并代价精准等于 `dims[i - 1] * dims[k] * dims[j]`，于是状态转移方程清爽得像一道初中代数题。

$$\text{dp}[i][j] = \min_{i \le k < j} \Big( \text{dp}[i][k] + \text{dp}[k + 1][j] + \text{dims}[i - 1] \times \text{dims}[k] \times \text{dims}[j] \Big)$$

顺手再配一张同尺寸的决策表 `split[i][j]`，专门记下让 `dp[i][j]` 取得最小值的那个最优切分点 `k`。整张表填完后，从 `(1, n)` 出发顺着 `split` 递归往左右拆括号，就能把最优加括号表达式原封不动打印出来。

## 手算一遍 4 矩阵链的填表与切分点

我们拿一道极其经典的 4 矩阵维度链 `dims = [40, 20, 30, 10, 30]` 走一遍完整填表。四个矩阵分别是 $A_1 (40 \times 20)$、$A_2 (20 \times 30)$、$A_3 (30 \times 10)$ 和 $A_4 (10 \times 30)$。

遵循 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的黄金法则，外层按链长 `len` 从 `2` 递增到 `4`，单个矩阵（`len = 1`）无需乘法，代价全部为 `0`。

| 链长 `len` | 子链 `[i, j]` | 枚举断点 `k` 与代价计算 | 最优 `dp[i][j]` | 记录 `split[i][j]` |
| --- | --- | --- | --- | --- |
| `len = 2` | `[1, 2]` | `k=1`: `0 + 0 + 40×20×30 = 24000` | `24000` | `1` |
| `len = 2` | `[2, 3]` | `k=2`: `0 + 0 + 20×30×10 = 6000` | `6000` | `2` |
| `len = 2` | `[3, 4]` | `k=3`: `0 + 0 + 30×10×30 = 9000` | `9000` | `3` |
| `len = 3` | `[1, 3]` | `k=1`: `0+6000+40×20×10 = 14000`；`k=2`: `24000+0+40×30×10 = 36000` | `14000` | `1` |
| `len = 3` | `[2, 4]` | `k=2`: `0+9000+20×30×30 = 27000`；`k=3`: `6000+0+20×10×30 = 12000` | `12000` | `3` |
| `len = 4` | `[1, 4]` | `k=1`: `0+12000+24000 = 36000`；`k=2`: `24000+9000+36000 = 69000`；`k=3`: `14000+0+12000 = 26000` | `26000` | `3` |

顺着 `split` 表把答案还原出来特别直观。`split[1][4] = 3` 说明先劈成 `[1, 3]` 和 `[4, 4]`；再查 `split[1][3] = 1` 说明把 `[1, 3]` 劈成 `[1, 1]` 和 `[2, 3]`。最终最优加括号方案就是 `((A1 × (A2 × A3)) × A4)`，总乘法次数严格压在 **26,000 次**！

顺手对比一下几种方案的理论效率。

| 求解方法 | 时间复杂度 | 空间复杂度 | 工程实用性 |
| --- | --- | --- | --- |
| 暴力枚举卡特兰数括号树 | $\Omega(4^n / n^{3/2})$ | $O(n)$ | 超过 15 个矩阵就彻底卡死 |
| 标准区间 DP（含切分表） | $O(n^3)$ | $O(n^2)$ | 工业标准库实际采用的通用最优算法 |
| Hu-Shing 多边形三角剖分法 | $O(n \log n)$ | $O(n)$ | 理论最优，但代码极长且常数较大，仅限超长链 |

## 企业级工程里矩阵链乘法都在帮你省什么算力

矩阵链乘法早就悄悄写进了程序员每天调用的底层数学库和数据库内核里。

第一个直接落地的明星功能是 **NumPy 的 `np.linalg.multi_dot` 和 PyTorch 的 `torch.linalg.multi_dot`**。当你把一排 5 个矩阵丢给 `multi_dot([A, B, C, D, E])` 时，底层会先花微秒级时间跑一遍矩阵链乘法区间 DP，绝不会傻傻地从左到右硬乘，找出最优加括号树后，再严格按照这棵表达式树调用底层 BLAS 或 CUDA 算子执行真实乘法，面对瘦高矩阵和矮胖矩阵混排时速度能直接提升数十倍。

第二个重磅后端核心场景是**关系型数据库的多表连接（Multi-Table Join）顺序优化器**。当你在 PostgreSQL 或 MySQL 里写一条 5 表关联查询时，不同表做 Join 的中间结果集行数差距巨大，和矩阵连乘产生巨大中间矩阵一模一样！数据库查询优化器会利用类似矩阵链乘法的动态规划（经典 System R 优化器思路，配合 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 处理任意非相邻表重排），选出中间结果集最小、内存扫描最省的物理执行计划。

第三个高频场景是**3D 游戏引擎与图形渲染管线的链式矩阵合并**。渲染一帧包含百万顶点的 3D 场景时，每个顶点都要依次经历模型变换 `M`、视图变换 `V`、投影变换 `P` 和列向量 `v` 的连乘 `P × V × M × v`。如果对每个顶点把 `4 × 4` 矩阵一路右乘向量 `v`，与先把 `(P × V × M)` 合并成一个 `4 × 4` 矩阵再批量乘百万顶点矩阵 `4 × 1000000`，算力开销天差地别，引擎底层正是靠结合律重排省掉海量无效计算。

第四个科学计算领域场景是**量子化学与张量网络收缩（Tensor Contraction）**。在爱因斯坦求和约定 `np.einsum(..., optimize='optimal')` 中，优化器会把多个高维张量按维度共享图求解最小浮点计算量收缩顺序，矩阵链乘法正是其中最基础的一维链式核心模块。

## 矩阵链乘法、贪心策略和区间 DP 的关系

不少同学第一次见矩阵链乘法时，心里都会冒出一个直觉贪心想法：「既然大维度会拖累乘法次数，那我每次挑相邻矩阵里**公共中间维度最大**的那一对先乘掉，把大维度消掉行不行？」

可惜这个贪心策略一碰反例就碎。拿 3 矩阵链 `dims = [2, 10, 3, 4]` 试一下：
- 按贪心先消掉最大的中间维度 `10`，也就是先算 `(A1 × A2) × A3`，代价是 `2×10×3 + 2×3×4 = 60 + 24 = 84`。看起来对了？
- 换一组 `dims = [10, 20, 5, 100]`：贪心依然先消最大中间维度 `20`，算 `(A1 × A2) × A3` 花掉 `10×20×5 + 10×5×100 = 1000 + 5000 = 6000`；
- 再试一组 `dims = [3, 10, 5, 2]`：最大中间维度是 `10`，贪心先算 `(A1 × A2) × A3` 耗时 `3×10×5 + 3×5×2 = 150 + 30 = 180`；可先算右边 `A1 × (A2 × A3)` 只要 `10×5×2 + 3×10×2 = 100 + 60 = 160`，贪心直接翻车！

为什么？因为把小的外部维度 `2` 提前拉进来压扁大维度 `10`，远比硬着头皮先乘 `3 × 10 × 5` 划算。像这样局部维度牵动全局中间矩阵尺寸的问题，必须靠 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 全面权衡，也可以结合 [动态规划 DP vs 贪心算法](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 加深对贪心反例的敏感度。

## 动手实现最小代价求解与括号树重建加真实连乘

下面两份代码按工业演进路径一步步展开。第一份先用干净的 `1..n` 编号写出最标准的最小乘法次数求解器；第二份在此基础上增加 `split[i][j]` 决策表，既能打印出带括号的最优结合表达式，还能模仿 `np.linalg.multi_dot` 真正按照最优顺序把矩阵乘完，亲手验证结果矩阵分毫不差。

### 1、先写长度优先版算出最小标量乘法次数

写代码前再次核对一遍输入约定，如果一共要乘 `n` 个矩阵，`dims` 数组长度必定是 `n + 1`。采用 1-indexed 编号让第 `i` 个矩阵直接对应 `dims[i - 1] × dims[i]`，能让转移公式和课本数学公式完全一致，极大减少下标减一错位。

#### 💻 长度优先求解矩阵链乘法最小标量乘法次数（O(n³)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def matrix_chain_min_cost(dims: List[int]) -> int:
    n = len(dims) - 1
    if n <= 1:
        return 0
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            best = float("inf")
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j]
                if cost < best:
                    best = cost
            dp[i][j] = int(best)
    return dp[1][n]


if __name__ == "__main__":
    assert matrix_chain_min_cost([10, 30, 5, 60]) == 4500
    assert matrix_chain_min_cost([40, 20, 30, 10, 30]) == 26000
    assert matrix_chain_min_cost([3, 10, 5, 2]) == 160
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 矩阵链乘法：dims 长度为 n + 1，第 i 个矩阵（1..n）尺寸为 dims[i-1] x dims[i]
function matrixChainMinCost(dims) {
  const n = dims.length - 1;
  if (n <= 1) return 0;

  // dp[i][j]：计算第 i 到第 j 个矩阵连乘所需的最少标量乘法次数（1-indexed）
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));

  // 外层按子链长度 len = 2..n 递增填表
  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      let best = Number.POSITIVE_INFINITY;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j];
        if (cost < best) best = cost;
      }
      dp[i][j] = best;
    }
  }
  return dp[1][n];
}

// 运行演示与自测校验
console.log("3 矩阵 [10, 30, 5, 60] 最小乘法次数:", matrixChainMinCost([10, 30, 5, 60]));
console.log("4 矩阵 [40, 20, 30, 10, 30] 最小乘法次数:", matrixChainMinCost([40, 20, 30, 10, 30]));
console.log("反贪心例 [3, 10, 5, 2] 最小乘法次数:", matrixChainMinCost([3, 10, 5, 2]));

const ok =
  matrixChainMinCost([10, 30, 5, 60]) === 4500 &&
  matrixChainMinCost([40, 20, 30, 10, 30]) === 26000 &&
  matrixChainMinCost([3, 10, 5, 2]) === 160 &&
  matrixChainMinCost([10, 20]) === 0;
console.log(ok ? "✅ 矩阵链乘法最小代价求解全部自测通过" : "❌ 自测失败，请检查维度下标与链长范围");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function matrixChainMinCost(dims: number[]): number {
  const n = dims.length - 1;
  if (n <= 1) return 0;

  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      let best = Number.POSITIVE_INFINITY;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j];
        if (cost < best) best = cost;
      }
      dp[i][j] = best;
    }
  }
  return dp[1][n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MatrixChainMinCost {
    public static long minCost(int[] dims) {
        int n = dims.length - 1;
        if (n <= 1) return 0;
        long[][] dp = new long[n + 1][n + 1];

        for (int len = 2; len <= n; len++) {
            for (int i = 1; i + len - 1 <= n; i++) {
                int j = i + len - 1;
                long best = Long.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    long cost = dp[i][k] + dp[k + 1][j]
                        + (long) dims[i - 1] * dims[k] * dims[j];
                    if (cost < best) best = cost;
                }
                dp[i][j] = best;
            }
        }
        return dp[1][n];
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

long long matrixChainMinCost(const std::vector<int>& dims) {
    int n = static_cast<int>(dims.size()) - 1;
    if (n <= 1) return 0;
    std::vector<std::vector<long long>> dp(n + 1, std::vector<long long>(n + 1, 0));

    for (int len = 2; len <= n; ++len) {
        for (int i = 1; i + len - 1 <= n; ++i) {
            int j = i + len - 1;
            long long best = std::numeric_limits<long long>::max();
            for (int k = i; k < j; ++k) {
                long long cost = dp[i][k] + dp[k + 1][j]
                    + 1LL * dims[i - 1] * dims[k] * dims[j];
                if (cost < best) best = cost;
            }
            dp[i][j] = best;
        }
    }
    return dp[1][n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func matrixChainMinCost(dims []int) int64 {
	n := len(dims) - 1
	if n <= 1 {
		return 0
	}
	dp := make([][]int64, n+1)
	for i := range dp {
		dp[i] = make([]int64, n+1)
	}
	for length := 2; length <= n; length++ {
		for i := 1; i+length-1 <= n; i++ {
			j := i + length - 1
			var best int64 = math.MaxInt64
			for k := i; k < j; k++ {
				cost := dp[i][k] + dp[k+1][j] + int64(dims[i-1])*int64(dims[k])*int64(dims[j])
				if cost < best {
					best = cost
				}
			}
			dp[i][j] = best
		}
	}
	return dp[1][n]
}
```

</details>


算出最小代价 `26000` 只是前半程，真实工程里调用方更想知道「那我到底该先乘哪两个矩阵？」

### 2、再升级成切分点表还原最优括号与真实连乘执行器

只要在刷新 `dp[i][j]` 时顺手记录一句 `split[i][j] = k`，我们就白嫖了一整棵最优二叉树！顺着 `split` 递归拼装字符串就能打印出 `((A1 x (A2 x A3)) x A4)`，把字符串拼接换成两行二维数组乘法函数 `matMul(left, right)`，就瞬间拥有了一台迷你版的 `multi_dot` 自动优化连乘引擎。

![由切分点决策表 split(i)(j) 递归重建最优括号二叉树 ((A1 × (A2 × A3)) × A4)](../../../../assets/whiteboard/mcm-paren-tree-zh.jpg)

#### 💻 还原最优加括号方案与迷你 multi_dot 实测连乘

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple


def plan_matrix_chain(dims: List[int]) -> Tuple[int, str]:
    n = len(dims) - 1
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    split = [[0] * (n + 1) for _ in range(n + 1)]

    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            dp[i][j] = 10**18
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j]
                if cost < dp[i][j]:
                    dp[i][j] = cost
                    split[i][j] = k

    def build(i: int, j: int) -> str:
        if i == j:
            return f"A{i}"
        k = split[i][j]
        return f"({build(i, k)} x {build(k + 1, j)})"

    return dp[1][n], build(1, n)


if __name__ == "__main__":
    ops, expr = plan_matrix_chain([40, 20, 30, 10, 30])
    assert ops == 26000 and expr == "((A1 x (A2 x A3)) x A4)"
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 进阶工程版：不仅求最小代价，还还原最优括号树并按最优顺序真实连乘矩阵
function planMatrixChain(dims) {
  const n = dims.length - 1;
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  const split = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      dp[i][j] = Number.POSITIVE_INFINITY;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j];
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          split[i][j] = k;
        }
      }
    }
  }

  function buildOrder(i, j) {
    if (i === j) return "A" + i;
    const k = split[i][j];
    return "(" + buildOrder(i, k) + " x " + buildOrder(k + 1, j) + ")";
  }

  return { minOps: dp[1][n], order: buildOrder(1, n), split };
}

// 模拟 NumPy multi_dot：按最优切分树真实执行连乘，并统计实际标量乘法次数
function multiDot(matrices) {
  const dims = [matrices[0].length];
  for (let i = 0; i < matrices.length; i++) {
    if (i > 0 && matrices[i - 1][0].length !== matrices[i].length) {
      throw new Error("相邻矩阵维度不兼容");
    }
    dims.push(matrices[i][0].length);
  }
  const { minOps, order, split } = planMatrixChain(dims);
  let actualOps = 0;

  function multiplyTwo(a, b) {
    const r = a.length;
    const m = b.length;
    const c = b[0].length;
    const out = Array.from({ length: r }, () => new Array(c).fill(0));
    for (let i = 0; i < r; i++) {
      for (let t = 0; t < m; t++) {
        for (let j = 0; j < c; j++) {
          out[i][j] += a[i][t] * b[t][j];
          actualOps++;
        }
      }
    }
    return out;
  }

  function exec(i, j) {
    if (i === j) return matrices[i - 1];
    const k = split[i][j];
    return multiplyTwo(exec(i, k), exec(k + 1, j));
  }

  return { result: exec(1, matrices.length), minOps, actualOps, order };
}

// 运行演示与自测校验
const plan4 = planMatrixChain([40, 20, 30, 10, 30]);
console.log("4 矩阵最优括号:", plan4.order, "理论最少乘法:", plan4.minOps);

const m1 = [[1, 2, 3], [4, 5, 6]]; // 2x3
const m2 = [[1, 2], [3, 4], [5, 6]]; // 3x2
const m3 = [[2], [1]]; // 2x1
const run = multiDot([m1, m2, m3]);
console.log("multi_dot 最优括号:", run.order, "实测乘法:", run.actualOps, "结果:", JSON.stringify(run.result));

const ok =
  plan4.minOps === 26000 &&
  plan4.order === "((A1 x (A2 x A3)) x A4)" &&
  run.minOps === 12 &&
  run.actualOps === run.minOps &&
  run.result[0][0] === 72 &&
  run.result[1][0] === 162;
console.log(ok ? "✅ 括号树还原与迷你 multi_dot 实测全部通过" : "❌ 自测失败，请检查切分表与连乘结果");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface ChainPlan {
  minOps: number;
  order: string;
  split: number[][];
}

export function planMatrixChain(dims: number[]): ChainPlan {
  const n = dims.length - 1;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  const split: number[][] = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      dp[i][j] = Number.POSITIVE_INFINITY;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j];
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          split[i][j] = k;
        }
      }
    }
  }

  const buildOrder = (i: number, j: number): string => {
    if (i === j) return "A" + i;
    const k = split[i][j];
    return "(" + buildOrder(i, k) + " x " + buildOrder(k + 1, j) + ")";
  };

  return { minOps: dp[1][n], order: buildOrder(1, n), split };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MatrixChainParenthesize {
    public static String optimalOrder(int[] dims) {
        int n = dims.length - 1;
        long[][] dp = new long[n + 1][n + 1];
        int[][] split = new int[n + 1][n + 1];

        for (int len = 2; len <= n; len++) {
            for (int i = 1; i + len - 1 <= n; i++) {
                int j = i + len - 1;
                dp[i][j] = Long.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    long cost = dp[i][k] + dp[k + 1][j]
                        + (long) dims[i - 1] * dims[k] * dims[j];
                    if (cost < dp[i][j]) {
                        dp[i][j] = cost;
                        split[i][j] = k;
                    }
                }
            }
        }
        return build(1, n, split);
    }

    private static String build(int i, int j, int[][] split) {
        if (i == j) return "A" + i;
        int k = split[i][j];
        return "(" + build(i, k, split) + " x " + build(k + 1, j, split) + ")";
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <string>
#include <utility>
#include <vector>

static std::string buildExpr(int i, int j, const std::vector<std::vector<int>>& split) {
    if (i == j) return "A" + std::to_string(i);
    int k = split[i][j];
    return "(" + buildExpr(i, k, split) + " x " + buildExpr(k + 1, j, split) + ")";
}

std::pair<long long, std::string> planMatrixChain(const std::vector<int>& dims) {
    int n = static_cast<int>(dims.size()) - 1;
    std::vector<std::vector<long long>> dp(n + 1, std::vector<long long>(n + 1, 0));
    std::vector<std::vector<int>> split(n + 1, std::vector<int>(n + 1, 0));

    for (int len = 2; len <= n; ++len) {
        for (int i = 1; i + len - 1 <= n; ++i) {
            int j = i + len - 1;
            dp[i][j] = std::numeric_limits<long long>::max();
            for (int k = i; k < j; ++k) {
                long long cost = dp[i][k] + dp[k + 1][j]
                    + 1LL * dims[i - 1] * dims[k] * dims[j];
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                    split[i][j] = k;
                }
            }
        }
    }
    return {dp[1][n], buildExpr(1, n, split)};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"math"
)

func planMatrixChain(dims []int) (int64, string) {
	n := len(dims) - 1
	dp := make([][]int64, n+1)
	split := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int64, n+1)
		split[i] = make([]int, n+1)
	}
	for length := 2; length <= n; length++ {
		for i := 1; i+length-1 <= n; i++ {
			j := i + length - 1
			dp[i][j] = math.MaxInt64
			for k := i; k < j; k++ {
				cost := dp[i][k] + dp[k+1][j] + int64(dims[i-1])*int64(dims[k])*int64(dims[j])
				if cost < dp[i][j] {
					dp[i][j] = cost
					split[i][j] = k
				}
			}
		}
	}
	var build func(i, j int) string
	build = func(i, j int) string {
		if i == j {
			return fmt.Sprintf("A%d", i)
		}
		k := split[i][j]
		return fmt.Sprintf("(%s x %s)", build(i, k), build(k+1, j))
	}
	return dp[1][n], build(1, n)
}
```

</details>


点击「运行代码」观察迷你 `multi_dot` 引擎不仅精准打印出最优括号顺序，还实时统计了实际执行的标量乘法次数，你会看到实测次数和 DP 理论预测值分毫不差！

## 常见衍生变种与下一步学习路线

吃透矩阵链乘法之后，有一道在 LeetCode 上伪装得极其巧妙的几何题你会一眼秒穿，那就是**多边形三角剖分的最低得分（LeetCode 1039）**！

把 `n + 1` 个维度 `dims[0..n]` 想象成凸 `n + 1` 边形的 `n + 1` 个顶点，每一次选切分点 `k` 算乘法 `dims[i - 1] * dims[k] * dims[j]`，在几何上就严格等价于在多边形里切出一个以 `(i - 1, k, j)` 为顶点的三角形！两道题在数学上是 100% 一一对应的同构问题，连代码都能直接复用九成。

另外，像最优二叉搜索树构造和布尔表达式加括号方案计数（统计有多少种加括号方式能让 `True & False | True` 算成 `True`），也都共用这套 `dp[i][j]` 按长度枚举断点 `k` 的骨架。

学完矩阵链乘法后，推荐沿着下面这条路线稳步巩固。

第一步回看 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把石子合并、戳气球和矩阵链乘法三道代表题放在一张脑图里横向对比闭区间与开区间边界。

第二步刷两道站内二维 DP 经典真题保持手感，先做 [最长公共子序列](https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [编辑距离](https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，接下来就准备跨出线性与区间矩阵，进入全新维度学习 [树形 DP](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)！

## 配套 LeetCode 真题

- [#1039 多边形三角剖分的最低得分](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/) (Medium)
- [#312 戳气球](https://leetcode.cn/problems/burst-balloons/) (Hard)
- [#1547 切棍子的最小成本](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/) (Hard)
- [#1000 合并石头的最低成本](https://leetcode.cn/problems/minimum-cost-to-merge-stones/) (Hard)

## 常见问题 (FAQ)

**Q: 矩阵链乘法的时间和空间复杂度分别是多少，能继续优化吗？**

标准区间 DP 解法的时间复杂度是 O(n³)，空间复杂度是 O(n²)。在学术理论上，Hu 和 Shing 利用凸多边形三角剖分性质提出了 O(n log n) 的极速算法，但在实际工程（如 NumPy multi_dot）中，一般一次连乘的矩阵个数 n 很少超过几十个，O(n³) 的标准区间 DP 代码极简且微秒级完成，反而是综合性价比最高的工业选择。

**Q: 矩阵链乘法和普通石子合并看起来几乎一样，转移方程最关键的差别在哪？**

石子合并把 [i, k] 和 [k + 1, j] 合并的代价是区间总重量 sum(i, j)，这个代价只跟端点 i、j 有关，与中间切分点 k 无关；而矩阵链乘法合并左右两段结果的代价是 dims[i - 1] * dims[k] * dims[j]，切分点 k 直接决定了中间维度 dims[k]，因此必须放进内层循环每次随 k 重新相乘。

**Q: 如果题目给的是一组真实的二维矩阵列表，并没有提前整理成 dims 数组，该如何先做合法性校验再转成 dims？**

遍历相邻矩阵检查前一个矩阵的列数 matrices[i - 1][0].length 是否严格等于后一个矩阵的行数 matrices[i].length，不相等直接抛出维度不兼容异常。全部校验通过后，dims[0] 填第一个矩阵的行数，其余 dims[i] 依次填第 i 个矩阵的列数，长度正好是 n + 1。

**Q: LeetCode 上为什么没有原名叫「矩阵链乘法」的题，刷哪一道题练习最对口？**

最完美的 1 比 1 孪生题是 LeetCode 1039「多边形三角剖分的最低得分」！把输入顶点权值数组 values 直接当成 dims，你会发现区间转移方程 dp[i][j] = min(dp[i][k] + dp[k][j] + values[i] * values[k] * values[j]) 与矩阵链乘法完全一模一样，紧接着再刷 LeetCode 312 戳气球就能彻底吃透。

**Q: 在真实硬件（比如 GPU 或多线程 BLAS）里，标量乘法次数最少就一定代表运行时间最快吗？**

大多数维度悬殊的场景下两者高度一致，但在现代 GPU 上偶尔会有微小偏差。因为 GPU 极其擅长大块规整矩阵的并行吞吐（高算术强度），而极度细长的矩阵容易受限于显存带宽；因此工业界编译器除了套用矩阵链 DP 的 FLOP 代价模型，还会结合硬件带宽和内存占用打分来微调括号计划。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
