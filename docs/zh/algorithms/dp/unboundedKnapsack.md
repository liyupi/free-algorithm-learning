# 完全背包问题 (Unbounded Knapsack)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

完全背包是 0-1 背包的直接升级模型，同样面对有限的背包容量和若干种带重量与价值的物品，区别在于每种物品都可以无限次重复拿取。

它最精彩的地方藏在两个核心结论里。一是原本需要三层循环枚举件数的 $O(n \cdot W^2)$ 朴素解法，靠一个代数化简就能把状态转移降回 $O(n \cdot W)$，压缩成一维数组后只需要把内层容量循环从倒序改成正序遍历；二是统计方案数时，两层循环的先后顺序直接决定了算出来的是「组合数」还是「排列数」。

工业制造里的钢材与板材切割优化、云计算同规格容器实例配比采购、积分商城重复兑换方案以及面试超高频的零钱兑换 II、完全平方数和单词拆分，背后都是完全背包模型。

新手最先要牢记的核心直觉就一句话，一维空间下 0-1 背包内层倒序、完全背包内层正序；求组合数时外层物品内层容量，求排列数时外层容量内层物品。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(nW)` | `O(W)` | `O(nW)` |

![完全背包问题 Whiteboard Diagram](../../../../assets/whiteboard/unboundedKnapsack-zh.jpg)

## 采购团建零食时遇上的无限货架

鱼皮帮鱼厂策划季度团建，推着一辆容积上限只有 `5` 升的购物车去仓库选零食礼盒。货架上摆着三种招牌零食，而且每种库存管够、想拿几份拿几份。分别是迷你坚果包（占 `1` 升、满意度 `3`）、薯片分享袋（占 `2` 升、满意度 `7`）和精选礼盒（占 `3` 升、满意度 `11`）。

和刚才那趟每件装备只准拿一次的 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不同，现在同一种零食可以反复装进车里。怎么搭配才能在 `5` 升空间内把团队满意度拉到最高？

很多同学的第一反应依然是算「每升满意度」，心想既然能无限拿，直接全挑性价比最高的装满不就行了吗？让我们算一下上面这三款零食的性价比。精选礼盒 `11 / 3 ≈ 3.67` 排第一，薯片分享袋 `7 / 2 = 3.5` 排第二，迷你坚果包 `3 / 1 = 3.0` 排第三。

如果贪心拿走一份精选礼盒（占 `3` 升、得 `11` 分），再把剩下的 `2` 升拿一份薯片分享袋（得 `7` 分），总分正好 `18` 分，看起来好像对了。可你稍微改一下数字，把精选礼盒改成占 `3` 升得 `10` 分（性价比 `3.33`）、薯片占 `2` 升得 `6.5` 分（如果整数放大成占 `3` 得 `10`、占 `2` 得 `6`、总容量 `4`），贪心抢走性价比高的 `3` 升得 `10` 分后，剩 `1` 升装不下任何高分包；改拿两份 `2` 升反倒稳拿 `12` 分！可见只要物品不能切碎，贪心在完全背包里照样靠不住。

## 从三层暴力循环化简到两层循环

最直觉的动态规划写法是沿用二维表 `dp[i][w]`，表示「只考虑前 `i` 种零食、容量上限为 `w` 时的最高满意度」。面对第 `i` 种零食（体积 `wt`、价值 `val`），最朴素的念头是枚举它到底拿了 `k = 0, 1, 2, ...` 份，直到 `k * wt > w`。

![同一行左侧的 dp(i)(w - wt) + val 一次性吞并 k = 1, 2, 3... 无穷枚举分支](../../../../assets/whiteboard/unboundedKnapsack-2d-collapse-zh.jpg)

$$dp[i][w] = \max_{0 \le k \cdot wt_i \le w} \big(dp[i - 1][w - k \cdot wt_i] + k \cdot val_i\big)$$

这个方程逻辑滴水不漏，可多出来的一层 `k` 循环会让总耗时退化到 $O(n \cdot W^2)$。有没有办法把这层讨厌的 `k` 循环彻底消掉？把上面这条式子展开两行并排摆出来，奇妙的代数抵消立刻显现。

把 `dp[i][w]` 展开是 `max(dp[i - 1][w], dp[i - 1][w - wt] + val, dp[i - 1][w - 2·wt] + 2·val, ...)`。

再把同一行左边那一格 `dp[i][w - wt]` 展开，它是 `max(dp[i - 1][w - wt], dp[i - 1][w - 2·wt] + val, ...)`。

你往右一对照就会惊呼出声！给 `dp[i][w - wt]` 整体加上一个 `val`，它里面藏着的正是 `dp[i][w]` 从第 `1` 份起往后一整串无穷项！

**原本要枚举几十上百次的 `k` 循环，被同一行左侧已经算好的 `dp[i][w - wt] + val` 一口吞掉了。**

于是完全背包的二维转移方程瞬间瘦身成和 0-1 背包几乎一模一样的两项比较，唯一的字母差别就是右边那一项的行号从 `i - 1` 变成了 `i`。

$$dp[i][w] = \max\big(dp[i - 1][w],\; dp[i][w - wt_i] + val_i\big)$$

时间复杂度当场从 $O(n \cdot W^2)$ 砍回清爽的 $O(n \cdot W)$！

## 一维正序遍历为什么刚好实现无限拿取

盯着新方程里的 `dp[i][w - wt]` 看一眼，它读取的是**同一行（当前第 `i` 种物品）更小容量的最新值**。

![薯片（wt=2, val=7）在正序扫描时从 dp(0) 到 dp(2) 再到 dp(4) 接力叠加多份收益](../../../../assets/whiteboard/unboundedKnapsack-forward-chain-zh.jpg)

把二维表压成一条长度 `W + 1` 的一维数组 `dp` 后，只要把内层容量循环写成**从左往右正序遍历（`for (let w = wt; w <= capacity; w++)`）**，算 `dp[w]` 时，左边的 `dp[w - wt]` 刚刚在本轮被当前物品更新过，相当于把「已经拿了 0 份、1 份、2 份……当前物品」的最优结果一路滚雪球传了过来！

我们来手算一遍团建零食 `weights = [1, 2, 3]`、`values = [3, 7, 11]` 在容量 `W = 5` 下，一维数组每一轮正序推进后的变化。

| 轮次与当前物品 | `dp[0]` | `dp[1]` | `dp[2]` | `dp[3]` | `dp[4]` | `dp[5]` |
| --- | --- | --- | --- | --- | --- | --- |
| 初始状态 | `0` | `0` | `0` | `0` | `0` | `0` |
| 正序加入坚果（`wt=1, val=3`） | `0` | `3` | `6` | `9` | `12` | `15` |
| 正序加入薯片（`wt=2, val=7`） | `0` | `3` | `7` | `10` | `14` | `17` |
| 正序加入礼盒（`wt=3, val=11`） | `0` | `3` | `7` | `11` | `14` | `18` |

盯着第二行加入薯片（`wt = 2, val = 7`）时 `dp[4]` 的诞生过程。当 `w = 2`，`dp[2]` 从 `6` 刷新成 `7`（拿了 1 份薯片）；紧接着走到 `w = 4` 时，程序读到刚被改写的 `dp[2] = 7`，再加上 `7` 算出 `dp[4] = 14`（顺势拿了 2 份薯片）！到了第三行加入礼盒时，`dp[5]` 通过 `dp[5 - 3] + 11 = 7 + 11 = 18` 锁定了「1 份薯片 + 1 份礼盒」的全局最高分。

## 面试必考循环顺序定生死 组合数对比排列数

聊完求最大价值之后，接下来这一节是大厂算法面试里最容易让人踩坑、同时也是含金量最高的知识点。

![硬币 (1, 2) 凑 3 时外层物品得 2 种组合对比外层容量得 3 种排列](../../../../assets/whiteboard/unboundedKnapsack-comb-vs-perm-zh.jpg)

当题目不再求最大价值，而是问**「恰好凑出目标金额 `target` 一共有多少种方案」**，转移方程变成累加 `dp[w] += dp[w - coin]`（初始 `dp[0] = 1`）。这时你会面临一个灵魂拷问，外层循环放「物品」还是放「容量」？

在求**最大价值**或**最少件数**时，两层正序循环谁在外、谁在内都能算出同样的最值；可一旦变成**统计方案数**，循环顺序直接决定了你在算**组合数**还是**排列数**！

我们拿极简例子 `coins = [1, 2]`、`target = 3` 现场对比两种循环顺序跑出来的结果。

| 循环写法 | 含义说明 | `dp[0..3]` 演化轨迹 | `dp[3]` 方案清单 |
| --- | --- | --- | --- |
| 外层物品、内层正序容量 | 先用完所有 `1`，再引入 `2` | 放 `1` 后 `[1,1,1,1]`；放 `2` 后 `[1,1,2,2]` | `2` 种组合：`{1,1,1}`、`{1,2}` |
| 外层容量、内层遍历物品 | 每个容量都可以任何币收尾 | `w=1:[1,1,0,0]`；`w=2:[1,1,2,0]`；`w=3:[1,1,2,3]` | `3` 种排列：`1+1+1`、`1+2`、`2+1` |

为什么会差出一种 `2 + 1`？仔细体会两套循环的执行时机就能彻底顿悟。

当你把**物品放在外层**时，第 `1` 轮你只往袋子里放 `1`，这一轮彻底结束后，第 `2` 轮才把 `2` 放进来。所以任何方案里 `1` 永远排在 `2` 前面，绝不可能在放完 `2` 之后再回头补一个 `1`，天生避免了 `1 + 2` 和 `2 + 1` 的重复计数，算出来的就是**无序组合数**（对应 LeetCode 518 零钱兑换 II）。

反过来，当你把**容量放在外层**时，算 `dp[3]` 会同时汇总 `dp[3 - 1]`（以 `1` 结尾，里面已经包含了 `2`，拼出 `2 + 1`）和 `dp[3 - 2]`（以 `2` 结尾，里面包含 `1`，拼出 `1 + 2`）。两种顺序全被分别统计，算出来的就是**有序排列数**（对应 LeetCode 377 组合总和 IV，以及每次可走任意给定步长的爬楼梯）。

**记住这个黄金法则，求组合（不区分顺序）外层遍历物品，求排列（顺序不同算不同方案）外层遍历容量。**

把完全背包常见解法的复杂度整理成速查表，方便随时复盘。

| 实现策略 | 时间复杂度 | 空间复杂度 | 典型用途 |
| --- | --- | --- | --- |
| 朴素三层枚举件数 | $O(n \cdot W^2)$ | $O(n \cdot W)$ | 仅用于理解最初定义，大 `W` 容易超时 |
| 化简二维 DP 表 | $O(n \cdot W)$ | $O(n \cdot W)$ | 清晰展示 `dp[i][w - wt]` 复用机制与路径还原 |
| 一维正序（外物品内容量） | $O(n \cdot W)$ | $O(W)$ | 最大价值、最少件数、组合方案数（LC 518） |
| 一维正序（外容量内物品） | $O(n \cdot W)$ | $O(W)$ | 有序排列数（LC 377）、词典拼接（LC 139） |

## 真实工程里完全背包都在干什么

在生产级系统和工业软件里，凡是「同款规格可以无限采购、拼接或重复切割」的资源优化问题，背后都能见到完全背包的身影。

第一个经典工业应用是**钢材、铝材、木材与布料的一维下料切割优化（Rod Cutting / Cutting Stock）**。工厂有一根长 12 米的标准钢管，市场需要 2 米、3 米、5 米等多种规格且每种长度售价不同、同一种规格可以切出任意多段。制造执行系统（MES）正是利用完全背包动态规划，在毫秒级算出切法让整根原料的产出价值最大化、边角料损耗降到最低。

第二个云计算工程场景是**弹性算力规格与容器副本的最优配比**。大厂云平台提供 2C4G、4C8G、8C16G 等标准化实例规格，每种规格都可以按需扩容多台。成本优化引擎在给定月度云预算上限内，结合不同规格的实际 QPS 吞吐量，用完全背包挑选出整体算力最高的节点配比方案。

第三个业务场景是**金融支付清结算的面额拆分与渠道拆单路由**。大额跨行代付或礼金发放常受限于单笔通道上限或固定面额规则，系统需要把一笔总额拆成若干张可重复使用的标准通道额或固定面额卡券，在满足总额的同时最小化总手续费或拆单笔数。

第四个产品场景是**学习平台积分商城与权益包组合推荐**。像在编程导航或企业福利商城里，用户手里的积分可以重复兑换多张刷题加速卡、模拟面试体验券或云主机代金券，推荐系统可以借助完全背包快速算出把当前积分花得最值的一套兑换方案。

## 完全背包、0-1 背包与零钱兑换怎么分清

很多同学刷题时会把完全背包、[0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[零钱兑换](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [组合与组合总和](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混为一谈。

0-1 背包与完全背包的差别全在「每件物品能不能重复选」，落到一维代码里就是内层容量循环**倒序**与**正序**的一字之差。零钱兑换则是完全背包在「恰好装满容量 + 最小化件数」方向上的王牌特例。

如果题目不仅问有多少种方案，还硬性要求**把每一种具体凑法列表全都打印出来**（比如 LeetCode 39 组合总和），那就不是动态规划的强项了，应该直接用回溯搜索配合 `startIndex` 去重枚举所有路径；如果只问总数或极值，动态规划 $O(n \cdot W)$ 的速度能把指数级回溯甩开好几个数量级。

## 动手实现最大价值切钢条与组合排列对比

下面通过两段递进式多语言代码工坊，第一段把完全背包最大价值模板应用到团建装箱和经典钢条切割问题上，第二段把「组合数 vs 排列数」两套循环并排跑在同一组数据上让你亲眼验证差距。

### 1、一维正序完全背包与钢条切割实战

这份代码实现了标准一维正序完全背包，并顺手用完全相同的核心函数直接解出经典「钢条切割（Rod Cutting）」最大收益问题。点开 JavaScript 标签页点击「运行代码」立刻核验。

#### 💻 一维正序完全背包与钢条切割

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


你会发现钢条切割压根不用单独背新模板，只要把切出的长度 `1, 2, ..., L` 当成物品重量、对应售价当成物品价值，原封不动丢进完全背包就能一步出答案。

### 2、一线之隔验证组合数与排列数循环顺序

第二份代码工坊只改动了外层与内层两行 `for` 循环的上下位置，分别跑出 LeetCode 518（组合数）和 LeetCode 377（排列数）的精确计数。

#### 💻 组合数（LC 518）对比排列数（LC 377）循环顺序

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


点击运行对比输出就能牢牢记住，对于 `[1, 2, 5]` 凑 `5`，组合数只有 `4` 种，排列数却高达 `9` 种，以后面试碰到计数型完全背包再也不会写反循环顺序。

## 常见衍生变种与下一步学习路线

掌握完全背包之后，面试题库里一大批看似毫无关联的题目都会瞬间现出原形。

第一种是**最少件数恰好装满**，比如 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。把 `1, 4, 9, 16...` 当作无限供应的物品，目标值 `n` 当作背包容量，求凑满 `n` 的最少物品数，套上正序 `min` 转移十行代码搞定。

第二种是**字符串拼接排列背包**，代表题是 [单词拆分](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。词典里的单词可以无限次重复拿来拼目标字符串 `s`，但单词拼接顺序至关重要（`"applepen"` 不等于 `"penapple"`），所以必须把字符串前缀长度 `i` 放在外层循环、词典单词放在内层循环，活脱脱一个布尔型排列完全背包！

第三种是**多重背包的混合过渡**，当部分物品限拿 `1` 次、部分限拿 `k` 次、部分无限次，只需在遍历到对应物品时分别采用倒序循环、二进制拆分倒序循环和正序循环即可在同一个一维数组里优雅融合。

接下来推荐沿着下面这条顺滑路径继续推进。

第一步马上攻克完全背包最著名的实战代表 [零钱兑换](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底搞透不可达状态初始化与方案还原技巧。

第二步立刻动手刷两道站内必刷真题验证手感，先做 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟最少件数完全背包，再做 [单词拆分](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会字符串维度上的排列型完全背包。

第三步如果想体会另一类截然不同的区间切分思维，也可以顺手预习 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，对比一下固定原料切分和区间合并的差异。

## 配套 LeetCode 真题

- [#518 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/) (Medium)
- [#377 组合总和 Ⅳ](https://leetcode.cn/problems/combination-sum-iv/) (Medium)
- [#279 完全平方数](https://leetcode.cn/problems/perfect-squares/) (Medium)
- [#139 单词拆分](https://leetcode.cn/problems/word-break/) (Medium)
- [#322 零钱兑换](https://leetcode.cn/problems/coin-change/) (Medium)

## 常见问题 (FAQ)

**Q: 完全背包求最大价值时，如果把「外层物品、内层容量」和「外层容量、内层物品」互换，结果会变吗？**

求最大价值或者最少物品件数时，两层正序循环互换顺序得到的最值完全一致，因为无论谁在外层，计算 dp[w] 时比它小的所有 dp[w - wt] 都已经达到了最优值。只有在「统计方案总数」时，循环顺序才会把结果分成无序组合数和有序排列数。

**Q: 为什么外层遍历物品算组合、外层遍历容量算排列？有没有最不容易忘的记忆窍门？**

把外层循环想象成「做决定的时间轴」。物品在外层时，时间轴是「先决定拿几个硬币 A，封箱后再决定拿几个硬币 B」，元素出场顺序天生固定，绝不会倒挂，所以是组合；容量在外层时，时间轴是「凑到金额 1、2、3 每一步末尾都可以新贴任意一枚硬币」，比如金额 3 既能以 A 结尾又能以 B 结尾，自然把不同顺序全算进来了，也就是排列。

**Q: 钢条切割问题（Rod Cutting）和完全背包有什么关系？**

钢条切割本质上就是完全背包的一对一等价模型。总钢条长度 n 就是背包容量 W，每一种可切段长度 L（从 1 到 n）就是物品的重量，该段长度的售价 price[L] 就是物品的价值，而且同一段长度可以切出无数次。直接套用一维正序完全背包代码就能在 O(n²) 时间内算出最大收益。

**Q: 完全背包问题有没有可能先用贪心按性价比选一部分，剩下小空间再用 DP？**

在竞赛或高阶工程优化里确实有类似结论。当总容量 W 非常大时，除了一段不超过最大物品重量平方量级的尾部零头空间需要用完全背包精细拼凑外，前面绝大部分容量都可以直接用单位性价比最高的物品填满。不过日常面试中 W 通常在几万以内，标准 O(nW) 一维正序 DP 已经足够快且完全不用担心边界证明出错。

**Q: 如果题目里每种物品都有各自的数量上限 count[i]，不能无限拿取，该怎么处理？**

这叫「多重背包」。最实用且面试最好写的技巧是二进制拆分，把限量 count[i] 拆成 1、2、4、8... 加上剩余零头打包成若干件新物品（比如 13 拆成 1、2、4、6 四包），它们能无遗漏地拼出 0 到 13 的任意件数，然后直接当成普通 0-1 背包用倒序循环跑完，时间复杂度从 O(nW · maxCount) 降到 O(W · Σ log count)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
