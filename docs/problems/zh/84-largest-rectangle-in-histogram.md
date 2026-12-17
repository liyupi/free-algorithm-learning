# #84 柱状图中最大的矩形 (Largest Rectangle in Histogram)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/largest-rectangle-in-histogram/](https://leetcode.cn/problems/largest-rectangle-in-histogram/)

柱状图中最大的矩形用单调递增栈配合末尾 0 高度哨兵，每根柱子出栈瞬间同时锁定左右两头第一个更矮柱子并结算面积，把 O(n²) 双向扩散压缩到单趟 O(n) 时间和 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | stack | `O(n)` | `O(n)` |

## 题目核心要求

给你一组紧挨着摆成一排的竖直木板高度，每块木板宽度都是 1。请你算出在这排木板组成的轮廓里面，最多能框出多大面积的完整矩形。

## 固定高度，看能铺多宽

想象鱼皮想在一面高低不齐的木板围栏上贴一张面积最大的完整矩形海报。如果决定海报的高度就按第 `k` 块木板 `heights[k]` 来定，那这张海报最多能往左、往右伸多宽？

答案特别直白，只要旁边的木板不比它矮就能继续往外铺，一旦撞上左边第一块更矮的木板 `leftBound`，或者右边第一块更矮的木板 `rightBound`，就必须立刻停手。

所以以第 `k` 块木板为限高撑出的最大宽度，正好是 `rightBound - leftBound - 1`。如果每块木板都傻傻往左右两边扫一遍，最坏就是 $O(n^2)$。

## 单调递增栈，一次拿齐边界

要把时间压到 $O(n)$，正好可以把上一题「每日温度」的单调栈反过来用，维护一个存柱子下标的**单调递增栈**。

当新遍历到的柱子高度 `currHeight` 小于栈顶柱子的高度时，好戏就来了。对于即将被弹出的这根栈顶柱子来说，当前下标 `i` 正是它右边第一根严格更矮的柱子（`rightBound = i`）。

与此同时，因为栈里的柱子高度一路递增，把它弹出后露出来的新栈顶，恰好就是它左边第一根比它矮（或等高）的拦路边界 `leftBound`！

**一根柱子出栈的那一瞬间，它的左边界和右边界同时揭晓，面积当场就能算出来。**

如果弹出后栈彻底空了，说明它左边一路到底没有更矮的柱子拦路，能直接铺到下标 `0`，宽度就是 `i`；否则宽度就是 `i - stackTop - 1`。

## 末尾加一根虚拟矮柱

为了省掉循环结束后再单独清理残留栈元素的麻烦，我们让循环下标 `i` 多走一步走到 `n`，假想在 `i === n` 处站着一根高度为 `0` 的虚拟矮柱。

因为所有真实木板高度都不小于 `0`，这根虚拟矮柱会在最后一步把栈里还没结算的高柱子全逼出来算完面积。原数组一丁点不用改，核心代码十几行就收工！

## 手算推演示例

拿高度数组 `[3, 1, 4, 5, 2]`（长度 `n = 5`）亲手走一遍，下标 `i` 从 `0` 走到 `5`，到 `i = 5` 时假想高度为 `0`。初始 `stack = []`、`maxArea = 0`。

`i = 0` 高度为 `3`，栈空直接入栈，`stack = [0]`。`i = 1` 高度为 `1` 小于栈顶 `3`，弹出 `0`（高度 `3`）后栈变空，宽度直接等于 `i = 1`，算出面积 `3 × 1 = 3`，`maxArea` 刷成 `3`，随后 `1` 入栈，`stack = [1]`。

接着 `i = 2`（高度 `4`）和 `i = 3`（高度 `5`）越长越高，顺着压进栈里，`stack = [1, 2, 3]`。

来到 `i = 4`（高度 `2`），它比栈顶矮，直接触发连环弹栈！先弹出 `3`（高度 `5`），新栈顶是 `2`，宽度 `4 - 2 - 1 = 1`，面积 `5`，`maxArea` 刷新为 `5`。

继续比，`2` 还是小于新栈顶 `2` 的高度 `4`，再弹出 `2`（高度 `4`），新栈顶变成 `1`，宽度 `4 - 1 - 1 = 2`，面积 `4 × 2 = 8`，`maxArea` 冲到 `8`！此时 `2 >= 1` 停手，压入 `4`，`stack = [1, 4]`。

最后 `i = 5` 派出虚拟矮柱 `0` 清场。先弹 `4`（高度 `2`），新栈顶是 `1`，宽度 `5 - 1 - 1 = 3`，面积 `6`；再弹 `1`（高度 `1`），栈变空，宽度 `5`，面积 `5`。全场结束，最大面积稳稳落在 `8`。

**复杂度分析**: `O(n)` / `O(n)` — 每根柱子的下标最多入栈 1 次、出栈 1 次，出栈算面积只需常数次加减乘法，总时间复杂度严格是 O(n)。最坏情况下柱子一路递增，栈里最多同时存 n 个下标，空间复杂度为 O(n)。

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

**Q: 要是旁边有好几根一样高的柱子，按严格小于出栈会不会漏算最宽的矩形？**

绝对不会漏算。虽然靠右的等高柱子先出栈时，左边界可能暂时只算到隔壁那根同高柱子，但这一排连着的等高柱子里最靠左的那一根最后出栈时，一定能完整拿到整段区域的真实左边界和右边界，所以全局最大面积一定跑不掉。

**Q: 这道题和二维矩阵的「最大矩形（第 85 题）」有啥关系？**

第 85 题可以直接降维套用本题的 `O(n)` 函数。从第 0 行往下逐行累加每一列连续 `1` 的高度，每一行就会变成一幅完整的柱状图，挨行调一次 `largestRectangleArea` 取最大值，就能在 `O(rows · cols)` 时间内拿下第 85 题。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
