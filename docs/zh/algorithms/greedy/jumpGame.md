# 跳跃游戏 (Jump Game)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳跃游戏是用线性扫描动态扩张「最远可达边界」来取代嵌套动态规划的经典贪心模型，涵盖判断能否到达终点（LC 55）与求最少跳跃次数（LC 45）两类高频题。它不纠结每一步具体落脚在哪个格子，而是用单趟扫描持续刷新覆盖上限，把原本 O(n²) 的状态转移直接压缩到 O(n) 时间与 O(1) 空间。

视频监控与监控片段最小覆盖拼接、多跳无线中继路由、新能源车最少补能站规划以及前端分块切片调度，底层全都在复用这套覆盖推进思路。

刚上手贪心的同学，只要记住「别盯着具体跳几步，只盯着当前能罩住的最远里程碑」这句话，就能瞬间打通跳跃游戏 I 和 II，也能一眼看出什么情况下必须升级成广度优先搜索或动态规划。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n)` | `O(1)` | `O(n)` |

![跳跃游戏 Whiteboard Diagram](../../../../assets/whiteboard/jumpGame-zh.jpg)

## 电动房车换电自驾的里程碑直觉

鱼皮开着一辆电动房车沿着一条笔直的公路自驾，沿途每隔一公里设有一座换电站，数组 `nums` 里记录着每一站提供的备用电池最多能让你再往前开几公里。比如 `nums = [2, 3, 1, 1, 4]`，站在 `0` 号站最多能冲到下标 `2`，站在 `1` 号站最多能冲到下标 `1 + 3 = 4`。

第一个问题是，鱼皮从 `0` 号站出发，到底能不能开到终点 `n - 1`？第二个问题更进一步，如果确定能到，最少需要停靠换电几次？

刚拿到这题，很多同学会本能地陷入「决策树思维」，站在 `0` 号站纠结「我第一步到底该跳 1 格去下标 1，还是跳 2 格去下标 2呢？」一纠结就容易写出指数级回溯，或者老老实实开一个 `dp` 数组枚举所有起跳前驱，时间直接涨到 $O(n^2)$，空间还要 $O(n)$。

其实换个视角就能豁然开朗。**你压根不需要在起步时就决定落脚在哪一格，只需要盯着当前一路走来能罩住的「最远覆盖边界 `maxReach`」就行！**

只要你当前站的位置 `i` 还没超过 `maxReach`，就说明 `i` 号站一定有办法开过来。顺手看看从 `i` 号站出发能不能把最远边界推得更远，也就是更新 `maxReach = Math.max(maxReach, i + nums[i])`。万一走着走着发现 `i > maxReach`，说明前面压根开不到当前站点，彻底抛锚直接返回 `false`；只要 `maxReach >= n - 1`，终点已经在射程之内，立刻宣布通关返回 `true`！

## 隐式分层把最少跳跃压到线性时间

判断能否到达终点已经如此丝滑，那进阶版的**跳跃游戏 II（求最少跳跃次数，LC 45）**怎么也只用一遍 $O(n)$ 扫描就搞定呢？

![跳跃游戏 II 隐式分层 curEnd 与 farthest 推进及循环止步 n-2](../../../../assets/whiteboard/jumpGame-bfs-layers-zh.jpg)

秘密在于把数组看成一圈圈向外扩散的**隐式分层边界**（本质上和无权图 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 按层扩张一模一样）。

咱们同时维护两个边界指针。第一个叫 `curEnd`，表示「当前这一跳最远能摸到的覆盖终点」；第二个叫 `farthest`，表示「站在当前这一跳覆盖的所有备选站里，下一跳最远能冲到的新极限」。

出发时站在下标 `0`，我们把当前层的边界设成 `curEnd = 0`。指针 `i` 从 `0` 往右扫，每经过一个站就拿 `i + nums[i]` 默默刷新 `farthest`，相当于顺路打听清楚「下一跳最远能飞多远」，但先不急着加跳数。等到 `i` 真正走到当前层的尽头 `i === curEnd` 时，说明这一跳的红利全部摸完了，咱们必须正式起跳一次（`jumps++`），同时把下一跳的边界直接拉满到刚刚探出来的 `curEnd = farthest`！

这里藏着一个大厂面试里十个人有六个会踩的边界坑，**外层循环只能走到 `n - 2`，千万不能走到 `n - 1`**！

原因很直观。假如在倒数几步里 `curEnd` 刚好稳稳落在终点 `n - 1` 上，此时咱们其实已经踩在终点线上了，根本不需要再多跳一次。如果循环傻傻地走到 `i === n - 1`，就会再次撞上 `i === curEnd`，平白无故把 `jumps` 多加 `1` 导致答案错位。

## 一步步手算可达判定与最少跳数

为了把两种场景刻进脑子里，咱们拿两组经典数组分别手算一遍。

![不可达数组 (3, 2, 1, 0, 4) 在下标 3 遇零卡死触发 i > maxReach](../../../../assets/whiteboard/jumpGame-zero-trap-zh.jpg)

先看「遇零抛锚」的不可达样例 `nums = [3, 2, 1, 0, 4]`（终点在下标 `4`）。

| 当前下标 `i` | 站点电量 `nums[i]` | 检查 `i <= maxReach` | 更新后的 `maxReach` | 当前结论 |
| --- | --- | --- | --- | --- |
| `0` | `3` | `0 <= 0` 可达 | `max(0, 0 + 3) = 3` | 继续前进 |
| `1` | `2` | `1 <= 3` 可达 | `max(3, 1 + 2) = 3` | 边界没变 |
| `2` | `1` | `2 <= 3` 可达 | `max(3, 2 + 1) = 3` | 边界没变 |
| `3` | `0` | `3 <= 3` 可达 | `max(3, 3 + 0) = 3` | 卡在 `3` 动弹不得 |
| `4` | `4` | `4 > 3` 不可达 | 立即终止 | 返回 `false` |

再看「最少跳数」的隐式分层样例 `nums = [2, 3, 1, 1, 4]`（循环区间为 `i = 0..3`）。

| 下标 `i` | `nums[i]` | 刷新 `farthest` | 是否触发 `i === curEnd` | 更新后 `jumps` | 更新后 `curEnd` |
| --- | --- | --- | --- | --- | --- |
| `0` | `2` | `max(0, 0 + 2) = 2` | 触发（`0 === 0`） | `1` | `2`（第一跳覆盖 `1..2`） |
| `1` | `3` | `max(2, 1 + 3) = 4` | 未触发（`1 < 2`） | `1` | `2`（继续探路） |
| `2` | `1` | `max(4, 2 + 1) = 4` | 触发（`2 === 2`） | `2` | `4`（已覆盖终点，收工） |

你看，遍历到 `i = 2` 刚刚把 `curEnd` 推到 `4`，两跳稳稳抵达终点。即使后面不提前 `break`，循环到 `i = 3` 也不会触碰 `curEnd = 4`，最终稳稳返回 `2`。

下面把跳跃系列各种解法的性能表现整理成对比表，一眼看清贪心提速有多狠。

| 求解思路 | 核心机制 | 时间复杂度 | 空间复杂度 | 适用问题 |
| --- | --- | --- | --- | --- |
| 暴力递归回溯 | 枚举每站所有合法跳法 | $O(2^n)$ | $O(n)$ | 极易超时，仅作思维起点 |
| 一维动态规划 | 对每格回扫所有能跳来的前驱 | $O(n^2)$ | $O(n)$ | 带不同起跳代价的加权变种 |
| 贪心边界（LC 55） | 单变量 `maxReach` 刷新覆盖极限 | $O(n)$ | $O(1)$ | 判定终点是否可达 |
| 贪心分层（LC 45） | `curEnd` 与 `farthest` 隐式 BFS | $O(n)$ | $O(1)$ | 求最少跳跃次数与最小区间覆盖 |
| 显式队列 BFS | 队列逐层扩展左右可达邻居 | $O(n)$ | $O(n)$ | 允许前后双向跳的跳跃游戏 III |

## 企业级工程里覆盖边界都在干什么

别小看这套只用了两个整型变量的「最远覆盖」模型，很多实际系统里的最小覆盖规划问题，剥掉外壳全都是跳跃游戏 II。

第一个典型场景是**视频剪辑拼接与监控录像无缝覆盖**。比如 [编程导航](https://www.codefather.cn) 的多机位直播回放或安防系统，手头有一堆零散录制的起止片段 `[start, end]`，需要挑出最少的视频片段把 `[0, T]` 这整段完整拼起来（对应 LC 1024 视频拼接）。只要提前用一个数组 `maxRight[s]` 记录每个起点能连续覆盖到的最远终点，问题瞬间等价于跳跃游戏 II，一趟 $O(T)$ 就能挑出最少片段数。

第二个高频场景是**物联网传感器覆盖与农田灌溉喷头调度**。一条长达 $L$ 米的管道或绿化带上装着多个覆盖半径各异的喷头或基站（对应 LC 1326 灌溉花园的最少水龙头数目），把每个设备的覆盖范围转换成 `[max(0, i - r), min(L, i + r)]` 后再映射到起点最远右边界，就能以线性耗时算出开启最少设备实现全域零死角覆盖的方案。

第三个落地场景是**无线传感网与车联网多跳中继转发**。在沿高速公路布设的 V2X 路侧单元里，每个节点有不同的无线发射半径，消息从起点接力广播到终点时，网关用最远边界贪心算法就能实时规划出转发跳数最少、端到端时延最低的中继链路。

第四个常见场景是**新能源干线物流最少充电停靠规划**。长途货运线路上分布着不同续航补给能力的换电站，如果所有站点的停靠时间成本相近，路线引擎用覆盖推进就能立刻算出最少停靠次数；如果每个站点电价或充电量差异很大，则会进一步结合 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（反悔贪心，LC 871）动态挑出沿途经过的最高续航站点补电。

## 贪心什么时候会失效需要换 BFS 或 DP

学透跳跃游戏，一定要看清贪心成立的两个硬前提，**第一是只能单向朝终点推进，第二是每一跳的代价完全等价（都算 1 步）**。

如果题目把条件改成**「每一步都可以向左跳或者向右跳 `nums[i]` 格」**（也就是跳跃游戏 III，LC 1306），覆盖范围就不再是一条单调向右伸展的连续区间，中间可能隔着跳不过的空洞、需要绕到右边再往回跳。这时必须切换成显式队列的 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或深度优先搜索，配一个 `visited` 数组防原地死循环。

而如果题目改成**「每个起跳点需要支付不同的过路费，求到达终点的最小总花费」**，跳得远的点可能收费天价，贪心挑最远边界马上翻车，必须回退到动态规划。想复习贪心与 DP 的判断准则，推荐对照阅读 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，也可以顺手对比同样 $O(n)$ / $O(1)$ 滚动维护最优状态的 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现可达判定与健壮最少跳数

下面两份代码工坊一步到位。第一份写最精炼的 LC 55 可达性单趟扫描；第二份升级成生产级 LC 45 最少跳跃次数，额外补上了「遇到中途断层不可达时返回 `-1`」的工程防呆校验，避免假定输入永远有解导致死算错数。

### 1、先写单趟 $O(n)$ 跳跃可达判定（LC 55）

代码核心只有不到十行，盯紧两个提前退出时机，一旦 `i > maxReach` 立刻返回 `false`，一旦 `maxReach >= n - 1` 立刻返回 `true`。

#### 💻 跳跃游戏 I 单趟 O(n) 最远边界判定（LC 55）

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


### 2、再升级成带不可达保护的最少跳跃次数（LC 45）

留意代码里 `i === curEnd` 触发时的健壮检查，如果连下一跳探出来的 `farthest` 都还停留在 `curEnd` 原地不动，说明整条路在这里彻底断档，直接返回 `-1` 报错，绝不盲目往下累加虚假跳数。

#### 💻 跳跃游戏 II 隐式分层最少跳数（带不可达保护）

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


点击运行就能同时看到可达样例、零值陷阱样例和单元素数组 `[0]` 的全部断言一次性变绿。

## 常见衍生变种与下一步学习路线

掌握了 `maxReach` 和 `curEnd` 这对双子星之后，面试里一整串中高难区间覆盖题都能直接秒杀。

第一种变种是**视频拼接（LC 1024）与灌溉花园的最少水龙头数目（LC 1326）**。它们的套路完全一致，先把所有区间 `[l, r]` 预处理成 `maxRight[l] = max(maxRight[l], r)`，把二维区间压缩成一维「每格最远能跳到哪」，然后一字不改直接复用跳跃游戏 II 模板。

第二种变种是**加油站（LC 134）**，在环形公路上找唯一能绕完一圈的起点。它同样用单趟 $O(n)$ 贪心，只要总油量大于等于总耗油量就必定有解，途中油箱一旦跌破 `0`，说明从当前起点到亏损点之间的任何站点都不可能是答案，直接把新起点推到 `i + 1` 重算即可。

第三种变种是**最低加油次数（LC 871，反悔贪心）**。当经过每个加油站可以「先路过不加、等油不够时回头选路过油量最多的站补加」，就演变成了结合 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（大根堆）的高级贪心模型。

建议趁热沿着下面这条路径继续往下打通。

第一步直接上手刷两道站内精选真题检验手感，先做 [跳跃游戏](https://algo.codefather.cn/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟单边界推进，再做 [跳跃游戏 II](https://algo.codefather.cn/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把 `n - 2` 循环上限和分层逻辑彻底刻进手指记忆。第二步回看 [活动选择与区间调度](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把区间贪心三剑客融会贯通。第三步进入下一节 [哈夫曼编码](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验贪心和堆结构联手做数据无损压缩的精妙威力。

## 配套 LeetCode 真题

- [#55 跳跃游戏](https://leetcode.cn/problems/jump-game/) (Medium)
- [#45 跳跃游戏 II](https://leetcode.cn/problems/jump-game-ii/) (Medium)
- [#1024 视频拼接](https://leetcode.cn/problems/video-stitching/) (Medium)
- [#1326 灌溉花园的最少水龙头数目](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/) (Hard)
- [#1306 跳跃游戏 III](https://leetcode.cn/problems/jump-game-iii/) (Medium)

## 常见问题 (FAQ)

**Q: 跳跃游戏 I（LC 55）除了从左往右维护 maxReach，还可以从右往左贪心吗？**

完全可以。从右往左的做法是维护一个目标位置 goal = n - 1，倒序遍历下标 i，只要发现 i + nums[i] >= goal 就说明从 i 能直达目标，立刻把目标前移成 goal = i；扫描结束后检查 goal === 0 即可，同样是 O(n) 时间与 O(1) 空间。

**Q: 为什么跳跃游戏 II 的贪心法不需要真正记录每一跳停在哪个下标？**

因为跳跃游戏 II 的状态转移只依赖「当前这一跳能覆盖到的右边界 curEnd」，凡是落在当前层范围内的下标都能在同样跳数下抵达。遍历整层只刷新下一层的最大右界 farthest，等价于把同层全部节点打包在一起推进了一步。

**Q: 跳跃游戏 II 如果题目不保证一定能跳到终点，代码应该怎么改造？**

只需在触发 i === curEnd 准备起跳时加一行判断：如果 farthest <= curEnd，说明当前层里所有站点都无法把边界往前推进哪怕一格，终点必然不可达，直接返回 -1 终止循环即可。

**Q: 为什么说视频拼接（LC 1024）和灌溉花园（LC 1326）本质上都是跳跃游戏 II？**

因为这两道题的本质都是「从一堆区间里挑出最少条，无缝覆盖 [0, T]」。只要提前用一个数组 maxRight[l] 记录从坐标 l 出发能覆盖到的最远右端点，然后按完全相同的 curEnd 与 farthest 模板扫一遍 [0, T - 1]，就能在 O(T) 线性时间内得出最少数量。

**Q: 动态规划也能解跳跃游戏，面试时为什么强烈推荐写贪心？**

朴素动态规划需要枚举每个起跳点检查前驱，时间复杂度 O(n²)、空间 O(n)，遇到长度 10⁴~10⁵ 的大规模样例会直接超时；而贪心法把时间压到严格 O(n)、空间降到 O(1)，代码更短且能直观展示你对隐式 BFS 分层和覆盖不变量的掌控。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
