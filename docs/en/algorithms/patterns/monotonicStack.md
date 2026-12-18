# Monotonic Stack (单调栈)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Monotonic Stack is a standard stack that pops elements whenever a new value would break sorted order, keeping its contents strictly increasing or decreasing. It turns O(n²) brute-force searches for the Next Greater or Next Smaller Element into an amortized O(n) single pass.

This technique drives stock-span calculators, histogram largest-rectangle layout engines, expression precedence parsing, and classic interview problems like Daily Temperatures and Trapping Rain Water.

The core intuition to remember first is simple: incoming elements settle answers for waiting stack elements, and because every index enters and leaves the stack at most once, total work stays bounded by 2n.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(n)` | `O(n)` |

![Monotonic Stack Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-en.jpg)

## Waiting for a Warmer Day

Suppose you are checking a 7-day temperature forecast `[73, 74, 75, 71, 69, 72, 76]` to plan a weekend trip, and for every day you want to know how many days you must wait until a strictly warmer day arrives—the exact setup of LeetCode 739 Daily Temperatures.

A brute-force nested scan looks forward from every single day, degrading to $O(n^2)$ on a long cooling streak. **Monotonic Stack** flips the perspective: instead of past days searching forward, each **new incoming day settles waiting past days** stored on a stack.

Keep indices of days that have not yet seen a warmer temperature inside a stack. Whenever today is warmer than the top waiting day, pop that top index and record `i - prev` as its waiting span. Repeat until the stack is empty or the top is at least as warm as today, then push today onto the stack.

## Why It Runs in Strict O(n) Time

Notice how the surviving elements on the stack—`75, 71, 69` in the whiteboard diagram—always stay sorted from bottom to top in **monotonically decreasing** order. Let's trace `[73, 74, 75, 71, 69, 72, 76]` step by step:

| Index `i` (Temp) | Pop actions (`temp[i] > temp[top]`) | Answers settled | Stack indices after push (temps) |
| --- | --- | --- | --- |
| `0` (`73`) | Empty | None | `[0]` (`73`) |
| `1` (`74`) | Pop `0` (`73 < 74`) | `ans[0] = 1` | `[1]` (`74`) |
| `2` (`75`) | Pop `1` (`74 < 75`) | `ans[1] = 1` | `[2]` (`75`) |
| `3` (`71`) | `75 >= 71`, no pop | None | `[2, 3]` (`75, 71`) |
| `4` (`69`) | `71 >= 69`, no pop | None | `[2, 3, 4]` (`75, 71, 69`) |
| `5` (`72`) | Pop `4` (`69`), Pop `3` (`71`) | `ans[4] = 1`, `ans[3] = 2` | `[2, 5]` (`75, 72`) |
| `6` (`76`) | Pop `5` (`72`), Pop `2` (`75`) | `ans[5] = 1`, `ans[2] = 4` | `[6]` (`76`) |

Every index enters the stack once and leaves at most once. Even when a single hot day triggers a cascade of pops, total pushes plus pops across the whole array can never exceed $2n$—guaranteeing amortized $O(n)$ time and $O(n)$ space.

**Always push array indices—not raw values—onto a monotonic stack**, because an index gives you both `nums[idx]` and instant distance/width arithmetic.

| Goal | Stack Order (Bottom → Top) | Pop Condition | Classic Problems |
| --- | --- | --- | --- |
| Next Greater Element | Monotonically decreasing | `nums[i] > nums[top]` | Daily Temperatures, Next Greater I/II |
| Next Smaller Element | Monotonically increasing | `nums[i] < nums[top]` | Final Prices, Sum of Subarray Minimums |
| Both Nearest Smaller Bounds | Monotonically increasing | `nums[i] < nums[top]` | Largest Rectangle in Histogram |
| Both Nearest Greater Bounds | Monotonically decreasing | `nums[i] > nums[top]` | Trapping Rain Water (layer-by-layer) |

## Where Monotonic Stacks Power Real-World Engineering

**Financial Stock-Span Engines** track consecutive breakout spans and nearest historical resistance peaks on live K-line streams in amortized $O(1)$ per tick.

**Layout & Computer Vision Engines** find maximal empty bounding rectangles inside binary occupancy grids (for OCR segmentation, map label placement, and CAD floor plans) by converting each row into a histogram and running an $O(n)$ monotonic increasing stack per row.

**Compiler Expression Parsers** (such as Dijkstra's Shunting-Yard operator stack) maintain operators in monotonic precedence order, popping higher-precedence operators whenever a lower-precedence token arrives. Similarly, observability dashboards use nearest-boundary monotonic scans to measure latency spike durations and impact areas.

## Monotonic Stack vs. Monotonic Queue

A [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) pops from one end only, making Monotonic Stack ideal for finding the nearest greater or smaller boundary without expiry constraints. When you must also evict stale elements leaving a fixed sliding window from the front, switch to a [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Compare both side by side in [Monotonic Stack vs. Monotonic Queue](https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Stack vs. Queue](https://algo.codefather.cn/en/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![Monotonic Stack single-end nearest bounds vs. Monotonic Queue dual-end sliding window extrema](../../../../assets/whiteboard/monotonicStack-vs-queue-en.jpg)

## Hands-On: Daily Temperatures and Largest Rectangle

### 1. Core Template: Daily Temperatures (LC 739)

Maintain a monotonically decreasing stack of indices. Whenever `temperatures[i]` exceeds the top index's temperature, pop and record `i - prev`.

#### 💻 Monotonic Decreasing Stack: Daily Temperatures (LC 739)

<details open>
<summary><b>Python</b></summary>

```python
def daily_temperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    ans = [0] * n
    stack: list[int] = []  # 存下标，保持温度单调递减

    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function dailyTemperatures(temperatures) {
  const n = temperatures.length;
  const ans = new Array(n).fill(0);
  const stack = []; // 存下标，对应温度从栈底到栈顶单调递减

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}

// 运行多组自测
const t1 = dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]);
const t2 = dailyTemperatures([30, 40, 50, 60]);
const t3 = dailyTemperatures([90, 80, 70]);
console.log("每日温度结果:", JSON.stringify(t1), "| 单增:", JSON.stringify(t2), "| 单减:", JSON.stringify(t3));
const ok = JSON.stringify(t1) === "[1,1,4,2,1,1,0,0]" && JSON.stringify(t2) === "[1,1,1,0]" && JSON.stringify(t3) === "[0,0,0]";
console.log(ok ? "✅ 单调递减栈每日温度自测通过" : "❌ 请检查弹栈条件");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function dailyTemperatures(temperatures: number[]): number[] {
  const n = temperatures.length;
  const ans = new Array<number>(n).fill(0);
  const stack: number[] = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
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
import java.util.ArrayDeque;
import java.util.Deque;

public class DailyTemperatures {
    public static int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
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

std::vector<int> dailyTemperatures(const std::vector<int>& temperatures) {
    int n = static_cast<int>(temperatures.size());
    std::vector<int> ans(n, 0);
    std::vector<int> stack;

    for (int i = 0; i < n; ++i) {
        while (!stack.empty() && temperatures[i] > temperatures[stack.back()]) {
            int prev = stack.back();
            stack.pop_back();
            ans[prev] = i - prev;
        }
        stack.push_back(i);
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func DailyTemperatures(temperatures []int) []int {
	n := len(temperatures)
	ans := make([]int, n)
	stack := make([]int, 0, n)

	for i, temp := range temperatures {
		for len(stack) > 0 && temp > temperatures[stack[len(stack)-1]] {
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


### 2. Advanced Sentinel Pattern: Largest Rectangle in Histogram (LC 84)

For each popped bar `mid`, the current bar `i` is the first shorter bar on its right and the newly exposed stack top `left` is the first shorter bar on its left, giving width `i - left - 1`. Padding both ends with a `0` sentinel eliminates empty-stack checks and flushes every remaining bar automatically at the end.

![Padding 0 sentinels at both ends eliminates empty-stack checks and flushes trailing bars](../../../../assets/whiteboard/monotonicStack-sentinel-en.jpg)

![Popping bar mid in Largest Rectangle reveals nearest shorter left and right walls with width i - left - 1](../../../../assets/whiteboard/monotonicStack-histogram-bounds-en.jpg)

#### 💻 Monotonic Increasing Stack + Sentinels: Largest Rectangle (LC 84)

<details open>
<summary><b>Python</b></summary>

```python
def largest_rectangle_area(heights: list[int]) -> int:
    padded = [0] + heights + [0]
    stack = [0]  # 存下标，保持高度单调递增
    max_area = 0

    for i in range(1, len(padded)):
        while padded[i] < padded[stack[-1]]:
            h = padded[stack.pop()]
            width = i - stack[-1] - 1
            max_area = max(max_area, h * width)
        stack.append(i)
    return max_area
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function largestRectangleArea(heights) {
  // 头尾各补一个 0 哨兵：头 0 防栈空，尾 0 强制清空全部残留柱子
  const padded = [0, ...heights, 0];
  const stack = [0]; // 存下标，对应高度单调递增
  let maxArea = 0;

  for (let i = 1; i < padded.length; i++) {
    while (padded[i] < padded[stack[stack.length - 1]]) {
      const h = padded[stack.pop()];
      const left = stack[stack.length - 1];
      const width = i - left - 1;
      const area = h * width;
      if (area > maxArea) maxArea = area;
    }
    stack.push(i);
  }
  return maxArea;
}

// 运行多组自测
const a1 = largestRectangleArea([2, 1, 5, 6, 2, 3]); // 5*2 = 10
const a2 = largestRectangleArea([2, 4]);             // 4*1 or 2*2 = 4
const a3 = largestRectangleArea([1, 1, 1, 1]);       // 1*4 = 4
console.log("最大矩形面积:", { case1: a1, case2: a2, case3: a3 });
console.log(a1 === 10 && a2 === 4 && a3 === 4 ? "✅ 柱状图最大矩形哨兵写法自测通过" : "❌ 请检查宽度计算");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function largestRectangleArea(heights: number[]): number {
  const padded = [0, ...heights, 0];
  const stack: number[] = [0];
  let maxArea = 0;

  for (let i = 1; i < padded.length; i++) {
    while (padded[i] < padded[stack[stack.length - 1]]) {
      const h = padded[stack.pop()!];
      const left = stack[stack.length - 1];
      maxArea = Math.max(maxArea, h * (i - left - 1));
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
import java.util.ArrayDeque;
import java.util.Deque;

public class LargestRectangleHistogram {
    public static int largestRectangleArea(int[] heights) {
        int n = heights.length;
        int[] padded = new int[n + 2];
        System.arraycopy(heights, 0, padded, 1, n);

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        int maxArea = 0;

        for (int i = 1; i < padded.length; i++) {
            while (padded[i] < padded[stack.peek()]) {
                int h = padded[stack.pop()];
                int width = i - stack.peek() - 1;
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
#include <vector>

int largestRectangleArea(const std::vector<int>& heights) {
    std::vector<int> padded;
    padded.reserve(heights.size() + 2);
    padded.push_back(0);
    padded.insert(padded.end(), heights.begin(), heights.end());
    padded.push_back(0);

    std::vector<int> stack = {0};
    int maxArea = 0;

    for (int i = 1; i < static_cast<int>(padded.size()); ++i) {
        while (padded[i] < padded[stack.back()]) {
            int h = padded[stack.back()];
            stack.pop_back();
            int width = i - stack.back() - 1;
            maxArea = std::max(maxArea, h * width);
        }
        stack.push_back(i);
    }
    return maxArea;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func LargestRectangleArea(heights []int) int {
	padded := make([]int, len(heights)+2)
	copy(padded[1:], heights)

	stack := []int{0}
	maxArea := 0

	for i := 1; i < len(padded); i++ {
		for padded[i] < padded[stack[len(stack)-1]] {
			h := padded[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			width := i - stack[len(stack)-1] - 1
			if area := h * width; area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}
	return maxArea
}
```

</details>


## High-Frequency Variants and What to Learn Next

Three popular extensions follow the exact same blueprint: **circular arrays** (iterate `2 * n` steps with `i % n`), **row-wise Trapping Rain Water** (decreasing stack finds left wall and right wall for each popped trough), and **lexicographically smallest string greedy removal** (increasing stack pops larger leading digits while removals remain).

Next, master [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cover sliding-window extrema, review [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and solve [Daily Temperatures](https://algo.codefather.cn/en/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Largest Rectangle in Histogram](https://algo.codefather.cn/en/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Trapping Rain Water](https://algo.codefather.cn/en/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#739 Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) (Medium)
- [#84 Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) (Hard)
- [#42 Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) (Hard)
- [#496 Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) (Easy)
- [#503 Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/) (Medium)

## Frequently Asked Questions

**Q: What problem signals point immediately to a Monotonic Stack?**

Whenever each element needs its nearest greater or smaller neighbor to the left or right—or expands outward until blocked by a shorter/taller bar (histograms, rain water, subarray min sums)—reach for a Monotonic Stack.

**Q: How should I explain why Monotonic Stack is O(n) despite having a while loop inside a for loop?**

Use an amortized accounting argument: each of the n indices is pushed once and popped at most once across the entire run. Total while-loop iterations across all outer steps cannot exceed n, bounding total work to 2n = O(n).

**Q: In Largest Rectangle in Histogram, why is the width i - left - 1 instead of i - left?**

Both left and i are strictly shorter than mid and therefore excluded. The valid span is the open interval (left, i), which covers indices [left + 1 .. i - 1] and has exact length i - left - 1.

**Q: Trapping Rain Water can be solved with either Monotonic Stack or Two Pointers—which is better in an interview?**

Two Pointers is shorter and runs in O(1) space, making it great for live coding. Knowing the Monotonic Stack layer-by-layer solution as well lets you connect Trapping Rain Water directly with Largest Rectangle in Histogram.

**Q: For circular arrays like Next Greater Element II (LC 503), do I need to physically duplicate the array?**

No—simply loop i from 0 to 2n - 1, access nums[i % n], and only push indices during the first pass (i < n). The second pass settles any remaining elements in O(n) space.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
