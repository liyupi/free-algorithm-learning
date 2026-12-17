# #41 缺失的第一个正数 (First Missing Positive)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/first-missing-positive/](https://leetcode.cn/problems/first-missing-positive/)

缺失的第一个正数（LC 41）是原地索引哈希的巅峰考题。基于长度为 n 的数组答案必在 [1, n + 1] 内的抽屉原理，通过原地交换把每个有效正整数 x 放回下标 x - 1，以 O(n) 时间与 O(1) 额外空间定位首个缺口。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | array | `O(n)` | `O(1)` |

## 题目核心要求

给定一个未排序的整数数组（里面可能混杂着负数、零、重复数字以及特别大的正数），我们需要找出没有在这个数组中出现过的最小正整数（正整数从 1 开始计数），同时要求算法必须满足 O(n) 时间复杂度与 O(1) 额外空间复杂度。

如果不限制额外空间，我们可以把所有正整数塞进一个哈希集合，再从 `1` 开始依次往上查哪个数不在集合里，耗时 O(n) 但要花 O(n) 空间。如果不限制时间，可以先排序再查找，却要 O(n log n)。这道题之所以标为 Hard，正是因为它把时间和空间两个条件同时卡死在了 O(n) 和 O(1)。

突破口来自一个极为精辟的抽屉原理结论：设数组的长度为 `n`，那么缺失的最小正整数绝对不会超过 `n + 1`！为什么呢？因为数组一共只有 `n` 个坑位，最饱满的情况也不过是恰好把 `1, 2, ..., n` 这 `n` 个正整数一个不落地填满，此时缺失的是 `n + 1`；只要数组里混入了任何负数、0、重复数字，或者大于 `n` 的大数，就必然会挤占掉 `[1, n]` 里某个数字的坑位，那么答案一定落在 `1` 到 `n` 之间。

既然我们只关心 `1` 到 `n` 这 `n` 个数字是否出现过，而原数组本身恰好拥有下标 `0` 到 `n - 1` 这 `n` 个格子，我们就可以直接把「原数组自己改造成一张原地哈希表」！我们约定好一条座次规则：只要某个数字 `x` 落在 `[1, n]` 区间内，它就应该坐到下标 `x - 1` 的位置上去（即数字 `1` 坐下标 `0`，数字 `2` 坐下标 `1`，以此类推）。

具体执行时，我们从左到右遍历每个下标 `i`。只要当前位置上的数字 `nums[i]` 处于 `[1, n]` 之间，并且它应该去的目标座位 `nums[nums[i] - 1]` 上坐着的还不是它自己（也就是 `nums[nums[i] - 1] !== nums[i]`），我们就把 `nums[i]` 交换到它的目标座位上，然后继续在原地检查换回来的新数字，直到当前位置要么坐对了人、要么是一个不在 `[1, n]` 的无效数字、要么目标座位上已经坐了一个相同的重复值。为什么这个内层 `while` 循环不会破坏 O(n) 呢？因为每执行一次有效交换，都至少有一个正整数永久坐回了自己唯一的正确座位，总共最多只会发生 `n` 次交换！全部归位之后，我们再从头遍历一遍数组，遇到的第一个满足 `nums[i] !== i + 1` 的位置，答案就是 `i + 1`；如果全部座位都对上了号，就返回 `n + 1`。

编码时有两个极易踩雷的陷阱必须牢记。第一，内层 `while` 条件必须写 `nums[target] !== nums[i]` 而不能写成 `nums[i] !== i + 1`，否则一旦数组里有两个相同的数字（例如两个 `2`），程序就会把两个 `2` 无限来回对调导致死循环。第二，执行交换时一定要先把目标下标 `target = nums[i] - 1` 存进临时变量再交换 `nums[i]` 和 `nums[target]`，切忌在 Python 里直接写 `nums[i], nums[nums[i] - 1] = ...`，否则左侧先改写 `nums[i]` 会瞬间污染后面的下标计算。

## 手算推演示例

我们拿数组 `[3, -1, 4, 1]` 来跟踪原地归位。数组长度 `n = 4`，合法正数范围是 `[1, 4]`。

来到 `i = 0` 时，`nums[0]` 是 `3`，它应该坐到下标 `2`（目前坐着 `4`）。交换下标 `0` 和 `2` 后数组变为 `[4, -1, 3, 1]`。继续检查下标 `0`，此时坐着 `4`，它应该坐到下标 `3`（目前坐着 `1`）。交换下标 `0` 和 `3` 后数组变为 `[1, -1, 3, 4]`。再看下标 `0`，此时 `1` 已经坐到了自己对应的下标 `0`，满足 `nums[0] === 1`，于是 `i = 0` 的调整彻底结束。

接着查看 `i = 1` 的 `-1`，不在 `[1, 4]` 范围内，跳过；查看 `i = 2` 的 `3`，已在正确座位下标 `2`，跳过；查看 `i = 3` 的 `4`，已在正确座位下标 `3`，跳过。最后执行第二遍检查：`i = 0` 是 `1`（正确），`i = 1` 是 `-1`（不等于 `1 + 1 = 2`），立刻返回缺失的最小正整数 `2`。

**复杂度分析**: `O(n)` / `O(1)` — 虽然代码中外层 for 套了内层 while，但每次交换都会让至少一个原本不在正确座位上的数字归位，且已经归位的数字绝不会被换走，因此整个执行过程中内层交换总数不超过 n，加上最后的单次遍历，总时间复杂度为严格的 O(n)。算法完全在原数组内交换，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def first_missing_positive(nums: List[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n:
            target = nums[i] - 1
            if nums[target] == nums[i]:
                break
            nums[i], nums[target] = nums[target], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n) {
      const target = nums[i] - 1;
      if (nums[target] === nums[i]) break;
      const temp = nums[i];
      nums[i] = nums[target];
      nums[target] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }
  return n + 1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function firstMissingPositive(nums: number[]): number {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n) {
      const target = nums[i] - 1;
      if (nums[target] === nums[i]) break;
      const temp = nums[i];
      nums[i] = nums[target];
      nums[target] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }
  return n + 1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n) {
                int target = nums[i] - 1;
                if (nums[target] == nums[i]) break;
                int temp = nums[i];
                nums[i] = nums[target];
                nums[target] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return n + 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n) {
                int target = nums[i] - 1;
                if (nums[target] == nums[i]) break;
                swap(nums[i], nums[target]);
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return n + 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func firstMissingPositive(nums []int) int {
	n := len(nums)
	for i := 0; i < n; i++ {
		for nums[i] >= 1 && nums[i] <= n {
			target := nums[i] - 1
			if nums[target] == nums[i] {
				break
			}
			nums[i], nums[target] = nums[target], nums[i]
		}
	}
	for i := 0; i < n; i++ {
		if nums[i] != i+1 {
			return i + 1
		}
	}
	return n + 1
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么把内层循环条件写成 `nums[i] !== i + 1` 可能会触发死循环？**

假设数组是 `[2, 2]`，当 `i = 0` 时 `nums[0] = 2` 不等于 `1`，它的目标位置是下标 `1`，可是下标 `1` 上坐着的也是 `2`！如果不检查 `nums[target] === nums[i]` 就盲目交换，程序就会永无止境地把两个 `2` 来回互换。检查目标位置是否已经等于当前值，才能在遇到重复正数时立刻跳出。

**Q: 还有一种「负号打标法」也能 O(1) 空间解这道题，两种做法怎么选？**

负号打标法需要先遍历一遍把所有负数和零都清洗成 `n + 1`，再把出现过的正数对应下标取绝对值后打上负号，最后找第一个正数位置。相比之下，原地交换归位法只需要两遍遍历，不需要反复取绝对值，也完全不用担心整型最小值 `-2^31` 取绝对值溢出，在面试中更直观稳健。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
