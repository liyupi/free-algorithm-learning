# #41 缺失的第一个正数 (First Missing Positive)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/first-missing-positive/](https://leetcode.cn/problems/first-missing-positive/)

缺失的第一个正数（LC 41）是原地哈希 Hard 难题。靠抽屉原理锁死答案在 [1, n + 1]，原地交换让有效正数 x 坐回下标 x - 1，以 O(n) 时间与 O(1) 空间找出缺口。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | array | `O(n)` | `O(1)` |

## 题目核心要求

给你一个顺序杂乱的整数数组（里面可能混着负数、零、重复数字以及特别大的正数），要求找出没有出现在这个数组里的最小正整数（正整数从 1 起算），并且同时卡死时间复杂度 O(n) 和额外空间复杂度 O(1)。

## 为什么是 Hard 难题

如果不限制内存，咱们把所有正整数往哈希集合里一倒，再从 `1` 开始往上数哪个数不在集合里，耗时 $O(n)$ 轻松搞定，可要花掉 $O(n)$ 空间。如果不限制时间，先排序再扫一遍也行，可耗时又冲到了 $O(n \log n)$。

这道题让人抓耳挠腮的地方，就在于它把时间卡死在 $O(n)$、同时又把额外空间卡死在 $O(1)$，两头都不给留退路。

## 抽屉原理与原数组工位表

突破口藏在一条特别直白的抽屉原理里。设数组一共有 `n` 个格子，那么缺失的最小正整数绝对不可能超过 `n + 1`！

鱼皮给你打个比方就秒懂了。假设「面试鸭」新入职了 `n` 位同学，工号从 `1` 排到 `n`，办公室正好摆着 `n` 张带编号的工位（下标 `0` 对应 `1` 号工位，下标 `1` 对应 `2` 号工位，依次往后排）。

最满的情况下，无非是 `1` 到 `n` 号全员到齐一个不落，这时缺席的最小工号是 `n + 1`。只要工位里混进了负数、0、重复工号或者大于 `n` 的访客，就铁定挤掉了 `1` 到 `n` 里某个同学的座位，缺席的最小工号一定落在 `[1, n]` 之间！

**既然咱们只关心 `1` 到 `n` 这 `n` 个正数到齐了没有，干脆直接拿原数组自己当原地哈希表，让每个持有效工号的同学坐回自己的专属工位！**

## 找座位交换为何仍是 O(n)

咱们从左到右逐个巡检下标 `i`。只要发现当前座位上的数字 `nums[i]` 落在 `[1, n]` 区间内，而且它本该去的目标工位 `target = nums[i] - 1` 上坐着的还不是它本人（也就是 `nums[target] !== nums[i]`），咱们就立刻帮它和目标工位的人换个座！

换完之后先别急着走，继续原地盯着换回来的新同学，重复送人归位，直到当前座位要么坐对了人、要么坐着一个不在 `[1, n]` 的访客、要么目标工位上已经坐了个一模一样的重复工号。

很多零基础小伙伴看到 `for` 套 `while` 会心里发怵，担心变成 $O(n^2)$。其实完全多虑了，每执行 1 次交换，就至少有 1 位同学**永久坐回了自己唯一的专属工位**再也不会被挪走，全公司总共只有 `n` 张工位，内层交换总数撑死也就 `n` 次！

全部归位之后，咱们从头再巡检 1 遍数组，碰到的第 1 个「人号对不上」（`nums[i] !== i + 1`）的工位，缺失的最小正整数就是 `i + 1`。要是全员对号入座，直接返回 `n + 1`。

## 必须避开的两个致命坑

第 1 个坑是内层 `while` 的判断条件一定要写 `nums[target] !== nums[i]`，绝不能偷懒写成 `nums[i] !== i + 1`。万一数组里有两个重复的 `2`，后者会把两个 `2` 无限来回对调，程序直接死循环！

第 2 个坑是做交换时，一定要先把 `target = nums[i] - 1` 存到临时变量里再互换，千万别在 Python 里直接写 `nums[i], nums[nums[i] - 1] = ...`，因为先改写 `nums[i]` 会把后面的下标算歪，瞬间写出离奇 bug。

## 手算推演示例

咱们拿数组 `[3, -1, 4, 1]` 走一遍原地找座位。数组长度 `n = 4`，有效工号范围是 `[1, 4]`。

巡检到 `i = 0` 时，座上坐着 `3`，它本该坐下标 `2`（目前坐着 `4`）。把下标 `0` 和 `2` 互换，数组变成 `[4, -1, 3, 1]`。继续盯住下标 `0`，刚换回来的是 `4`，它本该坐下标 `3`（目前坐着 `1`），把下标 `0` 和 `3` 互换，数组变成 `[1, -1, 3, 4]`。

再盯一眼下标 `0`，现在坐着 `1`，正好对上 `1` 号工位，`i = 0` 的调整彻底收工！

接着看 `i = 1` 的 `-1`，不属于 `[1, 4]` 直接跳过。看 `i = 2` 的 `3`，已经坐在正确工位下标 `2`，跳过。看 `i = 3` 的 `4`，也已经坐在正确工位下标 `3`，跳过。

最后第 2 遍从头核对，`i = 0` 是 `1`（对上了），`i = 1` 是 `-1`（本该是 `2` 却没对上）！立刻返回缺失的最小正整数 `2`。

**复杂度分析**: `O(n)` / `O(1)` — 虽然代码里是外层 for 套着内层 while，但每次有效交换都至少让 1 个还没归位的数字永久坐回正确下标，已经归位的数字绝不会被再次换走，所以全程交换总次数绝不超过 n，加上第 2 遍线性扫描，总时间复杂度是严格的 O(n)。所有交换都在原数组内部完成，额外空间复杂度为 O(1)。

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

**Q: 把内层 while 条件改成 `nums[i] !== i + 1` 为什么会直接死循环？**

拿 `[2, 2]` 试一下就明白了。当 `i = 0` 时，`nums[0]` 是 `2` 且不等于 `1`，它的目标位置是下标 `1`，偏偏下标 `1` 上本来就坐着另一个 `2`。如果不检查 `nums[target] !== nums[i]` 就硬换，程序会没完没了地把两个 `2` 互换到天荒地老。

**Q: 听说还有一种「负号打标法」也能做到 O(1) 空间，这两种做法面试更推荐哪一种？**

负号打标法得先扫一遍把所有负数和 `0` 清洗成 `n + 1`，再对出现过的正数下标取绝对值打负号，最后找第 1 个正数。相比之下，原地交换归位法只需要两遍遍历，既不用反复取绝对值，也完全不用担心整型最小值 `-2^31` 取绝对值溢出，面试写出来更稳妥。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
