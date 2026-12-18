# Jump Game (跳跃游戏)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Jump Game is the classic greedy model that replaces O(n²) dynamic programming with an O(n) time, O(1) space linear sweep over a dynamically expanding reachable frontier. Instead of branching over every individual step size, it tracks only the farthest reachable index—answering reachability (LC 55) and minimum jumps (LC 45) in one pass.

This exact coverage-frontier trick powers video-clip stitching, garden sprinkler coverage, multi-hop wireless routing, and minimum-stop refueling planners.

Anchor on one shift in perspective: stop asking which exact index to land on next, and focus purely on how far your current jump layer can push the reachable horizon.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n)` | `O(1)` | `O(n)` |

![Jump Game Whiteboard Diagram](../../../../assets/whiteboard/jumpGame-en.jpg)

## The Electric Road-Trip Intuition Behind Jump Game

Picture driving an electric RV down a straight highway with battery-swap stations at every kilometer. Each entry `nums[i]` tells you the maximum number of kilometers the battery at station `i` lets you travel forward. Given `nums = [2, 3, 1, 1, 4]`, can you reach the final station `n - 1`? And if so, what is the minimum number of stops required?

Beginners often get pulled into branching decisions—"from index `0`, should I jump 1 step to index `1` or 2 steps to index `2`?"—leading to exponential backtracking or an $O(n^2)$ DP table.

Flip the question around. **You never need to commit to an exact landing spot up front—only maintain the farthest reachable frontier `maxReach` discovered so far.** As index `i` sweeps left to right, if `i > maxReach` you are stranded before reaching `i` and return `false`. Otherwise expand `maxReach = Math.max(maxReach, i + nums[i])` and return `true` the moment `maxReach >= n - 1`.

## Implicit BFS Layers for Minimum Jumps in Linear Time

How does **Jump Game II (LC 45)** find the *minimum* number of jumps in the same $O(n)$ time and $O(1)$ space? Think of each jump as expanding one concentric layer of an implicit [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![Jump Game II implicit BFS jump layers using curEnd and farthest stopping at index n - 2](../../../../assets/whiteboard/jumpGame-bfs-layers-en.jpg)

Track two indices: `curEnd` (the farthest boundary reachable with the current jump count) and `farthest` (the best horizon discovered for the *next* jump while scanning the current layer). Scan `i` from `0` up to `n - 2`—**never `n - 1`!** At each index, update `farthest = Math.max(farthest, i + nums[i])`. The instant `i === curEnd`, you have exhausted every option in the current jump layer, so commit one jump (`jumps++`) and lock in `curEnd = farthest`.

Why stop the loop at `n - 2`? If `curEnd` already lands on `n - 1`, you have reached the finish line; letting `i` reach `n - 1` would falsely trigger `i === curEnd` and charge an extra ghost jump.

## Step-by-Step Dry Runs for Both Variants

First, trace the unreachable zero-trap `nums = [3, 2, 1, 0, 4]` (target index `4`):

![Unreachable array (3, 2, 1, 0, 4) stalling at index 3 zero-trap when i > maxReach](../../../../assets/whiteboard/jumpGame-zero-trap-en.jpg)

| Index `i` | `nums[i]` | `i <= maxReach`? | Updated `maxReach` | Status |
| --- | --- | --- | --- | --- |
| `0` | `3` | `0 <= 0` Yes | `3` | Advance |
| `1` | `2` | `1 <= 3` Yes | `3` | Frontier unchanged |
| `2` | `1` | `2 <= 3` Yes | `3` | Frontier unchanged |
| `3` | `0` | `3 <= 3` Yes | `3` | Trapped at index `3` |
| `4` | `4` | `4 > 3` No | Halt | Return `false` |

Next, trace minimum jumps on `nums = [2, 3, 1, 1, 4]` over `i = 0..3`:

| Index `i` | `nums[i]` | Updated `farthest` | `i === curEnd`? | `jumps` | `curEnd` |
| --- | --- | --- | --- | --- | --- |
| `0` | `2` | `2` | Yes (`0 === 0`) | `1` | `2` (Jump 1 spans `1..2`) |
| `1` | `3` | `4` | No (`1 < 2`) | `1` | `2` (Scouting jump 2) |
| `2` | `1` | `4` | Yes (`2 === 2`) | `2` | `4` (Finish covered!) |

| Approach | Mechanism | Time | Space | Best For |
| --- | --- | --- | --- | --- |
| Backtracking | Try every step size recursively | $O(2^n)$ | $O(n)$ | Conceptual baseline only |
| 1D DP | Scan all reachable predecessors | $O(n^2)$ | $O(n)$ | Weighted per-step jump costs |
| Greedy Frontier (LC 55) | Track single `maxReach` | $O(n)$ | $O(1)$ | Reachability checks |
| Greedy Layers (LC 45) | `curEnd` + `farthest` implicit BFS | $O(n)$ | $O(1)$ | Min jumps & interval coverage |
| Explicit Queue BFS | Level-order queue with `visited` | $O(n)$ | $O(n)$ | Bidirectional jumps (LC 1306) |

## Where Reachable-Frontier Greedy Powers Real-World Engineering

**Video clip stitching and surveillance coverage (LC 1024)** compress raw `[start, end]` recordings into a `maxRight[start]` array, then apply Jump Game II verbatim to cover `[0, T]` with the fewest clips in $O(T)$.

**IoT sensor and sprinkler placement (LC 1326)** map each device's coverage interval `[i - r, i + r]` onto left-endpoint horizons to select the smallest subset of devices covering an entire corridor with zero blind spots.

**Multi-hop wireless and V2X highway relays** choose the fewest forwarding hops across radio transmitters with varying broadcast radii to minimize end-to-end packet latency.

**Minimum-stop EV logistics planning** uses frontier sweeps when stops cost equal time, and upgrades to a max-heap regret-greedy strategy (LC 871) with a [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) whenever fuel/charge capacities vary wildly.

## When Greedy Stops Working and You Need BFS or DP

Jump Game's linear greedy relies on two strict assumptions: movement progresses monotonically forward, and every jump costs exactly 1 unit. If jumps can move **both left and right** (Jump Game III, LC 1306), switch to explicit [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with a `visited` guard. If landing on different stations incurs **unequal toll costs**, greedy farthest-reach breaks and you must fall back to DP—review [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and contrast the $O(n)$ / $O(1)$ rolling-state style with [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On From Reachability to Unreachable-Safe Minimum Jumps

Implement both levels below: clean $O(n)$ reachability first, then production-hardened minimum jumps that safely returns `-1` if a gap makes the destination unreachable.

### 1. Linear Reachability Check (LC 55)

Two short-circuits make the loop razor-sharp: return `false` immediately if `i > maxReach`, and return `true` as soon as `maxReach >= n - 1`.

#### 💻 Jump Game I — Single-Pass O(n) Reachability (LC 55)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def can_jump(nums: List[int]) -> bool:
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

if __name__ == "__main__":
    assert can_jump([2, 3, 1, 1, 4]) is True
    assert can_jump([3, 2, 1, 0, 4]) is False
    assert can_jump([0]) is True
    assert can_jump([2, 0, 0]) is True
    print("✅ Python 跳跃游戏 I 自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 55 跳跃游戏：单趟扫描维护最远可达边界 maxReach（O(n) 时间，O(1) 空间）
function canJump(nums) {
  let maxReach = 0;
  const last = nums.length - 1;

  for (let i = 0; i <= last; i++) {
    // 当前位置已经超过历史最远射程，彻底抛锚
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
    // 终点已落入射程，提前宣布通关
    if (maxReach >= last) return true;
  }
  return true;
}

// 自测验证
console.assert(canJump([2, 3, 1, 1, 4]) === true, "常规可达样例失败");
console.assert(canJump([3, 2, 1, 0, 4]) === false, "遇零卡死样例应返回 false");
console.assert(canJump([0]) === true, "单元素数组起点即终点应返回 true");
console.assert(canJump([0, 2, 3]) === false, "起点为 0 且长度大于 1 应返回 false");
console.assert(canJump([2, 0, 0]) === true, "刚好跳到终点应返回 true");

console.log("✅ 跳跃游戏 I 可达性自测全部通过！");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function canJump(nums: number[]): boolean {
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
public class JumpGame {
    public static boolean canJump(int[] nums) {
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

bool canJump(const vector<int>& nums) {
    int maxReach = 0;
    int last = static_cast<int>(nums.size()) - 1;
    for (int i = 0; i <= last; ++i) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
        if (maxReach >= last) return true;
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

func CanJump(nums []int) bool {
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


### 2. Minimum Jumps With Unreachable Detection (LC 45)

Inside `if (i === curEnd)`, verifying `if (farthest <= curEnd) return -1` prevents silent wrong answers when inputs contain impassable zero gaps.

#### 💻 Jump Game II — Implicit-BFS Min Jumps With Unreachable Guard

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def min_jumps(nums: List[int]) -> int:
    n = len(nums)
    if n <= 1:
        return 0

    jumps = 0
    cur_end = 0
    farthest = 0
    for i in range(n - 1):
        if i + nums[i] > farthest:
            farthest = i + nums[i]
        if i == cur_end:
            if farthest <= cur_end:
                return -1
            jumps += 1
            cur_end = farthest
            if cur_end >= n - 1:
                return jumps
    return jumps if cur_end >= n - 1 else -1

if __name__ == "__main__":
    assert min_jumps([2, 3, 1, 1, 4]) == 2
    assert min_jumps([2, 3, 0, 1, 4]) == 2
    assert min_jumps([0]) == 0
    assert min_jumps([3, 2, 1, 0, 4]) == -1
    print("✅ Python 跳跃游戏 II 自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 45 跳跃游戏 II（生产增强版）：求最少跳跃次数，不可达时安全返回 -1
function minJumps(nums) {
  const n = nums.length;
  if (n <= 1) return 0;

  let jumps = 0;
  let curEnd = 0;    // 当前这一跳能覆盖到的最右边界
  let farthest = 0;  // 扫描当前层期间，探出的下一跳最远右边界

  // 关键：循环只走到 n - 2，避免 curEnd === n - 1 时在终点重复多加一跳
  for (let i = 0; i < n - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) {
      // 如果整层扫完都无法把边界往前推进，说明遇到断层不可达
      if (farthest <= curEnd) return -1;
      jumps++;
      curEnd = farthest;
      if (curEnd >= n - 1) return jumps;
    }
  }
  return curEnd >= n - 1 ? jumps : -1;
}

// 自测验证
console.assert(minJumps([2, 3, 1, 1, 4]) === 2, "[2,3,1,1,4] 最少应跳 2 次");
console.assert(minJumps([2, 3, 0, 1, 4]) === 2, "[2,3,0,1,4] 最少应跳 2 次");
console.assert(minJumps([1, 2, 1, 1, 1]) === 3, "[1,2,1,1,1] 最少应跳 3 次");
console.assert(minJumps([0]) === 0, "单元素数组应跳 0 次");
console.assert(minJumps([3, 2, 1, 0, 4]) === -1, "不可达样例应安全返回 -1");

console.log("✅ 跳跃游戏 II 最少跳数与不可达校验全部通过！");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minJumps(nums: number[]): number {
  const n = nums.length;
  if (n <= 1) return 0;

  let jumps = 0;
  let curEnd = 0;
  let farthest = 0;

  for (let i = 0; i < n - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) {
      if (farthest <= curEnd) return -1;
      jumps++;
      curEnd = farthest;
      if (curEnd >= n - 1) return jumps;
    }
  }
  return curEnd >= n - 1 ? jumps : -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class JumpGameII {
    public static int minJumps(int[] nums) {
        int n = nums.length;
        if (n <= 1) return 0;

        int jumps = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < n - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == curEnd) {
                if (farthest <= curEnd) return -1;
                jumps++;
                curEnd = farthest;
                if (curEnd >= n - 1) return jumps;
            }
        }
        return curEnd >= n - 1 ? jumps : -1;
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

int minJumps(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n <= 1) return 0;

    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; ++i) {
        farthest = max(farthest, i + nums[i]);
        if (i == curEnd) {
            if (farthest <= curEnd) return -1;
            ++jumps;
            curEnd = farthest;
            if (curEnd >= n - 1) return jumps;
        }
    }
    return curEnd >= n - 1 ? jumps : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

func MinJumps(nums []int) int {
	n := len(nums)
	if n <= 1 {
		return 0
	}
	jumps, curEnd, farthest := 0, 0, 0
	for i := 0; i < n-1; i++ {
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}
		if i == curEnd {
			if farthest <= curEnd {
				return -1
			}
			jumps++
			curEnd = farthest
			if curEnd >= n-1 {
				return jumps
			}
		}
	}
	if curEnd >= n-1 {
		return jumps
	}
	return -1
}
```

</details>


## Classic Variations and What to Learn Next

Converting 2D intervals into `maxRight[left]` unlocks **Video Stitching (LC 1024)** and **Minimum Number of Taps to Water a Garden (LC 1326)** directly. Related linear-sweep cousins include **Gas Station (LC 134)** and heap-backed **Minimum Number of Refueling Stops (LC 871)**.

Cement your mastery right now on [Jump Game (LC 55)](https://algo.codefather.cn/en/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Jump Game II (LC 45)](https://algo.codefather.cn/en/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), revisit [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and head next into [Huffman Coding](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#55 Jump Game](https://leetcode.com/problems/jump-game/) (Medium)
- [#45 Jump Game II](https://leetcode.com/problems/jump-game-ii/) (Medium)
- [#1024 Video Stitching](https://leetcode.com/problems/video-stitching/) (Medium)
- [#1326 Minimum Number of Taps to Open to Water a Garden](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/) (Hard)
- [#1306 Jump Game III](https://leetcode.com/problems/jump-game-iii/) (Medium)

## Frequently Asked Questions

**Q: Can Jump Game I (LC 55) also be solved greedily from right to left?**

Yes. Maintain goal = n - 1 and scan backward from n - 2 down to 0: whenever i + nums[i] >= goal, shift goal = i. Return goal === 0 at the end—also O(n) time and O(1) space.

**Q: Why doesn't greedy Jump Game II need to record which exact index each jump lands on?**

Every index inside the current jump layer is reachable in the same number of jumps. Updating farthest across all indices up to curEnd explores the entire BFS level simultaneously without storing explicit landing points.

**Q: How should Jump Game II be modified if the destination is not guaranteed to be reachable?**

Inside the if (i === curEnd) block, check if (farthest <= curEnd) return -1. If no station in the current layer can push the horizon past curEnd, the finish is unreachable.

**Q: Why are Video Stitching (LC 1024) and Garden Taps (LC 1326) equivalent to Jump Game II?**

Both ask for the minimum intervals covering [0, T]. Precomputing maxRight[l] = max(maxRight[l], r) for every interval reduces both directly to Jump Game II's curEnd/farthest sweep in O(T) time.

**Q: Dynamic Programming can also solve Jump Game—why do interviewers strongly expect Greedy?**

Standard DP takes O(n²) time and O(n) space, timing out on large inputs (n up to 10^5). Greedy solves both LC 55 and LC 45 in strict O(n) time and O(1) space while demonstrating clean invariant reasoning.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
