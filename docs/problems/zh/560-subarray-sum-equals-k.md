# #560 和为 K 的子数组 (Subarray Sum Equals K)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/subarray-sum-equals-k/](https://leetcode.cn/problems/subarray-sum-equals-k/)

和为 K 的子数组（LC 560）是前缀和加哈希表计数的经典模板。面对负数让滑动窗口失效的问题，借 prefix[i] - prefix[j] = k 统计历史频次，时空均 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | substring | `O(n)` | `O(n)` |

## 题目核心要求

给你一个可能混着正数、零和负数的整数数组，以及一个目标整数 k，要求数清楚数组里总共有多少个非空连续子数组，里面所有元素加起来的总和正好等于 k。

## 遇负数滑动窗口失灵

很多刚刷完滑动窗口的同学，一看见「连续子数组求和」就会手痒想拉两个指针搞滑动窗口。

可惜只要数组里允许出现负数或者 `0`，滑动窗口立马罢工。因为窗口往右多吃一个负数，区间和反而变小了；左边吐出一个负数，区间和反而变大了，你根本没法靠当前和跟 `k` 谁大谁小来决定挪动哪边指针。

退回两层循环枚举所有起点和终点倒是肯定对，可 $O(n^2)$ 的速度碰上大数组照样卡死。

## 余额本秒变两数之和

咱们换个平时记账的思路。假设鱼皮在翻「鱼厂」一个月的每日收支流水（进账是正数，支出是负数），想知道一共有多少段「连续几天」的净收支恰好等于 `k` 元。

如果在流水旁边多加一列「截至今天的累计总余额」，也就是算法里的**前缀和 `prefix[i]`**，那第 `j + 1` 天到第 `i` 天这几天的净收支怎么算？直接拿「第 `i` 天的余额减去第 `j` 天的余额」不就完了嘛，写成式子就是 `prefix[i] - prefix[j] = k`！

把要找的历史项移到等号一边，瞬间变成 `prefix[j] = prefix[i] - k`。

**眼熟吗？这不就是换了件马甲的「两数之和」嘛！**

咱们从左往右一边累加当前前缀和 `prefix`，一边拿张哈希表记下「每种前缀和在之前总共出现过几次」。每走到一个新位置，就去哈希表查 `prefix - k` 之前露过几次面。

它出现过几次，就代表前面有几个合法起点能跟当前位置配出和为 `k` 的连续子数组，咱们直接把那个次数加进总答案，再把当前 `prefix` 的出现次数加 1。

## 决定成败的两个细节

代码一共就十来行，有两个细节漏掉哪一个都会直接报错。

第 1 个细节，循环开始前一定要提前在哈希表里塞一条 `{0: 1}`，意思是「还没开始加元素时的空前缀和为 `0`，已经出现过 1 次」。万一从下标 `0` 开始的一段前缀子数组本身总和就已经等于 `k`，查 `prefix - k = 0` 时全靠这条预设记录把它捞进答案。

第 2 个细节，每一轮必须坚持「先查 `prefix - k`，再存当前 `prefix`」。如果手滑写反了，一旦题目给的 `k` 恰好是 `0`，程序就会把自己当成前面出现过的前缀和，凭空多算出一堆空的子数组。

## 手算推演示例

咱们拿带负数的数组 `[2, -1, 3, -2, 2]` 和目标 `k = 2` 走一遍账本。开局先把 `{0: 1}` 放进哈希表，当前前缀和 `prefix = 0`，命中总数 `count = 0`。

读到下标 `0` 的 `2`，`prefix` 变成 `2`。查 `2 - 2 = 0` 命中 `1` 次，`count` 升到 `1`（对应 `[2]`），哈希表记入 `2 -> 1`。

读到下标 `1` 的 `-1`，`prefix` 降到 `1`，查 `1 - 2 = -1` 没命中，哈希表记入 `1 -> 1`。读到下标 `2` 的 `3`，`prefix` 涨到 `4`，查 `4 - 2 = 2` 命中 `1` 次，`count` 升到 `2`（对应 `[-1, 3]`），哈希表记入 `4 -> 1`。

接着读到下标 `3` 的 `-2`，`prefix` 回到 `2`，查 `2 - 2 = 0` 命中 `1` 次，`count` 升到 `3`（对应 `[2, -1, 3, -2]`），哈希表里 `2` 的次数涨到 `2`。

最后读到下标 `4` 的 `2`，`prefix` 再次来到 `4`，查 `4 - 2 = 2` 一口气命中 `2` 次！`count` 直接跳到 `5`（同时贡献了 `[-1, 3, -2, 2]` 和末尾单独的 `[2]`）。全部扫完，精确返回 `5`。

**复杂度分析**: `O(n)` / `O(n)` — 整个数组只从头到尾遍历 1 遍，每个位置上执行常数次加法和哈希表查改，因此总时间复杂度为 O(n)。最坏情况下每个位置算出来的前缀和全都不重样，哈希表最多存下 n + 1 个键值对，额外空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
from typing import List

def subarray_sum(nums: List[int], k: int) -> int:
    prefix_count = defaultdict(int)
    prefix_count[0] = 1
    prefix = 0
    count = 0
    for num in nums:
        prefix += num
        count += prefix_count[prefix - k]
        prefix_count[prefix] += 1
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subarraySum(nums, k) {
  const prefixCount = new Map();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) || 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) ?? 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            count += prefixCount.getOrDefault(prefix - k, 0);
            prefixCount.put(prefix, prefixCount.getOrDefault(prefix, 0) + 1);
        }
        return count;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> prefixCount;
        prefixCount[0] = 1;
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            auto it = prefixCount.find(prefix - k);
            if (it != prefixCount.end()) {
                count += it->second;
            }
            prefixCount[prefix]++;
        }
        return count;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func subarraySum(nums []int, k int) int {
	prefixCount := map[int]int{0: 1}
	prefix := 0
	count := 0
	for _, num := range nums {
		prefix += num
		if hit, ok := prefixCount[prefix-k]; ok {
			count += hit
		}
		prefixCount[prefix]++
	}
	return count
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么开局必须在哈希表里提前塞进 `{0: 1}`？漏写这行会丢掉哪些答案？**

如果忘了 `{0: 1}`，所有「直接从下标 `0` 起步、总和正好等于 `k`」的前缀子数组都会全军覆没。因为它们前面压根没有其他元素，对应的左边界就是虚拟的空前缀（和为 `0`），提前放入 `{0: 1}` 才能让 `prefix - k = 0` 顺利命中。

**Q: 要是面试官把题目改成「数组里全是正整数」，还需要开哈希表吗？**

如果全都是正整数，窗口往右拉长时区间和一定越来越大，左边缩小时一定越来越小，单调性就回来了。这时候可以直接改用滑动窗口，把额外空间从 O(n) 狠狠压到 O(1)；但只要允许出现负数或者 0，前缀和加哈希表依然是最稳妥的通解。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
