# #739 每日温度 (Daily Temperatures)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/daily-temperatures/](https://leetcode.cn/problems/daily-temperatures/)

每日温度是单调栈（Next Greater Element）的教科书范例：用栈按气温非递增顺序保存尚未找到更暖日期的下标，一旦遇到更高温便连续弹栈结算天数差，将 O(n²) 暴力查询降至严格 O(n) 时间与 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(n)` | `O(n)` |

![#739 每日温度 Whiteboard](../../../assets/whiteboard/monotonicStack-zh.jpg)

## 题目核心要求

给定连续多天的气温记录数组，请你计算对于每一天而言，至少还要向后等待多少天才能迎来一个气温严格更高的日子；如果之后再也没有更暖和的一天，该位置填 0。

如果顺着题目字面意思去写，对于每一天 i 我们都可以往后逐天查看，直到遇见第一个气温严格大于 temperatures[i] 的日子 j，然后填上 j - i。这种双重循环在气温一路走低的情况下（例如从 30 度每天降 1 度持续几万天），几乎每一天都要向后遍历到数组末尾，时间复杂度会飙升到 O(n²)，在大规模数据下直接超时。

想把时间降到 O(n)，我们需要换一个更聪明的视角：与其主动站在今天往未来张望，不如让那些「还没等到升温的日子」先排队等候，等到未来某一天气温突然升高时，一次性回头帮所有比今天冷的历史日子结算答案。

用来存放这些「等待升温的候选日期」的容器，正是一个单调递减栈。栈里存放的不是温度数值本身，而是对应的日期下标（因为最后要算的是天数差，而且拿着下标随时能查回温度）。每当遍历到第 i 天时，我们拿今天的温度 temperatures[i] 与栈顶那一天 prev 的温度比较：只要今天更暖和，说明第 prev 天苦苦等待的第一个更暖日终于出现了！我们立刻把 prev 弹出栈，并把答案 answer[prev] 填成 i - prev。

这个弹出动作要用 while 循环持续进行，因为今天这一波大幅升温可能同时满足了栈里前面好几个较冷日期的期待。等到栈空了，或者栈顶那一天的温度已经不低于今天了，我们就把今天的下标 i 压入栈中继续等待属于它的更暖日。由于每一天最多入栈一次、最多出栈一次，哪怕里面套了一层 while 循环，整趟算法的总操作次数也严格控制在 2n 以内。最后还留在栈里的下标说明直到最后一天也没等到更暖天气，它们在初始化为全 0 的答案数组里正好自然保持 0。

## 手算推演示例

我们拿一组连续六天的气温 [20, 22, 19, 18, 25, 21] 来现场演示。先初始化答案数组 answer = [0, 0, 0, 0, 0, 0] 和空栈 stack = []。

第 0 天气温 20，栈为空，下标 0 入栈，stack = [0]。第 1 天气温 22，高于栈顶第 0 天的 20，于是弹出下标 0 并记录 answer[0] = 1 - 0 = 1；栈空后把下标 1 入栈，stack = [1]。

第 2 天气温 19 不高于 22，下标 2 入栈，stack = [1, 2]。第 3 天气温 18 不高于 19，下标 3 入栈，stack = [1, 2, 3]。你会发现栈内下标对应的温度依次是 22、19、18，严格保持单调递减。

第 4 天突然迎来 25 度高温！它先击败栈顶第 3 天的 18，弹出 3 填上 answer[3] = 4 - 3 = 1；接着击败第 2 天的 19，弹出 2 填上 answer[2] = 4 - 2 = 2；再接着击败第 1 天的 22，弹出 1 填上 answer[1] = 4 - 1 = 3；最后栈空，下标 4 入栈，stack = [4]。第 5 天气温 21 低于 25，下标 5 入栈，stack = [4, 5]。遍历结束，4 和 5 号位置保留 0，最终返回 [1, 3, 2, 1, 0, 0]。

**复杂度分析**: `O(n)` / `O(n)` — 数组中每个下标恰好入栈一次、最多出栈一次，均摊每个元素的处理代价为 O(1)，因此总时间复杂度严格为 O(n)。最坏情况下单调递减序列会让全部 n 个下标同时停留在栈中，辅助空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 如果相邻两天的温度完全相等，为什么不能触发弹栈？**

题目要求寻找的是气温「严格更高」的日子，如果今天和栈顶那一天的温度相同，栈顶那一天依然没有等到升温，所以我们必须保留它在栈里继续等待后续更高的温度。因此比较条件必须严格写成 temperatures[i] > temperatures[stackTop]。

**Q: 有没有办法不额外开栈，做到 O(1) 额外空间复杂度？**

可以的。我们可以从右向左倒序遍历，利用已经算好的 answer 数组做跳跃：如果右侧紧挨着的一天温度不够高，且那一天记录着它要等 answer[j] 天才升温，我们就可以直接跳到 j + answer[j] 继续比较，跳过中间所有更冷的日子。不过在面试里，单调栈写法因为通用性最强，通常依然是首选标准答案。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
