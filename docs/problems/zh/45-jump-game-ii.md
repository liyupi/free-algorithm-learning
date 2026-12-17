# #45 跳跃游戏 II (Jump Game II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/jump-game-ii/](https://leetcode.cn/problems/jump-game-ii/)

跳跃游戏 II 把每一跳覆盖的下标看成一层隐式 BFS，用 currentEnd 标出当前这跳的右边界，用 farthest 侦查下一跳最远能去哪，踩到边界才把跳数加 1 并切边界，达成 O(n) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给你一个非负整数数组，你从下标 0 出发，每个格子上的数字代表从这里最多能往右跳几步。题目保证一定能到达终点，请你算出跳到最后一个格子最少需要跳几次。

## 把每一跳看成公交覆盖区

上一题只问能不能到终点，这一题加码问「最少跳几次」。不少同学顺手就会去写动态规划，开个 `dp[i]` 记录到第 `i` 格的最少跳数，最坏耗时直接冲到 $O(n^2)$，还多占了 $O(n)$ 空间。

其实把上一题的贪心稍微细化一下，就能像坐公交按站换乘一样，一遍 $O(n)$ 扫描直接算出最少跳数！

你可以这样理解，假如鱼皮打算换乘公交去终点，当前手里这张票能覆盖到 `currentEnd` 这一站（起步时第 0 跳覆盖边界 `currentEnd = 0`）。

## 巡视整层，到尽头再起跳

在走到 `currentEnd` 之前，途经的每一个格子都是这一跳能落脚的候选换乘站。我们压根不用急着在半路拍板「我就在这换车」，而是耐着性子把这一层里所有站点都看一遍。

巡视的过程中，顺手用 `farthest = Math.max(farthest, i + nums[i])` 记下「如果从当前层里挑一个最强的起跳点，下一跳最远能把我送到哪」。

**直到脚步 `i` 真正踩到这一层的尽头 `currentEnd`，我们才正式把跳数 `jumps` 加 1，同时把下一层的边界推进成 `currentEnd = farthest`。**

## 循环为啥停在 n - 2

这道题面试最容易写挂的边界就藏在 `for` 循环的终止条件里。下标 `i` 只需要走到 `n - 2`（倒数第二个格子），千万别走到终点 `n - 1`！

万一 `currentEnd` 刚好就落在终点 `n - 1` 上，人走到 `n - 1` 时早就通关了。要是循环傻傻走进去再触发一次 `i === currentEnd`，就会白白多算一记根本用不上的多余跳跃。

## 手算推演示例

拿数组 `[2, 3, 1, 2, 4]`（长度 `n = 5`）动手推一遍，循环下标 `i` 只从 `0` 走到 `n - 2 = 3`。初始 `jumps = 0`、`currentEnd = 0`、`farthest = 0`。

站在 `i = 0`（数值 `2`），算出 `farthest = 0 + 2 = 2`。此时刚好 `i === currentEnd (0)`，必须起跳，`jumps` 变成 `1`，边界推到 `currentEnd = 2`，表示第 1 跳覆盖了下标 `1` 和 `2`。

走进第 1 跳覆盖区，先看 `i = 1`（数值 `3`），这里最远能送到 `1 + 3 = 4`，把 `farthest` 刷新成 `4`。还没走到 `currentEnd = 2`，继续看下一格。

来到 `i = 2`（数值 `1`），最远只到 `2 + 1 = 3`，打不过 `farthest = 4`。此时踩到了边界 `i === currentEnd (2)`，整层侦查完毕，正式起跳！`jumps` 变成 `2`，边界推进到 `currentEnd = 4`。

最后看 `i = 3`（数值 `2`），`farthest` 刷成 `5`，但 `3` 没撞上 `currentEnd = 4`，不加跳数。循环在 `3` 处收工，返回最少跳数 `2`（对应路线 `0 → 1 → 4`）。

**复杂度分析**: `O(n)` / `O(1)` — 单趟循环从 0 走到 n - 2，每步只做常数次比较和赋值，时间复杂度严格是 O(n)。全程只用到 jumps、currentEnd、farthest 三个变量，空间复杂度为 O(1)。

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

**Q: 为什么每次贪心追求「下一跳覆盖最远」，一定能拿到全局最少跳数？**

用贪心交换论证就能想通。假设第 `k` 跳最远能覆盖到边界 `R`，那任何合法方案跳完 `k` 步都不可能超过 `R`。覆盖区间越往右拉长，下一跳能挑的候选起跳点就完全包含了所有更短方案的选项，所以每层都拉到最远绝不会错过更短的路线。

**Q: 如果题目改成「不一定能跳到终点」，到不了时返回 `-1`，代码怎么改？**

只需要在 `i === currentEnd` 那个分支里多加一句判断。准备更新 `currentEnd = farthest` 之前，先看一眼 `farthest <= i` 成不成立，如果成立说明当前这一整层全陷在原地推不过去，直接返回 `-1` 就行。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
