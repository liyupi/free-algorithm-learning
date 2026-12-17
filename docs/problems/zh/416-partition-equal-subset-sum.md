# #416 分割等和子集 (Partition Equal Subset Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/partition-equal-subset-sum/](https://leetcode.cn/problems/partition-equal-subset-sum/)

分割等和子集本质上是容量为总和一半的 0/1 背包可达性判断，用一维布尔数组配合从大到小的倒序遍历防重复选取，O(n * target) 时间和 O(target) 空间搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * target)` | `O(target)` |

![#416 分割等和子集 Whiteboard](../../../assets/whiteboard/knapsack-zh.jpg)

## 题目核心要求

给你一个全是正整数的非空数组 nums，请你判断能不能把里面所有数字分成互不重叠的两份，让两份数字加起来的总和一模一样。比如 [2, 3, 5, 4] 可以拆成 [3, 4] 和 [2, 5]，两边加起来都是 7，所以返回 true。

## 转化成 0/1 背包

想象一下，鱼皮给鱼厂两个小组买了若干袋不同重量的零食，想原封不动分成重量完全相同的两堆。动手前咱们肯定先算总重量 `total`，要是 `total` 是奇数，无论怎么分都不可能劈成两个一样的整数，直接返回 `false` 省事。

如果 `total` 是偶数，这道题就瞬间变成了一道经典的 0/1 背包题。咱们只需要判断，能不能从数组里挑出若干个数字，让它们加起来刚好等于总和的一半 `target = total / 2`？

只要挑出来的这一堆凑齐了一半，剩下没挑的那一堆自然也就刚好等于另一半。

## 记录能凑出的总和

要是暴力枚举每个数字选还是不选，共有 $2^n$ 种组合，数组稍微长一点直接超时。换成动态规划，我们定义布尔数组 $dp[s]$，表示「只用目前看过的数字，能不能恰好凑出总和 $s$」。

一个数字都不选就能凑出 0，所以起步设好 $dp[0] = true$，其他位置先全填 `false`。

每当外层循环迎来一个新数字 `num`，对于任意容量 $s \ge num$，凑出 $s$ 只有两条路。要么压根不拿 `num`，沿用之前已经凑出的结果 $dp[s]$；要么把 `num` 装进背包，看看之前能不能凑出 $s - num$（也就是 $dp[s - num]$）。两条路只要通了一条，$dp[s]$ 就变成 `true`。

## 内层为什么倒序遍历

这里藏着 0/1 背包一维压缩最容易踩坑的一条铁律，内层遍历容量 $s$ 时，必须从 `target` 倒着扫到 `num`，千万不能从小到大正序扫！

**数组里的每个数字最多只能用一次，正序遍历会让你把同一个数字反复塞进背包。**

你想啊，如果从小到大正序更新，你算较大容量 $s$ 时去查 $dp[s - num]$，它很可能刚刚才被当前这个 `num` 点亮过，相当于同一袋零食被你放了两遍。倒序从大往小算，就能保证读取的 $dp[s - num]$ 全是上一轮还没碰过当前数字的干净状态。一旦发现 $dp[target]$ 亮了，程序还能直接提前返回 `true`。

## 手算推演示例

咱们拿 `nums = [2, 3, 5, 4]` 走一遍布尔数组的变化。数组总和 `total = 14`，目标容量 `target = 7`，起步只有 `dp[0] = true`，目前能凑出的和集合是 `{0}`。

第一轮处理数字 `2`，从 7 倒序扫到 2，发现 `dp[2 - 2] = dp[0]` 为真，于是点亮 `dp[2]`，可达集合扩成 `{0, 2}`。

第二轮处理数字 `3`，从 7 倒序扫到 3，分别由 `dp[2]` 推出 `dp[5] = true`，再由 `dp[0]` 推出 `dp[3] = true`，可达集合变成 `{0, 2, 3, 5}`。

第三轮处理数字 `5`，从 7 倒序检查，第一下看 `s = 7` 就撞见 `dp[7 - 5] = dp[2]` 为真！`dp[7]` 瞬间亮起（对应选 `2 + 5 = 7`，剩下 `3 + 4 = 7`），连最后一个数字 4 都不用看，程序直接提前返回 `true`。

**复杂度分析**: `O(n * target)` / `O(target)` — 设数组长度为 n、目标和 target = total / 2。外层循环扫一遍 n 个数字，内层倒序最多检查 target 个容量，所以时间复杂度是 O(n * target)。压缩后的一维 dp 数组只占 target + 1 个位置，空间复杂度是 O(target)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        if num > target:
            return False
        for s in range(target, num - 1, -1):
            if dp[s - num]:
                dp[s] = True
        if dp[target]:
            return True
    return dp[target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function canPartition(nums) {
  let total = 0;
  for (const num of nums) total += num;
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    if (num > target) return false;
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
    if (dp[target]) return true;
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function canPartition(nums: number[]): boolean {
  let total = 0;
  for (const num of nums) total += num;
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp: boolean[] = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    if (num > target) return false;
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
    if (dp[target]) return true;
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int num : nums) {
            total += num;
        }
        if (total % 2 != 0) {
            return false;
        }
        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int num : nums) {
            if (num > target) {
                return false;
            }
            for (int s = target; s >= num; s--) {
                if (dp[s - num]) {
                    dp[s] = true;
                }
            }
            if (dp[target]) {
                return true;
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
using namespace std;

class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = 0;
        for (int num : nums) total += num;
        if (total % 2 != 0) return false;
        int target = total / 2;
        vector<bool> dp(target + 1, false);
        dp[0] = true;
        for (int num : nums) {
            if (num > target) return false;
            for (int s = target; s >= num; --s) {
                if (dp[s - num]) dp[s] = true;
            }
            if (dp[target]) return true;
        }
        return dp[target];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func canPartition(nums []int) bool {
	total := 0
	for _, num := range nums {
		total += num
	}
	if total%2 != 0 {
		return false
	}
	target := total / 2
	dp := make([]bool, target+1)
	dp[0] = true
	for _, num := range nums {
		if num > target {
			return false
		}
		for s := target; s >= num; s-- {
			if dp[s-num] {
				dp[s] = true
			}
		}
		if dp[target] {
			return true
		}
	}
	return dp[target]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么只要遇到单个数字 num > target，就能直接返回 false？**

因为数组里全是正整数，这个比总和一半还大的巨无霸不管扔进哪一边，那一组的总和都会严格超过一半，另一边则铁定小于一半，怎么分都不可能两边相等。

**Q: 在 Python 或 C++ 里听说能用位运算（bitset）加速这道题，原理是啥？**

把整条布尔数组 `dp` 压进一个大整数或 `bitset` 的二进制位里，第 `s` 位是 1 就代表总和 `s` 能凑出来。每来一个新数字 `num`，只要一行 `bits |= (bits << num)` 就能靠 CPU 位并行一口气更新全部状态，实测能快几十倍。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
