# 单调栈 (Monotonic Stack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调栈（Monotonic Stack）是保持栈内元素严格单调，O(n) 秒杀「下一个更大元素」「每日温度」与「柱状图最大矩形」。时间复杂度为 O(n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(n)` | `O(n)` |

![单调栈 Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-zh.jpg)

## 一句话听懂单调栈

给一排高矮不一的人拍照，想知道「每个人右边第一个比他高的人是谁」。暴力双层循环要 $O(n^2)$，但用单调栈只需要 $O(n)$。

做法超直观：让每个还没找到答案的人先「排队进栈」等着。新来一个高个子时，栈顶那些比他矮的人终于等到了右边第一个高个子！把他们统统弹出并记下答案，最后让新来的高个子入栈。

## 为什么两层循环还是 $O(n)$？

代码里虽然是 `for` 套 `while`，但**每个元素最多入栈 1 次、出栈 1 次**，总操作次数严格不超过 $2n$！这就是均摊 $O(n)$ 的秘密。

## 写单调栈记住 2 条铁律

1. **栈里存下标，不存数值**：存下标既能通过 `nums[idx]` 拿到值，又能用 `i - idx` 算出距离或宽度（如「每日温度」要算天数、「柱状图最大矩形」要算底宽）。
2. **找更大用递减栈，找更小用递增栈**：因为新元素要比栈顶大才能把栈顶「踢出去」，所以栈内从底到顶自然保持单调递减。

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

**Q: 单调栈 的时间和空间复杂度分别是多少？**

单调栈 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 单调栈？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 单调栈？**

保持栈内元素严格单调，O(n) 秒杀「下一个更大元素」「每日温度」与「柱状图最大矩形」。 遇到 单调栈、Monotonic Stack、monotonicStack 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 单调栈 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
