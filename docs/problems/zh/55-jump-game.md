# #55 跳跃游戏 (Jump Game)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/jump-game/](https://leetcode.cn/problems/jump-game/)

跳跃游戏用贪心法只维护一个最远可达边界 maxReach，只要当前下标没越过 maxReach 就用 i + nums[i] 把覆盖范围往前推，无需回溯或 DP，仅靠 O(n) 时间和 O(1) 空间搞定判断。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给你一个非负整数数组，你一开始站在下标 0 的格子上，每个格子里的数字表示从这里最多能往右跳几步。请你判断自己能不能最终踩到最后一个格子。

## 别去纠结具体怎么跳

鱼皮玩一款跳格子小游戏，每个格子上写着从这里最多能往右跨几步。刚上手这道题时，很多人会盯着「这一格到底该跳 1 步还是跳 2 步」琢磨半天，结果写出了回溯搜索或者 $O(n^2)$ 的动态规划数组。

其实回头看一眼题目要求就会清醒过来，它压根没问你「具体走哪条路线」，只问你「能不能到终点」。

## 换个视角看连续覆盖范围

只要切换一个视角，整道题瞬间就清晰多了。站在下标 `0` 最多能跳 `2` 步，那下标 `0`、`1`、`2` 全都在你的势力范围内；接着你踩到下标 `1`，又能往右最远够到 `1 + nums[1]`。

因为每一步都可以自由选 `1` 到 `nums[i]` 里的**任意步数**，你永远不会中间跳空。

**只要某个最远位置 `maxReach` 能踩到，从 `0` 到 `maxReach` 中间的每一个格子其实全都能走到！**

## 一个变量一趟扫完

基于这条连续性，我们连额外数组都不需要，只维护一个整数 `maxReach` 记录目前最远能覆盖到的下标就行。

从左到右挨格遍历下标 `i`。一走进新格子，先核对 `i` 有没有超过 `maxReach`；一旦发现 `i > maxReach`，说明前面所有格子的弹跳力全用光也跨不过眼前的断层，连第 `i` 格都上不去，直接返回 `false`。

只要 `i <= maxReach`，就放心地用 `maxReach = Math.max(maxReach, i + nums[i])` 尝试把覆盖边界往右推。只要途中发现 `maxReach` 已经够到了终点 `n - 1`，胜局已定，压根不用走完剩下的格子，立刻提前返回 `true`！

## 手算推演示例

先看能通关的例子 `[2, 1, 3, 0, 2]`，终点下标是 `4`，初始 `maxReach = 0`。

站在 `i = 0`，`0 <= 0`，最远够到 `0 + 2 = 2`，`maxReach` 更新成 `2`。走到 `i = 1`，`1 + 1 = 2`，`maxReach` 保持 `2`。走到 `i = 2`，这里弹跳力高达 `3`，直接够到 `2 + 3 = 5`，早就超过终点 `4` 了，后面的 `0` 看都不用看，立刻返回 `true`！

再对照掉坑的例子 `[2, 1, 0, 4]`，终点下标是 `3`。`i = 0` 时 `maxReach` 推到 `2`，`i = 1` 时保持 `2`，来到 `i = 2` 踩上了 `0`，`2 + 0 = 2` 纹丝不动。

下一轮刚走到 `i = 3`，触发 `3 > maxReach (2)`，压根跨不到第 `3` 格，立刻返回 `false`。

**复杂度分析**: `O(n)` / `O(1)` — 单趟从左到右扫描一遍数组，每格只做常数次加法和比大小，时间复杂度为 O(n)。全场只用到 maxReach 这一个状态变量，空间复杂度为 O(1)。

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

**Q: 数组里只有一个元素 `[0]` 时，为什么返回 `true` 没报错？**

因为起点下标 `0` 本来就是终点下标 `n - 1 = 0`，开局就已经站在终点线上了，根本不用再起跳。代码里 `i = 0` 时满足 `i <= maxReach` 而且 `maxReach >= last`，顺理成章返回 `true`。

**Q: 从右往左倒推「最近的好位置」和从左往右维护 `maxReach` 比，哪个更好？**

倒推法从终点出发设 `goal = n - 1`，往左扫只要 `i + nums[i] >= goal` 就把 `goal` 改成 `i`，最后看 `goal == 0`。两种做法都是 `O(n)` 时间和 `O(1)` 空间，不过正向维护 `maxReach` 既能中途提前结束，又能无缝过渡到进阶题「跳跃游戏 II」。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
