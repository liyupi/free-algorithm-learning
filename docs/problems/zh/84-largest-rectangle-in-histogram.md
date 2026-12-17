# #84 柱状图中最大的矩形 (Largest Rectangle in Histogram)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/largest-rectangle-in-histogram/](https://leetcode.cn/problems/largest-rectangle-in-histogram/)

柱状图中最大的矩形利用单调递增栈加末尾零高度哨兵，在每根柱子出栈瞬间同时锁定左右两侧第一个更矮柱子的位置并结算其最大延伸面积，将 O(n²) 双向扩散优化为单趟 O(n) 时间与 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | stack | `O(n)` | `O(n)` |

## 题目核心要求

给定一组代表紧挨着排列的竖直木板高度的非负整数数组，每块木板宽度为 1。请你找出在这幅柱状图轮廓内部能够框出来的最大完整矩形面积。

决定一个矩形面积的两个要素是高度和宽度。如果我们固定把第 k 根柱子的高度 heights[k] 当作矩形的顶边高度，那么这个矩形最多能往左延伸到哪里、往右延伸到哪里？答案非常直观：只要旁边的柱子不比它矮就可以继续扩张，一旦撞上左侧第一根严格更矮的柱子 leftBound 或者右侧第一根严格更矮的柱子 rightBound，扩张就必须立刻停止，因此以第 k 根柱子为限高能撑出的最大宽度正好是 rightBound - leftBound - 1。

暴力做法是对每根柱子分别向左右两头线性寻找第一个更矮的柱子，最坏耗时 O(n²)。为了把时间压进 O(n)，我们正好可以把上一题「每日温度」的单调栈思路反过来用——维护一个存放柱子下标的**单调递增栈**。

当新遍历到的柱子高度 currHeight 小于栈顶柱子 mid 的高度时，奇妙的事情发生了：对于栈顶这根即将被弹出的柱子 mid 而言，当前下标 i 正是它右侧第一个严格比它矮的柱子（rightBound = i）！与此同时，因为栈内柱子高度始终保持单调递增，把 mid 弹出之后露出来的新栈顶，恰好就是 mid 左侧第一个比它矮（或相等）的边界位置 leftBound！如果弹出 mid 后栈已经空了，说明 mid 左边一路到底都没有比它更矮的柱子，它能够一直延伸到下标 0，此时宽度直接就是 i；否则宽度就是 i - stackTop - 1。

还有一个非常优雅的收尾技巧，能帮我们省掉循环结束后单独清理残留栈元素的重复代码：我们让主循环下标 i 从 0 一直走到 n（多走一步），在 i === n 时假想末尾站着一根高度为 0 的虚拟矮柱。因为所有真实柱子高度都不小于 0，这根高度为 0 的哨兵会在最后一步把栈里所有尚未结算的高柱子全部逼出栈并计算面积，既不篡改原始输入数组，又让整个核心逻辑浓缩在短短十几行之内。

## 手算推演示例

我们用高度数组 [3, 1, 4, 5, 2] 来亲手演练一遍，数组长度 n = 5，循环下标 i 从 0 走到 5（i = 5 时虚拟高度为 0）。初始时栈为空，maxArea = 0。

i = 0 时高度为 3，栈空直接入栈，stack = [0]。i = 1 时高度为 1，小于栈顶高度 3，于是弹出下标 0（高度 3）：弹出后栈变空，宽度直接等于 i = 1，面积 3 × 1 = 3，maxArea 更新为 3；随后把下标 1 入栈，stack = [1]。

接下来 i = 2（高度 4）和 i = 3（高度 5）依次升高，保持递增顺序直接入栈，stack = [1, 2, 3]。

来到 i = 4（高度 2），它比栈顶矮，连续触发弹栈：先弹出下标 3（高度 5），新栈顶是 2，宽度为 4 - 2 - 1 = 1，面积 5 × 1 = 5，maxArea 更新为 5；继续比较，2 仍小于新栈顶下标 2 的高度 4，弹出下标 2（高度 4），新栈顶变成 1，宽度为 4 - 1 - 1 = 2，面积 4 × 2 = 8，maxArea 刷新为 8；此时 2 不小于栈顶下标 1 的高度 1，停止弹栈并将下标 4 入栈，stack = [1, 4]。

最后一步 i = 5 派出高度 0 的虚拟哨兵清理全场：先弹出下标 4（高度 2），新栈顶是 1，宽度 5 - 1 - 1 = 3，面积 2 × 3 = 6；再弹出下标 1（高度 1），栈变空，宽度等于 5，面积 1 × 5 = 5。整趟遍历结束，最大矩形面积定格在 8。

**复杂度分析**: `O(n)` / `O(n)` — 每根柱子的下标最多入栈一次、出栈一次，弹栈时计算面积仅需常数次算术运算，整体时间复杂度为严格 O(n)。最坏情况下高度单调递增，栈中同时保存 n 个下标，空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 如果相邻几根柱子高度完全相同，按严格小于出栈会不会漏算最宽面积？**

绝对不会漏算。虽然靠左的那根等高柱子在出栈时，它的左边界可能只算到了紧邻的同高柱子，但这一整段连续等高柱子中最靠右的那一根在最后出栈时，前面那些等高柱子全都不比它矮，最终它会准确拿到覆盖整段等高区域的完整左边界与右边界，所以全局最大面积一定会被精准算到。

**Q: 这道题和二维矩阵中的「最大矩形（第 85 题）」有什么联系？**

第 85 题可以直接降维调用本题的 O(n) 单调栈函数。只要把矩阵从第 0 行逐行往下累加每一列连续 1 的高度，每一行就会形成一幅完整的柱状图，对每一行调用一次 largestRectangleArea 并取最大值，就能在 O(rows · cols) 时间内直接攻克第 85 题。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
