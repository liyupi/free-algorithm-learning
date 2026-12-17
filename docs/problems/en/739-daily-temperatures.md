# #739 Daily Temperatures (每日温度)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/daily-temperatures/](https://leetcode.com/problems/daily-temperatures/)

Daily Temperatures is the textbook monotonic decreasing stack pattern: store unresolved day indices on a stack and pop whenever a warmer day arrives to record index gaps, dropping O(n²) scans to O(n) time and space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | stack | `O(n)` | `O(n)` |

![#739 Daily Temperatures Whiteboard](../../../assets/whiteboard/monotonicStack-en.jpg)

## Original Summary

Given an array of daily temperatures, return an array where each entry tells how many days you must wait after that day to see a strictly warmer temperature, or 0 if no warmer day follows.

The straightforward solution checks every future day for each index i until a warmer day appears. On a long cooling streak, nearly every day scans all the way to the end of the array, degrading to O(n²) time.

Flipping the perspective turns this into a clean O(n) pass. Instead of looking forward from day i, keep a waiting list of past days that have not yet seen a warmer temperature. Whenever a warmer day arrives, resolve all waiting days colder than today in one sweep.

That waiting list forms a monotonic decreasing stack storing day indices (indices let us both look up temperatures and compute day differences directly). On day i, while the stack is non-empty and temperatures[i] is strictly greater than temperatures[stack.top()], we pop prev and record answer[prev] = i - prev.

Once the stack is empty or its top day is at least as warm as today, we push i onto the stack so it can wait for its own warmer day. Even though a while loop sits inside the for loop, each index enters the stack once and leaves at most once, guaranteeing O(n) total operations. Any indices left sitting in the stack at the end never encounter a warmer day and stay at their initialized value of 0.

## Fresh Dry-Run Example

Let us trace temperatures = [20, 22, 19, 18, 25, 21] with answer initialized to [0, 0, 0, 0, 0, 0] and an empty stack.

Day 0 (20°) pushes 0 -> stack = [0]. Day 1 (22°) is warmer than day 0 (20°), so we pop 0, set answer[0] = 1 - 0 = 1, and push 1 -> stack = [1]. Day 2 (19°) and day 3 (18°) are cooler than the stack top, so both get pushed -> stack = [1, 2, 3] (temperatures 22, 19, 18 in decreasing order).

Day 4 (25°) triggers a cascade of pops: 25 > 18 pops 3 (answer[3] = 4 - 3 = 1), 25 > 19 pops 2 (answer[2] = 4 - 2 = 2), and 25 > 22 pops 1 (answer[1] = 4 - 1 = 3), before pushing 4 -> stack = [4]. Day 5 (21°) is cooler than 25°, pushing 5 -> stack = [4, 5]. The loop finishes with days 4 and 5 remaining 0, returning [1, 3, 2, 1, 0, 0].

**Complexity**: `O(n)` / `O(n)` — Each index is pushed once and popped at most once, amortizing to O(1) per element and O(n) overall time. In a strictly cooling sequence, the stack stores all n indices, giving O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def daily_temperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    answer = [0] * n
    stack: list[int] = []

    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            prev = stack.pop()
            answer[prev] = i - prev
        stack.append(i)
    return answer
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function dailyTemperatures(temperatures) {
  const n = temperatures.length;
  const answer = new Array(n).fill(0);
  const stack = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop();
      answer[prev] = i - prev;
    }
    stack.push(i);
  }
  return answer;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function dailyTemperatures(temperatures: number[]): number[] {
  const n = temperatures.length;
  const answer: number[] = new Array(n).fill(0);
  const stack: number[] = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      answer[prev] = i - prev;
    }
    stack.push(i);
  }
  return answer;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prev = stack.pop();
                answer[prev] = i - prev;
            }
            stack.push(i);
        }
        return answer;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        int n = static_cast<int>(temperatures.size());
        vector<int> answer(n, 0);
        stack<int> st;

        for (int i = 0; i < n; ++i) {
            while (!st.empty() && temperatures[i] > temperatures[st.top()]) {
                int prev = st.top();
                st.pop();
                answer[prev] = i - prev;
            }
            st.push(i);
        }
        return answer;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func dailyTemperatures(temperatures []int) []int {
	n := len(temperatures)
	answer := make([]int, n)
	stack := make([]int, 0, n)

	for i, temp := range temperatures {
		for len(stack) > 0 && temp > temperatures[stack[len(stack)-1]] {
			prev := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			answer[prev] = i - prev
		}
		stack = append(stack, i)
	}
	return answer
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must the pop comparison be strictly greater (>) instead of >=?**

The problem requires a strictly warmer day. If today's temperature merely equals the top day's temperature, the earlier day is still waiting for a higher temperature, so it must stay on the stack until a strictly larger value arrives.

**Q: Is there an O(1) extra space solution without an explicit stack?**

Yes! Scanning right to left lets you reuse the answer array itself as jump pointers: if temperatures[j] <= temperatures[i], jump directly to j + answer[j] (or stop if answer[j] == 0). Still, the monotonic stack solution is the most reusable template across related interview problems.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
