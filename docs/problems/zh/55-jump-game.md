# #55 跳跃游戏 (Jump Game)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/jump-game/](https://leetcode.cn/problems/jump-game/)

跳跃游戏利用贪心思想维护当前能够覆盖的最远边界 maxReach：只要遍历到的下标未超过 maxReach 就用 i + nums[i] 不断扩张可达范围，无需回溯或 DP，仅用 O(n) 时间与 O(1) 空间即可判定可达性。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给定一个非负整数数组，你一开始站在下标 0 的格子上，数组中每个位置的数字表示你在该格子最多能向右跳跃的步数。请你判断自己是否能够最终抵达最后一个格子。

初次看到「每一步可以跳 1 步、2 步……一直到 nums[i] 步」，很多人会下意识去想具体该选哪条跳跃路线，从而写出回溯搜索或者 O(n²) 的动态规划数组 dp[i] 表示第 i 格能否到达。其实题目压根没有问我们「具体怎么跳」，它只问「能不能到终点」。

我们可以把注意力从「离散的跳跃路径」切换到「连续的可达覆盖区间」。想一想：如果你站在下标 0，最大能跳 2 步，那么下标 0、1、2 全都在你的覆盖范围内；接着你走到下标 1，从这里最远能跳到 1 + nums[1]，于是你能到达的连续前沿就被推到了 max(旧边界, 1 + nums[1])。因为每一步允许跳 1 到 nums[i] 之间的**任意**步数，只要某个位置 maxReach 能够抵达，它前面从 0 到 maxReach 的每一个格子事实上都是全部可达的！

基于这个美妙的连续性，整个问题化繁为简，只需要维护一个整型变量 maxReach 表示当前已知的最远可达下标。我们用下标 i 从左向右逐格遍历：首先检查 i 是否已经超过了 maxReach。如果 i > maxReach，说明哪怕把前面所有格子的弹跳力压榨到极限，我们也跨不过眼前这道鸿沟，连第 i 格都踏不上去，更不可能到达后面的终点，直接返回 false。

只要 i <= maxReach，我们就放心地用 i + nums[i] 尝试把最远覆盖边界向右推进：maxReach = Math.max(maxReach, i + nums[i])。更棒的是，只要在途中发现 maxReach 已经大于或等于最后一个下标 n - 1，我们就已经锁定胜局，根本不需要把剩下的格子走完，直接提前返回 true 即可。

## 手算推演示例

先看可达用例 [2, 1, 3, 0, 2]，终点下标是 4，初始 maxReach = 0。站在 i = 0 时，0 <= 0，最远可跳到 0 + 2 = 2，maxReach 更新为 2。走到 i = 1 时，1 <= 2，可跳到 1 + 1 = 2，maxReach 保持 2。走到 i = 2 时，2 <= 2，这里拥有 3 的弹跳力，可直达 2 + 3 = 5，已经超过终点下标 4，算法无需再看后面的 0，立刻提前返回 true。

再对照不可达用例 [2, 1, 0, 4]，终点下标是 3。i = 0 时 maxReach 变为 2；i = 1 时 1 + 1 = 2，maxReach 仍为 2；来到 i = 2 时数字是 0，2 + 0 = 2，maxReach 死死停在 2 无法寸进。进入下一轮 i = 3 时，触发条件 3 > maxReach (2)，说明第 3 格根本无法触及，函数立刻返回 false。

**复杂度分析**: `O(n)` / `O(1)` — 只需单趟从左向右遍历数组，每个位置做常数次加法与最大值比较，时间复杂度为 O(n)。算法仅维护 maxReach 一个状态变量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def can_jump(nums: list[int]) -> bool:
    max_reach = 0
    last = len(nums) - 1

    for i, step in enumerate(nums):
        if i > max_reach:
            return False
        if i + step > max_reach:
            max_reach = i + step
        if max_reach >= last:
            return True
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function canJump(nums) {
  let maxReach = 0;
  const last = nums.length - 1;

  for (let i = 0; i <= last; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= last) return true;
  }
  return true;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function canJump(nums: number[]): boolean {
  let maxReach = 0;
  const last = nums.length - 1;

  for (let i = 0; i <= last; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= last) return true;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        int last = nums.length - 1;

        for (int i = 0; i <= last; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= last) return true;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    bool canJump(vector<int>& nums) {
        int maxReach = 0;
        int last = static_cast<int>(nums.size()) - 1;

        for (int i = 0; i <= last; ++i) {
            if (i > maxReach) return false;
            maxReach = max(maxReach, i + nums[i]);
            if (maxReach >= last) return true;
        }
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func canJump(nums []int) bool {
	maxReach := 0
	last := len(nums) - 1

	for i, step := range nums {
		if i > maxReach {
			return false
		}
		if i+step > maxReach {
			maxReach = i + step
		}
		if maxReach >= last {
			return true
		}
	}
	return true
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 当数组只有一个元素 [0] 时，为什么答案是 true 而不是 false？**

因为起点下标 0 同时就是终点下标 n - 1 = 0，我们在第 0 步就已经站在终点上了，不需要再向右起跳。代码里 i = 0 时满足 i <= maxReach 且 maxReach = 0 >= last (0)，自然正确返回 true。

**Q: 从右向左倒推「最近的好位置」这种贪心写法和从左向右相比有什么异同？**

倒推法从终点 n - 1 出发设 goal = n - 1，向左遍历并在满足 i + nums[i] >= goal 时把 goal 更新为 i，最终检查 goal == 0。两种写法同为 O(n) 时间与 O(1) 空间，而正向维护 maxReach 的优势在于可以平滑迁移到进阶题「跳跃游戏 II」以及在前半段就提前结束循环。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
