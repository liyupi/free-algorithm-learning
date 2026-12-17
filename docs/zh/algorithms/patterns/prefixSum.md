# 前缀和 (Prefix Sum)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

前缀和（Prefix Sum），O(n) 预处理累加数组，把任意区间求和从 O(n) 降为 O(1)，配合哈希表秒杀「和为 K 的子数组」。它的典型时间复杂度为 O(n) / O(1)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

## 记账本上的区间求和

鱼皮在记账本里写下了连续 5 天的日常开销 `[3, 1, 4, 2, 5]`。如果朋友只顺口问一次「第 `2` 天到第 `4` 天一共花了多少钱」，把 `1 + 4 + 2` 加一下毫不费力。

可要是系统在一秒内连续追问十万次不同起止区间的总花销，你每次都从左边界老老实实加到右边界，计算量瞬间飙到 $O(n \cdot q)$，直接超时。

聪明的账房先生绝不会每次重拨算盘，而是提前多记了一列**累计支出账本**（也就是**前缀和数组 `pre`**），每天旁边都写好「从第 1 天到今天为止一共花了多少」。建这列账本只需 $O(n)$ 算一遍，后面不管查多少次任意区间 `[L, R]` 的总和，全都能用一次 $O(1)$ 减法瞬间出结果！

## 为什么多留一个零号位

拿 `nums = [3, 1, 4, 2, 5]` 手动建出前缀和数组 `pre`，你一眼就会明白开头多留一个 `0` 有多省心。

| 位置 | `pre[0]` | `pre[1]` | `pre[2]` | `pre[3]` | `pre[4]` | `pre[5]` |
| --- | --- | --- | --- | --- | --- | --- |
| 含义 | 前 `0` 个数之和 | 前 `1` 个数之和 | 前 `2` 个数之和 | 前 `3` 个数之和 | 前 `4` 个数之和 | 前 `5` 个数之和 |
| 对应原数组 | （空） | `nums[0]=3` | `nums[1]=1` | `nums[2]=4` | `nums[3]=2` | `nums[4]=5` |
| `pre` 数值 | `0` | `3` | `4` | `8` | `10` | `15` |

把数组长度多留 `1` 位后，求任意闭区间 `[L, R]` 的总和都有一条完全统一的公式。

$$\text{sum}(L, R) = pre[R + 1] - pre[L]$$

现场验算两组查询。算下标 `1` 到 `3`（`[1, 4, 2]`）的和，套公式就是 `pre[4] - pre[1] = 10 - 3 = 7`；算从头开始 `0` 到 `2`（`[3, 1, 4]`）的和，套公式是 `pre[3] - pre[0] = 8 - 0 = 8`。

正是提前垫了 `pre[0] = 0` 这个零号占位符，就算 `L = 0` 公式也照样严密成立，省得写丑陋的 `if (L === 0)` 特判分支。

## 配合哈希表治负数求和

基础前缀和已经很顺手了，但真正让它成为大厂面试高频常客的，是它和哈希表的组合技（经典题 LeetCode 560「和为 K 的子数组」）。

还记得滑动窗口怕负数的软肋吗？数组一出现负数，滑动窗口因为失去单调性直接歇菜，可前缀和配哈希表压根不怕负数！

背后的推导只有一行小学移项。连续子数组 `nums[i..j]` 的和恰好等于 `k`，写成前缀和就是 `pre[j + 1] - pre[i] = k`，移个项瞬间变成下面这样。

$$pre[i] = pre[j + 1] - k$$

翻译成人话特别直白，从左往右遍历算出当前累计和 `sum` 时，只需要回头问哈希表一句，**「在我之前走过的位置里，前缀和正好等于 `sum - k` 的情况出现过几次？」**之前出现过几次，以当前位置结尾、总和恰好为 `k` 的合法子数组就有几个！

拿带负数的 `nums = [1, 2, 3, -1, 1]`、目标 `k = 3` 走一遍，初始在哈希表 `count` 里放好 `{ 0: 1 }`（代表遍历开始前空前缀和 `0` 已经出现过 `1` 次）。

| 步骤 | 当前元素 `x` | 最新累计和 `sum` | 查找历史 `sum - 3` 的次数 | 累计答案 `ans` | 更新后的哈希表 `count` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `1` | `1` | 查 `-2`，命中 `0` 次 | `0` | `{0:1, 1:1}` |
| 第 2 步 | `2` | `3` | 查 `0`，命中 `1` 次（子数组 `[1, 2]`） | `1` | `{0:1, 1:1, 3:1}` |
| 第 3 步 | `3` | `6` | 查 `3`，命中 `1` 次（子数组 `[3]`） | `2` | `{0:1, 1:1, 3:1, 6:1}` |
| 第 4 步 | `-1` | `5` | 查 `2`，命中 `0` 次 | `2` | `{0:1, 1:1, 3:1, 6:1, 5:1}` |
| 第 5 步 | `1` | `6` | 查 `3`，命中 `1` 次（子数组 `[3, -1, 1]`） | `3` | `{0:1, 1:1, 3:1, 6:2, 5:1}` |

短短 5 步一趟扫完，就算里面夹着负数 `-1`，照样一个不漏地找全了 `[1, 2]`、`[3]` 和 `[3, -1, 1]` 这 `3` 个答案，总耗时只要 $O(n)$。

## 两个新手必踩的坑

第一个坑是**忘写 `count.set(0, 1)` 初始化**。回看上面第 2 步，`sum` 刚加到 `3` 时 `sum - k = 0`，全靠表里提前垫了 `0: 1`，才统计到从下标 `0` 起步的 `[1, 2]`。漏掉这行，所有从数组开头就达标的子数组全都会失踪。

第二个坑是**先更新哈希表再查答案**。务必先查 `count.get(sum - k)` 累加进 `ans`，再把当前 `sum` 存进表里！要是顺序写反了，遇上 `k = 0` 时，`sum - 0` 刚好命中刚塞进去的 `sum` 自己，程序会把「自己减自己」构成的空子数组错误地算成答案。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def subarray_sum(nums: list[int], k: int) -> int:
    count = defaultdict(int, {0: 1})
    prefix = ans = 0
    for x in nums:
        prefix += x
        ans += count[prefix - k]
        count[prefix] += 1
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 560: 和为 K 的子数组个数（支持负数）
function subarraySum(nums, k) {
  const count = new Map([[0, 1]]);
  let sum = 0, ans = 0;
  for (const x of nums) {
    sum += x;
    ans += count.get(sum - k) || 0;
    count.set(sum, (count.get(sum) || 0) + 1);
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subarraySum(nums: number[], k: number): number {
  const count = new Map<number, number>([[0, 1]]);
  let sum = 0, ans = 0;
  for (const x of nums) {
    sum += x;
    ans += count.get(sum - k) ?? 0;
    count.set(sum, (count.get(sum) ?? 0) + 1);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrefixSum {
    public static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        count.put(0, 1);
        int sum = 0, ans = 0;
        for (int x : nums) {
            sum += x;
            ans += count.getOrDefault(sum - k, 0);
            count.merge(sum, 1, Integer::sum);
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <unordered_map>

int subarraySum(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> cnt{{0, 1}};
    int sum = 0, ans = 0;
    for (int x : nums) {
        sum += x;
        if (cnt.count(sum - k)) ans += cnt[sum - k];
        cnt[sum]++;
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SubarraySum(nums []int, k int) int {
	cnt := map[int]int{0: 1}
	sum, ans := 0, 0
	for _, x := range nums {
		sum += x
		ans += cnt[sum-k]
		cnt[sum]++
	}
	return ans
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* 1D Prefix Sum O(1) range query */
void buildPrefix(const int nums[], int n, int pre[]) {
    pre[0] = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
}
int rangeSum(const int pre[], int l, int r) { return pre[r + 1] - pre[l]; }
```

</details>

## 配套 LeetCode 真题

- [#560 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) (Medium)
- [#303 区域和检索 - 数组不可变](https://leetcode.cn/problems/range-sum-query-immutable/) (Easy)
- [#304 二维区域和检索 - 矩阵不可变](https://leetcode.cn/problems/range-sum-query-2d-immutable/) (Medium)

## 常见问题 (FAQ)

**Q: 构造前缀和数组时，为什么长度要设为 n + 1 并且让 pre[0] = 0？**

让 pre[i] 表示前 i 个元素之和、pre[0] = 0 代表空前缀后，所有区间 [L, R] 的查询都能统一写成 pre[R + 1] - pre[L]。这样就算查询从下标 0 开始（L = 0），也不用单独写 if (L === 0) return pre[R] 的边界特殊判断，代码更简洁且不易发生下标错位。

**Q: 做「和为 K 的子数组（LC 560）」时，为什么哈希表必须初始化为 {0: 1}，而且要先查再存？**

初始化 {0: 1} 代表数组开始之前前缀和 0 已经出现过 1 次，确保当某个前缀本身总和恰好等于 k（此时 sum - k == 0）时能被正确计入答案。必须先查询 count[sum - k] 再把当前 sum 存入哈希表，是为了防止当 k = 0 时把当前前缀和与自己相减得到的空子数组误算成合法答案。

**Q: 为什么数组里包含负数时，前缀和配合哈希表依然正确，而滑动窗口会失效？**

滑动窗口依赖「右扩总和变大、左缩总和变小」的单调性才能决定何时收缩左边界，负数会打破这一规律。而前缀和配合哈希表依靠的是严格的代数恒等式 pre[j+1] - pre[i] == k，只要之前存在等于 sum - k 的前缀和就必然对应一段合法子数组，无论元素是正、是负还是零，等式永远成立。

**Q: 如果数组里的元素会频繁被修改，前缀和还适用吗？该换什么数据结构？**

基础前缀和只适合「静态数组（不修改或极少修改）+ 频繁区间查询」，因为修改一个元素需要 O(n) 重新计算后续所有前缀和。如果题目是「批量区间加减 + 最后统一查询」，应使用前缀和的逆运算，也就是差分数组（Difference Array）；如果既有频繁单点修改又有频繁区间求和，应升级为树状数组（Fenwick Tree）或线段树（Segment Tree），将修改与查询都做到 O(log n)。

**Q: 二维前缀和（LC 304）怎么在 O(1) 时间内算出任意子矩阵的总和？为什么要把左上角加回来？**

令 pre[r][c] 表示从 (0,0) 到 (r-1,c-1) 整个大矩形的和。查询左上角 (r1, c1) 到右下角 (r2, c2) 的子矩阵时，先拿大矩形 pre[r2+1][c2+1]，减去上方多余矩形 pre[r1][c2+1] 和左侧多余矩形 pre[r2+1][c1]。由于左上角重叠区域 pre[r1][c1] 被减了两次，根据容斥原理最后必须把它加回来 1 次：pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]。

**Q: 除了普通加法，前缀思想还能推广到哪些运算上？**

只要运算具备可逆性（存在逆元）且满足结合律，都可以套用前缀技巧！面试里最常见的两个变体是「前缀异或和」（利用 a ^ a = 0 的自反性，O(1) 求任意区间异或值，如 LC 1310）和「同余前缀和」（把前缀和按 k 取模存入哈希表，若两处余数相同则中间子数组之和必被 k 整除，如 LC 974 和 LC 523）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
