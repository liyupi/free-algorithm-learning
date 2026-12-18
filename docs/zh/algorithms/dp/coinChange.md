# 零钱兑换 (Coin Change)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

零钱兑换（Coin Change）要求用给定面额且数量无限的硬币恰好凑出目标金额，并且让使用的硬币总枚数最少。它是完全背包在「恰好装满求最小值」方向上最经典的代表题，也是击碎贪心错觉的教科书范例。

它的核心思路是定义 `dp[a]` 表示凑出精确金额 `a` 所需的最少硬币枚数，通过自底向上遍历所有面额把时间复杂度压到 $O(n \cdot \text{amount})$，空间复杂度压到 $O(\text{amount})$，同时用安全的哨兵初值 `amount + 1` 隔离凑不出来的非法金额。

自动售货机和票务终端缺币找零、云计算固定面额抵扣券最少张数拼单、物流标准化货箱最少箱数装箱以及固定时长音频帧拼接，底层全都在复用这套最少单元覆盖模型。

新手最先要刻进脑海的直觉有两点，一是现实货币面额只是特例，任意面额下先挑大面值贪心会直接算错甚至找不到解；二是求最小值型 DP 绝不能把数组全初始化为 `0`，必须设为安全上界 `amount + 1`，只把 `dp[0]` 设为 `0`。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n · amount)` | `O(amount)` | `O(n · amount)` |

![零钱兑换 Whiteboard Diagram](../../../../assets/whiteboard/coinChange-zh.jpg)

## 复古小镇自动售货机里的找零翻车现场

鱼皮出差路过一座保留着复古币制的小镇，在车站自动售货机买一杯 `6` 元的热美式。这台机器只支持投 `1` 元、`3` 元和 `4` 元三种硬币（每种硬币管够），他想尽量少掏几枚硬币。

![硬币 (1, 3, 4) 凑 6 时贪心选 4+1+1 花 3 枚败给 DP 的 3+3 仅 2 枚](../../../../assets/whiteboard/coinChange-greedy-fail-zh.jpg)

按平时买菜找零养成的条件反射，鱼皮顺手抓了一枚面值最大的 `4` 元，还差 `2` 元没法再拿 `3` 元，只好补两枚 `1` 元，一共掏出 `4 + 1 + 1` 共 `3` 枚硬币。刚投完币他一拍脑门反应过来，直接掏两枚 `3` 元明明只要 `2` 枚就够了！

更刺激的翻车还在后头。假如机器只剩 `[2, 5, 10]` 这三种面额，目标金额依然是 `6` 元。贪心策略上来就抢最大且不超过 `6` 的 `5` 元，剩下 `1` 元怎么凑都凑不出来，机器直接报错「无解」；可实际掏三枚 `2` 元（`2 + 2 + 2 = 6`）明明稳稳有解！

**现实世界的人民币（1、5、10、20、50、100）和美元硬币是金融学家专门设计好的「规范币制」，才恰好让贪心成立；一旦面额变成任意数组，贪心既可能算多枚数，还可能把有解算成无解。**

想对任意面额都百分百给出最少硬币枚数，必须交给动态规划把所有较小金额的最优结果逐格算稳。

## 把凑零钱拆解成最优子结构

顺着动态规划的标准心法，我们把大目标 `amount` 拆成从 `0` 到 `amount` 的一排小目标。定义一维数组 `dp[a]` 表示「**恰好凑出金额 `a` 所需的最少硬币枚数**」。

站在金额 `a` 的位置往回看，无论最终最优方案用了多少枚硬币，手里投进去的**末位那一枚硬币**一定是 `coins` 数组里的某一种面额 `c`（满足 `c <= a`）。把这枚面额 `c` 扣掉之后，剩下的金额 `a - c` 也必须用最少硬币去凑，不然整套方案肯定不是全局最优！

把所有合法面额 `c` 都试一遍并挑枚数最少的那一条，就写出了零钱兑换的状态转移方程。

$$dp[a] = \min_{c \in \text{coins},\; c \le a} \big(dp[a - c] + 1\big)$$

## 求最小值 DP 最关键的初始化陷阱

很多同学写完转移方程满怀信心地敲代码，把 `dp` 数组全初始化成 `0`，一运行发现返回的全是 `0`！

![安全哨兵 amount + 1 规避全零锁死和 INT_MAX + 1 整型溢出两类坑](../../../../assets/whiteboard/coinChange-sentinel-overflow-zh.jpg)

道理特别好懂。在求最大价值时（比如 0-1 背包），把数组初始化成 `0` 不会干扰 `Math.max` 往上爬；可现在我们要用 `Math.min` 挑更小的数，如果还没算过的格子默认躺着 `0`，任何合法方案 `dp[a - c] + 1` 都会被 `0` 活生生比下去。

那初始化成无穷大行不行？这里藏着第二个工程老手才会提醒的细节。在 Java 或 C++ 里如果直接把数组初始化成 `Integer.MAX_VALUE` 或 `INT_MAX`，一旦某个子状态 `dp[a - c]` 凑不出来还是 `INT_MAX`，执行 `dp[a - c] + 1` 的瞬间就会发生**有符号整数溢出**，直接变成负二十一亿，被 `min` 误当成全场最小值！

**最干净、所有语言通用的做法是把 `dp[1..amount]` 统一初始化为 `amount + 1`，只把起点 `dp[0]` 设为 `0`。**

为什么 `amount + 1` 绝对安全？因为硬币面额至少是正整数 `1`，凑出 `amount` 元就算全拿 `1` 元硬币，最多也只需要 `amount` 枚，绝对不可能超过 `amount` 枚！所以 `amount + 1` 既能稳稳充当「暂时不可达的无穷大」，加 `1` 又绝不会发生整型溢出。全部循环跑完后，只需检查 `dp[amount] > amount`，若超过就说明根本凑不出来，按题意返回 `-1` 即可。

## 手算硬币 `[1, 3, 4]` 凑出 `6` 元全过程

我们把 `coins = [1, 3, 4]`、`amount = 6` 按金额从小到大逐格填表，同时记下让每个金额达成最少的「末位选用硬币 `choice[a]`」，初值哨兵 `INF = 7`（即 `amount + 1`）。

![计算 dp(6) 时三条候选转移弧线 -1、-3、-4 汇聚取最小值 2](../../../../assets/whiteboard/coinChange-dp-transitions-zh.jpg)

| 金额 `a` | 尝试各面额的候选枚数 `dp[a - c] + 1` | 最优 `dp[a]` | 记录所选硬币 `choice[a]` | 对应最少组合 |
| --- | --- | --- | --- | --- |
| `0` | 初始边界（0 元需 0 枚） | `0` | `-` | 空 |
| `1` | 仅 `c=1`：`dp[0] + 1 = 1` | `1` | `1` | `[1]` |
| `2` | 仅 `c=1`：`dp[1] + 1 = 2` | `2` | `1` | `[1, 1]` |
| `3` | `c=1` 得 `3`，`c=3` 得 `dp[0]+1 = 1` | `1` | `3` | `[3]` |
| `4` | `c=1` 得 `2`，`c=3` 得 `2`，`c=4` 得 `dp[0]+1 = 1` | `1` | `4` | `[4]` |
| `5` | `c=1` 得 `2`，`c=3` 得 `3`，`c=4` 得 `dp[1]+1 = 2` | `2` | `1` | `[4, 1]` |
| `6` | `c=1` 得 `3`，`c=3` 得 `dp[3]+1 = 2`，`c=4` 得 `dp[2]+1 = 3` | `2` | `3` | `[3, 3]` |

盯住 `a = 6` 那一行。程序对比了三条路，减 `1` 接 `dp[5]` 需要 `3` 枚，减 `4` 接 `dp[2]` 需要 `3` 枚，唯有减 `3` 接 `dp[3] = 1` 只需要 `2` 枚，直接秒杀贪心！而且顺着 `choice[6] = 3` → 剩余 `3` → `choice[3] = 3` → 剩余 `0` 一路往回跳，就能把具体硬币清单 `[3, 3]` 精准吐出来。

## 换个视角看零钱兑换 也能用 BFS 找最短步数

很多同学刷到后面才会恍然大悟，零钱兑换其实有两种完全等价的图论与 DP 视角。

把每个金额 `0, 1, ..., amount` 看作一张图里的节点，从金额 `a` 减去一枚硬币 `c` 跳到 `a - c` 看作一条长度为 `1` 的边，求凑出 `amount` 的最少硬币枚数，完全等价于**在无权图上求从起点 `amount` 走到终点 `0` 的最短路径**！

配合 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 按层往外扩散，第一次摸到 `0` 时的层数同样铁定是最少硬币数，而且当硬币面额很大、只需要少数几枚就能直达 `0` 时，BFS 甚至可能提前剪枝结束。不过从代码简洁度和最坏常数稳定性来看，一维自底向上 DP 依然是面试和工程的绝对首选。

| 解法策略 | 时间复杂度 | 空间复杂度 | 核心特点 |
| --- | --- | --- | --- |
| 暴力递归搜索 | $O(S^n)$ 指数级 | $O(\text{amount})$ | 大量相同剩余金额被重复搜索，迅速超时 |
| 记忆化搜索 | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | 只算可达剩余金额，需注意深层递归栈限制 |
| 一维自底向上 DP | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | 无递归开销、顺序访问缓存极佳、面试标准解法 |
| 无权图 BFS 最短路 | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | 答案枚数极少时能提前结束，需额外维护 `visited` 队列 |

## 真实工程里最少单元覆盖模型都在干什么

把硬币换成现实业务里的「标准化资源块」，零钱兑换这套最少单元精确覆盖算法每天都在各种后台系统里默默干活。

第一个最直接的场景是**自动售货机、地铁自助售票机与无人收银机芯的缺币找零策略**。平时机器里面额齐全时贪心凑巧够用，可一旦高峰期 `5` 元纸币或 `1` 元硬币槽空了，剩下奇怪的残缺面额组合下贪心立刻失灵。嵌入式主板运行一维零钱兑换 DP（外加库存有限时的多重背包约束），就能在缺币状态下照样吐出最少枚数且绝不误报无解。

第二个云原生计费场景是**云计算固定面额算力包与优惠抵扣券的最少张数核销**。云厂商或编程导航的算力积分平台往往发行多档固定面额抵扣包（比如 10 元、30 元、50 元、80 元），系统帮企业账号按当月账单挑选最少张数精准核销，大幅精简账务流水与对账单条数。

第三个工业物流场景是**仓储分拣的标准箱最少箱数拼箱**。仓配中心备有几种固定标准容积的纸箱（比如 12L、25L、40L），要把一批精确总体积的散装小件装完且尽量减少打包箱数和快递首重运费，底层单维装箱模型就是零钱兑换的直系亲属。

第四个底层多媒体场景是**音视频帧拼接与网络协议固定分片对齐**。某些实时通信编码器（如 Opus / 语音切片）只允许输出几种固定毫秒长度的数据帧（例如 10ms、20ms、40ms、60ms），为了凑齐目标静音填充时长同时把包头数量压到最低，编码调度器本质上就是在跑微型零钱兑换。

## 零钱兑换、贪心找零与零钱兑换 II 怎么分清

刷题时最容易混淆的三组对象在这里一次划清界线。

先对比**零钱兑换与贪心找零**。如果面试官问你「日常收银为什么能直接贪心」，你可以直接亮出 `[1, 3, 4]` 凑 `6` 和 `[2, 5, 10]` 凑 `6` 两个反例，说明贪心依赖面额间的规范整除性质；更系统的判别法可以参考 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再对比**零钱兑换（LC 322）与零钱兑换 II（LC 518）**。两道题虽然长得像亲兄弟，其实问的是完全不同的问题。LC 322 求的是**最少硬币枚数**（转移用 `min`，初值 `amount + 1`，且两层正序循环顺序可以互换）；而 LC 518 求的是**总共有多少种组合方案**（转移用 `+=`，初值 `dp[0] = 1` 其余 `0`，且必须严格把硬币放在外层循环），这部分我们在 [完全背包问题](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里已经完整推导过。

## 动手实现标准最少枚数版与具体硬币还原版

下面两段多语言代码工坊带你循序渐进，先写出面试最稳妥的一维最少枚数模板，再升级成能同时吐出「到底选了哪几枚硬币」且附带组合方案计数的完整版。

### 1、标准一维 DP 求解最少硬币枚数（LC 322）

这份代码严格采用 `amount + 1` 安全哨兵，覆盖了常规反贪心用例 `[1, 3, 4]`、不可达用例 `[2]` 凑 `3` 以及零金额边界 `amount = 0`。切换任意语言阅读，或在 JavaScript 页签点击「运行代码」立刻自测。

#### 💻 标准一维零钱兑换（安全哨兵版）

<details open>
<summary><b>Python</b></summary>

```python
def coin_change(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0

    for coin in coins:
        for a in range(coin, amount + 1):
            if dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1

    return -1 if dp[amount] > amount else dp[amount]


if __name__ == "__main__":
    assert coin_change([1, 3, 4], 6) == 2
    assert coin_change([2, 5, 10], 6) == 3
    assert coin_change([2], 3) == -1
    assert coin_change([1, 2, 5], 0) == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function coinChange(coins, amount) {
  const INF = amount + 1; // 永不溢出的安全无穷大哨兵
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}

const r1 = coinChange([1, 3, 4], 6);   // 期望 2（3+3，击败贪心的 4+1+1）
const r2 = coinChange([2, 5, 10], 6);  // 期望 3（2+2+2，击败贪心的无解）
const r3 = coinChange([2], 3);         // 期望 -1（凑不出）
const r4 = coinChange([1, 2, 5], 0);   // 期望 0
console.log("[1,3,4] 凑 6:", r1, "| [2,5,10] 凑 6:", r2, "| [2] 凑 3:", r3, "| 凑 0:", r4);
console.log(
  r1 === 2 && r2 === 3 && r3 === -1 && r4 === 0
    ? "✅ 一维零钱兑换安全哨兵版校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function coinChange(coins: number[], amount: number): number {
  const INF = amount + 1;
  const dp = new Array<number>(amount + 1).fill(INF);
  dp[0] = 0;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class CoinChange {
    public static int coinChange(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;

        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                if (dp[a - coin] + 1 < dp[a]) {
                    dp[a] = dp[a - coin] + 1;
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

int coinChange(const std::vector<int>& coins, int amount) {
    int inf = amount + 1;
    std::vector<int> dp(amount + 1, inf);
    dp[0] = 0;

    for (int coin : coins) {
        for (int a = coin; a <= amount; ++a) {
            dp[a] = std::min(dp[a], dp[a - coin] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func CoinChange(coins []int, amount int) int {
	inf := amount + 1
	dp := make([]int, amount+1)
	for i := 1; i <= amount; i++ {
		dp[i] = inf
	}
	for _, coin := range coins {
		for a := coin; a <= amount; a++ {
			if dp[a-coin]+1 < dp[a] {
				dp[a] = dp[a-coin] + 1
			}
		}
	}
	if dp[amount] > amount {
		return -1
	}
	return dp[amount]
}
```

</details>


### 2、进阶升级还原具体硬币清单并统计组合数

在业务开发和部分高阶面试里，面试官常常会追问「不只告诉我最少 2 枚，请把具体用了哪几枚硬币打出来」。我们只需多开一条等长数组 `choice`，每次 `dp[a]` 被更优方案刷新时顺手记下 `choice[a] = coin`，算完从 `amount` 一路减回 `0` 就轻松还原方案！

#### 💻 还原最少硬币方案并同步统计组合数

<details open>
<summary><b>Python</b></summary>

```python
def coin_change_with_plan(coins: list[int], amount: int) -> tuple[int, list[int], int]:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    choice = [-1] * (amount + 1)
    ways = [0] * (amount + 1)
    dp[0] = 0
    ways[0] = 1

    for coin in coins:
        for a in range(coin, amount + 1):
            ways[a] += ways[a - coin]
            if dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1
                choice[a] = coin

    if dp[amount] > amount:
        return -1, [], 0

    picked: list[int] = []
    cur = amount
    while cur > 0:
        picked.append(choice[cur])
        cur -= choice[cur]
    return dp[amount], picked, ways[amount]


if __name__ == "__main__":
    cnt, used, total_ways = coin_change_with_plan([1, 3, 4], 6)
    assert cnt == 2 and sum(used) == 6 and total_ways == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function coinChangeWithPlan(coins, amount) {
  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  const choice = new Array(amount + 1).fill(-1);
  const ways = new Array(amount + 1).fill(0);
  dp[0] = 0;
  ways[0] = 1;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      // 同步统计无序组合数（LC 518）
      ways[a] += ways[a - coin];
      // 更新最少枚数并记录本次选用的硬币
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
        choice[a] = coin;
      }
    }
  }

  if (dp[amount] > amount) {
    return { minCoins: -1, picked: [], ways: 0 };
  }

  const picked = [];
  let cur = amount;
  while (cur > 0) {
    picked.push(choice[cur]);
    cur -= choice[cur];
  }
  return { minCoins: dp[amount], picked, ways: ways[amount] };
}

const plan = coinChangeWithPlan([1, 3, 4], 6);
const plan2 = coinChangeWithPlan([1, 2, 5], 11);
console.log("[1,3,4] 凑 6  -> 最少枚数:", plan.minCoins, "具体硬币:", plan.picked, "组合总数:", plan.ways);
console.log("[1,2,5] 凑 11 -> 最少枚数:", plan2.minCoins, "具体硬币:", plan2.picked, "组合总数:", plan2.ways);
const sum1 = plan.picked.reduce((s, x) => s + x, 0);
const sum2 = plan2.picked.reduce((s, x) => s + x, 0);
console.log(
  plan.minCoins === 2 && sum1 === 6 && plan.ways === 4 && plan2.minCoins === 3 && sum2 === 11
    ? "✅ 硬币方案还原与组合计数校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface CoinPlan {
  minCoins: number;
  picked: number[];
  ways: number;
}

export function coinChangeWithPlan(coins: number[], amount: number): CoinPlan {
  const INF = amount + 1;
  const dp = new Array<number>(amount + 1).fill(INF);
  const choice = new Array<number>(amount + 1).fill(-1);
  const ways = new Array<number>(amount + 1).fill(0);
  dp[0] = 0;
  ways[0] = 1;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      ways[a] += ways[a - coin];
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
        choice[a] = coin;
      }
    }
  }

  if (dp[amount] > amount) return { minCoins: -1, picked: [], ways: 0 };

  const picked: number[] = [];
  let cur = amount;
  while (cur > 0) {
    picked.push(choice[cur]);
    cur -= choice[cur];
  }
  return { minCoins: dp[amount], picked, ways: ways[amount] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CoinChangePlan {
    public static List<Integer> solveAndReconstruct(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        int[] choice = new int[amount + 1];
        Arrays.fill(dp, inf);
        Arrays.fill(choice, -1);
        dp[0] = 0;

        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                if (dp[a - coin] + 1 < dp[a]) {
                    dp[a] = dp[a - coin] + 1;
                    choice[a] = coin;
                }
            }
        }
        List<Integer> picked = new ArrayList<>();
        if (dp[amount] > amount) return picked;
        for (int cur = amount; cur > 0; cur -= choice[cur]) {
            picked.add(choice[cur]);
        }
        return picked;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> coinChangePlan(const std::vector<int>& coins, int amount) {
    int inf = amount + 1;
    std::vector<int> dp(amount + 1, inf);
    std::vector<int> choice(amount + 1, -1);
    dp[0] = 0;

    for (int coin : coins) {
        for (int a = coin; a <= amount; ++a) {
            if (dp[a - coin] + 1 < dp[a]) {
                dp[a] = dp[a - coin] + 1;
                choice[a] = coin;
            }
        }
    }
    if (dp[amount] > amount) return {};
    std::vector<int> picked;
    for (int cur = amount; cur > 0; cur -= choice[cur]) {
        picked.push_back(choice[cur]);
    }
    return picked;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func CoinChangePlan(coins []int, amount int) ([]int, int) {
	inf := amount + 1
	dp := make([]int, amount+1)
	choice := make([]int, amount+1)
	ways := make([]int, amount+1)
	for i := 1; i <= amount; i++ {
		dp[i] = inf
		choice[i] = -1
	}
	ways[0] = 1
	for _, coin := range coins {
		for a := coin; a <= amount; a++ {
			ways[a] += ways[a-coin]
			if dp[a-coin]+1 < dp[a] {
				dp[a] = dp[a-coin] + 1
				choice[a] = coin
			}
		}
	}
	if dp[amount] > amount {
		return nil, 0
	}
	var picked []int
	for cur := amount; cur > 0; cur -= choice[cur] {
		picked = append(picked, choice[cur])
	}
	return picked, ways[amount]
}
```

</details>


点击运行就能看到，对于 `[1, 3, 4]` 凑 `6`，程序不仅返回最少 `2` 枚，还清晰输出了具体选中的 `[3, 3]`，同时算出总共有 `4` 种不同组合能凑出 `6` 元。

## 常见衍生变种与下一步学习路线

摸透零钱兑换后，顺着它的几条衍生分支可以一举攻下多道中高频面试题。

第一种是**硬币库存有限制（有限零钱兑换）**。每种面额最多只能用 `count[i]` 枚时，从完全背包退回多重背包，用二进制拆分转成 0-1 背包倒序求解即可。

第二种是**面额由数学规律动态生成**，例如 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就是把面额换成 `1, 4, 9, 16...` 的零钱兑换，甚至连 `-1` 都不会出现（因为总有 `1` 兜底）。

第三种是**最小花费票价 / 阶梯组合覆盖**（如 LeetCode 983 最低票价），把面额变成 1 天票、7 天票、30 天票的有效天数，把硬币枚数 `+ 1` 变成对应票价 `+ cost[k]`，状态转移骨架如出一辙。

学完零钱兑换后，背包与一维计数 DP 的核心底座已经打得非常扎实，推荐顺着下面三步迈向序列类 DP。

第一步先去刷站内原题 [零钱兑换](https://algo.codefather.cn/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，确保自己不看提示也能 5 分钟内一遍过。

第二步正式切换赛道进入「序列型动态规划」，攻克大厂面试极其钟爱的双解法神题 [最长递增子序列（LIS）](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，感受动态规划与二分查找强强联手的魅力。

第三步如果想把背包家族彻底串成一个整体，可以回头把 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [完全背包问题](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的循环方向与初始化规则合在一起对比默写一遍。

## 配套 LeetCode 真题

- [#322 零钱兑换](https://leetcode.cn/problems/coin-change/) (Medium)
- [#518 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/) (Medium)
- [#279 完全平方数](https://leetcode.cn/problems/perfect-squares/) (Medium)
- [#983 最低票价](https://leetcode.cn/problems/minimum-cost-for-tickets/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么现实生活里人民币和美元找零都可以放心用贪心，而算法题里的零钱兑换不行？**

现实货币的面额集合（如 1、5、10、20、50、100）在发行前经过数学校验，满足「规范硬币系统（Canonical Coin System）」性质，保证任何金额下优先拿大面额都能得到最少张数。而算法题里的硬币数组可能是任意组合（比如 [1, 3, 4]），破坏了规范性条件，必须使用动态规划。

**Q: 写零钱兑换（LC 322）时，外层遍历金额内层遍历硬币，和外层遍历硬币内层遍历金额，哪种更好？**

两种正序写法算出的最少硬币枚数完全相同，时间复杂度也都是 O(n · amount)。工程上通常略微推荐「外层遍历硬币、内层从 coin 正序遍历到 amount」，因为内层循环天然跳过了 a < coin 的无效判断，分支预测和 CPU 缓存连续访问表现更干净，而且能与完全背包模板保持高度统一。

**Q: 如果面试官要求不仅返回最少硬币枚数，还要输出具体用了哪些硬币，怎么改代码？**

额外开辟一条长度为 amount + 1 的 choice 数组。每当发现 dp[a - coin] + 1 < dp[a] 刷新更优解时，同步记录 choice[a] = coin。填表结束后，如果 dp[amount] <= amount，就从 cur = amount 开始循环把 choice[cur] 加入结果并令 cur -= choice[cur]，直到 cur 归零即可还原出完整硬币方案。

**Q: 零钱兑换和 BFS 广度优先搜索都能解出最少枚数，实战里什么时候 BFS 反而更快？**

当目标金额 amount 很大（比如 10000），但存在面额很大的硬币（如 5000、4999）使得答案其实只需要 2 到 3 枚时，BFS 从起点 amount 往外只扩散两三层就立刻摸到 0 提前返回，实际访问的状态数远小于 amount；而一维 DP 必须老老实实把 1 到 10000 全算完。不过在答案枚数较多的一般数据下，一维 DP 无队列与哈希开销，整体更稳定快速。

**Q: 如果硬币数组里混进了面额大于 amount 的硬币，或者 coins 数组没有排过序，DP 会出错吗？**

完全不需要提前排序，也不会因为存在大于 amount 的硬币出错。内层循环写成 for (let a = coin; a <= amount; a++) 时，遇到 coin > amount 的硬币循环条件一开始就不满足，会自动安全跳过，同时对任意乱序硬币都能算出同样的全局最小值。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
