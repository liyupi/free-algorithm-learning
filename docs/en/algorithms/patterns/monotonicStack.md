# Monotonic Stack (单调栈)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Monotonic Stack — Keep stack elements sorted to find the Next Greater/Smaller Element and Largest Rectangle in O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(n)` | `O(n)` |

![Monotonic Stack Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-en.jpg)

## Monotonic Stack in Plain English

Imagine a row of people of different heights, and everyone wants to know: "Who is the first person to my right who is taller than me?"

Instead of scanning forward for each person ($O(n^2)$), keep unresolved people waiting in a stack. Whenever a taller newcomer arrives, everyone at the top of the stack who is shorter has just found their answer! Pop them, record the newcomer, and push the newcomer onto the stack.

## Why Is a Nested `while` Still $O(n)$?

Even with a `while` loop inside a `for` loop, **every element is pushed once and popped at most once**. Total stack operations never exceed $2n$, giving strict $O(n)$ time.

## Two Golden Rules

1. **Store indices, not raw values**: An index gives you both the value (`nums[idx]`) and the span/distance (`i - idx`) needed for Daily Temperatures and Largest Rectangle in Histogram.
2. **Decreasing stack for Next Greater, Increasing stack for Next Smaller**: Because a larger element pops smaller elements on top, the stack stays monotonically decreasing from bottom to top.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#739 Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) (Medium)
- [#84 Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) (Hard)
- [#42 Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) (Hard)
- [#496 Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Monotonic Stack?**

Monotonic Stack operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Monotonic Stack?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Monotonic Stack over alternatives?**

Keep stack elements sorted to find the Next Greater/Smaller Element and Largest Rectangle in O(n). Reach for it whenever you encounter 单调栈, Monotonic Stack, monotonicStack requirements.

**Q: What is the #1 interview pitfall with Monotonic Stack?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
