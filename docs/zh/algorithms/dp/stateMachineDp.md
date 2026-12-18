# 股票 / 状态机 DP (State-Machine DP)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

股票 / 状态机 DP 是把决策过程中互相制约的身份或阶段（比如「手里持仓」「空仓待命」「卖完进入冷冻期」）抽象成一张有限状态转换图，每天顺着合法箭头更新各个状态最大收益的动态规划套路。

当题目附带冷却时间、手续费、相邻互斥或者最多交易 $k$ 次等复杂约束时，普通一维 `dp[i]` 根本记不住昨天所处的身份。一旦把身份拆进状态维度，不仅能把 LeetCode 全套 6 道买卖股票和打家劫舍题统一进同一套骨架，还能利用滚动变量把空间压到 $O(1)$ 或 $O(k)$。

在实际工程里，云计算竞价实例启停调度、储能电站峰谷充放电、微服务熔断退避评估以及语音识别里的维特比最优状态解码，背后都在运行着这套状态机转移逻辑。

刚开始学状态机 DP 的同学，最先要养成的好习惯是「先画状态节点和合法箭头，再对着箭头抄出转移方程」。只要箭头没画漏，代码几乎不可能写错。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

![股票 / 状态机 DP Whiteboard Diagram](../../../../assets/whiteboard/stateMachineDp-zh.jpg)

## 从模拟炒股的状态卡片认清状态机 DP

鱼皮闲暇时写了一个给新手练手的模拟炒股小游戏，每天收盘公布一个当日股价 `prices[i]`。游戏规则非常克制，账户里**最多只能同时持有 1 股**，买之前必须先把手里的股票卖掉，而且卖完之后第二天可能还要强行休息一天「冷静期」，防止上头乱操作。

很多同学刚拿到这类题，习惯顺手设一个一维数组 `dp[i]` 表示「第 `i` 天结束时的最大利润」。可动笔写方程时马上卡壳了。今天到底能不能花 `prices[i]` 买入？能不能按 `prices[i]` 卖出？单看 `dp[i - 1]` 这一个数字，你压根不知道昨天收盘时手里到底**有没有股票**，也不知道昨天是不是刚刚卖过正处于冷冻期！

遇到这种「今天能干什么，严格取决于昨天处于什么身份」的问题，破解办法特别干脆。既然一个数字装不下不同身份，我们就把**所有合法身份拆成几张独立的状态卡片**，画成一张有限状态转换图。

拿「含一天冷冻期的买卖股票（LeetCode 309）」举例，每天收盘时，你的账户绝对只可能落在这三个身份之一。

第一张卡片是**持仓状态 `hold`**，代表今天收盘时手里攥着 1 股股票。想要今天收盘处于 `hold`，只有两条合法箭头指进来，要么昨天本来就拿着股票今天按兵不动（`prevHold`），要么昨天处于可买入的空闲态今天花钱买进（`prevRest - price`）。

第二张卡片是**刚卖出态 `sold`**，代表今天刚刚把手里的股票卖掉变现。想要今天落进 `sold`，唯一合法入口就是昨天手里拿着股票、今天按市价卖出（`prevHold + price`）。

第三张卡片是**空仓可买态 `rest`**，代表今天手里没股票，而且明天可以随时下单买进。它的合法入口有两条，要么昨天本来就是空仓可买态今天继续观望（`prevRest`），要么昨天刚刚卖掉、今天老老实实度过了一天冷冻期（`prevSold`）。

**把这三条状态方程写下来，整道号称中等偏难的冷冻期股票题就已经彻底解题收工了。**

$$\text{hold} = \max(\text{prevHold}, \; \text{prevRest} - \text{price})$$

$$\text{sold} = \text{prevHold} + \text{price}$$

$$\text{rest} = \max(\text{prevRest}, \; \text{prevSold})$$

你会发现，写状态机 DP 压根不用死记硬背。只要先数清楚账户有几种合法身份，再把每种身份「昨天怎么转移到今天」的箭头画全，每个节点的转移方程就是把所有指向它的箭头取最大值。

## 手算一遍冷冻期股票 5 天状态演变

我们拿经典样例 `prices = [1, 2, 3, 0, 2]` 逐天走一遍，亲眼看看三个状态变量怎么滚动更新。

![股价 (1, 2, 3, 0, 2) 在第 3 天保留第 1 天卖出暗线实现 0 元抄底反超的过程](../../../../assets/whiteboard/stateMachineDp-cooldown-trace-zh.jpg)

第 0 天开盘前（或者拿第 0 天股价 `1` 初始化），如果第 0 天就买入，手里现金变成 `hold = -1`；第 0 天不可能刚卖出，设成极小值 `-∞`（或 `0`，不过用 `-∞` 语义更纯粹）；第 0 天按兵不动空仓待命，利润自然是 `rest = 0`。

| 天数 `i` | 股价 `p` | 持仓 `hold` | 刚卖出 `sold` | 空仓可买 `rest` | 当日最优操作解读 |
| --- | --- | --- | --- | --- | --- |
| 第 0 天 | `1` | `-1` | `-∞` | `0` | 花 1 元买入进入持仓，或观望保持 0 |
| 第 1 天 | `2` | `max(-1, 0-2) = -1` | `-1 + 2 = 1` | `max(0, -∞) = 0` | 持仓不动仍是 -1，卖出可赚 1 |
| 第 2 天 | `3` | `max(-1, 0-3) = -1` | `-1 + 3 = 2` | `max(0, 1) = 1` | 拿第 0 天的股在 3 元卖出赚 2 |
| 第 3 天 | `0` | `max(-1, 1-0) = 1` | `-1 + 0 = -1` | `max(1, 2) = 2` | 第 2 天卖完赚 2，今天冷静期结束转入 rest = 2；若第 1 天卖完则今日 0 元重买 hold = 1 |
| 第 4 天 | `2` | `max(1, 2-2) = 1` | `1 + 2 = 3` | `max(2, -1) = 2` | 拿着第 3 天 0 元买入的股在 2 元卖出，总利润冲到 3！ |

整轮扫描结束后，手里攥着股票肯定不如变现划算，所以最终答案就是 `max(sold, rest) = max(3, 2) = 3`，对应「第 0 天买 1、第 1 天卖 2、第 2 天冷冻、第 3 天买 0、第 4 天卖 2」，净赚 `3` 元！

留意第 3 天那个精彩的细节。表面上看第 2 天卖到 3 元好像赚得更多，可第 2 天一卖，第 3 天就被关进冷冻期错过了 0 元抄底的机会；状态机默默同时保留了「第 1 天卖完、第 2 天冷静、第 3 天抄底」的暗线分支，到了第 4 天瞬间反超！这就是状态机比拍脑袋贪心高明的地方。

## 一张表打通买卖股票六大经典题与打家劫舍

把「当前持仓状态」和「已消耗交易次数 `t`」组合起来，就能一眼俯瞰大厂面试里出现频率最高的全部状态机题型。

| 题目类型 | 核心约束条件 | 状态设计维度 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- | --- |
| 买卖股票 I（LC 121） | 最多交易 1 次 | 2 状态 `hold / cash`（或维护历史最低价） | $O(n)$ | $O(1)$ |
| 买卖股票 II（LC 122） | 交易次数无限制 | 2 状态 `hold / cash`（等价贪心吃正差价） | $O(n)$ | $O(1)$ |
| 含手续费（LC 714） | 无限制次数，每笔扣 `fee` | 2 状态，卖出或买入时扣除 `fee` | $O(n)$ | $O(1)$ |
| 含冷冻期（LC 309） | 卖出次日禁止买入 | 3 状态 `hold / sold / rest` | $O(n)$ | $O(1)$ |
| 最多 2 次 / `k` 次（LC 123 / 188） | 交易次数上限 `k` | `2k` 状态 `buy[t] / sell[t]`（`1 <= t <= k`） | $O(nk)$ | $O(k)$ |
| 打家劫舍 I（LC 198） | 相邻房屋不能连续偷 | 2 状态 `rob / skip` | $O(n)$ | $O(1)$ |

仔细端详最下面那一行「打家劫舍」，你会惊喜地发现它和股票题压根就是亲兄弟！每一间房子只有「偷（`rob`）」和「不偷（`skip`）」两种身份，今天选偷只能接在昨天没偷之后（`prevSkip + nums[i]`），今天不偷则随便接在昨天偷或没偷之后（`max(prevSkip, prevRob)`）。

## 真实工程里状态机 DP 都在做什么优化

不要以为状态机 DP 只会在面试题里买卖虚拟股票，凡是「跨时间步、切换动作有切换成本或冷却限制」的工业资源调度问题，几乎都能套进这张图里求解。

第一个非常典型的企业级场景是**云计算集群与 Serverless 实例的启停调度**。大厂后台服务的流量有明显潮汐波峰波谷，提前预热一台 GPU 推理实例需要几十秒冷启动耗时和开机成本，关机后又不能立刻秒开。调度策略回测系统会把节点建模成「运行中」「冷启动预热中」「休眠关闭」几个状态，结合历史预测负载跑一遍状态机 DP，算出既不触发超时告警、云账单又最省钱的最优扩缩容时刻表。

第二个真金白银的落地场景是**新能源储能电站与微电网的峰谷套利调度**。电网电价在凌晨低谷和傍晚高峰能差出三四倍，但锂电池组每次充放电都有损耗手续费，满充后也存在保护冷却窗口。能源调度引擎把电池划分为「充电」「放电」「闲置」「保护」等离散状态叠加电量档位，通过状态机 DP 规划全天 96 个时间片的充放电动作，直接把电站收益率拉高一个档次。

第三个常见场景是**高并发网关的限流重试与熔断策略评估**。在给类似编程导航或 [面试鸭](https://www.mianshiya.com) 这样面向海量用户的线上系统压测调优时，下游接口在「健康」「半开探活」「熔断冷静」之间切换，利用状态机模型对历史流量日志离线求解最优阈值，能精准评估熔断冷却时长与重试成本的平衡点。

第四个学术与工业界通用支柱是**隐马尔可夫模型（HMM）的维特比解码算法（Viterbi Algorithm）**。中文分词、词性标注、语音转文字以及 5G 通信卷积码纠错，本质上都是在每个时间步维护 `K` 个隐藏状态，顺着状态转移概率矩阵寻找全局概率乘积最大的状态序列，它正是把「股票买卖状态机」推广到任意 `K` 状态带权有向图的终极形态！

## 状态机 DP、贪心算法和树形 DP 怎么分清

学习这一节时，有两处边界最值得提前理顺。

第一处是**状态机 DP 和贪心算法的分界线**。在「无限次买卖、零手续费、无冷冻期（LC 122）」那道题里，只要明天比今天贵就把差价赚到手，简单贪心和状态机 DP 跑出来的结果一模一样。可只要题目轻轻加上一条「每笔交易扣 2 元手续费」「卖完冷冻一天」或者「最多只能交易 2 次」，贪心立刻就不知道小波段该不该动手了。想练出快速识别贪心是否翻车的眼光，强烈建议顺手读一遍 [动态规划 DP vs 贪心算法深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二处是**线性状态机 DP 和 [树形 DP](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的血缘关系**。数组上的打家劫舍是沿着直线从左往右滚动 `[skip, rob]` 两个状态；当小偷走进一棵二叉树社区（打家劫舍 III），同样的 `[skip, rob]` 状态卡片立刻就能原封不动搬到树的每个节点上，只是更新方向从「昨天推今天」变成了「左右子节点汇总给父节点」。

## 动手实现冷冻期三状态机与通用 k 次交易引擎

写状态机 DP 代码最容易栽在两个隐蔽细节上。第一是滚动更新多个状态时，不小心把**当天刚算出的新 `hold` 直接喂给了当天的 `sold`**（产生同一天又买又卖或脏读错乱）；第二是处理通用 `k` 次交易时，如果传入了极大上限比如 `k = 10^9`，盲目按 `k` 开数组会直接把内存撑爆。下面两份代码一次性把这两个大坑彻底堵死。

### 1、先写三状态滚动版搞定含冷冻期股票（LC 309）

写滚动状态更新时，最稳妥的工程习惯是**先用 `prevHold`、`prevSold`、`prevRest` 把昨天的旧快照全取出来**（或者用解构赋值同步更新），确保当天所有状态都严格读取昨天的旧值。

![滚动更新状态机时先存昨日快照避免当日刚更新的 hold 污染当日 sold](../../../../assets/whiteboard/stateMachineDp-sync-update-zh.jpg)

#### 💻 三状态机滚动解含冷冻期买卖股票（LC 309，O(1) 空间）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_profit_with_cooldown(prices: List[int]) -> int:
    if len(prices) <= 1:
        return 0
    hold = -prices[0]
    sold = float("-inf")
    rest = 0
    for p in prices[1:]:
        prev_hold, prev_sold, prev_rest = hold, sold, rest
        hold = max(prev_hold, prev_rest - p)
        sold = prev_hold + p
        rest = max(prev_rest, prev_sold)
    return int(max(sold, rest))


if __name__ == "__main__":
    assert max_profit_with_cooldown([1, 2, 3, 0, 2]) == 3
    assert max_profit_with_cooldown([5, 4, 3, 1]) == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 状态机 DP：买卖股票含一天冷冻期（LC 309）
// 三个状态：hold（收盘持股）、sold（今日刚卖）、rest（空仓且明日可买）
function maxProfitWithCooldown(prices) {
  if (prices.length <= 1) return 0;

  let hold = -prices[0];
  let sold = Number.NEGATIVE_INFINITY;
  let rest = 0;

  for (let i = 1; i < prices.length; i++) {
    const p = prices[i];
    // 先保存昨日快照，杜绝同一天状态互相覆盖
    const prevHold = hold;
    const prevSold = sold;
    const prevRest = rest;

    hold = Math.max(prevHold, prevRest - p);
    sold = prevHold + p;
    rest = Math.max(prevRest, prevSold);
  }

  return Math.max(sold, rest);
}

// 运行演示与自测校验
console.log("样例 [1, 2, 3, 0, 2] 最大利润:", maxProfitWithCooldown([1, 2, 3, 0, 2]));
console.log("持续下跌 [5, 4, 3, 1] 最大利润:", maxProfitWithCooldown([5, 4, 3, 1]));

const ok =
  maxProfitWithCooldown([1, 2, 3, 0, 2]) === 3 &&
  maxProfitWithCooldown([1]) === 0 &&
  maxProfitWithCooldown([5, 4, 3, 1]) === 0 &&
  maxProfitWithCooldown([1, 4, 2, 7]) === 6 &&
  maxProfitWithCooldown([2, 1, 4]) === 3;
console.log(ok ? "✅ 冷冻期三状态机 DP 全部自测通过" : "❌ 自测失败，请检查状态快照更新");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxProfitWithCooldown(prices: number[]): number {
  if (prices.length <= 1) return 0;

  let hold = -prices[0];
  let sold = Number.NEGATIVE_INFINITY;
  let rest = 0;

  for (let i = 1; i < prices.length; i++) {
    const p = prices[i];
    const prevHold = hold;
    const prevSold = sold;
    const prevRest = rest;

    hold = Math.max(prevHold, prevRest - p);
    sold = prevHold + p;
    rest = Math.max(prevRest, prevSold);
  }
  return Math.max(sold, rest);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StockCooldownDP {
    public static int maxProfit(int[] prices) {
        if (prices.length <= 1) return 0;
        int hold = -prices[0];
        int sold = Integer.MIN_VALUE / 2;
        int rest = 0;

        for (int i = 1; i < prices.length; i++) {
            int p = prices[i];
            int prevHold = hold, prevSold = sold, prevRest = rest;
            hold = Math.max(prevHold, prevRest - p);
            sold = prevHold + p;
            rest = Math.max(prevRest, prevSold);
        }
        return Math.max(sold, rest);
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

int maxProfitWithCooldown(const std::vector<int>& prices) {
    if (prices.size() <= 1) return 0;
    int hold = -prices[0];
    int sold = std::numeric_limits<int>::min() / 2;
    int rest = 0;

    for (size_t i = 1; i < prices.size(); ++i) {
        int p = prices[i];
        int prevHold = hold, prevSold = sold, prevRest = rest;
        hold = std::max(prevHold, prevRest - p);
        sold = prevHold + p;
        rest = std::max(prevRest, prevSold);
    }
    return std::max(sold, rest);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func maxProfitWithCooldown(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}
	hold := -prices[0]
	sold := math.MinInt32 / 2
	rest := 0
	for i := 1; i < len(prices); i++ {
		p := prices[i]
		prevHold, prevSold, prevRest := hold, sold, rest
		if prevRest-p > prevHold {
			hold = prevRest - p
		} else {
			hold = prevHold
		}
		sold = prevHold + p
		if prevSold > prevRest {
			rest = prevSold
		} else {
			rest = prevRest
		}
	}
	if sold > rest {
		return sold
	}
	return rest
}
```

</details>


掌握三状态快照更新后，下一步就是把「交易次数上限 `k`」和「交易手续费 `fee`」也装进同一台引擎里。

### 2、再升级成通用 k 次交易上限加手续费统一引擎（LC 188）

这里藏着一个非常漂亮的工程剪枝。一次完整交易包含一买一卖至少占用 2 天，所以长度为 `n` 的股价序列，最多也就只能做 `Math.floor(n / 2)` 笔有效交易。只要发现 `k >= Math.floor(n / 2)`，说明次数限制压根不起作用，直接走 $O(n)$ 时间、$O(1)$ 空间的无限制交易快速通道，彻底杜绝 `k = 10^9` 导致的内存爆炸！当 `k` 较小时，维护 `buy[1..k]` 和 `sell[1..k]` 两个长度 `k + 1` 的数组即可通杀 LC 121（`k = 1`）、LC 123（`k = 2`）、LC 188（任意 `k`）和 LC 714（带手续费）。

#### 💻 通用 k 次交易上限 + 手续费统一引擎（通杀 LC 121/122/123/188/714）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_profit_k_trades(prices: List[int], k: int, fee: int = 0) -> int:
    n = len(prices)
    if n <= 1 or k <= 0:
        return 0
    if k >= n // 2:
        hold, cash = -prices[0], 0
        for p in prices[1:]:
            hold, cash = max(hold, cash - p), max(cash, hold + p - fee)
        return cash

    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)
    for p in prices:
        for t in range(k, 0, -1):
            sell[t] = max(sell[t], buy[t] + p - fee)
            buy[t] = max(buy[t], sell[t - 1] - p)
    return int(sell[k])


if __name__ == "__main__":
    assert max_profit_k_trades([3, 3, 5, 0, 0, 3, 1, 4], 2) == 6
    assert max_profit_k_trades([1, 3, 2, 8, 4, 9], 1000, 2) == 8
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 通用状态机引擎：支持最多 k 笔交易 + 每笔手续费 fee
function maxProfitKTrades(prices, k, fee = 0) {
  const n = prices.length;
  if (n <= 1 || k <= 0) return 0;

  // 关键剪枝：最多只能做 floor(n / 2) 次买卖，超出则退化为无限次 O(1) 空间快路径
  if (k >= Math.floor(n / 2)) {
    let hold = -prices[0];
    let cash = 0;
    for (let i = 1; i < n; i++) {
      const prevHold = hold;
      const prevCash = cash;
      hold = Math.max(prevHold, prevCash - prices[i]);
      cash = Math.max(prevCash, prevHold + prices[i] - fee);
    }
    return cash;
  }

  // buy[t]：完成第 t 笔买入后持股的最大利润；sell[t]：完成第 t 笔卖出后的最大利润
  const buy = new Array(k + 1).fill(Number.NEGATIVE_INFINITY);
  const sell = new Array(k + 1).fill(0);

  for (const p of prices) {
    // 倒序更新 t = k..1，确保同日严格依赖前置交易状态
    for (let t = k; t >= 1; t--) {
      sell[t] = Math.max(sell[t], buy[t] + p - fee);
      buy[t] = Math.max(buy[t], sell[t - 1] - p);
    }
  }
  return sell[k];
}

// 一次性验证全部 5 道经典 LeetCode 股票题场景
const lc121 = maxProfitKTrades([7, 1, 5, 3, 6, 4], 1, 0);
const lc122 = maxProfitKTrades([7, 1, 5, 3, 6, 4], 1000000, 0);
const lc123 = maxProfitKTrades([3, 3, 5, 0, 0, 3, 1, 4], 2, 0);
const lc188 = maxProfitKTrades([3, 2, 6, 5, 0, 3], 2, 0);
const lc714 = maxProfitKTrades([1, 3, 2, 8, 4, 9], 1000000, 2);

console.log("LC 121 (k=1):", lc121, "LC 122 (无限):", lc122, "LC 123 (k=2):", lc123);
console.log("LC 188 (k=2):", lc188, "LC 714 (fee=2):", lc714);

const ok = lc121 === 5 && lc122 === 7 && lc123 === 6 && lc188 === 7 && lc714 === 8;
console.log(ok ? "✅ 通用 k 次交易与手续费状态机全部自测通过" : "❌ 自测失败，请检查状态转移与剪枝");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxProfitKTrades(prices: number[], k: number, fee = 0): number {
  const n = prices.length;
  if (n <= 1 || k <= 0) return 0;

  if (k >= Math.floor(n / 2)) {
    let hold = -prices[0];
    let cash = 0;
    for (let i = 1; i < n; i++) {
      const prevHold = hold;
      const prevCash = cash;
      hold = Math.max(prevHold, prevCash - prices[i]);
      cash = Math.max(prevCash, prevHold + prices[i] - fee);
    }
    return cash;
  }

  const buy = new Array<number>(k + 1).fill(Number.NEGATIVE_INFINITY);
  const sell = new Array<number>(k + 1).fill(0);

  for (const p of prices) {
    for (let t = k; t >= 1; t--) {
      sell[t] = Math.max(sell[t], buy[t] + p - fee);
      buy[t] = Math.max(buy[t], sell[t - 1] - p);
    }
  }
  return sell[k];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class StockKTradesDP {
    public static int maxProfit(int[] prices, int k, int fee) {
        int n = prices.length;
        if (n <= 1 || k <= 0) return 0;
        if (k >= n / 2) {
            int hold = -prices[0], cash = 0;
            for (int i = 1; i < n; i++) {
                int prevHold = hold, prevCash = cash;
                hold = Math.max(prevHold, prevCash - prices[i]);
                cash = Math.max(prevCash, prevHold + prices[i] - fee);
            }
            return cash;
        }
        int[] buy = new int[k + 1];
        int[] sell = new int[k + 1];
        Arrays.fill(buy, Integer.MIN_VALUE / 2);
        for (int p : prices) {
            for (int t = k; t >= 1; t--) {
                sell[t] = Math.max(sell[t], buy[t] + p - fee);
                buy[t] = Math.max(buy[t], sell[t - 1] - p);
            }
        }
        return sell[k];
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

int maxProfitKTrades(const std::vector<int>& prices, int k, int fee = 0) {
    int n = static_cast<int>(prices.size());
    if (n <= 1 || k <= 0) return 0;
    if (k >= n / 2) {
        int hold = -prices[0], cash = 0;
        for (int i = 1; i < n; ++i) {
            int prevHold = hold, prevCash = cash;
            hold = std::max(prevHold, prevCash - prices[i]);
            cash = std::max(prevCash, prevHold + prices[i] - fee);
        }
        return cash;
    }
    const int NEG_INF = std::numeric_limits<int>::min() / 2;
    std::vector<int> buy(k + 1, NEG_INF);
    std::vector<int> sell(k + 1, 0);
    for (int p : prices) {
        for (int t = k; t >= 1; --t) {
            sell[t] = std::max(sell[t], buy[t] + p - fee);
            buy[t] = std::max(buy[t], sell[t - 1] - p);
        }
    }
    return sell[k];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func maxProfitKTrades(prices []int, k int, fee int) int {
	n := len(prices)
	if n <= 1 || k <= 0 {
		return 0
	}
	if k >= n/2 {
		hold, cash := -prices[0], 0
		for i := 1; i < n; i++ {
			prevHold, prevCash := hold, cash
			if prevCash-prices[i] > prevHold {
				hold = prevCash - prices[i]
			}
			if prevHold+prices[i]-fee > prevCash {
				cash = prevHold + prices[i] - fee
			}
		}
		return cash
	}
	buy := make([]int, k+1)
	sell := make([]int, k+1)
	for t := range buy {
		buy[t] = math.MinInt32 / 2
	}
	for _, p := range prices {
		for t := k; t >= 1; t-- {
			if buy[t]+p-fee > sell[t] {
				sell[t] = buy[t] + p - fee
			}
			if sell[t-1]-p > buy[t] {
				buy[t] = sell[t-1] - p
			}
		}
	}
	return sell[k]
}
```

</details>


点击「运行代码」看看一份核心引擎同时通过 LC 121、LC 122、LC 123、LC 188 和 LC 714 全部经典样例，你会真正体会到什么叫「吃透一个本质，秒杀一整类题」。

## 常见衍生变种与下一步学习路线

除了股票全家桶，面试里还有三类题目换了身马甲，骨子里全是状态机 DP。

第一种是**环形限制打家劫舍（LeetCode 213）**，首尾两家连在一起不能同时偷。处理办法极其干脆，把圆环拆成两条普通直线「不偷尾端 `[0 .. n - 2]`」和「不偷首端 `[1 .. n - 1]`」，各自跑一遍两状态滚动 DP 取较大值就行。

第二种是**字符串操作与编辑选择型状态机**，比如「买卖股票」换成「将二进制字符串翻转为单调递增的最少次数（LC 926）」，每个位置维护「当前以 0 结尾」和「当前以 1 结尾」两个状态，转移写法和股票如出一辙。

第三种是**自动机状态转移 DP**，比如要求构造长度为 `n` 且不包含某些禁忌子串的合法字符串个数，直接把匹配进度作为状态机节点，每次转移按字符跳转到下一个状态。

学完状态机 DP 后，可以顺着这条清晰路径继续通关。

第一步趁热打铁刷两道站内必考真题，先用 [买卖股票的最佳时机](https://algo.codefather.cn/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 确认两状态滚动骨架，再刷 [打家劫舍](https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会「状态机脱离股票外衣」的通用威力。

第二步把刚刚练熟的 `[skip, take]` 双状态直接带进 [树形 DP](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，解锁二叉树上的打家劫舍 III；同时回头对照 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把所有一维线性滚动 DP 彻底串成体系。

## 配套 LeetCode 真题

- [#121 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/) (Easy)
- [#122 买卖股票的最佳时机 II](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/) (Medium)
- [#309 买卖股票的最佳时机含冷冻期](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/) (Medium)
- [#188 买卖股票的最佳时机 IV](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/) (Hard)
- [#714 买卖股票的最佳时机含手续费](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) (Medium)

## 常见问题 (FAQ)

**Q: 买卖股票一共有 6 道经典题，面试准备时该怎么一口气记牢？**

不要分开背，统一成三维视角「天数 i、最多允许交易次数 k、当前是否持仓 0/1」即可。k=1 是买卖股票 I，k=+∞ 是买卖股票 II，k=+∞ 加扣减 fee 是含手续费，k=+∞ 把空仓拆成 sold 与 rest 是冷冻期，k=2 和任意 k 就是买卖股票 III 和 IV。画清状态箭头，六道题其实只是一份代码微调两行。

**Q: 怎么判断一道状态机 DP 能不能从 O(n) 空间压成 O(1) 滚动变量？**

只要第 i 天的每个状态都只依赖第 i - 1 天（或固定常数天如 i - 2）的状态，并且你不需要事后回溯打印具体哪几天买了哪几天卖了，就可以直接把整张二维表扔掉，只保留常数个滚动变量。需要输出完整买卖日期日志时，再保留二维表或前驱状态记录即可。

**Q: 如果冷冻期变成卖出后必须冷静 d 天（比如 d = 3），状态机该怎么扩展？**

有两种特别干净的改法。如果保留数组 dp[i][0/1]，今天买入时直接从 dp[i - d - 1][0] 转移就行（注意边界 i <= d 时取 0 - prices[i]）；如果想坚持纯滚动窗口，只需维护一个长度为 d + 1 的环形缓存记录最近 d + 1 天的空仓利润，时间依然是严格的 O(n)。

**Q: 在写通用 k 次交易代码时，内层循环遍历交易次数 t = 1..k 应该正序还是倒序？**

在同一个交易日里，即使把同一股先买再卖收益也是 +0，不会凭空变出正利润，所以按 t 从 1 到 k 正序写（或者先更新 buy[t] 再更新 sell[t]）数学上完全正确。不过为了杜绝任何带手续费或特殊变体下的同日脏读隐患，很多工程师依然习惯从 t = k 倒序遍历到 1，语义更严谨。

**Q: 打家劫舍和股票买卖看起来场景八竿子打不着，为什么归到同一个「状态机 DP」专题里？**

因为它们的数学结构完全同构！股票冷冻期约束的是「今天卖了明天不能买」，打家劫舍约束的是「今天偷了明天不能偷」，都是在时间轴上用有限个互斥状态隔绝非法连续动作。一旦把状态机视角建立起来，以后遇到粉刷房子、学生出勤记录、能量恢复冷却等几十道面试题都能瞬间识别。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
