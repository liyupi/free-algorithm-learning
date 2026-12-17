# #45 跳跃游戏 II (Jump Game II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/jump-game-ii/](https://leetcode.cn/problems/jump-game-ii/)

跳跃游戏 II 将数组按跳数分层视为隐式 BFS，用 currentEnd 标记当前一跳的右边界、用 farthest 预探下一跳能抵达的最远边界，每抵达边界即步数加一并推进边界，实现 O(n) 时间与 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给定一个非负整数数组，你从下标 0 出发，每个格子上的数字代表你在那里最多可向右跳出的步数。题目保证一定存在抵达终点的路径，请你算出跳到最后一个格子所需的最小跳跃次数。

上一题只问能不能跳到终点，这一题升级成要求「最少的跳跃次数」。不少同学第一反应是写动态规划：令 dp[i] 表示抵达位置 i 的最少跳数，然后枚举所有能跳到 i 的前驱位置 j 取最小值。这种做法不仅需要 O(n) 额外数组，最坏时间复杂度还高达 O(n²)。

其实我们只需要把上一题的贪心思路稍微细化一层，就能像广度优先搜索（BFS）按层推进一样，在 O(n) 时间与 O(1) 空间内一次性搞定！你可以把「第 k 跳能落脚的全部下标」想象成一座桥的覆盖区间。站在起点 0 时，当前这第 0 层的覆盖终点是 currentEnd = 0。

在走到 currentEnd 之前的这段区间里，每一个格子都是我们当前这一步能够触及的候选起跳点。我们不需要急着在某一个具体格子上就立刻拍板「我就在这里起跳」，而是先耐心把当前这一层覆盖区间内的所有格子全部巡视一遍，同时用 farthest = Math.max(farthest, i + nums[i]) 不断记录「如果我从当前层里挑一个弹跳力最强的落脚点再起跳，下一跳最远能把我送到哪里」。

每当遍历指针 i 终于抵达当前层的尽头 currentEnd 时，说明当前这一步能探索的候选起跳点已经全部考察完毕，我们必须正式起跳一步：让跳跃次数 jumps 加一，并且把下一层的边界无缝切换成刚刚探明的最远落点 currentEnd = farthest。这里藏着整道题最容易写错的边界细节：主循环的下标 i 只需要遍历到 n - 2（即倒数第二个位置），绝对不要包含最后一个位置 n - 1！因为如果 currentEnd 恰好刚刚好落在终点 n - 1 上，我们在进入 n - 1 时其实已经抵达终点了，如果循环走到 n - 1 再触发一次 i === currentEnd，就会白白多算出一记多余的跳跃。

## 手算推演示例

我们用数组 [2, 3, 1, 2, 4] 来分步跟踪，数组长度 n = 5，因此循环下标 i 从 0 走到 n - 2 = 3。初始时 jumps = 0、currentEnd = 0、farthest = 0。

在 i = 0（数值 2）处，更新 farthest = Math.max(0, 0 + 2) = 2。因为此刻 i === currentEnd (0)，我们必须迈出第 1 跳：jumps 变为 1，边界更新为 currentEnd = 2，这意味着第 1 跳覆盖了下标 1 和 2 两个落脚点。

进入第 1 跳的覆盖区，先考察 i = 1（数值 3）：从这里起跳最远可达 1 + 3 = 4，于是 farthest 刷新为 4。此时 i = 1 还没到 currentEnd = 2，继续向前巡视。

来到 i = 2（数值 1）：从这里最远只到 2 + 1 = 3，farthest 仍保持更优的 4。此时 i === currentEnd (2)，当前层巡视完毕，触发第 2 跳：jumps 变为 2，边界推进为 currentEnd = 4。最后考察 i = 3（数值 2）：farthest 更新为 5，但 i = 3 不等于 currentEnd = 4，不会再增加跳数。循环在 n - 2 = 3 处优雅结束，返回最少跳跃次数 2（实际路线为 0 → 1 → 4）。

**复杂度分析**: `O(n)` / `O(1)` — 单趟循环从下标 0 线性推进到 n - 2，每步只执行常数次比较与赋值，时间复杂度为严格 O(n)。全程仅使用 jumps、currentEnd、farthest 三个标量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def jump(nums: list[int]) -> int:
    jumps = 0
    current_end = 0
    farthest = 0

    for i in range(len(nums) - 1):
        if i + nums[i] > farthest:
            farthest = i + nums[i]
        if i == current_end:
            jumps += 1
            current_end = farthest
    return jumps
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jump(nums) {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function jump(nums: number[]): number {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int jump(int[] nums) {
        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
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
    int jump(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for (int i = 0; i < n - 1; ++i) {
            farthest = max(farthest, i + nums[i]);
            if (i == currentEnd) {
                ++jumps;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func jump(nums []int) int {
	jumps := 0
	currentEnd := 0
	farthest := 0

	for i := 0; i < len(nums)-1; i++ {
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}
		if i == currentEnd {
			jumps++
			currentEnd = farthest
		}
	}
	return jumps
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么贪心选择「下一跳能覆盖最远位置」一定能得到全局最少跳数？**

可以用标准的贪心交换论证来证明：假设第 k 跳能够覆盖的最远右边界是 R，那么在最优解里，第 k 跳结束后的任何落脚点都不可能超过 R。而覆盖区间越往右延伸，下一跳可供挑选的候选起跳点集合就严格包含所有更短方案的候选集，因此每一层最大化右边界绝不会错过任何更短的后续路线。

**Q: 如果题目改成「不一定保证能到达终点」，无法到达时返回 -1，这段代码怎么改？**

只需要在 i === currentEnd 分支里增加一行检查：当准备更新 currentEnd = farthest 时，如果发现 farthest <= i，说明当前这一整层里的所有点都无法把边界推进到 i 之后，已经陷入死胡同，直接返回 -1 即可。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
