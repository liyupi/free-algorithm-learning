# 二分答案模板 (Binary Search on Answer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分答案模板（Binary Search on Answer）是不局限于有序数组查找，直接对答案的值域二分并写 check() 判定，专治「最大值最小化」问题。时间复杂度为 O(n log U)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n log U)` | `O(1)` | `O(n log U)` |

## 从采购一台咖啡机讲起

想象你经营着一家精品咖啡馆，音乐节当天提前接到了 `4` 批团队订单，每批杯数分别是 `[3, 6, 7, 11]`。主办方要求你在 `8` 小时内全部交付，并且每小时只能集中制作同一批订单（哪怕这一批只剩 `1` 杯，做完后这小时剩下的时间也不会切换到下一批）。现在你要采购一台商用咖啡机，每小时出杯速度越快的机器价格越贵，你想知道：**这台咖啡机每小时最少能做几杯，才刚好能在 `8` 小时内做完所有订单？**（这正是经典的 LeetCode 875「爱吃香蕉的珂珂」的等价场景！）

很多初学者一看到这类「求最小速度」「求最小船运载重」的题，第一反应就是埋头推数学公式，或者用最朴素的暴力试探：把速度从 `1` 杯/小时开始挨个往上试，试试 `1` 够不够、`2` 够不够、`3` 够不够，直到撞见第一个够用的速度为止。思路虽然直观，可一旦某批订单高达 $10^9$ 杯，从 `1` 一个个试过去需要 $O(n \cdot M)$ 的时间，程序立刻就会超时。

## 核心顿悟：把「求最优解」反转成「验证行不行」

二分答案（Binary Search on Answer）最迷人的地方，在于它把一道难算的最优化题，降维成了一道极简单的判断题。

你不需要正面硬算「刚好够用的最低速度到底是多少」，只需要反过来问自己：**假如我花钱买了一台每小时能做 `mid` 杯的咖啡机，它能不能在 `8` 小时内把 `[3, 6, 7, 11]` 全部做完？** 回答这个「行不行」的问题太容易了：对每一批订单 `p`，需要花费的小时数就是向上取整 $\lceil p / \text{mid} \rceil$，把所有批次的小时数加起来，看看总耗时是否不超过 `8` 就完事了，一趟 $O(n)$ 遍历就能给出「行（`true`）」或「不行（`false`）」。

接下来最关键的洞察出现了：机器速度越快，总耗时肯定越短！如果每小时 `4` 杯已经足够按时完工，那么 `5` 杯、`6` 杯一直到 `11` 杯肯定全都能完工；反过来，如果每小时 `3` 杯都做不完，那么 `2` 杯和 `1` 杯也绝对做不完。所有候选速度从 `1` 到 `11` 排成了一排整齐的布尔值：`[false, false, false, true, true, true, ...]`！我们想找的「最低够用速度」，恰好就是这条单调序列里**第一个变成 `true` 的分界点**。直接在答案的值域 `[lo, hi]` 上跑二分查找，总时间复杂度立刻从 $O(n \cdot M)$ 断崖式下降到了 $O(n \log M)$！

## 慢动作手算 `[3, 6, 7, 11]`（限 `8` 小时）的二分过程

先敲定答案范围：最慢肯定不能低于 `1` 杯/小时（`lo = 1`），最快也不会超过最大那批订单的 `11` 杯/小时（因为每小时最多只做一批，再快也省不下时间，所以 `hi = 11`）。我们看每一轮如何把候选速度砍半：

| 轮次 | 当前范围 `[lo, hi]` | 试探中点 `mid` | 4 批耗时之和 $\sum \lceil p / \text{mid} \rceil$ | 是否 $\le 8$ 小时 | 区间如何更新 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `[1, 11]` | `6` | `1 + 1 + 2 + 2 = 6` | 达标（`true`） | `6` 可能是答案，尝试压更低：`hi = 6` |
| 第 2 轮 | `[1, 6]` | `3` | `1 + 2 + 3 + 4 = 10` | 超时（`false`） | `3` 及更慢全淘汰：`lo = 4` |
| 第 3 轮 | `[4, 6]` | `5` | `1 + 2 + 2 + 3 = 8` | 达标（`true`） | `5` 可行，继续试更低：`hi = 5` |
| 第 4 轮 | `[4, 5]` | `4` | `1 + 2 + 2 + 3 = 8` | 达标（`true`） | `4` 可行，继续收缩：`hi = 4` |

第 4 轮结束后 `lo` 与 `hi` 在 `4` 处汇合，循环退出，我们仅仅用了 4 次线性验证就精准拿到了最优最低产能 `4` 杯/小时。

## 实战中最容易翻车的三个细节

做二分答案题时，只要稳稳盯住下面三个细节，几乎可以一口气横扫「最小化最大值」和「最大化最小值」全系列题目。

第一个细节是**初始上下界 `lo` 和 `hi` 一定要贴合题意**。刚才做咖啡时单批可以跨小时分批做，所以 `lo = 1`；但换成「在 D 天内运送包裹（LeetCode 1011）」或「分割数组的最大值（LeetCode 410）」时，单个包裹绝对不能劈成两半装船，因此船的最小运载量 `lo` 必须初始化为 `max(weights)` 而不是 `1`，最大运载量 `hi` 则初始化为所有包裹的总重量 `sum(weights)`。上下界一旦设小了，判定函数很容易算出错误结果甚至触发除以零异常。

第二个细节是**区分「最小化最大值」与「最大化最小值」的中点取整**。上面这道题属于求最小可行值（找第一个 `true`），满足条件时执行 `hi = mid`，不满足时执行 `lo = mid + 1`，中点向下取整 `lo + ((hi - lo) >> 1)` 即可。但如果题目反过来让你**最大化最小值**（例如在数轴上安排牛棚或磁力球，让任意两球之间的最小距离尽量大，LeetCode 1552），此时候选答案排成 `[true, true, ..., true, false, false]`，你要找的是**最后一个 `true`**：满足条件时要保留 `mid` 并往大处试探，写成 `lo = mid`，不满足时写成 `hi = mid - 1`。一旦代码里出现了 `lo = mid`，中点就**必须向上取整写成 `lo + ((hi - lo + 1) >> 1)`**，否则当 `lo` 与 `hi` 只差 `1` 时，向下取整会让 `mid` 永远等于 `lo`，程序当场死循环！

第三个细节是**整数向上取整与防溢出**。在 Java、C++、Go 等语言里，计算正整数 `p` 除以 `mid` 向上取整时，尽量写成 `(p + mid - 1) / mid` 而不是浮点运算 `Math.ceil(p / mid)`，同时用 64 位整数（`long` / `long long`）累加总耗时，防止极端数据累加超过 32 位上限。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 875: 爱吃香蕉的珂珂 — 最小化每小时吃香蕉速度
function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  const canFinish = (speed) => {
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / speed);
    return hours <= h;
  };
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEatingSpeed(piles: number[], h: number): number {
  let lo = 1, hi = Math.max(...piles);
  const canFinish = (speed: number) =>
    piles.reduce((acc, p) => acc + Math.ceil(p / speed), 0) <= h;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchAnswer {
    public static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);
        while (lo < hi) {
            int mid = lo + ((hi - lo) >>> 1);
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

int minEatingSpeed(const std::vector<int>& piles, int h) {
    int lo = 1, hi = *std::max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + ((hi - lo) >> 1);
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MinEatingSpeed(piles []int, h int) int {
	lo, hi := 1, 0
	for _, p := range piles {
		if p > hi { hi = p }
	}
	for lo < hi {
		mid := lo + (hi-lo)/2
		hours := 0
		for _, p := range piles {
			hours += (p + mid - 1) / mid
		}
		if hours <= h {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int minEatingSpeed(const int piles[], int n, int h) {
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) if (piles[i] > hi) hi = piles[i];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int i = 0; i < n; i++) hours += (piles[i] + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

## 配套 LeetCode 真题

- [#875 爱吃香蕉的珂珂](https://leetcode.cn/problems/koko-eating-bananas/) (Medium)
- [#1011 在 D 天内送达包裹的能力](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/) (Medium)
- [#410 分割数组的最大值](https://leetcode.cn/problems/split-array-largest-sum/) (Hard)

## 常见问题 (FAQ)

**Q: 刷题和面试时，看到哪些信号应该立刻联想到「二分答案」？**

核心暗号有两个：第一，题干出现「最小化最大值」（如分配任务让最忙的人耗时最少）或「最大化最小值」（如安放物体让最近两者的间距尽量大），或者求满足某个限制条件的「最小速度 / 最小容量 / 最少天数」；第二，答案落在可估算的数值范围内，且给定任意候选值 x，你能在 O(n) 或 O(n log n) 内写一个具有单调性的判定函数 check(x)。

**Q: 二分答案的时间复杂度怎么算？为什么数据范围到 10⁹ 也能毫秒级跑完？**

设单次判定函数耗时为 O(n)，答案值域宽度为 M = hi - lo + 1，则总时间复杂度为 O(n log M)。因为对数增长极慢，哪怕 M 高达 10⁹，log₂(10⁹) 也仅仅约为 30 次，相当于只多遍历了数组 30 遍，相比 O(n · M) 的暴力枚举快了数千万倍。

**Q: 二分答案的上下界 lo 和 hi 应该怎么确定才不会出错？**

lo 设为题目物理规则允许的绝对最小值，hi 设为一定能满足条件的保守最大值。例如吃香蕉（LC 875）单堆可跨小时吃，lo = 1、hi = max(piles)；运送包裹（LC 1011）单个包裹不可拆分，所以 lo = max(weights)、hi = sum(weights)。不确定精确紧界时，宁可把 hi 稍微放宽一点（多 1 次二分几乎零成本），也千万不要把合法答案漏在区间外面。

**Q: 「最小化最大值」和「最大化最小值」的代码模板到底差在哪里？**

「最小化最大值」找的是单调序列 [false, ..., true] 里第一个 true：mid 向下取整 lo + ((hi - lo) >> 1)，可行时缩右边界 hi = mid，不可行时 lo = mid + 1。「最大化最小值」找的是 [true, ..., false] 里最后一个 true：可行时要保留 mid 并往大找，写成 lo = mid，不可行时 hi = mid - 1；并且中点必须向上取整写成 lo + ((hi - lo + 1) >> 1)，否则两数相邻时会出现死循环。

**Q: 为什么在判定函数里推荐写 (p + mid - 1) / mid 而不是浮点数的 Math.ceil(p / mid)？**

对于正整数 p 和 mid，(p + mid - 1) / mid 在整数除法下严格等价于向上取整，不仅避免了整数转浮点再转回整数的额外开销，更重要的是在 64 位大整数场景下（超过 IEEE 754 双精度 2⁵³ 精确表示范围），浮点除法会产生舍入误差导致答案差 1，而纯整数运算永远精确无误。

**Q: 如果题目要求的是小数答案（比如切绳子求最大长度，保留两位小数），还能用二分答案吗？**

完全可以，这就是实数二分答案。区间收缩时不再加减 1，而是直接写成 hi = mid 或 lo = mid。为了彻底避免浮点精度误差引发死循环，工程与竞赛中通常不用 while (hi - lo > 1e-6)，而是直接固定迭代 60 到 100 次（for (let iter = 0; iter < 100; iter++)），因为 2⁻¹⁰⁰ 已经远超双精度浮点数的精度极限，既安全又精准。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
