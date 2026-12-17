# 单调栈 (Monotonic Stack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调栈（Monotonic Stack），保持栈内元素严格单调，O(n) 秒杀「下一个更大元素」「每日温度」与「柱状图最大矩形」。它的典型时间复杂度为 O(n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(n)` | `O(n)` |

![单调栈 Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-zh.jpg)

## 哪一天会比今天更暖和

鱼皮计划这周挑个暖和天去海边露营，打开手机看了一眼 7 天气温预报 `[73, 74, 75, 71, 69, 72, 76]`。

每天都在琢磨同一个问题，**从今天往后数，要等几天才会迎来第一天更暖和的天气？**这正是大厂高频题 LeetCode 739「每日温度」。

如果用最直白的暴力写法，站在每一天拿个内层循环往后一天天试探，直到碰见更高的温度。万一连着降温十万天，每天都得数到尽头，总耗时飙到 $O(n^2)$，妥妥超时。

## 新元素顺手结算旧答案

单调栈（Monotonic Stack）把思路反过来了。过去的元素不再主动往后找答案，改由新来的元素顺手帮过去等答案的人结账。

你可以想象路边搭了间只有一个入口的候客栈，暂时没等到升温的日子全走进栈里排队等着。

每当新的一天到来，先瞄一眼站在栈顶的那位老哥。要是今天比栈顶那一天更暖和，那它苦等的「右边第一个更高温度」可不就是今天嘛！立刻让它出栈，算好等待天数 `i - prev`。

接着再看看露出来的新栈顶是不是也比今天低，只要比今天低就继续弹出结算。直到候客栈空了，或者栈顶温度已经高于等于今天，才把今天压进栈顶，等更后面的日子来唤醒自己。

仔细看一眼留在栈里的温度，因为每次来个高温就会把栈顶更矮的全清走，栈里从底到顶必然像下台阶一样**单调递减**，这就是「单调栈」名字的由来。

**虽然代码里写着 `for` 套 `while`，但每个下标一生最多入栈 1 次、出栈 1 次，总操作不超过 $2n$，时间复杂度稳稳是 $O(n)$。**

## 一步步手算七天气温

准备一个全 `0` 的结果数组 `ans`，栈里专门放**数组下标**，一步步跟着 `[73, 74, 75, 71, 69, 72, 76]` 走完这 7 天。

| 天数下标 `i` | 今日温度 | 与栈顶比较并弹出结算 | 压入今日后的栈（下标:温度） | 当前 `ans` 数组 |
| --- | --- | --- | --- | --- |
| `0` | `73` | 栈空，直接入栈 | `[0:73]` | `[0, 0, 0, 0, 0, 0, 0]` |
| `1` | `74` | `74 > 73`，弹出 `0`，`ans[0] = 1 - 0 = 1` | `[1:74]` | `[1, 0, 0, 0, 0, 0, 0]` |
| `2` | `75` | `75 > 74`，弹出 `1`，`ans[1] = 2 - 1 = 1` | `[2:75]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `3` | `71` | `71 <= 75`，不弹出，直接入栈 | `[2:75, 3:71]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `4` | `69` | `69 <= 71`，不弹出，直接入栈 | `[2:75, 3:71, 4:69]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `5` | `72` | `72 > 69` 弹出 `4`（`ans[4]=1`）；`72 > 71` 弹出 `3`（`ans[3]=2`）；遇到 `75` 停下 | `[2:75, 5:72]` | `[1, 1, 0, 2, 1, 0, 0]` |
| `6` | `76` | `76 > 72` 弹出 `5`（`ans[5]=1`）；`76 > 75` 弹出 `2`（`ans[2]=4`） | `[6:76]` | `[1, 1, 4, 2, 1, 1, 0]` |

第 6 天结束后，下标 `6`（温度 `76`）还留在栈里没被弹出，说明它后面再也没更暖和的天了，`ans[6]` 恰好保持 `0`。你看第 `5` 天和第 `6` 天，一个新来的高温一口气帮前面憋了好几天的旧元素集体结了账。

## 写单调栈的三个要点

第一个要点是**栈里一定存下标，别直接存数值**。存下标一举两得，想看温度用 `temps[idx]` 随手拿到，想算间隔天数或矩形宽度直接拿 `i - idx` 一减就出来了。「每日温度（LC 739）」「接雨水（LC 42）」「柱状图中最大的矩形（LC 84）」全靠下标算跨度。

第二个要点是**别死背递增栈和递减栈的口诀**，顺着刚才的逻辑一推就清清楚楚。要找右边第一个「更大」的元素，只有新元素更大时才弹栈顶，剩下的自然从底到顶递减；反过来要找右边第一个「更小」的元素（比如柱状图最大矩形找矮柱子边界），新元素更小时弹栈顶，栈里自然保持单调递增。

第三个要点是**留意相等元素和结尾清场**。每日温度要求严格更暖，判断条件必须写严格大于 `>`，温度一样时不能弹出。而在「柱状图中最大的矩形（LC 84）」里，扫完后栈里往往还剩不少柱子没结账，在数组末尾人为补一根高度为 `0` 的哨兵柱子，就能在最后一轮把剩下的柱子一次性全逼出来结算干净。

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
