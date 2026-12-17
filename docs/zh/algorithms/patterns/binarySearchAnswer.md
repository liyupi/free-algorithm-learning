# 二分答案模板 (Binary Search on Answer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分答案模板（Binary Search on Answer），不局限于有序数组查找，直接对答案的值域二分并写 check() 判定，专治「最大值最小化」问题。它的典型时间复杂度为 O(n log U)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n log U)` | `O(1)` | `O(n log U)` |

## 咖啡馆买机器的纠结

鱼皮帮朋友的精品咖啡馆算一笔账。音乐节当天店里提前接了 `4` 批团队单，杯数分别是 `[3, 6, 7, 11]`，主办方要求 `8` 小时内全交完，而且每小时只能专心做同一批单子（哪怕这一批只剩 `1` 杯，做完后剩下的零头时间也不会切去下一批）。

出杯速度越快的商用咖啡机越贵，老板想知道，**机器每小时最少能做几杯，才刚好能在 `8` 小时内赶完所有单子？**这正是经典题 LeetCode 875「爱吃香蕉的珂珂」的翻版。

很多同学一看见「求最小速度」「求最小船运载重」，第一反应要么埋头推公式，要么从 `1` 杯/小时开始挨个往上试，直到撞见第一个够用的速度。一旦某批单子大到 $10^9$，一个个试耗时 $O(n \cdot M)$，程序当场超时。

## 把求最优变成判行不行

二分答案（Binary Search on Answer）最妙的地方，就是把一道难算的最优化题，降维成一道极简单的判断题。

你不用正面硬算「刚好够用的最低速度是多少」，只要反过来问自己一句，**如果买一台每小时能做 `mid` 杯的机器，能不能在 `8` 小时内干完 `[3, 6, 7, 11]`？**

回答「行不行」太容易了！对每一批订单 `p`，耗时就是向上取整 $\lceil p / \text{mid} \rceil$，把所有批次的小时数加起来看看超没超过 `8` 就完事，一趟 $O(n)$ 扫完就能给出 `true` 或 `false`。

更关键的规律藏在单调性里。机器越快，耗时肯定越短！如果每小时 `4` 杯能按时交货，`5` 杯、`6` 杯一直到 `11` 杯肯定全能交货；反过来 `3` 杯干不完，`2` 杯和 `1` 杯也绝对干不完。

**所有候选速度排成了一排整齐的布尔值 `[false, false, false, true, true, ...]`，我们要找的最低够用速度，恰好就是第一个变成 `true` 的分界点！**直接在值域 `[lo, hi]` 上跑二分，总耗时从 $O(n \cdot M)$ 断崖降到 $O(n \log M)$。

## 一步步手算二分过程

先定上下界。最慢不能低于 `1` 杯/小时（`lo = 1`），最快没必要超过最大那批订单的 `11` 杯/小时（每小时最多只做一批，再快也省不下时间，所以 `hi = 11`）。看看每轮怎么砍半。

| 轮次 | 当前范围 `[lo, hi]` | 试探中点 `mid` | 4 批耗时之和 $\sum \lceil p / \text{mid} \rceil$ | 是否 $\le 8$ 小时 | 区间如何更新 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `[1, 11]` | `6` | `1 + 1 + 2 + 2 = 6` | 达标（`true`） | `6` 可能是答案，尝试压更低：`hi = 6` |
| 第 2 轮 | `[1, 6]` | `3` | `1 + 2 + 3 + 4 = 10` | 超时（`false`） | `3` 及更慢全淘汰：`lo = 4` |
| 第 3 轮 | `[4, 6]` | `5` | `1 + 2 + 2 + 3 = 8` | 达标（`true`） | `5` 可行，继续试更低：`hi = 5` |
| 第 4 轮 | `[4, 5]` | `4` | `1 + 2 + 2 + 3 = 8` | 达标（`true`） | `4` 可行，继续收缩：`hi = 4` |

第 4 轮结束后 `lo` 和 `hi` 在 `4` 处碰头，循环退出。仅仅做了 4 次线性检查，就精准锁定最低产能 `4` 杯/小时。

## 容易翻车的三个细节

做二分答案题时，只要盯住下面三个细节，「最小化最大值」和「最大化最小值」全系列题基本都能稳过。

第一个细节是**上下界 `lo` 和 `hi` 要贴合题意**。做咖啡时单批可以跨小时分批做，所以 `lo = 1`；可换成「在 D 天内运送包裹（LeetCode 1011）」或「分割数组的最大值（LeetCode 410）」，单个包裹绝不能劈成两半装船，船的最小载重 `lo` 必须设成 `max(weights)`，最大载重 `hi` 设成总重量 `sum(weights)`。

第二个细节是**分清「最小化最大值」和「最大化最小值」的取整方向**。上面这道题找第一个 `true`，达标时写 `hi = mid`、不达标写 `lo = mid + 1`，中点向下取整 `lo + ((hi - lo) >> 1)` 就行。

但如果题目反过来让你**最大化最小值**（比如 LeetCode 1552「两球之间的磁力」，让最近两球间距尽量大），候选答案排成 `[true, true, ..., false, false]`，你要找**最后一个 `true`**。达标时得保留 `mid` 往大试探，写成 `lo = mid`，不达标写 `hi = mid - 1`。一旦出现 `lo = mid`，中点**必须向上取整写成 `lo + ((hi - lo + 1) >> 1)`**，不然 `lo` 和 `hi` 只差 `1` 时 `mid` 永远等于 `lo`，程序当场死循环！

第三个细节是**整数向上取整和防溢出**。在 Java、C++、Go 里算正整数 `p` 除以 `mid` 向上取整，直接用纯整数公式 `(p + mid - 1) / mid` 远离浮点误差，同时用 64 位整数（`long` / `long long`）累加总耗时，防止极端数据爆 32 位上限。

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
