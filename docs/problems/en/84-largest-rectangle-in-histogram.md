# #84 Largest Rectangle in Histogram (柱状图中最大的矩形)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/largest-rectangle-in-histogram/](https://leetcode.com/problems/largest-rectangle-in-histogram/)

Largest Rectangle in Histogram uses a monotonic increasing stack with a trailing virtual zero-height bar so each popped bar immediately knows both its left and right smaller boundaries, finding the maximum area in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | stack | `O(n)` | `O(n)` |

## Original Summary

Given an array of non-negative integers representing adjacent histogram bar heights of width 1, find the area of the largest rectangle that fits completely inside the histogram.

Every maximal rectangle inside a histogram has its height limited by at least one bar inside it. Fix bar mid as the limiting height: it can expand left until hitting the first strictly shorter bar leftBound, and right until hitting the first strictly shorter bar rightBound. Its widest possible span is therefore rightBound - leftBound - 1.

Finding both boundaries by scanning left and right for each bar takes O(n²) time. To solve this in a single O(n) sweep, we invert the Daily Temperatures pattern and maintain a **monotonic increasing stack** of bar indices.

Whenever the current bar height currHeight drops below the height of the bar at the stack top (mid), two boundaries click into place at once. First, the current index i is the first strictly shorter bar to mid's right (rightBound = i). Second, after popping mid, the new stack top sits directly to mid's left as its left boundary—or if the stack becomes empty, nothing to mid's left is shorter, so mid spans all the way from index 0 with width i. Otherwise its width is i - newStackTop - 1.

A clean sentinel trick removes all duplicate post-loop cleanup: let i iterate from 0 through n inclusive, treating i === n as a virtual bar of height 0. Because every real bar has height >= 0, that trailing zero forces every remaining bar off the stack and evaluates its area without mutating the input array.

## Fresh Dry-Run Example

Let us trace heights = [3, 1, 4, 5, 2] (n = 5), iterating i from 0 through 5 with a virtual height 0 at i = 5. Start with an empty stack and maxArea = 0.

At i = 0 (h = 3), push 0 -> stack = [0]. At i = 1 (h = 1 < 3), pop 0 (height 3); the stack is now empty so width = 1, area = 3, maxArea = 3. Push 1 -> stack = [1]. At i = 2 (h = 4) and i = 3 (h = 5), heights climb monotonically, giving stack = [1, 2, 3].

At i = 4 (h = 2), pops cascade: popping 3 (height 5) reveals top 2, so width = 4 - 2 - 1 = 1, area = 5, maxArea = 5. Next, 2 < heights[2] = 4 pops 2 (height 4) revealing top 1, so width = 4 - 1 - 1 = 2, area = 8, updating maxArea = 8. Since 2 >= heights[1] = 1, popping stops and we push 4 -> stack = [1, 4].

Finally, at i = 5 (virtual h = 0), popping 4 (height 2) with top 1 gives width = 5 - 1 - 1 = 3, area = 6; popping 1 (height 1) empties the stack, giving width = 5, area = 5. The algorithm returns 8.

**Complexity**: `O(n)` / `O(n)` — Every bar index is pushed once and popped once with O(1) area math per pop, yielding O(n) total time. A monotonically increasing histogram stores all n indices on the stack, using O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def largest_rectangle_area(heights: list[int]) -> int:
    n = len(heights)
    stack: list[int] = []
    max_area = 0

    for i in range(n + 1):
        curr_height = 0 if i == n else heights[i]
        while stack and curr_height < heights[stack[-1]]:
            h = heights[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            if h * width > max_area:
                max_area = h * width
        stack.append(i)
    return max_area
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function largestRectangleArea(heights) {
  const n = heights.length;
  const stack = [];
  let maxArea = 0;

  for (let i = 0; i <= n; i++) {
    const currHeight = i === n ? 0 : heights[i];
    while (stack.length > 0 && currHeight < heights[stack[stack.length - 1]]) {
      const h = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, h * width);
    }
    stack.push(i);
  }
  return maxArea;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function largestRectangleArea(heights: number[]): number {
  const n = heights.length;
  const stack: number[] = [];
  let maxArea = 0;

  for (let i = 0; i <= n; i++) {
    const currHeight = i === n ? 0 : heights[i];
    while (stack.length > 0 && currHeight < heights[stack[stack.length - 1]]) {
      const h = heights[stack.pop()!];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, h * width);
    }
    stack.push(i);
  }
  return maxArea;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length;
        Deque<Integer> stack = new ArrayDeque<>();
        int maxArea = 0;

        for (int i = 0; i <= n; i++) {
            int currHeight = (i == n) ? 0 : heights[i];
            while (!stack.isEmpty() && currHeight < heights[stack.peek()]) {
                int h = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, h * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <stack>
#include <vector>
using namespace std;

class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = static_cast<int>(heights.size());
        stack<int> st;
        int maxArea = 0;

        for (int i = 0; i <= n; ++i) {
            int currHeight = (i == n) ? 0 : heights[i];
            while (!st.empty() && currHeight < heights[st.top()]) {
                int h = heights[st.top()];
                st.pop();
                int width = st.empty() ? i : i - st.top() - 1;
                maxArea = max(maxArea, h * width);
            }
            st.push(i);
        }
        return maxArea;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func largestRectangleArea(heights []int) int {
	n := len(heights)
	stack := make([]int, 0, n+1)
	maxArea := 0

	for i := 0; i <= n; i++ {
		currHeight := 0
		if i < n {
			currHeight = heights[i]
		}
		for len(stack) > 0 && currHeight < heights[stack[len(stack)-1]] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}
			if h*width > maxArea {
				maxArea = h * width
			}
		}
		stack = append(stack, i)
	}
	return maxArea
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: When consecutive bars have identical heights, does popping only on strict < miss the widest rectangle?**

Never. Although an earlier equal-height bar may compute a narrower width if it pops after a duplicate, the leftmost equal bar stays below the later ones—and when the rightmost equal bar pops (or the leftmost pops last), the full span covering all identical bars is computed accurately, guaranteeing the true maximum is captured.

**Q: How does this connect to Maximal Rectangle in a 2D binary matrix (LC 85)?**

LC 85 reduces directly to this problem: accumulate consecutive 1s vertically row by row to form a histogram at each row, then call largestRectangleArea on each row for an O(rows · cols) solution.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
