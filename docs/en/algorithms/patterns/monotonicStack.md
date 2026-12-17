# Monotonic Stack (单调栈)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Monotonic Stack — Keep stack elements sorted to find the Next Greater/Smaller Element and Largest Rectangle in O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(n)` | `O(n)` |

![Monotonic Stack Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-en.jpg)

## Starting from a Row of Seaside Watchtowers

Imagine seven watchtowers lined up along a coast—or seven days of temperatures `[73, 74, 75, 71, 69, 72, 76]`. Each day asks one simple question: **how many days must I wait until the first strictly warmer day to my right?** (LeetCode 739, Daily Temperatures).

Scanning forward from every index takes $O(n^2)$ time whenever temperatures steadily drop.

## The Aha Moment: Let Future Arrivals Settle Waiting Elements

Instead of looking forward from every index, keep unresolved days waiting inside a stack. Whenever a new day `i` arrives, peek at the top of the stack: if today is warmer than the day on top, that waiting day has finally found its answer! Pop it, record `i - prev`, and keep popping until the stack is empty or the top is at least as warm as today. Then push `i` onto the stack.

Because every warmer arrival sweeps away shorter elements on top, the stack stays **monotonically decreasing** from bottom to top. Even though there is a `while` loop inside the `for` loop, every index is pushed once and popped at most once, bounding total operations by $2n$ for strict $O(n)$ time.

## Slow-Motion Trace on `[73, 74, 75, 71, 69, 72, 76]`

| Day `i` | Temp | Pops & settled answers | Stack after push (`idx:temp`) | `ans` array |
| --- | --- | --- | --- | --- |
| `0` | `73` | Stack empty | `[0:73]` | `[0, 0, 0, 0, 0, 0, 0]` |
| `1` | `74` | Pop `0` (`ans[0]=1`) | `[1:74]` | `[1, 0, 0, 0, 0, 0, 0]` |
| `2` | `75` | Pop `1` (`ans[1]=1`) | `[2:75]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `3` | `71` | `71 <= 75`, no pop | `[2:75, 3:71]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `4` | `69` | `69 <= 71`, no pop | `[2:75, 3:71, 4:69]` | `[1, 1, 0, 0, 0, 0, 0]` |
| `5` | `72` | Pop `4` (`ans[4]=1`), pop `3` (`ans[3]=2`) | `[2:75, 5:72]` | `[1, 1, 0, 2, 1, 0, 0]` |
| `6` | `76` | Pop `5` (`ans[5]=1`), pop `2` (`ans[2]=4`) | `[6:76]` | `[1, 1, 4, 2, 1, 1, 0]` |

## Three Practical Rules

First, always **store indices rather than values** so you get both `nums[idx]` and spans like `i - idx` (crucial for LC 739, LC 84, and LC 42). Second, derive stack direction naturally: searching for the next greater element pops smaller tops (leaving a decreasing stack), while searching for the next smaller element pops larger tops (leaving an increasing stack). Third, watch strict `>` vs `>=` on duplicates, and remember the clean sentinel trick of appending `0` in Largest Rectangle in Histogram (LC 84) to flush remaining bars automatically.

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

**Q: Why is Monotonic Stack O(n) instead of O(n²) even with a while loop inside a for loop?**

Each index is pushed onto the stack exactly once and popped at most once. Summing all push and pop operations across the entire run never exceeds 2n, guaranteeing strict O(n) total time.

**Q: How can I instantly tell whether to use an increasing stack or decreasing stack?**

Ask what kind of newcomer resolves the waiting top: to find the Next Greater Element, a larger newcomer pops smaller tops, leaving a decreasing stack; to find the Next Smaller Element, a smaller newcomer pops larger tops, leaving an increasing stack.

**Q: Why do Monotonic Stack templates almost always store indices instead of values?**

An index gives you both the value via nums[idx] and positional spans like i - idx needed for days waited (LC 739), histogram width (LC 84), and trapped water width (LC 42).

**Q: When duplicate elements exist, should the pop condition use strict > or >=?**

Match the problem semantics. Strict 'next warmer day' (LC 739) requires strict >. When counting subarrays per minimum element (LC 907), use strict < on one boundary and <= on the other so duplicate minimums aren't double-counted.

**Q: Why do solutions to Largest Rectangle in Histogram (LC 84) pad 0 sentinels at the ends?**

Appending 0 at the end flushes every remaining bar out of the stack cleanly at the finish; prepending 0 ensures the stack never becomes empty, eliminating special-case empty-stack width checks.

**Q: What is the difference between a Monotonic Stack and a Monotonic Queue?**

A Monotonic Stack operates only at one end to find nearest greater/smaller boundaries (LC 739, LC 84, LC 42). A Monotonic Queue uses a deque to pop stale values from the back AND expire out-of-window indices from the front, solving Sliding Window Maximum (LC 239) and negative-sum shortest subarray (LC 862) in O(n).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
