# 0-1 背包问题 (0-1 Knapsack)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

0-1 背包是动态规划里最具代表性的资源分配模型，面对若干件不可拆分、每件最多只能选一次的物品，它能在有限的背包承重上限内找出总价值最高的装载组合。

相比穷举全部子集的 $O(2^n)$ 指数级搜索，0-1 背包通过二维状态表把复杂度压缩到伪多项式时间 $O(n \cdot W)$，再借助倒序遍历的一维滚动数组把空间复杂度进一步压低到 $O(W)$。

无论是云计算集群的任务装箱调度、广告投放预算分配、电商满减凑单优化，还是大厂面试超高频的分割等和子集与目标和问题，底层都在复用这套选与不选的状态转移骨架。

零基础同学最先要牢记的核心直觉有两条，一是二维表里每格都在「不选当前物品」和「腾出空间选它」之间挑最大值，二是一维压缩后内层容量必须**从大到小倒序遍历**，才能确保每件物品只装一次。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(nW)` | `O(W)` | `O(nW)` |

![0-1 背包问题 Whiteboard Diagram](../../../../assets/whiteboard/knapsack-zh.jpg)

## 去海岛露营怎么把箱子装满

鱼皮周末准备去海岛露营，行李箱最大承重只有 `4` 公斤。地上摆着 `3` 件不能劈成两半带的装备，分别是手电筒（重 `1` 公斤、实用分 `15`）、帐篷（重 `3` 公斤、实用分 `20`）和便携发电机（重 `4` 公斤、实用分 `30`）。

每件装备都只有两个命运，要么整件装进箱子（记作 `1`），要么干脆放弃（记作 `0`）。怎么挑选组合，才能在不超重的前提下拿到最高实用分？

不少初学者刚碰到 0-1 背包，下意识会想偷懒用贪心算法。假如盯着单件分值最高的发电机拿，箱子刚好装满 `4` 公斤却只能拿 `30` 分；换成「手电筒 + 帐篷」同样是 `4` 公斤，总分却稳稳冲上 `35` 分！

那改成按「单位重量性价比」从高到低选行不行？照样会翻车。假设箱子承重 `4` 公斤，物品甲重 `3` 值 `18`（性价比 `6`），物品乙和物品丙各重 `2` 值 `11`（性价比 `5.5`）。按性价比先抢走物品甲后，箱子只剩 `1` 公斤零碎空位，什么都塞不进去，总分停在 `18` 分；反倒拿「乙 + 丙」能把 `4` 公斤严丝合缝填满，拿走 `22` 分。

既然贪心靠不住，那干脆暴力递归把「选或不选」的全部分支试一遍呢？`3` 件装备确实只有 $2^3 = 8$ 种组合，可一旦装备涨到 `40` 件，方案数瞬间飙破一万亿，什么服务器都得当场卡死。

## 用二维状态表拆解每一步决策

动态规划之所以能把 $O(2^n)$ 指数爆炸压成 $O(n \cdot W)$，秘诀是把大箱子拆成从 `0` 到 `W` 的一连串小容量子问题。我们定义一张二维表格 `dp[i][w]`，它代表「**只考虑前 `i` 件物品、箱子承重只有 `w` 公斤时，能装出的最高价值**」。

![0-1 背包二维表中 dp(i)(w) 从正上方不选与左上方选当前物品两条路径汇入](../../../../assets/whiteboard/knapsack-2d-transition-zh.jpg)

站在表格第 `i` 行面对第 `i` 件物品（重量记作 `wt`、价值记作 `val`）时，眼前的选择干净得只剩两条路。

第一条路是**不选第 `i` 件物品**。箱子容量一点没消耗，最高价值直接原样照抄上一行同一列的 `dp[i - 1][w]`。

第二条路是**决定装进第 `i` 件物品**（前提是箱子够装，也就是 `w >= wt`）。我们先给这件物品腾出 `wt` 公斤专属空间，剩下的 `w - wt` 公斤全权交给前 `i - 1` 件物品去发挥最佳战绩，合起来总收益就是 `dp[i - 1][w - wt] + val`。

两条路里挑总分更高的那条，就推导出了 0-1 背包最核心的状态转移方程。

$$dp[i][w] = \max\big(dp[i - 1][w],\; dp[i - 1][w - wt_i] + val_i\big)$$

## 一步步手算露营装箱填表过程

我们把露营装备 `weights = [1, 3, 4]`、`values = [15, 20, 30]` 逐行填进容量 `W = 4` 的表格里，亲眼看最佳答案 `35` 是怎么浮出水面的。

| 考虑的物品范围 | 容量 `w = 0` | 容量 `w = 1` | 容量 `w = 2` | 容量 `w = 3` | 容量 `w = 4` |
| --- | --- | --- | --- | --- | --- |
| 前 `0` 件（空箱基准） | `0` | `0` | `0` | `0` | `0` |
| 加手电筒（重 `1` 值 `15`） | `0` | `15` | `15` | `15` | `15` |
| 加帐篷（重 `3` 值 `20`） | `0` | `15` | `15` | `20` | `35`（`15 + 20`） |
| 加发电机（重 `4` 值 `30`） | `0` | `15` | `15` | `20` | `35`（`max(35, 0 + 30)`） |

重点盯紧第三行最右边那格（考虑帐篷、`w = 4`）。如果不装帐篷，继承正上方的 `15` 分；如果装帐篷，扣掉 `3` 公斤后剩 `1` 公斤，斜向左上方查上一行的 `dp[1][1] = 15`，加上帐篷的 `20` 分正好拿到 `35` 分！

轮到第四行面对发电机时，`max(35, dp[2][0] + 30) = 35`，表格干脆利落地淘汰了性价比不合算的发电机。而且只要保留着这张二维表，从右下角 `dp[3][4]` 一路往回反推（看当前格是否等于正上方 `dp[i - 1][w]`），就能精准还原出到底选了手电筒和帐篷这两件物品。

## 为什么一维滚动数组必须倒序遍历

观察上面的二维表你会发现一个极妙的规律，算第 `i` 行任意一格时，程序只依赖**紧邻的上一行 `i - 1`**，而且参考的列号 `w - wt` 永远落在当前 `w` 的**左边**。这意味着我们可以扔掉整张二维矩阵，只保留一条长度 `W + 1` 的一维数组 `dp`，空间复杂度从 $O(nW)$ 直降到 $O(W)$。

![一维 0-1 背包正序覆盖导致手电筒重复装四次对比倒序读取旧行守住单次约束](../../../../assets/whiteboard/knapsack-1d-reverse-loop-zh.jpg)

可压缩成一维数组后，内层容量循环**必须从右往左倒序遍历（`for (let w = capacity; w >= wt; w--)`）**。为什么一旦写成正序遍历就会当场翻车？我们拿第一件物品手电筒（重 `1` 值 `15`）对着全零初始数组 `[0, 0, 0, 0, 0]` 跑一遍对比就彻底透彻了。

假如错误地**从左往右正序推进** `w = 1, 2, 3, 4`。算 `w = 1` 时 `dp[1]` 刚被改成 `15`；紧接着算 `w = 2` 时，程序去读 `dp[2 - 1]` 也就是 `dp[1]`，读到的早就变成了刚才被手电筒刷新过的 `15`，再也没法拿到上一行的旧值 `0`，结果算出 `dp[2] = 30`！等扫到 `w = 4` 时 `dp[4]` 竟然飙到了 `60`，相当于把同一把手电筒塞进了箱子整整四次。

**反过来从右往左倒序推进 `w = 4, 3, 2, 1`，算 `dp[4]` 时左侧的 `dp[3]` 还没被本轮动过，里面稳稳存着上一行的旧数据 `0`，于是算出 `dp[4] = 15`。**

后面依次计算 `dp[3]`、`dp[2]`、`dp[1]` 全都读的是上一行原汁原味的旧值，滴水不漏地守住了每件装备最多装一次的规矩。

顺便多提醒一条面试爱追问的细节，在一维 0-1 背包里，外层「遍历物品」和内层「倒序遍历容量」这两层循环**绝对不能互换顺序**。要是把倒序容量挪到外层，算 `dp[w]` 时左边更小的 `dp[w - wt]` 全都还没算过、还是 `0`，最终每个容量的箱子最多只装得进 `1` 件物品。

下面把 0-1 背包常见实现方案的复杂度与特点汇总在一起，方便对照选型。

| 实现方式 | 时间复杂度 | 空间复杂度 | 能否还原具体方案 | 适用场景 |
| --- | --- | --- | --- | --- |
| 暴力子集枚举 | $O(2^n)$ | $O(n)$ | 能 | 仅限 `n <= 20` 极小规模校验 |
| 二维 DP 表格 | $O(n \cdot W)$ | $O(n \cdot W)$ | 能（逆推路径） | 需要输出选了哪几件物品或初学理解 |
| 一维倒序滚动数组 | $O(n \cdot W)$ | $O(W)$ | 仅求最值 / 计数 | 面试与生产环境最主流高效写法 |
| 按总价值翻转 DP | $O(n \cdot V)$ | $O(V)$ | 能 | 容量 `W` 高达 $10^9$ 但总价值 `V` 很小时 |

还要留意一个理论考点，0-1 背包的 $O(n \cdot W)$ 被称为**伪多项式时间复杂度**，因为表示整数 `W` 只需要 $\log_2 W$ 个二进制位，一旦 `W` 飙升到 $10^9$，直接开长度为 `W` 的数组内存和时间都会炸裂，这时就需要翻转状态维度或改用折半搜索。

## 真实工程里 0-1 背包都在解决什么问题

在真实互联网系统和工业软件里，只要遇到「固定总配额 + 不可拆分的离散候选项 + 追求总收益最大」，背后常常就是 0-1 背包或者它的多维扩展版本。

第一个经典落地场景是**云计算容器与微服务任务装箱调度**。一台物理宿主机还剩 32 GB 空闲内存，等待调度的离线批处理作业各自需要固定内存配额且不能切半运行，调度器需要在不超过内存红线的前提下挑出业务优先级总分最高的作业集合塞进节点，这就是贴着 0-1 背包模型长出来的单维资源装箱问题。

第二个高频场景是**互联网广告投放与年度营销预算分配**。增长团队手里攥着固定一笔推广预算，候选方案是一批整包售卖的渠道资源位（比如某头部 UP 主商单包、首页开屏整天包），每个投放包只能投或不投、没法买半份。营销策略系统正是用背包动态规划在预算内寻找预期转化 ROI 总和最高的组合。

第三个贴近日常业务的场景是**电商满减凑单与优惠券智能组合引擎**。比如用户在电商平台或编程导航选购多门独立课程与周边，希望凑出刚好过满减门槛或者立减额度最大的商品子集。系统在购物车结算页快速计算几件候选商品的最优打包方案，直接提升下单转化率。

第四个底层工程场景是**CDN 边缘节点热数据缓存精选与固件分区裁剪**。边缘机房的 SSD 缓存盘容量有限，每个静态资源包（如大型游戏更新包或模型权重分片）必须整包缓存才有效，系统结合访问预测收益与文件体积，用背包策略筛选收益密度最高的资源集常驻边缘节点。

## 0-1 背包、完全背包与分数背包怎么分清

刷题和系统设计里，最容易搞混的是背包家族里的三兄弟。

面对**每件物品只能拿 0 次或 1 次**且不可拆分，选 0-1 背包，一维优化必须**倒序**遍历容量。

面对**每种物品库存无限、可以反复拿取**，立刻切换成 [完全背包问题](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，神奇的是代码里只需把一维内层循环改成**正序**遍历容量，一个方向符号就完成了模型切换。

面对**物品允许任意切碎按比例拿走**（例如散装大米、金粉或可弹性切分的网络带宽），那就不必动用动态规划了，直接按「单位重量价值」从高到低排序贪心拿完，耗时只要 $O(n \log n)$，这就是经典的分数背包。想彻底厘清什么时候贪心成立、什么时候必须动用 DP，建议结合 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 一起读。另外当物品数量很少（`n <= 20`）且需要输出全部满足条件的组合清单时，也可以直接用 [子集回溯](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 穷举。

## 动手实现二维方案还原版与一维压缩版

为了既能看透状态表怎么反推出具体装了哪些物品，又能熟练写出面试最常考的一维空间优化模板，我们分两步亲手把两套代码敲出来并跑通自测。

### 1、先写二维 DP 表格并还原选中物品

下面这份二维实现不仅算出最大价值，还通过从右下角回溯状态变化，精准打印出露营箱里到底挑走了哪几件装备。切换任意语言阅读，或在 JavaScript 页签点击「运行代码」立刻验收。

#### 💻 二维 0-1 背包表格与选中物品还原

<details open>
<summary><b>Python</b></summary>

```python
def knapsack_2d_with_items(
    weights: list[int], values: list[int], capacity: int
) -> tuple[int, list[int]]:
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        wt, val = weights[i - 1], values[i - 1]
        for w in range(capacity + 1):
            dp[i][w] = dp[i - 1][w]
            if w >= wt:
                dp[i][w] = max(dp[i][w], dp[i - 1][w - wt] + val)

    chosen: list[int] = []
    rem = capacity
    for i in range(n, 0, -1):
        if dp[i][rem] != dp[i - 1][rem]:
            chosen.append(i - 1)
            rem -= weights[i - 1]
    chosen.reverse()
    return dp[n][capacity], chosen


if __name__ == "__main__":
    val, picked = knapsack_2d_with_items([1, 3, 4], [15, 20, 30], 4)
    assert val == 35 and picked == [0, 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function knapsack2DWithItems(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w]; // 不选第 i 件
      if (w >= wt) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
      }
    }
  }

  // 从右下角回溯还原选中的物品下标
  const chosen = [];
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (dp[i][rem] !== dp[i - 1][rem]) {
      chosen.push(i - 1);
      rem -= weights[i - 1];
    }
  }
  chosen.reverse();
  return { maxValue: dp[n][capacity], chosen };
}

// 运行露营装箱示例与贪心反例校验
const camp = knapsack2DWithItems([1, 3, 4], [15, 20, 30], 4);
const antiGreedy = knapsack2DWithItems([3, 2, 2], [18, 11, 11], 4);
console.log("露营装箱 -> 最大分:", camp.maxValue, "选中下标:", camp.chosen);
console.log("反贪心例 -> 最大分:", antiGreedy.maxValue, "选中下标:", antiGreedy.chosen);
console.log(
  camp.maxValue === 35 && camp.chosen.join(",") === "0,1" && antiGreedy.maxValue === 22
    ? "✅ 二维 0-1 背包与方案还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface KnapsackResult {
  maxValue: number;
  chosen: number[];
}

export function knapsack2DWithItems(
  weights: number[],
  values: number[],
  capacity: number
): KnapsackResult {
  const n = weights.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    new Array<number>(capacity + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (w >= wt) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
      }
    }
  }

  const chosen: number[] = [];
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (dp[i][rem] !== dp[i - 1][rem]) {
      chosen.push(i - 1);
      rem -= weights[i - 1];
    }
  }
  chosen.reverse();
  return { maxValue: dp[n][capacity], chosen };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Knapsack2D {
    public static int solve(int[] weights, int[] values, int capacity, List<Integer> chosen) {
        int n = weights.length;
        int[][] dp = new int[n + 1][capacity + 1];
        for (int i = 1; i <= n; i++) {
            int wt = weights[i - 1], val = values[i - 1];
            for (int w = 0; w <= capacity; w++) {
                dp[i][w] = dp[i - 1][w];
                if (w >= wt) {
                    dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - wt] + val);
                }
            }
        }
        int rem = capacity;
        for (int i = n; i >= 1; i--) {
            if (dp[i][rem] != dp[i - 1][rem]) {
                chosen.add(i - 1);
                rem -= weights[i - 1];
            }
        }
        Collections.reverse(chosen);
        return dp[n][capacity];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <utility>

std::pair<int, std::vector<int>> knapsack2DWithItems(
    const std::vector<int>& weights,
    const std::vector<int>& values,
    int capacity
) {
    int n = static_cast<int>(weights.size());
    std::vector<std::vector<int>> dp(n + 1, std::vector<int>(capacity + 1, 0));

    for (int i = 1; i <= n; ++i) {
        int wt = weights[i - 1], val = values[i - 1];
        for (int w = 0; w <= capacity; ++w) {
            dp[i][w] = dp[i - 1][w];
            if (w >= wt) {
                dp[i][w] = std::max(dp[i][w], dp[i - 1][w - wt] + val);
            }
        }
    }

    std::vector<int> chosen;
    int rem = capacity;
    for (int i = n; i >= 1; --i) {
        if (dp[i][rem] != dp[i - 1][rem]) {
            chosen.push_back(i - 1);
            rem -= weights[i - 1];
        }
    }
    std::reverse(chosen.begin(), chosen.end());
    return {dp[n][capacity], chosen};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func Knapsack2DWithItems(weights, values []int, capacity int) (int, []int) {
	n := len(weights)
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, capacity+1)
	}
	for i := 1; i <= n; i++ {
		wt, val := weights[i-1], values[i-1]
		for w := 0; w <= capacity; w++ {
			dp[i][w] = dp[i-1][w]
			if w >= wt && dp[i-1][w-wt]+val > dp[i][w] {
				dp[i][w] = dp[i-1][w-wt] + val
			}
		}
	}
	var chosen []int
	rem := capacity
	for i := n; i >= 1; i-- {
		if dp[i][rem] != dp[i-1][rem] {
			chosen = append(chosen, i-1)
			rem -= weights[i-1]
		}
	}
	for l, r := 0, len(chosen)-1; l < r; l, r = l+1, r-1 {
		chosen[l], chosen[r] = chosen[r], chosen[l]
	}
	return dp[n][capacity], chosen
}
```

</details>


看明白二维表如何回溯路径后，如果你在真实业务里只需要求出最高总分、可行性或者方案数，完全可以把整张表压成一维数组来省内存。

### 2、再升级成一维倒序压缩与等和子集实战

第二份工坊代码把空间压缩到 $O(W)$，同时顺手实现 0-1 背包最著名的面试伪装题「分割等和子集（LC 416）」，直观体验「不超过容量」和「恰好装满容量」两种初始化的区别。

![不超过容量全零初始化对比恰好装满容量仅 dp(0) 为合法起点的初始化差异](../../../../assets/whiteboard/knapsack-exact-vs-atmost-zh.jpg)

#### 💻 一维倒序空间优化与分割等和子集

<details open>
<summary><b>Python</b></summary>

```python
def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(capacity, wt - 1, -1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]


def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for w in range(target, num - 1, -1):
            if dp[w - num]:
                dp[w] = True
    return dp[target]


if __name__ == "__main__":
    assert knapsack_01([1, 3, 4], [15, 20, 30], 4) == 35
    assert can_partition([1, 5, 11, 5]) is True
    assert can_partition([1, 2, 3, 5]) is False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function knapsack01(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    // 必须倒序遍历容量，防止同一件物品被重复放入
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

// 经典变种 LC 416：恰好装满总和一半（布尔型 0-1 背包）
function canPartition(nums) {
  const sum = nums.reduce((acc, x) => acc + x, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true; // 只有空集和为 0 是合法起点
  for (const num of nums) {
    for (let w = target; w >= num; w--) {
      if (dp[w - num]) dp[w] = true;
    }
  }
  return dp[target];
}

const maxVal = knapsack01([1, 3, 4], [15, 20, 30], 4);
const ok1 = canPartition([1, 5, 11, 5]);
const ok2 = canPartition([1, 2, 3, 5]);
console.log("一维 0-1 背包最大价值:", maxVal);
console.log("分割等和子集 [1,5,11,5]:", ok1, "| [1,2,3,5]:", ok2);
console.log(
  maxVal === 35 && ok1 === true && ok2 === false
    ? "✅ 一维倒序 0-1 背包与等和子集校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function knapsack01(weights: number[], values: number[], capacity: number): number {
  const dp = new Array<number>(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    for (let w = capacity; w >= wt; w--) {
      dp[w] = Math.max(dp[w], dp[w - wt] + val);
    }
  }
  return dp[capacity];
}

export function canPartition(nums: number[]): boolean {
  const sum = nums.reduce((acc, x) => acc + x, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array<boolean>(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let w = target; w >= num; w--) {
      if (dp[w - num]) dp[w] = true;
    }
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Knapsack1D {
    public static int knapsack01(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++) {
            int wt = weights[i], val = values[i];
            for (int w = capacity; w >= wt; w--) {
                dp[w] = Math.max(dp[w], dp[w - wt] + val);
            }
        }
        return dp[capacity];
    }

    public static boolean canPartition(int[] nums) {
        int sum = 0;
        for (int x : nums) sum += x;
        if (sum % 2 != 0) return false;
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int num : nums) {
            for (int w = target; w >= num; w--) {
                if (dp[w - num]) dp[w] = true;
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
#include <numeric>
#include <algorithm>

int knapsack01(const std::vector<int>& weights, const std::vector<int>& values, int capacity) {
    std::vector<int> dp(capacity + 1, 0);
    for (size_t i = 0; i < weights.size(); ++i) {
        for (int w = capacity; w >= weights[i]; --w) {
            dp[w] = std::max(dp[w], dp[w - weights[i]] + values[i]);
        }
    }
    return dp[capacity];
}

bool canPartition(const std::vector<int>& nums) {
    int sum = std::accumulate(nums.begin(), nums.end(), 0);
    if (sum % 2 != 0) return false;
    int target = sum / 2;
    std::vector<char> dp(target + 1, 0);
    dp[0] = 1;
    for (int num : nums) {
        for (int w = target; w >= num; --w) {
            if (dp[w - num]) dp[w] = 1;
        }
    }
    return dp[target] != 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func Knapsack01(weights, values []int, capacity int) int {
	dp := make([]int, capacity+1)
	for i := range weights {
		wt, val := weights[i], values[i]
		for w := capacity; w >= wt; w-- {
			if cand := dp[w-wt] + val; cand > dp[w] {
				dp[w] = cand
			}
		}
	}
	return dp[capacity]
}

func CanPartition(nums []int) bool {
	sum := 0
	for _, x := range nums {
		sum += x
	}
	if sum%2 != 0 {
		return false
	}
	target := sum / 2
	dp := make([]bool, target+1)
	dp[0] = true
	for _, num := range nums {
		for w := target; w >= num; w-- {
			if dp[w-num] {
				dp[w] = true
			}
		}
	}
	return dp[target]
}
```

</details>


留意里面 `canPartition` 的初始化细节，只有 `dp[0] = true`、其余全为 `false`，这就是「恰好装满目标和」的标准写法，遇到所有装满型变种题都能直接套用。

## 高频伪装变种与下一步学习路线

面试官很少直接把「重量数组和价值数组」白送给你，真正拉分的是识破下面四种经典伪装。

第一种是**恰好装满可行性（布尔背包）**，代表题就是 [分割等和子集](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。把数组总和除以 2 当成背包容量 `target`，每个数字同时充当重量和价值，问能不能恰好装满 `target`。

第二种是**恰好装满方案计数（计数背包）**，代表题是目标和（LC 494）。给数组元素添正负号凑 `target`，设正数子集和为 `P`，推导得 `P = (sum + target) / 2`，转成 0-1 背包把转移方程里的 `max` 换成累加 `dp[w] += dp[w - x]`，初始 `dp[0] = 1`。

第三种是**二维费用背包**，代表题是一和零（LC 474）。每个字符串同时消耗「0 的配额」和「1 的配额」，只需把一维数组扩成二维 `dp[i][j]` 并且两层容量循环全部倒序遍历。

第四种是**多重背包**，每种物品给定有限件数 `count[i]`。可以用二进制拆分技巧把 `count[i]` 拆成 `1, 2, 4, 8...` 若干打包物品，瞬间归约回标准 0-1 背包，耗时仅 $O(W \sum \log count_i)$。

拿下 0-1 背包后，趁热打铁沿着下面三步继续通关。

第一步立刻挑战 [完全背包问题](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，对比正序与倒序的一念之差，顺带掌握「组合数 vs 排列数」循环顺序铁律。

第二步攻克 [零钱兑换](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把最大值转移灵活切换成最少硬币数最小值转移。

第三步直接上手刷站内真题 [分割等和子集](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手把刚才学到的恰好装满一维模板在实战里跑一遍。

## 配套 LeetCode 真题

- [#416 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/) (Medium)
- [#494 目标和](https://leetcode.cn/problems/target-sum/) (Medium)
- [#879 盈利计划](https://leetcode.cn/problems/profitable-schemes/) (Hard)
- [#474 一和零](https://leetcode.cn/problems/ones-and-zeroes/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 0-1 背包不能按「价值最高」或「性价比最高」做贪心？**

因为 0-1 背包里的物品不可拆分。贪心抢走性价比高的大件物品后，剩下的零碎空间可能放不下任何其他物品而被白白浪费，反倒输给几件性价比稍低却能把箱子严丝合缝填满的组合。只有物品允许切分成任意小数的分数背包，按性价比贪心才能拿到全局最优。

**Q: 一维滚动数组写 0-1 背包时，倒序遍历容量和正序遍历容量有什么本质区别？**

倒序遍历时，算 dp[w] 读取的 dp[w - wt] 还没有被本轮物品改写，它代表上一行的旧状态，严格保证每件物品最多选 1 次（0-1 背包）。正序遍历时，dp[w - wt] 刚被当前物品更新过，继续拿它转移相当于允许同一件物品无限次选取（完全背包）。

**Q: 一维 0-1 背包里，能不能把外层「遍历物品」和内层「倒序遍历容量」交换？**

绝对不能。如果把倒序容量放到外层、物品放到内层，处理容量 w 时比它小的 dp[w - wt] 全都还没来得及计算、依然停留在初始值 0，结果每个容量 dp[w] 里最多只能装下 1 件物品。一维 0-1 背包必须固定外层遍历物品、内层倒序遍历容量。

**Q: 如果题目要求「恰好装满容量 W」和不要求装满，初始化代码有什么不同？**

求「不超过容量 W 的最大价值」时，任意空余容量都合法，所以 dp[0..W] 全部初始化为 0。求「恰好装满容量 W」时，初始只有空箱子 dp[0] = 0 合法，其余 dp[1..W] 必须初始化为负无穷（求方案数时 dp[0] = 1 其余 0，求可行性时 dp[0] = true 其余 false），确保答案一定是从 0 精确累加而来。

**Q: 为什么 0-1 背包的 O(nW) 叫伪多项式时间复杂度？当容量 W 达到 10^9 时怎么办？**

因为输入里编码整数 W 只需要 log2 W 个比特，O(nW) 相对于输入比特长度其实是指数级的，所以 0-1 背包属于 NP-Complete 问题。当 W 高达 10^9 但物品总价值 V 很小时，可以翻转状态定义，用 dp[v] 表示凑出价值 v 所需的最小重量，复杂度变成 O(nV)；如果物品数 n <= 40，则可以用折半搜索（Meet in the Middle）在 O(2^(n/2)) 内解决。

**Q: 面试里遇到哪些伪装题，其实底层都是 0-1 背包？**

最常见的四道伪装题分别是分割等和子集（LC 416，把总和一半当作精确容量）、目标和（LC 494，推导正数子集和为 (sum + target) / 2 求方案数）、石头碰撞最小剩余重量（LC 1049，尽量把石头分成和最接近总和一半的两堆）以及一和零（LC 474，同时受限于 0 和 1 数量的二维费用 0-1 背包）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
