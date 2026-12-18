# 最长递增子序列（LIS） (Longest Increasing Subsequence)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长递增子序列（Longest Increasing Subsequence，简称 LIS）旨在从一条乱序数组里挑出长度最长、元素数值严格递增且保持原始相对顺序的子序列，允许跳过中间元素。

这道题在算法面试里的地位极高，因为它同时拥有两套层层递进的经典解法。基础动态规划通过定义「以第 `i` 个元素结尾的最长长度」在 $O(n^2)$ 内清晰求解，而进阶版的「耐心排序 + `tails` 数组 + 二分查找」则把时间复杂度一口气压缩到 $O(n \log n)$。

在真实工程领域，Vue 3 的虚拟 DOM 节点复用 Diff、版本控制工具最小移动检测、生物信息学全基因组锚点共线性筛选以及多维偏序任务调度，底层都在直接运行 LIS 算法。

刚开始学 LIS 的同学要第一时间牢记两条核心直觉，一是子序列可以不连续，二是 $O(n \log n)$ 里的 `tails` 数组只在乎用「更小的结尾值」为未来腾出更大增长空间，所以它的长度永远精准无误，但数组里存的值本身未必是一条合法原序列。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n log n)` | `O(n)` | `O(n log n)` |

![最长递增子序列（LIS） Whiteboard Diagram](../../../../assets/whiteboard/longestIncreasingSubsequence-zh.jpg)

## 挑出一条一路走高的刷题成长曲线

鱼皮把最近八天在 [面试鸭](https://www.mianshiya.com) 刷题的难度系数按时间排成一列 `[10, 9, 2, 5, 3, 7, 101, 18]`。他想从中挑出一条「难度一路严格走高」的成长记录，要求保留下来的题目维持原来的先后时间顺序，但允许跳过中间状态不好刷的简单题。

比如挑出 `2 → 3 → 7 → 18`（或者 `2 → 5 → 7 → 101`），长度达到 `4`，而且整条数组里再也找不到长度为 `5` 的严格递增挑选方案。

动手设计算法前，必须把初学者最容易混淆的一对概念先划清界线，也就是**子序列（Subsequence）**和**子数组（Subarray）**。子数组要求元素在原数组里紧紧挨着、不能跳格，寻找最长连续递增子数组只需单趟 $O(n)$ 遍历；而子序列允许任意删掉中间元素、只要求保留原有先后次序，决策分支瞬间暴涨到 $2^n$ 种，这就是**最长递增子序列（LIS）**的主场。

## 基础解法 $O(n^2)$ 经典动态规划

想用动态规划接管子序列问题，最关键的一步是**把状态定义钉死在结尾元素上**。

如果糊里糊涂地定义 `dp[i]` 为「前 `i` 个数字里的 LIS 长度」，当你扫描到新数字 `nums[i]` 时会当场卡壳。你只知道前面最长能凑出长度 `3`，却根本不知道那条长度为 `3` 的序列**末尾站着的数字是多少**，也就没法判断 `nums[i]` 能不能接在它屁股后面！

把定义微调四个字，局面豁然开朗。定义 `dp[i]` 为「**必须以 `nums[i]` 结尾的最长严格递增子序列长度**」。

只要强制规定序列的末位就是 `nums[i]`，转移逻辑瞬间变得无比顺畅。每个数字自己单独成军长度至少是 `1`，接着回头扫描它左侧所有下标 `j < i`，只要发现 `nums[j] < nums[i]`，说明 `nums[i]` 可以稳稳接在以 `nums[j]` 结尾的递增序列后面，把长度拉长成 `dp[j] + 1`。取全部合法前驱里的最大值，状态转移方程水到渠成。

$$dp[i] = 1 + \max_{0 \le j < i,\; nums[j] < nums[i]} dp[j]$$

这里藏着一个超高频的初学者翻车点。因为全局最长的递增子序列未必恰好落在整条数组的最右侧元素上，所以算完整条 `dp` 数组后，最终答案必须是 **`max(dp[0], dp[1], ..., dp[n - 1])`**，千万不能顺手直接返回 `dp[n - 1]`！

我们来拿 `[10, 9, 2, 5, 3, 7, 101, 18]` 逐格手算一遍 `dp` 数组的生长过程。

| 下标 `i` | `nums[i]` | 满足 `nums[j] < nums[i]` 的前驱下标 | 最优 `dp[i]` | 代表子序列 |
| --- | --- | --- | --- | --- |
| `0` | `10` | 无 | `1` | `[10]` |
| `1` | `9` | 无 | `1` | `[9]` |
| `2` | `2` | 无 | `1` | `[2]` |
| `3` | `5` | `j=2 (2)` | `2` | `[2, 5]` |
| `4` | `3` | `j=2 (2)` | `2` | `[2, 3]` |
| `5` | `7` | `j=2, 3, 4`（最大 `dp=2`） | `3` | `[2, 3, 7]` |
| `6` | `101` | `j=0..5`（最大 `dp=3`） | `4` | `[2, 3, 7, 101]` |
| `7` | `18` | `j=0..5`（最大 `dp=3`） | `4` | `[2, 3, 7, 18]` |

两层嵌套循环的时间复杂度是 $O(n^2)$，空间复杂度 $O(n)$。遇到 `n <= 2500` 的常规题目完全够用，可一旦大厂面试把数据规模拉到 `n = 100,000`，平方算法立刻超时。

## 进阶突破 耐心排序与二分查找冲进 $O(n \log n)$

怎么把回头扫描所有前驱的 $O(n)$ 压缩成 $O(\log n)$？大名鼎鼎的**耐心排序（Patience Sorting）**给出了一套拍案叫绝的贪心思路。

![耐心排序牌堆与 tails 数组二分替换把同长度末尾 5 压低为 3](../../../../assets/whiteboard/lis-tails-patience-zh.jpg)

想象你在桌上玩蜘蛛纸牌，按顺序依次把数字卡片发到桌面上，遵守两条极简规则。第一，如果新牌比最右边牌堆顶部的牌还要大，就在最右边新开一堆放上去；第二，否则就在现有牌堆里找到**最靠左、顶部牌面大于等于新牌的那一堆**，直接把新牌叠压在它上面！

把每一堆最上面露出来的那张牌排成一排，这就是算法界鼎鼎大名的 **`tails` 数组**。它藏着一个无比精妙的物理含义，**`tails[k]` 代表「当前所有长度为 `k + 1` 的递增子序列里，结尾数值最小的那一个结尾值」**。

为什么同长度下非要留更小的结尾值？回头看上面手算表的 `i = 3` 和 `i = 4`。同样长度都是 `2`，`[2, 5]` 结尾是 `5`，`[2, 3]` 结尾是 `3`。只要后面来了一张 `4`，`[2, 3]` 能接上去长成 `[2, 3, 4]`，`[2, 5]` 却接不上！所以把长度为 `2` 的最小结尾从 `5` 替换成更小的 `3`，相当于把未来接收新元素的门槛降到了最低，增长潜力全面碾压。

更绝的是，按照这套叠牌规矩，**`tails` 数组从左到右永远严格单调递增**！

既然数组严格有序，每次新来一张牌 `x`，我们就不用傻傻地从头往后找位置了，直接套用 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（找第一个 `>= x` 的左边界 `lower_bound`），在 $O(\log n)$ 内瞬间定位该压在哪一堆上面！整趟扫描 `n` 个元素，总耗时一举飙进 **$O(n \log n)$**。

下面演示 `tails` 数组在 `[10, 9, 2, 5, 3, 7, 101, 18]` 上的实时变化。

| 读入 `x` | 二分定位动作 | 更新后的 `tails` | 当前 LIS 长度 |
| --- | --- | --- | --- |
| `10` | 空数组，直接追加 | `[10]` | `1` |
| `9` | 替换第一个 `>= 9` 的 `10` | `[9]` | `1` |
| `2` | 替换第一个 `>= 2` 的 `9` | `[2]` | `1` |
| `5` | 大于全部末尾，追加新堆 | `[2, 5]` | `2` |
| `3` | 替换第一个 `>= 3` 的 `5` | `[2, 3]` | `2` |
| `7` | 大于全部末尾，追加新堆 | `[2, 3, 7]` | `3` |
| `101` | 大于全部末尾，追加新堆 | `[2, 3, 7, 101]` | `4` |
| `18` | 替换第一个 `>= 18` 的 `101` | `[2, 3, 7, 18]` | `4` |

**这里必须划一条高危红线，`tails` 的长度永远严格等于真正的 LIS 长度，但 `tails` 里存着的元素本身并不一定是合法的递增子序列！**

拿一个四元素反例 `[2, 5, 3, 1]` 一秒看穿。读到 `3` 时 `tails` 是 `[2, 3]`，读到最末尾的 `1` 时，二分把 `2` 换成了 `1`，数组变成 `[1, 3]`。长度 `2` 完全正确，可原数组里 `1` 明明排在 `3` 的后头，`[1, 3]` 压根不合法！如果你既想要 $O(n \log n)$ 速度又要输出一条**真实合法的具体子序列**，只需要同步记录每个牌堆顶的原始下标 `tailIdx`，以及每张牌放下去时它左边那堆顶部的原始下标 `parent[i]`，算完顺着末位牌堆的 `parent` 链往回倒推即可完美还原 `[2, 3]`。

另外还要留心严格递增与非递减的边界切换。题目要求**严格递增（`a < b`）**时，二分查找第一个 **`>= x`**（`lower_bound`）来覆盖相等元素；如果题目放宽成**非递减（允许相等 `a <= b`）**，只需把二分条件改成找第一个 **`> x`**（`upper_bound`），让相等元素顺着往后追加。

把 LIS 的四种主流求解路线放进对比表里，一眼看透选型差异。

| 解法路线 | 时间复杂度 | 空间复杂度 | 特点与适用场景 |
| --- | --- | --- | --- |
| 暴力子序列枚举 | $O(2^n)$ | $O(n)$ | 仅用于理解定义，超过 25 个元素即超时 |
| 经典一维 DP | $O(n^2)$ | $O(n)$ | 思维最直白，极易扩展为求 LIS 个数或带权 LIS |
| 贪心 `tails` + 二分查找 | $O(n \log n)$ | $O(n)$ | 面试与生产环境求长度及还原路径的绝对首选 |
| 离散化 + 树状数组 / 线段树 | $O(n \log n)$ | $O(n)$ | 需要 $O(n \log n)$ 求 LIS 方案总数或带权最大和时使用 |

## 真实工程里最长递增子序列都在干什么

别以为 LIS 只是纸牌游戏，它在现代前端框架、版本控制与生物计算里扮演着核心提速引擎的角色。

![Vue 3 虚拟 DOM Diff 把 LIS 对应的 B、C、D 节点钉在原地仅移动错位节点 E](../../../../assets/whiteboard/lis-vue3-diff-zh.jpg)

第一个前端开发者无人不知的工程案例是 **Vue 3 的虚拟 DOM Diff 算法（`patchKeyedChildren`）**。当页面列表经过拖拽排序或筛选重排后，新旧节点数组里顺序被打乱。直接逐个移动 DOM 节点会引发昂贵的浏览器重排重绘。Vue 3 把新列表节点映射回旧列表下标，然后对这串下标直接运行 $O(n \log n)$ 的 LIS（含下标还原），把处在最长递增子序列里的节点全部钉在原地纹丝不动，只搬移不在 LIS 里的极少数节点，把真实 DOM 操作降到了理论最小值！

第二个系统工程场景是**列表增量同步与最小移动补丁计算**。云笔记大纲排序、播放列表跨端同步或分布式配置重排时，服务端同样先对元素 ID 映射求出 LIS，只下发少量「定点移动指令」，显著缩减同步载荷与客户端闪烁。

第三个科研与数据工程应用是**生物信息学全基因组比对（如 MUMmer 工具）**。面对上亿碱基对的基因组序列，工具先用后缀树找出成千上万对局部精确匹配锚点，再按照基因坐标顺序对锚点序列求 LIS，瞬间筛出保留全局共线性顺序的最长演化骨架。

第四个算法调度场景是**多维偏序任务链与容器嵌套规划**。比如把任务按「开始时间升序、结束收益或第二维度降序」排好后直接求 LIS，就能把看似二维复杂的嵌套依赖问题一口气降维成一维 $O(n \log n)$ 解决，经典面试原型正是俄罗斯套娃信封问题（LC 354）。

## LIS、连续递增子数组与 LCS 怎么分清

刷题时容易和 LIS 串台的三个亲戚可以这样一眼区分。

遇到「最长**连续**递增子数组」（LC 674），由于必须紧挨着，遇到下降直接把计数器归 `1`，单趟扫描 $O(n)$ 就能搞定，压根用不着 DP 表或二分；想复习连续区间维护可以看看 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

遇到双字符串找公共骨架的 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，那是二维表 $O(mn)$ 赛道。不过两者之间藏着一条竞赛级秘密通道，当其中一条序列里的所有元素互不重复时，把另一条序列里的字符映射成它在第一条序列里的下标位置，求 LCS 就瞬间转化成了求这串下标的 LIS，复杂度从 $O(mn)$ 火箭加速到 $O(n \log n)$！

至于既想达到 $O(n \log n)$ 又需要统计「最长递增子序列一共有多少条」（LC 673）或「最大递增子序列元素和」时，单纯的 `tails` 数组就力不从心了，这时需要离散化数值再搭配值域树状数组或线段树维护前缀最值，两者的工程取舍可以顺手翻阅 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现平方基础版与对数二分还原版

下面两份多语言代码工坊带你先写透经典 $O(n^2)$ DP 理解状态依赖，再一步到位拿下包含「真实序列还原」的工业级 $O(n \log n)$ 耐心排序二分版。

### 1、经典 $O(n^2)$ 动态规划与路径还原

这份实现用 `dp[i]` 和 `prev[i]` 同时求出最长递增子序列长度与一条合法递增子序列。切换任意语言阅读，或在 JavaScript 页签点击「运行代码」立刻核验。

#### 💻 经典 O(n²) 动态规划与序列还原

<details open>
<summary><b>Python</b></summary>

```python
def lis_dp(nums: list[int]) -> tuple[int, list[int]]:
    n = len(nums)
    if n == 0:
        return 0, []
    dp = [1] * n
    prev = [-1] * n
    best_len, best_end = 1, 0

    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
        if dp[i] > best_len:
            best_len, best_end = dp[i], i

    seq: list[int] = []
    cur = best_end
    while cur != -1:
        seq.append(nums[cur])
        cur = prev[cur]
    seq.reverse()
    return best_len, seq


if __name__ == "__main__":
    length, seq = lis_dp([10, 9, 2, 5, 3, 7, 101, 18])
    assert length == 4 and len(seq) == 4 and all(seq[k] < seq[k + 1] for k in range(3))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lisDP(nums) {
  const n = nums.length;
  if (n === 0) return { length: 0, seq: [] };
  const dp = new Array(n).fill(1);
  const prev = new Array(n).fill(-1);

  let bestLen = 1;
  let bestEnd = 0;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > bestLen) {
      bestLen = dp[i];
      bestEnd = i;
    }
  }

  const seq = [];
  for (let cur = bestEnd; cur !== -1; cur = prev[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: bestLen, seq };
}

const r1 = lisDP([10, 9, 2, 5, 3, 7, 101, 18]);
const r2 = lisDP([2, 5, 3, 1]);
console.log("[10,9,2,5,3,7,101,18] -> 长度:", r1.length, "序列:", r1.seq);
console.log("[2,5,3,1]             -> 长度:", r2.length, "序列:", r2.seq);
console.log(
  r1.length === 4 && r1.seq.length === 4 && r2.length === 2 && r2.seq[0] < r2.seq[1]
    ? "✅ 经典 O(n²) LIS 动态规划与还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface LisResult {
  length: number;
  seq: number[];
}

export function lisDP(nums: number[]): LisResult {
  const n = nums.length;
  if (n === 0) return { length: 0, seq: [] };
  const dp = new Array<number>(n).fill(1);
  const prev = new Array<number>(n).fill(-1);

  let bestLen = 1;
  let bestEnd = 0;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > bestLen) {
      bestLen = dp[i];
      bestEnd = i;
    }
  }

  const seq: number[] = [];
  for (let cur = bestEnd; cur !== -1; cur = prev[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: bestLen, seq };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LisDP {
    public static List<Integer> lisWithPath(int[] nums) {
        int n = nums.length;
        if (n == 0) return Collections.emptyList();
        int[] dp = new int[n];
        int[] prev = new int[n];
        Arrays.fill(dp, 1);
        Arrays.fill(prev, -1);

        int bestLen = 1, bestEnd = 0;
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    prev[i] = j;
                }
            }
            if (dp[i] > bestLen) {
                bestLen = dp[i];
                bestEnd = i;
            }
        }
        List<Integer> seq = new ArrayList<>();
        for (int cur = bestEnd; cur != -1; cur = prev[cur]) seq.add(nums[cur]);
        Collections.reverse(seq);
        return seq;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

std::vector<int> lisDP(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return {};
    std::vector<int> dp(n, 1), prev(n, -1);
    int bestLen = 1, bestEnd = 0;

    for (int i = 1; i < n; ++i) {
        for (int j = 0; j < i; ++j) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
        if (dp[i] > bestLen) {
            bestLen = dp[i];
            bestEnd = i;
        }
    }
    std::vector<int> seq;
    for (int cur = bestEnd; cur != -1; cur = prev[cur]) seq.push_back(nums[cur]);
    std::reverse(seq.begin(), seq.end());
    return seq;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LisDP(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return nil
	}
	dp := make([]int, n)
	prev := make([]int, n)
	for i := range dp {
		dp[i] = 1
		prev[i] = -1
	}
	bestLen, bestEnd := 1, 0
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] && dp[j]+1 > dp[i] {
				dp[i] = dp[j] + 1
				prev[i] = j
			}
		}
		if dp[i] > bestLen {
			bestLen, bestEnd = dp[i], i
		}
	}
	var seq []int
	for cur := bestEnd; cur != -1; cur = prev[cur] {
		seq = append(seq, nums[cur])
	}
	for l, r := 0, len(seq)-1; l < r; l, r = l+1, r-1 {
		seq[l], seq[r] = seq[r], seq[l]
	}
	return seq
}
```

</details>


### 2、升级成 $O(n \log n)$ 二分耐心排序并还原真实序列

第二份代码工坊不仅用 `tails` + `lower_bound` 二分把速度拉满到 $O(n \log n)$，还特意用 `[2, 5, 3, 1]` 这个著名反例检验 `parent` 指针还原功能，证明哪怕 `tails` 最终变成了不合法的 `[1, 3]`，我们依然能准确还原出合法子序列 `[2, 3]`！

![反例 (2, 5, 3, 1) 演示 tails = (1, 3) 仅长度正确而 parent 前驱链能还原真实序列 (2, 3)](../../../../assets/whiteboard/lis-tails-not-sequence-zh.jpg)

#### 💻 O(n log n) 耐心排序二分与真实序列还原

<details open>
<summary><b>Python</b></summary>

```python
from bisect import bisect_left


def lis_binary_search(nums: list[int]) -> tuple[int, list[int]]:
    n = len(nums)
    if n == 0:
        return 0, []
    tails: list[int] = []
    tail_idx: list[int] = []
    parent = [-1] * n

    for i, x in enumerate(nums):
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
            tail_idx.append(i)
        else:
            tails[pos] = x
            tail_idx[pos] = i
        if pos > 0:
            parent[i] = tail_idx[pos - 1]

    seq: list[int] = []
    cur = tail_idx[-1]
    while cur != -1:
        seq.append(nums[cur])
        cur = parent[cur]
    seq.reverse()
    return len(tails), seq


if __name__ == "__main__":
    assert lis_binary_search([10, 9, 2, 5, 3, 7, 101, 18])[0] == 4
    length, seq = lis_binary_search([2, 5, 3, 1])
    assert length == 2 and seq == [2, 3]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lisBinarySearch(nums) {
  const n = nums.length;
  if (n === 0) return { length: 0, tails: [], seq: [] };

  const tails = [];              // tails[k]：长度为 k+1 的最小末尾值
  const tailIdx = [];            // tailIdx[k]：对应元素在原数组中的下标
  const parent = new Array(n).fill(-1); // 前驱下标链，用于还原真实 LIS

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    // lower_bound：寻找第一个 >= x 的位置（非递减则改为 > x）
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
    tailIdx[lo] = i;
    if (lo > 0) parent[i] = tailIdx[lo - 1];
  }

  // 从末位牌堆顶顺着 parent 倒推真实合法子序列
  const seq = [];
  for (let cur = tailIdx[tailIdx.length - 1]; cur !== -1; cur = parent[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: tails.length, tails, seq };
}

const demo = lisBinarySearch([10, 9, 2, 5, 3, 7, 101, 18]);
const trap = lisBinarySearch([2, 5, 3, 1]);
console.log("常规例 -> 长度:", demo.length, "真实序列:", demo.seq);
console.log("反例 [2,5,3,1] -> tails(非合法序):", trap.tails, "| 真实合法 LIS:", trap.seq);
console.log(
  demo.length === 4 && trap.length === 2 && trap.tails.join(",") === "1,3" && trap.seq.join(",") === "2,3"
    ? "✅ O(n log n) 二分 LIS 与真实序列还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface FastLisResult {
  length: number;
  tails: number[];
  seq: number[];
}

export function lisBinarySearch(nums: number[]): FastLisResult {
  const n = nums.length;
  if (n === 0) return { length: 0, tails: [], seq: [] };

  const tails: number[] = [];
  const tailIdx: number[] = [];
  const parent = new Array<number>(n).fill(-1);

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
    tailIdx[lo] = i;
    if (lo > 0) parent[i] = tailIdx[lo - 1];
  }

  const seq: number[] = [];
  for (let cur = tailIdx[tailIdx.length - 1]; cur !== -1; cur = parent[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: tails.length, tails, seq };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LisBinarySearch {
    public static List<Integer> solve(int[] nums) {
        int n = nums.length;
        if (n == 0) return Collections.emptyList();
        int[] tails = new int[n];
        int[] tailIdx = new int[n];
        int[] parent = new int[n];
        Arrays.fill(parent, -1);

        int len = 0;
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (tails[mid] < nums[i]) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = nums[i];
            tailIdx[lo] = i;
            if (lo > 0) parent[i] = tailIdx[lo - 1];
            if (lo == len) len++;
        }
        List<Integer> seq = new ArrayList<>();
        for (int cur = tailIdx[len - 1]; cur != -1; cur = parent[cur]) seq.add(nums[cur]);
        Collections.reverse(seq);
        return seq;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

std::vector<int> lisBinarySearch(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return {};
    std::vector<int> tails, tailIdx, parent(n, -1);

    for (int i = 0; i < n; ++i) {
        auto it = std::lower_bound(tails.begin(), tails.end(), nums[i]);
        int pos = static_cast<int>(it - tails.begin());
        if (it == tails.end()) {
            tails.push_back(nums[i]);
            tailIdx.push_back(i);
        } else {
            *it = nums[i];
            tailIdx[pos] = i;
        }
        if (pos > 0) parent[i] = tailIdx[pos - 1];
    }

    std::vector<int> seq;
    for (int cur = tailIdx.back(); cur != -1; cur = parent[cur]) {
        seq.push_back(nums[cur]);
    }
    std::reverse(seq.begin(), seq.end());
    return seq;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

import "sort"

func LisBinarySearch(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return nil
	}
	var tails, tailIdx []int
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	for i, x := range nums {
		pos := sort.SearchInts(tails, x)
		if pos == len(tails) {
			tails = append(tails, x)
			tailIdx = append(tailIdx, i)
		} else {
			tails[pos] = x
			tailIdx[pos] = i
		}
		if pos > 0 {
			parent[i] = tailIdx[pos-1]
		}
	}
	var seq []int
	for cur := tailIdx[len(tailIdx)-1]; cur != -1; cur = parent[cur] {
		seq = append(seq, nums[cur])
	}
	for l, r := 0, len(seq)-1; l < r; l, r = l+1, r-1 {
		seq[l], seq[r] = seq[r], seq[l]
	}
	return seq
}
```

</details>


点击「运行代码」亲自看看 `[2, 5, 3, 1]` 的输出对比，你就会彻底明白 Vue 3 源码里 `getSequence` 为什么要多维护一条前驱数组 `p` 来回溯真实下标了。

## 常见衍生变种与下一步学习路线

吃透 LIS 双解法后，大厂面试里常考的三道高含金量衍生题都能顺势拿下。

第一种是**俄罗斯套娃信封问题（LC 354）**。信封有宽 `w` 和高 `h` 两个维度，必须严格大于才能套进去。精妙技巧是把信封按**宽度升序、同宽度时按高度降序**排序，接着直接对高度数组跑 $O(n \log n)$ LIS！为什么要「同宽时按高度降序」？因为高度倒着排之后，相同宽度的信封绝不可能被同时选进严格递增序列里，巧妙堵死了同宽误套漏洞。

第二种是**最长递增子序列的个数（LC 673）**。在 $O(n^2)$ DP 基础上多加一条 `count[i]` 数组，当发现更长前驱时重置 `count[i] = count[j]`，当遇到同样长前驱时累加 `count[i] += count[j]`，收尾汇总所有达到全局最大长度位置的计数即可。

第三种是**最少删除元素使数组成山脉形（LC 1671）**。从左往右跑一遍 LIS 算出每个位置左侧最长上升长度，再从右往左跑一遍 LIS 算出右侧最长下降长度，枚举山顶合并即得答案。

学完 LIS 后，推荐沿着下面三步继续推进序列 DP 篇章。

第一步马上动手刷站内原题 [最长递增子序列](https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲自把 $O(n^2)$ 和 $O(n \log n)$ 两版代码各敲一遍跑通。

第二步顺着一维单序列迈向二维双序列对比，攻克 Git Diff 背后的核心算法 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三步巩固一下 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的左右边界模板，把 `lower_bound` 和 `upper_bound` 的细微区别练到肌肉记忆级别。

## 配套 LeetCode 真题

- [#300 最长递增子序列](https://leetcode.cn/problems/longest-increasing-subsequence/) (Medium)
- [#354 俄罗斯套娃信封问题](https://leetcode.cn/problems/russian-doll-envelopes/) (Hard)
- [#673 最长递增子序列的个数](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/) (Medium)
- [#646 最长数对链](https://leetcode.cn/problems/maximum-length-of-pair-chain/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 O(n log n) 解法里的 tails 数组永远是严格递增的？**

用反证法一秒可证。假如存在某个长度为 k + 1 的递增子序列结尾值 tails[k]，居然小于等于长度为 k 的最小结尾值 tails[k - 1]，那么把那条长度 k + 1 的序列删掉最末尾元素后，它前 k 个元素依然是合法递增子序列，而且它的第 k 个元素一定严格小于 tails[k] <= tails[k - 1]，这就和「tails[k - 1] 是所有长度为 k 的序列里最小结尾」矛盾！因此 tails 永远严格单调递增。

**Q: 既然 O(n log n) 这么快，面试时还有必要掌握 O(n²) 的经典 DP 版吗？**

非常有必要。第一，面试官经常期望你先清晰口述 O(n²) 状态定义，再顺理成章优化到 O(n log n) 展示完整思考过程；第二，碰到「统计 LIS 方案个数（LC 673）」「带权重的最大递增子序列和」或「带自定义约束条件的变种」时，O(n²) DP 只需加两三行代码就能秒解，而单纯的 tails 数组没法直接拓展。

**Q: 在 O(n log n) 解法里，如果面试官要求输出一条具体的最长递增子序列，时间复杂度还能保持 O(n log n) 吗？**

完全可以！只需额外开两条长度不超过 n 的数组，tailIdx[k] 记录第 k 个牌堆顶元素的原始下标，parent[i] 记录元素 i 放进第 pos 堆时它紧邻左堆顶的原始下标 tailIdx[pos - 1]。主循环依然是 O(n log n)，收尾从 tailIdx[tails.length - 1] 沿着 parent 链一路回溯只需 O(n)，总复杂度稳稳保持 O(n log n)。

**Q: 怎么用 LIS 算法把特定场景下的最长公共子序列（LCS）从 O(mn) 加速到 O(n log n)？**

如果序列 A 里的所有元素都互不相同（比如排列映射或 Vue Diff 里的唯一 key 列表），先用哈希表记下 A 中每个元素的位置 pos[val]。接着扫描序列 B，把每个在 A 里出现过的元素替换成它的位置 pos[val]，对这串位置数组求 LIS，结果就是 A 和 B 的最长公共子序列，总复杂度直接降为 O(n log n)。

**Q: 俄罗斯套娃信封（LC 354）里，如果宽度相等时不按高度降序排、按高度升序排会出什么错？**

比如有两个同宽信封 [3, 4] 和 [3, 5]。如果按高度升序排成 [3, 4], [3, 5]，对高度数组 [4, 5] 求 LIS 时程序会把 4 和 5 都选进来，误以为 [3, 4] 能套进 [3, 5]（实际宽度相等不能套！）。按高度降序排成 [3, 5], [3, 4] 后，高度数组是 [5, 4]，严格递增子序列最多只能从中挑走一个，完美杜绝同宽误选。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
