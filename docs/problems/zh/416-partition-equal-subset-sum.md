# #416 分割等和子集 (Partition Equal Subset Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/partition-equal-subset-sum/](https://leetcode.cn/problems/partition-equal-subset-sum/)

分割等和子集可转化为容量为总和一半的 0/1 背包可达性问题。通过布尔一维数组 dp[s] 搭配从大到小的倒序内层遍历确保每个元素最多选一次，算法能在 O(n * target) 时间与 O(target) 空间内完成判断。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * target)` | `O(target)` |

![#416 分割等和子集 Whiteboard](../../../assets/whiteboard/knapsack-zh.jpg)

## 题目核心要求

给定一个仅包含正整数的非空数组 nums，请你判断能否把这个数组里的所有数字分成两个互不相交的子集，使得两个子集的元素之和完全相等。例如数组 [2, 3, 5, 4] 可以分成 [3, 4] 和 [2, 5]，两边之和都是 7，因此返回 true。

要把一个数组拆成和相等的两份，我们可以先算出整个数组的总和 `total`。如果 `total` 是奇数，无论怎么分配都不可能拆成两个相等的整数，程序直接返回 `false` 即可。而当 `total` 是偶数时，问题就瞬间简化成了一道非常经典的 0/1 背包判断题：我们能否从数组里挑出若干个数字，让它们的和恰好等于目标容量 `target = total / 2`？只要挑出来的这部分凑够了总和的一半，剩下的另一部分自然也恰好等于另一半。

如果我们暴力枚举每个数字选还是不选，总共有 $2^n$ 种组合，数组稍微长一点就会超时。改用 0/1 背包动态规划后，我们定义布尔数组 $dp[s]$ 表示「仅考虑当前已经遍历过的数字时，能否恰好凑出总和 $s$」。一开始不选任何数字可以凑出总和 0，所以我们把 $dp[0]$ 设为 `true`，其余容量都初始化为 `false`。

每当外层循环迎来一个新数字 `num`，对于任意一个容量 $s \ge num$，我们都有两种方式达成总和 $s$：要么沿用之前已经凑出来的方案（保持 $dp[s]$），要么把当前这个数字 `num` 放进背包，去查看之前能不能凑出 $s - num$（即 $dp[s - num]$）。两者只要有一个为真，$dp[s]$ 就变为真。

这里藏着 0/1 背包一维空间压缩里最核心的一条纪律：内层遍历容量 $s$ 时，必须从 `target` 倒序遍历到 `num`，绝对不能正序遍历。原因在于数组里的每个数字只能使用一次。如果我们从小到大正序更新，那么当计算较大容量 $s$ 时读取的 $dp[s - num]$ 可能刚刚被同一个数字 `num` 刷新过，等价于把同一个数字重复装进了背包多次；而从大到小倒序更新，能保证每次读取的 $dp[s - num]$ 都是上一轮尚未考虑当前 `num` 时的干净状态。一旦发现 $dp[target]$ 变成 `true`，我们还可以提前结束循环返回结果。

## 手算推演示例

我们来以 `nums = [2, 3, 5, 4]` 为例，一步步观察布尔数组的变化。数组总和 `total = 14`，目标容量 `target = 7`。初始时只有 `dp[0] = true`，可达集合是 `{0}`。

第一轮处理数字 `2`，从 7 倒序检查到 2，发现 `dp[2 - 2] = dp[0]` 为真，于是点亮 `dp[2]`，可达集合扩展为 `{0, 2}`。

第二轮处理数字 `3`，从 7 倒序检查到 3，分别由 `dp[2]` 推导出 `dp[5] = true`、由 `dp[0]` 推导出 `dp[3] = true`，可达集合变成 `{0, 2, 3, 5}`。

第三轮处理数字 `5`，从 7 倒序检查到 5，一上来检查 `s = 7` 就发现 `dp[7 - 5] = dp[2]` 为真！于是 `dp[7]` 立刻变为 `true`（对应选取 `2 + 5 = 7`，剩余 `3 + 4 = 7`），程序甚至不需要再看最后一个数字 4，直接提前返回 `true`。

**复杂度分析**: `O(n * target)` / `O(target)` — 设数组长度为 n、目标和 target = total / 2。外层循环遍历 n 个数字，内层倒序遍历最多 target 个容量，时间复杂度为 O(n * target)；一维压缩后的 dp 数组长度为 target + 1，空间复杂度为 O(target)。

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

**Q: 为什么只要遇到单个数字 num > target 就可以立刻返回 false？**

因为数组里全都是正整数，这个比总和一半还大的数字无论被放进哪一边，那一边子集的和都必然严格大于总和的一半，另一边则严格小于总和的一半，因此永远不可能分出相等的两组。

**Q: 在 Python 或 C++ 里听说可以用位运算（bitset）加速这道题，原理是什么？**

我们可以把整个布尔数组 dp 压缩进一个大整数或 bitset 的二进制位里，第 s 位为 1 表示总和 s 可达。每加入一个数字 num，只需要执行一次 bits |= (bits << num) 就能用硬件级位并行同时更新所有状态，实测速度能提升几十倍。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
