# 前缀和 (Prefix Sum)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

前缀和（Prefix Sum）是O(n) 预处理累加数组，把任意区间求和从 O(n) 降为 O(1)，配合哈希表秒杀「和为 K 的子数组」。时间复杂度为 O(n) / O(1)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

## 一句话听懂前缀和

如果有人连续问你 10 万次：「数组第 `L` 个到第 `R` 个元素的总和是多少？」每次都从 `L` 加到 `R` 会直接超时。

提前花 $O(n)$ 建一张「累计账本」`pre[i]`（表示前 `i` 个数的总和），之后每次查询只需要做一次减法：

$$\text{sum}(L, R) = pre[R + 1] - pre[L]$$

查询耗时从 $O(n)$ 瞬间降到 $O(1)$！

## 面试王牌升级：前缀和 + 哈希表（LC 560）

遇到带负数的数组，问「有多少个连续子数组的和等于 `k`」？滑动窗口会翻车，但前缀和 + 哈希表一招制胜：

子数组 `[i..j]` 和为 `k`，等价于 `pre[j+1] - pre[i] == k`，也就是 `pre[i] == pre[j+1] - k`。边遍历边用哈希表统计每个前缀和出现过几次，瞬间 $O(n)$ 出答案！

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

**Q: 前缀和 的时间和空间复杂度分别是多少？**

前缀和 的核心时间复杂度为 O(n) / O(1)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 前缀和？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 前缀和？**

O(n) 预处理累加数组，把任意区间求和从 O(n) 降为 O(1)，配合哈希表秒杀「和为 K 的子数组」。 遇到 前缀和、Prefix Sum、prefixSum 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 前缀和 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
