# Matrix Chain Multiplication (矩阵链乘法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Matrix Chain Multiplication (MCM) is the canonical textbook problem of Interval DP. Given a chain of dimension-compatible matrices, it finds the optimal parenthesization—without reordering matrices—that minimizes the total number of scalar multiplications.

Because matrix multiplication is associative, every parenthesization yields the exact same output matrix yet can differ in runtime by orders of magnitude. Encoding n matrices into a single length-(n + 1) dimension array lets length-first Interval DP find both the minimum cost and the exact optimal bracket tree in O(n³) time and O(n²) space.

Real systems rely on this exact optimizer inside NumPy/PyTorch multi_dot, SQL multi-table join planners, 3D graphics transform pipelines, and scientific linear algebra libraries.

Anchor on one indexing rule first: matrix i always has dimensions dims[i - 1] × dims[i], so combining [i..k] and [k+1..j] always costs dims[i - 1] * dims[k] * dims[j].

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n³)` | `O(n²)` | `O(n³)` |

![Matrix Chain Multiplication Whiteboard Diagram](../../../../assets/whiteboard/matrixChainMultiplication-en.jpg)

## How Moving One Pair of Parentheses Speeds Up Multiplication 6×

Imagine running a 3-layer neural network forward pass that multiplies three matrices in order: $A_1 (10 \times 30)$, $A_2 (30 \times 5)$, and $A_3 (5 \times 60)$.

Multiplying an $r \times m$ matrix by an $m \times c$ matrix outputs an $r \times c$ matrix using $r \cdot m \cdot c$ scalar multiplications. Because matrix multiplication is associative, $(A_1 A_2) A_3$ and $A_1 (A_2 A_3)$ produce the **exact same matrix**, yet their workloads diverge wildly:
- $(A_1 A_2) A_3$ forms a slim $10 \times 5$ intermediate matrix: $10 \cdot 30 \cdot 5 + 10 \cdot 5 \cdot 60 = 1,500 + 3,000 = \mathbf{4,500}$ multiplications.
- $A_1 (A_2 A_3)$ forms a bloated $30 \times 60$ intermediate matrix: $30 \cdot 5 \cdot 60 + 10 \cdot 30 \cdot 60 = 9,000 + 18,000 = \mathbf{27,000}$ multiplications!

**Moving a single pair of parentheses cuts compute by 6× without changing a single output number.** Exhaustively trying every parenthesization scales as the Catalan numbers $\Omega(4^n / n^{3/2})$, so dynamic programming is essential.

## Encoding Dimensions Cleanly to Prevent Off-by-One Bugs

Since compatible adjacent matrices share their inner dimension, compress `n` matrices into a single length-`(n + 1)` array `dims = [p_0, p_1, ..., p_n]` where matrix $A_i$ (1-indexed) always has shape `dims[i - 1] × dims[i]`.

![Mapping n matrices into a length-(n+1) dims array and split merge cost dims(i-1) * dims(k) * dims(j)](../../../../assets/whiteboard/mcm-dims-mapping-en.jpg)

Let `dp[i][j]` denote the minimum scalar multiplications to compute $A_i \cdots A_j$. The final multiplication splits the chain at some index `k` (`i <= k < j`), combining the left product of shape `dims[i - 1] × dims[k]` with the right product of shape `dims[k] × dims[j]`:

$$\text{dp}[i][j] = \min_{i \le k < j} \Big( \text{dp}[i][k] + \text{dp}[k + 1][j] + \text{dims}[i - 1] \times \text{dims}[k] \times \text{dims}[j] \Big)$$

Storing the winning `k` inside `split[i][j]` lets us reconstruct the exact optimal parenthesization tree afterward.

## Step-by-Step Trace on a 4-Matrix Chain

Let's trace `dims = [40, 20, 30, 10, 30]` ($A_1: 40\times 20$, $A_2: 20\times 30$, $A_3: 30\times 10$, $A_4: 10\times 30$) growing by chain length `len = 2..4`:

| Length `len` | Subchain `[i, j]` | Candidate Splits `k` | Min `dp[i][j]` | `split[i][j]` |
| --- | --- | --- | --- | --- |
| `2` | `[1, 2]` | `k=1`: `40×20×30 = 24000` | `24000` | `1` |
| `2` | `[2, 3]` | `k=2`: `20×30×10 = 6000` | `6000` | `2` |
| `2` | `[3, 4]` | `k=3`: `30×10×30 = 9000` | `9000` | `3` |
| `3` | `[1, 3]` | `k=1`: `14000` vs `k=2`: `36000` | `14000` | `1` |
| `3` | `[2, 4]` | `k=2`: `27000` vs `k=3`: `12000` | `12000` | `3` |
| `4` | `[1, 4]` | `k=1`: `36000`, `k=2`: `69000`, `k=3`: `26000` | `26000` | `3` |

Following `split` yields `((A1 × (A2 × A3)) × A4)` at just **26,000** multiplications.

| Method | Time Complexity | Space Complexity | Practicality |
| --- | --- | --- | --- |
| Brute-Force Catalan Trees | $\Omega(4^n / n^{3/2})$ | $O(n)$ | Intractable past ~15 matrices |
| Length-First Interval DP | $O(n^3)$ | $O(n^2)$ | Production standard in scientific libraries |
| Hu-Shing Triangulation | $O(n \log n)$ | $O(n)$ | Theoretically fastest; complex constants |

## Real-World Engineering Scenarios Powered by MCM

**NumPy `np.linalg.multi_dot` & PyTorch `torch.linalg.multi_dot`** run this exact Interval DP in microseconds to choose the cheapest contraction tree before dispatching heavy BLAS/CUDA matrix kernels.

**SQL multi-table join planners** estimate intermediate row cardinalities across linear join chains (and arbitrary join subsets via [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) to avoid exploding intermediate tables.

**3D rendering transform pipelines** compose `Projection × View × Model` matrices cleanly before multiplying against millions of vertex vectors.

**Tensor-network contraction (`einsum`)** generalizes MCM from 1D chains to multi-index tensor graphs in scientific computing and quantum simulation.

## Why Greedy Fails on Matrix Chains

Always eliminating the largest shared dimension fails immediately on `dims = [3, 10, 5, 2]`: greedily contracting around `10` computes `(A1 × A2) × A3` for `3·10·5 + 3·5·2 = 180`, whereas `A1 × (A2 × A3)` brings the small outer dimension `2` in early for just `10·5·2 + 3·10·2 = 160`. Compare [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for more counterexample intuition.

## Build the Min-Cost Solver, Then Add Parenthesization & Actual Execution

### 1. Length-First Minimum Cost Solver (1-Indexed)

#### 💻 Length-First Matrix Chain Multiplication Min Cost (O(n³))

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


### 2. Reconstruct Optimal Parenthesization & Execute Like multi_dot

Recording `split[i][j] = k` lets us print the exact optimal bracket expression and execute the actual matrix chain multiplication while counting real scalar ops to verify they match DP's prediction!

![Reconstructing the optimal parenthesization binary tree ((A1 x (A2 x A3)) x A4) from split(i)(j)](../../../../assets/whiteboard/mcm-paren-tree-en.jpg)

#### 💻 Optimal Parenthesization Recovery & Mini multi_dot Executor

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


## Variants and What to Learn Next

**Minimum Score Triangulation of Polygon (LC 1039)** is mathematically 100% isomorphic to Matrix Chain Multiplication: picking split `k` to pay `dims[i-1] * dims[k] * dims[j]` is literally slicing out triangle `(i-1, k, j)` from a convex polygon! Boolean parenthesization counting and Optimal BST follow the same template.

Next steps:
1. Review [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) side by side with [Longest Common Subsequence](https://algo.codefather.cn/en/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edit Distance](https://algo.codefather.cn/en/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Advance into hierarchical state transitions with [Tree DP](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1039 Minimum Score Triangulation of Polygon](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/) (Medium)
- [#312 Burst Balloons](https://leetcode.com/problems/burst-balloons/) (Hard)
- [#1547 Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) (Hard)
- [#1000 Minimum Cost to Merge Stones](https://leetcode.com/problems/minimum-cost-to-merge-stones/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Matrix Chain Multiplication, and can they be improved?**

Standard Interval DP runs in O(n³) time and O(n²) space. Although the Hu-Shing algorithm achieves O(n log n) theoretically, real chains rarely exceed a few dozen matrices, so O(n³) DP runs in microseconds and is preferred in libraries like NumPy.

**Q: Matrix Chain Multiplication looks almost identical to Stone Merging—what is the key difference in their recurrences?**

In Stone Merging, the merge cost sum(i, j) depends only on endpoints i and j. In MCM, the merge cost dims[i-1] * dims[k] * dims[j] depends directly on the chosen split k.

**Q: If given actual 2D matrices instead of a dims array, how should I validate and build dims?**

Verify that matrices[i-1][0].length == matrices[i].length for every adjacent pair, throwing an error on mismatch; then build dims = [rows(A1), cols(A1), cols(A2), ..., cols(An)].

**Q: There is no LeetCode problem literally titled Matrix Chain Multiplication—which problem is the closest match?**

LeetCode 1039 (Minimum Score Triangulation of Polygon) is a literal 1-to-1 mathematical twin of MCM, using the exact same triple-product recurrence, followed closely by LC 312 (Burst Balloons).

**Q: On real CPUs and GPUs, does minimizing scalar multiplications always guarantee the fastest wall-clock runtime?**

Mostly yes when dimensions vary sharply, though GPU memory bandwidth and kernel launch overhead can shift ties slightly—compilers use the same MCM DP skeleton with a hardware-calibrated cost function instead of pure FLOPs.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
