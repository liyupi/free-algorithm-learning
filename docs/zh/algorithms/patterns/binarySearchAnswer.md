# 二分答案模板 (Binary Search on Answer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分答案模板（Binary Search on Answer）是不局限于有序数组查找，直接对答案的值域二分并写 check() 判定，专治「最大值最小化」问题。时间复杂度为 O(n log U)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n log U)` | `O(1)` | `O(n log U)` |

## 一句话听懂「二分答案」

很多同学以为二分查找只能用在「有序数组找一个数」上，其实大厂面试最爱考的是**对答案的值域做二分**！

只要题目出现「**最小化最大值**」或「**最大化最小值**」（比如：珂珂每小时最少吃几根香蕉才能在 `H` 小时内吃完？），直接套 3 步公式：

1. **确定答案范围 `[lo, hi]`**：比如吃香蕉速度最慢 `1`，最快 `max(piles)`。
2. **写一个 `canFinish(mid)` 判定函数**：如果速度是 `mid`，能不能在 `H` 小时内吃完？通常一次 $O(n)$ 贪心扫描就能算出来。
3. **利用单调性二分收缩**：如果 `mid` 速度能吃完，说明更快的也肯定能吃完，于是收缩右边界 `hi = mid` 尝试找更小答案；吃不完则 `lo = mid + 1`。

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

**Q: 二分答案模板 的时间和空间复杂度分别是多少？**

二分答案模板 的核心时间复杂度为 O(n log U)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 二分答案模板？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二分答案模板？**

不局限于有序数组查找，直接对答案的值域二分并写 check() 判定，专治「最大值最小化」问题。 遇到 二分答案模板、Binary Search on Answer、binarySearchAnswer 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二分答案模板 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
