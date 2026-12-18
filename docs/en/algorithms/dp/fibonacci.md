# Fibonacci & DP Intro (斐波那契与 DP 入门)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Fibonacci & DP Intro uses the classic stair-climbing recurrence $F(n) = F(n - 1) + F(n - 2)$ to walk step by step from exponential $O(2^n)$ recursion to top-down memoization, bottom-up tabulation, $O(1)$-space rolling variables, and $O(\log n)$ matrix exponentiation.

Its real power is exposing Dynamic Programming's two pillars in crystal clarity: overlapping subproblems and optimal substructure. Caching repeated subproblems collapses exponential runtime into linear $O(n)$ time, while keeping only the latest two states shrinks extra memory to $O(1)$.

In production engineering, this exact pattern drives Fibonacci backoff retry schedules, memoized backend computation caches, state-transition counting in workflows, and quantitative retracement indicators.

If you are learning Dynamic Programming for the first time, hold onto one intuition first: draw the recursion tree to spot duplicate work, then store each subproblem's answer once so you never compute it twice.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

![Fibonacci & DP Intro Whiteboard Diagram](../../../../assets/whiteboard/fibonacci-en.jpg)

## A Simple Staircase Puzzle That Breaks Naive Recursion

Imagine standing at the bottom of a staircase with `n` steps. Each move lets you climb either `1` step or `2` steps. How many distinct ways can you reach step `n`?

Look backward from step `n`: your very last stride had to come from either step `n - 1` (taking 1 step) or step `n - 2` (taking 2 steps). Because those two groups of paths never overlap, the total count equals the sum of both subproblems—the iconic **Fibonacci recurrence**:

$$F(n) = F(n - 1) + F(n - 2)$$

With standard base values `F(0) = 0` and `F(1) = 1` (or `ways(1) = 1, ways(2) = 2` for climbing stairs), it is tempting to translate that one-liner straight into `return fib(n - 1) + fib(n - 2)`. It works instantaneously for `n = 5`, yet try running `fib(50)` and your CPU locks up completely.

## Why Naive Recursion Explodes Exponentially

Trace the call tree of `fib(5)` and the culprit jumps right off the page. Computing `fib(5)` calls `fib(4)` and `fib(3)`, while `fib(4)` recalculates `fib(3)` and `fib(2)` all over again. By the bottom of the tree, `fib(2)` runs `3` times and `fib(1)` runs `5` times.

![Duplicate fib(3) and fib(2) branches inside fib(5)'s recursion tree pruned by memoization](../../../../assets/whiteboard/fibonacci-recursion-tree-en.jpg)

Every increment of `n` nearly doubles the call tree, exploding to $O(2^n)$ operations. Reaching `fib(50)` wastes tens of billions of redundant additions.

**Dynamic Programming solves this in one decisive stroke: compute every unique subproblem once, record its answer, and reuse it on every future lookup.**

A problem fits Dynamic Programming whenever it exhibits two structural properties: **Overlapping Subproblems** (the recursion tree visits identical states repeatedly) and **Optimal Substructure** (the answer for state `n` builds directly from finalized smaller states without depending on earlier path history).

## From Top-Down Memoization to Bottom-Up Tabulation

Once you refuse to recompute solved states, two clean $O(n)$ implementations emerge.

**Top-Down Memoization** keeps the natural recursive structure while caching solved answers in an array or hash map `memo`. Before recursing, check whether `memo[n]` already exists; if so, return it in $O(1)$. Every state `0..n` computes at most once, slashing time from $O(2^n)$ to $O(n)$.

**Bottom-Up Tabulation** skips recursion altogether. Starting from `dp[0] = 0` and `dp[1] = 1`, a simple loop fills `dp[2..n]` iteratively with zero call-stack overhead.

| `n` | `F(n)` | Dependency | Naive Recursion Calls | DP Computations |
| --- | --- | --- | --- | --- |
| `0` | `0` | Base case | `1` | `1` |
| `1` | `1` | Base case | `1` | `1` |
| `2` | `1` | `F(1) + F(0)` | `3` | `2` |
| `3` | `2` | `F(2) + F(1)` | `5` | `3` |
| `4` | `3` | `F(3) + F(2)` | `9` | `4` |
| `5` | `5` | `F(4) + F(3)` | `15` | `5` |
| `6` | `8` | `F(5) + F(4)` | `25` | `6` |
| `7` | `13` | `F(6) + F(5)` | `41` | `7` |

Even by `n = 30`, DP needs just `30` steps whereas naive recursion executes more than `2.69` million calls.

## Compressing Memory to $O(1)$ and Reaching $O(\log n)$ Time

Look closely at the recurrence: computing `dp[i]` only reads `dp[i - 1]` and `dp[i - 2]`. Earlier entries are never touched again. Replacing the entire `dp` array with just two rolling variables `prev2` and `prev1` compresses extra memory from $O(n)$ down to strict **$O(1)$**.

![Sliding two rolling variables prev2 and prev1 compresses Fibonacci space from O(n) to O(1)](../../../../assets/whiteboard/fibonacci-rolling-vars-en.jpg)

Need `F(n) mod 10^9 + 7` for `n = 10^{18}` where even an $O(n)$ loop times out? Express the recurrence as a $2 \times 2$ matrix transition and apply [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning):

$$\begin{bmatrix} F(n+1) \\ F(n) \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}^n \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

Squaring the transition matrix along the binary bits of `n` resolves `n = 10^{18}` in roughly `60` matrix multiplications—true **$O(\log n)$** time and $O(1)$ space.

| Approach | Time Complexity | Space Complexity | Best Use Case |
| --- | --- | --- | --- |
| Naive Recursion | $O(2^n)$ | $O(n)$ | Conceptual definition only; stalls past `n = 40` |
| Top-Down Memoization | $O(n)$ | $O(n)$ | Most intuitive template for complex or tree DP states |
| Bottom-Up 1D Table | $O(n)$ | $O(n)$ | Iteration without recursion stack overflow risk |
| Rolling Variables | $O(n)$ | $O(1)$ | Default interview & general-purpose implementation |
| Matrix Exponentiation | $O(\log n)$ | $O(1)$ | Huge `n` linear recurrences (up to $10^{18}$) |

## Where Fibonacci & Memoization Show Up in Real Engineering

The patterns introduced here extend far beyond textbook puzzles.

**Fibonacci Backoff in Distributed Retries**: When downstream APIs throttle under load, fixed-interval retries worsen congestion while pure exponential backoff (`1s, 2s, 4s, 8s, 16s, 32s`) stalls recovery too aggressively. Frameworks often adopt Fibonacci retry delays (`1s, 1s, 2s, 3s, 5s, 8s, 13s`) with jitter for smoother recovery curves.

**Backend Computation Memoization**: High-traffic dashboards and learning platforms cache expensive recursive aggregations (such as curriculum progress trees or tag rollups) in local caches or Redis keyed by state parameters—pure top-down memoization preventing repeated database recomputation storms.

**Fibonacci Search on Division-Poor Hardware**: Unlike Binary Search, Fibonacci Search partitions sorted arrays using only addition and subtraction, historically useful on embedded CPUs without fast division and sequential-access media with asymmetric seek costs.

**Quantitative Indicators & UI Pacing**: Financial charting libraries compute retracement levels using consecutive Fibonacci ratios converging to the golden ratio `0.618`, while staggered batch loaders leverage additive growth sequences for responsive scheduling.

## DP vs. Divide & Conquer vs. Greedy

Beginners frequently mix up Dynamic Programming, [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and Greedy algorithms. Divide and Conquer splits problems into **disjoint, non-overlapping** subproblems (such as Merge Sort), so caching is unnecessary. Dynamic Programming thrives specifically when subproblems **overlap heavily**. Greedy commits to a local choice permanently without looking back, whereas DP evaluates overlapping subproblems to guarantee global optimality—see [Dynamic Programming vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for classic counterexamples. If call-stack mechanics still feel hazy, review [Recursion & Call Stack](https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) alongside this lesson.

## Implement Memoization, Rolling Variables, and Matrix Power

Let's code two progressive labs: first comparing top-down memoization against bottom-up tabulation with live call-count telemetry, then upgrading to $O(1)$ space rolling variables and $O(\log n)$ matrix exponentiation.

### 1. Eliminate Redundant Work With Memoization & Tabulation

Switch across 6 languages below, or click **Run** on JavaScript to verify exact outputs and call counts:

#### 💻 Top-Down Memoization vs. Bottom-Up Tabulation

<details open>
<summary><b>Python</b></summary>

```python
def fib_memo(n: int) -> tuple[int, int]:
    memo = [-1] * (n + 1)
    computed_states = 0

    def dfs(k: int) -> int:
        nonlocal computed_states
        if k <= 1:
            return k
        if memo[k] != -1:
            return memo[k]
        computed_states += 1
        memo[k] = dfs(k - 1) + dfs(k - 2)
        return memo[k]

    return dfs(n), computed_states


def fib_tabulation(n: int) -> int:
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]


if __name__ == "__main__":
    val, states = fib_memo(30)
    assert val == 832040 and fib_tabulation(30) == 832040 and states == 29
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function fibMemo(n) {
  const memo = new Array(n + 1).fill(-1);
  let computedStates = 0;

  function dfs(k) {
    if (k <= 1) return k;
    if (memo[k] !== -1) return memo[k];
    computedStates++;
    memo[k] = dfs(k - 1) + dfs(k - 2);
    return memo[k];
  }

  return { value: dfs(n), computedStates };
}

function fibTabulation(n) {
  if (n <= 1) return n;
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}

// 运行对比与自测断言
const res = fibMemo(30);
const tab = fibTabulation(30);
console.log("fib(30) 记忆化结果:", res.value, "实际新算状态数:", res.computedStates);
console.log("fib(30) 填表结果:  ", tab);
console.log(
  res.value === 832040 && tab === 832040 && res.computedStates === 29
    ? "✅ 记忆化搜索与自底向上 DP 校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function fibMemo(n: number): { value: number; computedStates: number } {
  const memo = new Array<number>(n + 1).fill(-1);
  let computedStates = 0;

  function dfs(k: number): number {
    if (k <= 1) return k;
    if (memo[k] !== -1) return memo[k];
    computedStates++;
    memo[k] = dfs(k - 1) + dfs(k - 2);
    return memo[k];
  }

  return { value: dfs(n), computedStates };
}

export function fibTabulation(n: number): number {
  if (n <= 1) return n;
  const dp = new Array<number>(n + 1).fill(0);
  dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class FibonacciMemo {
    public static long fibMemo(int n) {
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1L);
        return dfs(n, memo);
    }

    private static long dfs(int k, long[] memo) {
        if (k <= 1) return k;
        if (memo[k] != -1L) return memo[k];
        memo[k] = dfs(k - 1, memo) + dfs(k - 2, memo);
        return memo[k];
    }

    public static long fibTabulation(int n) {
        if (n <= 1) return n;
        long[] dp = new long[n + 1];
        dp[1] = 1;
        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        return dp[n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

long long dfsMemo(int k, std::vector<long long>& memo) {
    if (k <= 1) return k;
    if (memo[k] != -1) return memo[k];
    return memo[k] = dfsMemo(k - 1, memo) + dfsMemo(k - 2, memo);
}

long long fibMemo(int n) {
    std::vector<long long> memo(n + 1, -1);
    return dfsMemo(n, memo);
}

long long fibTabulation(int n) {
    if (n <= 1) return n;
    std::vector<long long> dp(n + 1, 0);
    dp[1] = 1;
    for (int i = 2; i <= n; ++i) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func FibMemo(n int) int64 {
	memo := make([]int64, n+1)
	for i := range memo {
		memo[i] = -1
	}
	var dfs func(k int) int64
	dfs = func(k int) int64 {
		if k <= 1 {
			return int64(k)
		}
		if memo[k] != -1 {
			return memo[k]
		}
		memo[k] = dfs(k-1) + dfs(k-2)
		return memo[k]
	}
	return dfs(n)
}

func FibTabulation(n int) int64 {
	if n <= 1 {
		return int64(n)
	}
	dp := make([]int64, n+1)
	dp[1] = 1
	for i := 2; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}
	return dp[n]
}
```

</details>


### 2. Upgrade to $O(1)$ Rolling Variables & $O(\log n)$ Matrix Exponentiation

Now drop the DP table completely and jump to logarithmic scaling for huge `n` under modulo `1,000,000,007`:

![Binary squaring of the 2x2 transition matrix jumps across huge n in O(log n) steps](../../../../assets/whiteboard/fibonacci-matrix-power-en.jpg)

#### 💻 O(1) Rolling Variables & O(log n) Matrix Exponentiation

<details open>
<summary><b>Python</b></summary>

```python
MOD = 1_000_000_007


def fib_rolling_mod(n: int) -> int:
    if n <= 1:
        return n
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, (prev1 + prev2) % MOD
    return prev1


def _mul2x2(a: list[list[int]], b: list[list[int]]) -> list[list[int]]:
    return [
        [(a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD, (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD],
        [(a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD, (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD],
    ]


def fib_matrix_mod(n: int) -> int:
    if n <= 1:
        return n
    res = [[1, 0], [0, 1]]
    base = [[1, 1], [1, 0]]
    exp = n
    while exp > 0:
        if exp & 1:
            res = _mul2x2(res, base)
        base = _mul2x2(base, base)
        exp >>= 1
    return res[0][1]


if __name__ == "__main__":
    assert fib_rolling_mod(50) == fib_matrix_mod(50) == 586268941
    assert fib_matrix_mod(1_000_000) == 918091266
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const MOD = 1000000007n;

// O(n) 时间、O(1) 空间滚动变量版
function fibRollingMod(n) {
  if (n <= 1) return BigInt(n);
  let prev2 = 0n;
  let prev1 = 1n;
  for (let i = 2; i <= n; i++) {
    const curr = (prev1 + prev2) % MOD;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

function mul2x2(a, b) {
  return [
    [(a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD, (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD],
    [(a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD, (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD],
  ];
}

// O(log n) 时间、O(1) 空间矩阵快速幂版
function fibMatrixMod(n) {
  if (n <= 1) return BigInt(n);
  let res = [[1n, 0n], [0n, 1n]]; // 单位矩阵
  let base = [[1n, 1n], [1n, 0n]];
  let exp = BigInt(n);
  while (exp > 0n) {
    if ((exp & 1n) === 1n) res = mul2x2(res, base);
    base = mul2x2(base, base);
    exp >>= 1n;
  }
  return res[0][1];
}

// 对比中小 n 与超大 n（100 万项）
const f50Roll = fibRollingMod(50);
const f50Mat = fibMatrixMod(50);
const fMillion = fibMatrixMod(1000000);
console.log("F(50) mod 1e9+7 -> 滚动:", f50Roll.toString(), "矩阵:", f50Mat.toString());
console.log("F(1,000,000) mod 1e9+7 -> 矩阵快速幂:", fMillion.toString());
console.log(
  f50Roll === f50Mat && f50Mat === 586268941n && fMillion === 918091266n
    ? "✅ 滚动变量与 O(log n) 矩阵快速幂校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const MOD = 1000000007n;
type Mat2 = [[bigint, bigint], [bigint, bigint]];

export function fibRollingMod(n: number): bigint {
  if (n <= 1) return BigInt(n);
  let prev2 = 0n;
  let prev1 = 1n;
  for (let i = 2; i <= n; i++) {
    const curr = (prev1 + prev2) % MOD;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

function mul2x2(a: Mat2, b: Mat2): Mat2 {
  return [
    [(a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD, (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD],
    [(a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD, (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD],
  ];
}

export function fibMatrixMod(n: number): bigint {
  if (n <= 1) return BigInt(n);
  let res: Mat2 = [[1n, 0n], [0n, 1n]];
  let base: Mat2 = [[1n, 1n], [1n, 0n]];
  let exp = BigInt(n);
  while (exp > 0n) {
    if ((exp & 1n) === 1n) res = mul2x2(res, base);
    base = mul2x2(base, base);
    exp >>= 1n;
  }
  return res[0][1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FibonacciFast {
    private static final long MOD = 1_000_000_007L;

    public static long fibRollingMod(int n) {
        if (n <= 1) return n;
        long prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            long curr = (prev1 + prev2) % MOD;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }

    private static long[][] mul(long[][] a, long[][] b) {
        return new long[][]{
            {(a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD, (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD},
            {(a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD, (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD}
        };
    }

    public static long fibMatrixMod(long n) {
        if (n <= 1) return n;
        long[][] res = {{1, 0}, {0, 1}};
        long[][] base = {{1, 1}, {1, 0}};
        while (n > 0) {
            if ((n & 1L) == 1L) res = mul(res, base);
            base = mul(base, base);
            n >>= 1;
        }
        return res[0][1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>

constexpr long long MOD = 1000000007LL;
using Mat2 = std::array<std::array<long long, 2>, 2>;

long long fibRollingMod(int n) {
    if (n <= 1) return n;
    long long prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; ++i) {
        long long curr = (prev1 + prev2) % MOD;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

Mat2 mul2x2(const Mat2& a, const Mat2& b) {
    return {{
        {(a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD, (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD},
        {(a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD, (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD}
    }};
}

long long fibMatrixMod(long long n) {
    if (n <= 1) return n;
    Mat2 res = {{{1, 0}, {0, 1}}};
    Mat2 base = {{{1, 1}, {1, 0}}};
    while (n > 0) {
        if (n & 1LL) res = mul2x2(res, base);
        base = mul2x2(base, base);
        n >>= 1;
    }
    return res[0][1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

const fibMod int64 = 1000000007

func FibRollingMod(n int) int64 {
	if n <= 1 {
		return int64(n)
	}
	var prev2, prev1 int64 = 0, 1
	for i := 2; i <= n; i++ {
		prev2, prev1 = prev1, (prev1+prev2)%fibMod
	}
	return prev1
}

type mat2 [2][2]int64

func mulMat2(a, b mat2) mat2 {
	return mat2{
		{(a[0][0]*b[0][0] + a[0][1]*b[1][0]) % fibMod, (a[0][0]*b[0][1] + a[0][1]*b[1][1]) % fibMod},
		{(a[1][0]*b[0][0] + a[1][1]*b[1][0]) % fibMod, (a[1][0]*b[0][1] + a[1][1]*b[1][1]) % fibMod},
	}
}

func FibMatrixMod(n int64) int64 {
	if n <= 1 {
		return n
	}
	res := mat2{{1, 0}, {0, 1}}
	base := mat2{{1, 1}, {1, 0}}
	for n > 0 {
		if n&1 == 1 {
			res = mulMat2(res, base)
		}
		base = mulMat2(base, base)
		n >>= 1
	}
	return res[0][1]
}
```

</details>


## Common Variants & What to Learn Next

Once linear 1D recurrences feel effortless, several interview classics are immediate variations: **Tribonacci / K-step stairs** (summing the last `k` states), **Min Cost Climbing Stairs** (LC 746, swapping `+` for `min`), and **Non-Adjacent Selection** like [House Robber](https://algo.codefather.cn/en/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), where `dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])` still rolls in $O(1)$ space.

Keep building momentum along this path:

1. Solve [Climbing Stairs](https://algo.codefather.cn/en/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Pascal's Triangle](https://algo.codefather.cn/en/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [House Robber](https://algo.codefather.cn/en/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to lock in 1D state transitions.
2. Explore [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Grid Path DP](https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to stretch into subarray optimization and 2D coordinates.
3. Step up to the landmark resource-allocation model in [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#509 Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) (Easy)
- [#70 Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (Easy)
- [#746 Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) (Easy)
- [#198 House Robber](https://leetcode.com/problems/house-robber/) (Medium)
- [#1137 N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) (Easy)

## Frequently Asked Questions

**Q: Why start learning Dynamic Programming with Fibonacci and Climbing Stairs if interview questions are harder?**

Fibonacci and Climbing Stairs isolate the exact six-step DP workflow—state definition, recurrence, base cases, memoization, tabulation, and space compression—without domain clutter. Harder problems like Knapsack, Stocks, and Edit Distance simply add dimensions on top of this same core framework.

**Q: Both memoization and bottom-up DP run in O(n) — which one should I write in coding interviews?**

For straightforward linear or grid DP, bottom-up iteration is concise, avoids stack limits, and enables O(1) space optimization. For tree DP, bitmask DP, or irregular state graphs, top-down memoization is often easier to write bug-free and skips unreachable states.

**Q: Binet's closed-form formula computes F(n) in O(1) — why do engineers rarely use it?**

Binet's formula relies on irrational square roots in floating-point arithmetic, which loses exact integer precision around n = 71 under IEEE 754 doubles and cannot easily operate under modular arithmetic. Integer iteration and matrix exponentiation stay 100% exact.

**Q: How can I distinguish 'overlapping subproblems' from 'optimal substructure' in plain words?**

Overlapping subproblems mean the recursion tree revisits identical subproblems across branches, making caching worthwhile. Optimal substructure means the global optimum builds directly out of optimal answers to smaller subproblems without needing to re-optimize inside them.

**Q: How do you convert a general linear recurrence into a matrix exponentiation setup?**

Pack the latest k states into a column vector and build a k×k transition matrix whose top row holds the recurrence coefficients and whose sub-diagonal contains 1s to shift older states down. Raise the matrix to the (n - 1)th power via binary exponentiation in O(k³ log n) time.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
