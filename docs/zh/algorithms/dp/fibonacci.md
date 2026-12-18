# 斐波那契与 DP 入门 (Fibonacci & DP Intro)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

斐波那契数列与动态规划入门通过经典的爬楼梯递推公式 $F(n) = F(n - 1) + F(n - 2)$，完整串起从指数级暴力递归、记忆化搜索、自底向上填表到 $O(1)$ 空间滚动变量和 $O(\log n)$ 矩阵快速幂的逐层优化过程。

它的最大价值在于用最简单的数字递推把动态规划的两大基石暴露得一清二楚，也就是「重叠子问题」与「最优子结构」。不缓存中间结果时会引发 $O(2^n)$ 指数爆炸，而把子问题结果存下来复用后，时间复杂度瞬间压到线性 $O(n)$，空间也能进一步压成两个滚动变量。

这套状态递推与结果缓存思想广泛活跃在分布式系统退避重试、后端热点接口记忆化缓存、工作流路径计数以及金融量化回撤区间计算等工程场景里。

刚开始学动态规划的同学，第一时间先记住「先画递归树抓重复计算，再用数组把算过的答案存下来」这句直觉，后面攻克背包、子序列和编辑距离都会顺畅很多。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

![斐波那契与 DP 入门 Whiteboard Diagram](../../../../assets/whiteboard/fibonacci-zh.jpg)

## 爬一段回家石阶遇到的难题

鱼皮老家小区门口有一段 `n` 级的石阶，每次抬脚他要么跨 `1` 级台阶，要么迈大步跨 `2` 级台阶。有天晚饭后散步，他突然好奇起来，走到第 `n` 级台阶到底有多少种不同的走法？

站在第 `n` 级台阶上回头看，局面其实简单得出奇。鱼皮迈上这一级之前的落脚点，只可能来自两个地方。要么他刚才站在第 `n - 1` 级上跨了 `1` 步，要么他站在第 `n - 2` 级上跨了 `2` 步，绝不存在第三种可能。

把这两条互不重叠的路线总数加起来，我们就拿到了数学和算法世界里最出名的递推关系，也就是斐波那契数列（Fibonacci Sequence）。

$$F(n) = F(n - 1) + F(n - 2)$$

规定初始状态 `F(0) = 0`、`F(1) = 1`（在爬楼梯语境下，`ways(1) = 1`、`ways(2) = 2`，恰好比标准斐波那契往右错开一位）。这个公式短到只有一行，于是很多初学者顺手就写出了直接调用自己的朴素递归代码 `return fib(n - 1) + fib(n - 2)`。

算 `fib(5)` 时程序一眨眼就出了结果 `5`，看起来挺美妙。可等你把输入改成 `fib(45)` 甚至 `fib(50)`，电脑风扇立刻呼呼狂转，屏幕直接卡死半天没动静。

## 为什么朴素递归会瞬间卡死

明明只是算第 `50` 项，为什么计算机会算到天荒地老？我们把计算 `fib(5)` 时的函数调用过程拆开看一眼，真相立刻水落石出。

![fib(5) 递归树中重复计算的 fib(3) 与 fib(2) 被记忆化缓存直接剪枝](../../../../assets/whiteboard/fibonacci-recursion-tree-zh.jpg)

为了算 `fib(5)`，程序先去算 `fib(4)` 和 `fib(3)`。可算 `fib(4)` 的时候，它又得把 `fib(3)` 和 `fib(2)` 重算一遍！再往下拆，`fib(2)` 被翻来覆去算了 `3` 次，`fib(1)` 被白白算了 `5` 次。

每当 `n` 增加 `1`，整棵递归调用树的节点总数就会翻近一倍，总调用次数按 $O(2^n)$ 呈指数级狂飙。算一个 `fib(50)`，计算机得做超过两百亿次完全重复的加法，就像每次做菜都要重新种一遍小麦、磨一遍面粉一样离谱。

**动态规划（Dynamic Programming）诞生的初衷就是治这个毛病，凡是已经算过一遍的子问题答案，拿小本本记下来直接复用，绝不重复算第二遍。**

只要一道题同时满足两项特征，就非常值得考虑动态规划。第一项叫**重叠子问题**，拆解大问题时会反复撞见一模一样的小问题。第二项叫**最优子结构与无后效性**，大问题的答案完全由小问题的答案拼出来，而且前面怎么走到第 `n - 1` 级的具体过程，不会影响接下来从 `n - 1` 级迈向第 `n` 级的规则。

## 从记忆化搜索过渡到递推填表

抓住「不重复算」这根绳子之后，优化思路自然分成两条方向完全相反、效率同样漂亮的路线。

第一条路线叫**自顶向下的记忆化搜索（Memoization）**。你依然保留最顺手的递归骨架，只不过在函数外边准备一个数组或哈希表 `memo`。每次刚进函数，先翻一眼小本本里有没有存过 `memo[n]`，有就直接返回；没有才老老实实往下递归，算完顺手记进 `memo[n]`。这一招把递归树上所有重复分支一刀剪光，每个子问题从 `0` 到 `n` 最多只算 `1` 次，耗时直接从 $O(2^n)$ 暴降到 $O(n)$。

第二条路线叫**自底向上的迭代填表（Tabulation）**。既然早就知道 `F(0)` 和 `F(1)` 的答案，干脆别折腾函数递归调用栈了，直接开一条长度 `n + 1` 的数组 `dp`，从 `i = 2` 一路顺着算到 `n`。

我们来手算一遍 `n = 0` 到 `7` 的推进过程，顺便对比朴素递归和动态规划的计算次数差距。

| 项数 `n` | `F(n)` 值 | 依赖的前两项 | 朴素递归调用次数 | 动态规划计算次数 |
| --- | --- | --- | --- | --- |
| `0` | `0` | 初始边界 | `1` | `1` |
| `1` | `1` | 初始边界 | `1` | `1` |
| `2` | `1` | `F(1) + F(0)` | `3` | `2` |
| `3` | `2` | `F(2) + F(1)` | `5` | `3` |
| `4` | `3` | `F(3) + F(2)` | `9` | `4` |
| `5` | `5` | `F(4) + F(3)` | `15` | `5` |
| `6` | `8` | `F(5) + F(4)` | `25` | `6` |
| `7` | `13` | `F(6) + F(5)` | `41` | `7` |

才到第 `7` 项，朴素递归的调用量就已经是动态规划的将近 `6` 倍。到了 `n = 30` 时，动态规划依然只要 `30` 步，朴素递归却要执行超过 `269` 万次函数调用。

## 把空间压成两个变量再飙到对数级

盯着上面那张表继续琢磨，你很快就会发现一个省内存的妙招。计算 `dp[i]` 时，程序压根用不到 `dp[0]`、`dp[1]` 那些陈年旧账，它眼里永远只盯着紧挨着的前两个数 `dp[i - 1]` 和 `dp[i - 2]`。

![只保留 prev2 和 prev1 两个滚动变量将空间从 O(n) 压缩到 O(1)](../../../../assets/whiteboard/fibonacci-rolling-vars-zh.jpg)

既然如此，我们压根不用申请一整条长度 `n + 1` 的 `dp` 数组！只留两个普通整型变量 `prev2` 和 `prev1`，每算出一项 `curr = prev1 + prev2`，就把 `prev2` 往右挪到 `prev1`，再把 `prev1` 更新为 `curr`。这种只保留必要窗口状态的做法叫**滚动变量压缩**，直接把空间复杂度压到 $O(1)$。

如果面试官继续追问，假如 `n` 高达 $10^{12}$ 甚至 $10^{18}$，连 $O(n)$ 循环都跑不完怎么办？这时候可以祭出高阶武器**矩阵快速幂**。把相邻两项写成二维列向量，一次递推等价于左乘一个固定的 $2 \times 2$ 转移矩阵。

$$\begin{bmatrix} F(n+1) \\ F(n) \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}^n \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

配合 [快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对指数 `n` 做二进制拆分连乘，哪怕计算第 $10^{18}$ 项（对大质数取模），也只需要大约 `60` 次矩阵乘法，时间复杂度直接冲进 $O(\log n)$。

把五种主流解法放在一张表里对照，就能清晰看到动态规划优化的完整阶梯。

| 解法策略 | 时间复杂度 | 空间复杂度 | 适用场景与特点 |
| --- | --- | --- | --- |
| 朴素暴力递归 | $O(2^n)$ | $O(n)$ | 仅用于理解递推定义，`n > 40` 立刻超时 |
| 记忆化搜索 | $O(n)$ | $O(n)$ | 写法最贴近人类直觉，适合树形和复杂状态 DP |
| 自底向上一维表 | $O(n)$ | $O(n)$ | 消除递归栈溢出风险，循环常数更小 |
| 双变量滚动压缩 | $O(n)$ | $O(1)$ | 日常面试手撕与常规工程计算首选 |
| 矩阵快速幂 | $O(\log n)$ | $O(1)$ | 应对超大 `n`（如 $10^{12}$ 以上）线性递推加速 |

## 真实工程里递推与记忆化都在干什么

别以为斐波那契和动态规划入门只停留在数学题里，它背后的递推思想与记忆化缓存每天都在生产环境里挑大梁。

第一个常见场景是**分布式系统与客户端的斐波那契退避重试（Fibonacci Backoff）**。当后端微服务或者第三方大模型接口出现短暂限流波动时，如果客户端按固定 `1` 秒不停重试会把服务器打垮，而标准指数退避（`1s, 2s, 4s, 8s, 16s, 32s`）后期等待又过于漫长。很多消息队列与网络框架（如 Spring Retry、部分 gRPC 客户端策略）会改用斐波那契序列 `1s, 1s, 2s, 3s, 5s, 8s, 13s` 搭配随机抖动作为重试间隔，前期快速恢复、后期平缓泄压。

第二个落地场景是**后端高并发查询的记忆化缓存（Memoization）**。比如在 [面试鸭](https://www.mianshiya.com) 的题库首页或编程导航的路线统计接口里，多个用户反复请求同一套知识树下的题目聚合计数。服务层通过本地缓存或 Redis 把已经算过的子树结果以参数为键存起来，下次请求直接命中返回，这在工程上就是大名鼎鼎的记忆化搜索，彻底把数据库从重复计算风暴里解放出来。

第三个应用在**数据存储与古老硬件上的斐波那契查找（Fibonacci Search）**。普通二分查找每次切分需要做除法或右移运算，而在早期不支持高效除法指令的嵌入式芯片，或者顺序读取代价不对称的磁带与分层存储设备上，按斐波那契数列比例切分区间只需要加减法就能实现 $O(\log n)$ 定位，同时减少缓存跨越距离。

第四个场景是**金融定量分析与前端动画缓动**。量化风控工具常根据相邻斐波那契比值趋近黄金分割 `0.618` 的性质自动绘制价格回调支撑带，而在前端交互设计里，一些自然生长曲线与阶梯式分页加载步长也会借助递推序列营造平滑节奏。

## 动态规划、分治算法和贪心怎么分清

刚跨进动态规划大门时，大家最容易把动态规划、[分治算法](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及贪心算法混成一团。其实只要看「子问题重不重复」和「选完能不能反悔」这两条线，三者立刻界限分明。

分治算法（例如归并排序和快速排序）也会把大问题拆成小问题，但它拆出来的左半段和右半段**彼此完全独立、绝不重叠**，每块只算一次，所以压根不需要建表缓存。动态规划面对的则是**子问题高度重叠**的局势，不存缓存就会指数爆炸。

至于贪心算法和动态规划的差异，贪心每一步都只凭眼前局部最优指标做决定而且绝不回头，速度飞快却容易踩进局部陷阱；动态规划则会综合所有历史子状态挑出全局最优，慢一点但稳得多。想用具体反例一口气搞懂怎么判断该用贪心还是 DP，推荐读一遍 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外，如果对函数调用栈如何一层层压栈与回退还有模糊的地方，也建议顺手巩固一下 [递归思维与调用栈](https://algo.codefather.cn/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，这能帮你把自顶向下记忆化搜索写得滴水不漏。

## 动手实现记忆化搜索与矩阵快速幂

纸上谈兵不如亲手跑代码看差距。下面我们通过两段递进式多语言代码工坊，先用实测调用次数直观感受记忆化搜索对暴力递归的降维打击，再把实现一口气升级成 $O(1)$ 空间滚动迭代与 $O(\log n)$ 矩阵快速幂。

### 1、用记忆化搜索消灭重复计算

这份代码同时实现了自顶向下记忆化搜索和自底向上一维数组填表，并且顺带统计了算 `fib(30)` 时记忆化命中与子问题实际计算次数。你可以在下方切换六种主流编程语言阅读，在 JavaScript 标签页点击「运行代码」立刻看到对比日志。

#### 💻 记忆化搜索对比自底向上填表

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


从运行结果能清楚看到，算第 `30` 项只需要区区 `31` 次唯一计算，彻底摆脱了数百万次重复递归。

### 2、升级成常数空间滚动与矩阵快速幂

接着我们进一步去掉 `dp` 数组，实现空间复杂度只有 $O(1)$ 的双变量滚动版，同时补上能毫秒级算出第 `1,000,000` 项取模结果的 $2 \times 2$ 矩阵快速幂版本。

![2×2 转移矩阵通过二进制快速幂在 O(log n) 步内跨越超大 n](../../../../assets/whiteboard/fibonacci-matrix-power-zh.jpg)

#### 💻 O(1) 滚动变量与 O(log n) 矩阵快速幂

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


点击「运行代码」对比两套实现，前 `50` 项结果分毫不差，而且矩阵快速幂算第一百万项几乎不花任何时间。

## 常见衍生变种与下一步学习路线

吃透斐波那契的一维线性递推骨架之后，面试里大量入门动态规划题其实都是它的换皮变种。

第一种是**多步递推与带权爬楼梯**，比如一次可以跨 `1`、`2` 或 `3` 级台阶（泰波那契数 `T(n) = T(n-1) + T(n-2) + T(n-3)`），或者每级台阶标有不同体力花费，要求求出登顶最小总花费（LC 746），转移方程只是把加法换成 `min`。

第二种是**相邻互斥线性 DP**，代表题就是家喻户晓的 [打家劫舍](https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。相邻两间房不能同时选，于是走到第 `i` 间房时，要么跳过它继承 `dp[i - 1]`，要么选它并加上 `dp[i - 2] + nums[i]`，本质上还是只依赖前两格的滚动递推！

第三种是**向二维网格延伸**，当你把一维直线台阶铺成二维棋盘地图，机器人每次只能向右或向下走一步，就自然过渡到了 [网格路径 DP](https://algo.codefather.cn/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

趁着刚打通动态规划任督二脉，建议沿着下面这条清晰路线继续刷级。

第一步先刷两道零门槛热身真题巩固手感，分别是 [爬楼梯](https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [杨辉三角](https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手再把 [打家劫舍](https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 收入囊中。

第二步进入一维进阶与连续子数组极值模型 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会「前面的累计结果拖后腿时就果断重开」的状态定义艺术。

第三步直接挑战动态规划最经典的里程碑模型 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把一维递推正式升级到二维表格与容量维度思考。

## 配套 LeetCode 真题

- [#509 斐波那契数](https://leetcode.cn/problems/fibonacci-number/) (Easy)
- [#70 爬楼梯](https://leetcode.cn/problems/climbing-stairs/) (Easy)
- [#746 使用最小花费爬楼梯](https://leetcode.cn/problems/min-cost-climbing-stairs/) (Easy)
- [#198 打家劫舍](https://leetcode.cn/problems/house-robber/) (Medium)
- [#1137 第 N 个泰波那契数](https://leetcode.cn/problems/n-th-tribonacci-number/) (Easy)

## 常见问题 (FAQ)

**Q: 学习动态规划一定要从斐波那契和爬楼梯开始吗？它和真正的面试难题差距大不大？**

斐波那契和爬楼梯相当于动态规划世界的「Hello World」，它们剥离了复杂的业务条件，让你用最少的代码量完整走通「定义状态 → 推导转移方程 → 设定边界 → 记忆化剪枝 → 迭代填表 → 空间压缩」六步标准心法。几乎所有难题（如打家劫舍、股票买卖、背包和编辑距离）都是在这六步骨架上扩充状态维度，把入门心法练熟，后面拆复杂题会轻松一大截。

**Q: 记忆化搜索和自底向上动态规划时间复杂度都是 O(n)，面试时到底该写哪一种？**

如果是斐波那契、爬楼梯、打家劫舍这类状态依赖顺序一目了然的线性 DP，建议直接写自底向上的迭代版并顺手优化到 O(1) 空间，代码短且不会爆栈；如果是树形 DP、数位 DP 或转移方向复杂的博弈问题，用自顶向下记忆化搜索更容易一遍写对，还能自动跳过根本走不到的无效状态。

**Q: 既然存在通项公式（比内公式）可以 O(1) 直接算出斐波那契数，为什么工程和算法题里很少用？**

比内公式包含无理数根号 5 的高次幂运算，计算机用 IEEE 754 双精度浮点数计算时，大约到 n = 71 附近就会因为浮点舍入误差开始偏离真实整数答案，而且浮点数无法直接做大整数取模运算。相比之下，整数迭代和矩阵快速幂全程只做精确整数运算，不会丢精度，也能随时取模。

**Q: 「重叠子问题」和「最优子结构」听起来很抽象，能用大白话分清吗？**

「重叠子问题」说的是画完递归树之后，发现同一个子问题在多个分支里反复撞脸（比如算 F(5) 和 F(4) 都要反复算 F(3)），所以值得存表避免白干活；「最优子结构」说的是大问题的最佳答案能直接由小问题的最佳答案拼装出来（比如凑 6 元的最少硬币数，一定等于凑 5、3、2 元的最少硬币数里挑最小再加 1 枚）。两者凑齐就是动态规划的主场。

**Q: 怎么在 30 秒内把任意一道线性递推题改造成矩阵快速幂加速？**

如果当前项依赖前 k 项（比如 F(n) = a·F(n-1) + b·F(n-2)），就把相邻 k 项竖着排成一个状态向量，构造一个 k × k 的转移矩阵。矩阵第一行填递推系数 [a, b]，其余各行把次对角线填 1、其余填 0 负责把旧值向下顺移一格。接着对这个矩阵求 n - 1 次快速幂再乘初始向量，时间复杂度就从 O(n) 降为 O(k³ log n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
