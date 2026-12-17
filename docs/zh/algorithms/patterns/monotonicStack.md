# 单调栈 (Monotonic Stack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调栈（Monotonic Stack）是保持栈内元素严格单调，O(n) 秒杀「下一个更大元素」「每日温度」与「柱状图最大矩形」。时间复杂度为 O(n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(n)` | `O(n)` |

![单调栈 Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-zh.jpg)

## 从海边一排观景塔说起

想象沿着一条笔直的海岸线，从左到右并排建着 7 座高度不同的观景塔，或者换算成一周 7 天的气温数组 `[73, 74, 75, 71, 69, 72, 76]`。每一座塔顶的瞭望员都面向右侧眺望，想知道一个非常实际的问题：**从自己往右看，第一座比自己更高的塔（或者第一天更暖和的天气）隔着多远？**（这正是经典的 LeetCode 739「每日温度」。）

如果采用最朴素的暴力思路，你需要站在每一天的位置，拿一个内层循环往后一天一天试探，直到遇见更高的温度为止。如果连续降温十万天，每一天都要一直数到数组尽头，总比较次数高达 $O(n^2)$，程序很快就会超时。

## 核心顿悟：把「回头等答案」的人排进一间单向候客栈

单调栈（Monotonic Stack）换了一个绝妙的视角：我们不再让过去的元素主动往未来找答案，而是让未来新来的元素顺手帮过去的元素结算答案。

你可以想象在路边搭了一间只有一个入口的**候客栈**，所有暂时还没等到更暖天气的日子，都会依次走进候客栈里排队等着。每当新的一天到来时，我们先看一眼站在栈口（栈顶）的那位前辈：如果今天的气温比栈顶那一天更高，那么栈顶那一天苦苦等待的「右侧第一个更高温度」就正是今天！我们立刻让它出栈并算好等待天数 `i - prev`，接着再看看露出来的新栈顶是不是也比今天低，只要比今天低就继续弹出结算；直到候客栈空了，或者栈顶温度已经高于等于今天，我们才把今天压进栈顶，等待更后面的日子来唤醒自己。

仔细观察一下这间候客栈里留下来的人：因为每次有高温度到来，都会把栈顶比它矮的温度统统清理出去，所以栈里从底到顶留下的温度必然像台阶一样**单调递减**！这就是它被叫做「单调栈」的原因。而且尽管代码里写着 `for` 循环嵌套 `while` 循环，数组里的每一个下标最多只会入栈 `1` 次、出栈 `1` 次，总操作次数严格不超过 $2n$，时间复杂度稳稳落在 $O(n)$。

## 慢动作逐日手算 `[73, 74, 75, 71, 69, 72, 76]`

我们用一个数组 `ans` 记录每一天要等待的天数（全部初始化为 `0`），栈里专门存放**数组下标**，一步一步跟踪这 7 天的变化：

| 天数下标 `i` | 今日温度 | 与栈顶比较并弹出结算 | 压入今日后的栈（下标:温度） | 当前 `ans` 数组 |
| --- | --- | --- | --- | --- |
| `0` | `73` | 栈空，直接入栈 | `[0:73]` | `[0, 0, 0, 0, 0, 0, 0]` |
| `1` | `74` | `74 > 73`，弹出 `0`，`ans[0] = 1 - 0 = 1` | `[1:74]` | `[1, 0, 0, 0, 0, 0, 0]` |
| `2` | `75` | `75 > 74`，弹出 `1`，`ans[1] = 2 - 1 = 1` | `[2:75]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `3` | `71` | `71 <= 75`，不弹出，直接入栈 | `[2:75, 3:71]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `4` | `69` | `69 <= 71`，不弹出，直接入栈 | `[2:75, 3:71, 4:69]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `5` | `72` | `72 > 69` 弹出 `4`（`ans[4]=1`）；`72 > 71` 弹出 `3`（`ans[3]=2`）；遇到 `75` 停下 | `[2:75, 5:72]` | `[1, 1, 0, 2, 1, 0, 0]` |
| `6` | `76` | `76 > 72` 弹出 `5`（`ans[5]=1`）；`76 > 75` 弹出 `2`（`ans[2]=4`） | `[6:76]` | `[1, 1, 4, 2, 1, 1, 0]` |

第 6 天结束后，下标 `6`（温度 `76`）依然留在栈里没被弹出，说明它右边再也没有更暖和的天气了，对应 `ans[6]` 恰好保持初始值 `0`。你看，尤其是第 `5` 天和第 `6` 天，一个新元素一口气帮前面憋了好几天的旧元素集体结算了答案，这就是单调栈让人拍案叫绝的节奏。

## 写单调栈必须牢记的三个实战要点

第一个要点是**栈里一定要存下标，而不是直接存数值**。把下标放进栈里是一举两得的设计：想看数值时用 `temps[idx]` 随手就能取到，想算间隔天数或者矩形底边宽度时直接拿 `i - idx` 一减就出来了，无论是「每日温度（LC 739）」、「接雨水（LC 42）」还是「柱状图中最大的矩形（LC 84）」全都要靠下标来算距离。

第二个要点是**搞清楚递增栈和递减栈怎么选，不用死背口诀**。只要顺着刚才的逻辑推一遍就行：如果你要找右边第一个「更大」的元素，那就只有当新元素比栈顶更大时才把栈顶弹出来，剩下的元素自然从栈底到栈顶越来越小，也就是单调递减栈；反过来，如果你要找右边第一个「更小」的元素（比如柱状图最大矩形里寻找矮柱子边界），只有新元素比栈顶更小时才弹出栈顶，栈内从底到顶自然保持单调递增。

第三个要点是**留意相等元素与末尾收尾的边界情况**。比如「每日温度」要求严格更暖和，所以判断条件必须写严格大于 `>`，温度相同时不能弹出；而在「柱状图中最大的矩形（LC 84）」中，遍历结束后可能还有不少柱子留在栈里没被结算，工程和竞赛中最优雅的技巧是在数组末尾人为补一个高度为 `0` 的哨兵柱子，它比所有正数柱子都矮，能在最后一轮循环里把栈里剩下的柱子一次性全部逼出来结算干净。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def daily_temperatures(temps: list[int]) -> list[int]:
    ans = [0] * len(temps)
    stack: list[int] = []
    for i, t in enumerate(temps):
        while stack and t > temps[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 739: 每日温度 — 求右边第一个更高温度相隔的天数
function dailyTemperatures(temps) {
  const ans = new Array(temps.length).fill(0);
  const stack = []; // 存下标，对应温度从底到顶单调递减
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function dailyTemperatures(temps: number[]): number[] {
  const ans = new Array<number>(temps.length).fill(0);
  const stack: number[] = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length > 0 && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MonotonicStack {
    public static int[] dailyTemperatures(int[] temps) {
        int[] ans = new int[temps.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < temps.length; i++) {
            while (!stack.isEmpty() && temps[i] > temps[stack.peek()]) {
                int prev = stack.pop();
                ans[prev] = i - prev;
            }
            stack.push(i);
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <stack>

std::vector<int> dailyTemperatures(const std::vector<int>& temps) {
    std::vector<int> ans(temps.size(), 0);
    std::stack<int> st;
    for (int i = 0; i < (int)temps.size(); ++i) {
        while (!st.empty() && temps[i] > temps[st.top()]) {
            int prev = st.top(); st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func DailyTemperatures(temps []int) []int {
	ans := make([]int, len(temps))
	stack := make([]int, 0, len(temps))
	for i, t := range temps {
		for len(stack) > 0 && t > temps[stack[len(stack)-1]] {
			prev := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			ans[prev] = i - prev
		}
		stack = append(stack, i)
	}
	return ans
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdlib.h>

void dailyTemperatures(const int temps[], int n, int ans[]) {
    int *st = (int *)malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        ans[i] = 0;
        while (top > 0 && temps[i] > temps[st[top - 1]]) {
            int prev = st[--top];
            ans[prev] = i - prev;
        }
        st[top++] = i;
    }
    free(st);
}
```

</details>

## 配套 LeetCode 真题

- [#739 每日温度](https://leetcode.cn/problems/daily-temperatures/) (Medium)
- [#84 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/) (Hard)
- [#42 接雨水](https://leetcode.cn/problems/trapping-rain-water/) (Hard)
- [#496 下一个更大元素 I](https://leetcode.cn/problems/next-greater-element-i/) (Easy)

## 常见问题 (FAQ)

**Q: 单调栈代码里是 for 套着 while 循环，为什么时间复杂度依然是 O(n) 而不是 O(n²)？**

因为数组中的每个下标在整个生命周期里最多只会被压入栈 1 次、弹出栈 1 次，一旦弹出就不会再回到栈中。把所有循环里执行的入栈和出栈次数累加起来，总数严格不超过 2n，因此均摊时间复杂度是精确的 O(n)。

**Q: 做题时老是记混该用单调递增栈还是单调递减栈，有什么一眼秒判断的方法？**

别背口诀，直接问自己「什么样的后来者能帮栈顶结算答案」：如果题目要找右边第一个更大的元素，那么只有当新元素 > 栈顶时才会弹出栈顶，留在栈里的自然从底到顶递减；如果题目要找右边第一个更小的元素，那么新元素 < 栈顶时弹出栈顶，留在栈里的自然从底到顶递增。

**Q: 为什么单调栈里几乎永远推荐存下标而不是直接存元素的值？**

存入下标能同时提供两份信息：既可以随时通过 nums[idx] 查到对应数值，又可以直接用 i - idx 计算两个元素之间的距离或矩形底宽（例如每日温度算天数、柱状图最大矩形算宽度、接雨水算水坑宽度）。如果只存数值，跨度信息就丢了。

**Q: 数组里有重复元素时，弹栈条件该写 > 还是 >=？**

取决于题目语义。如果题目要找「严格更大」（如每日温度 LC 739），温度相同不算更暖，必须写严格 >；如果题目需要统计每个元素作为区间最小值的贡献次数（如子数组的最小值之和 LC 907），为避免重复元素被左右两边重复计算，必须一侧用严格 <、另一侧用 <=，把归属权唯一划分给其中某一个相等元素。

**Q: 在「柱状图中最大的矩形（LC 84）」里，为什么大家喜欢在数组两端补 0 当哨兵？**

尾部补一个高度 0，能保证原数组遍历完后把栈里所有还没找到右边界的柱子全部强制弹出结算，省去循环外的收尾代码；头部再补一个高度 0，则保证栈永远不会为空，计算左边界时无需写一堆 if (stack.length === 0) 的特殊判断分支，代码既短又不容易出 Bug。

**Q: 单调栈和单调队列（Monotonic Queue）有什么区别？分别用来解决什么问题？**

单调栈只在栈顶一端进出元素，专门用来找每个元素左右两侧「第一个更大或更小的边界」（如 LC 739、LC 84、LC 42）；单调队列基于双端队列，既能从队尾弹出破坏单调性的元素，又能从队头淘汰滑出窗口范围的过期下标，专门用来在 O(n) 时间内求滑动窗口的最大值或最小值（如 LC 239、LC 862）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
