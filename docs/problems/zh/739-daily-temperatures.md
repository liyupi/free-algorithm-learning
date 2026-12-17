# #739 每日温度 (Daily Temperatures)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/daily-temperatures/](https://leetcode.cn/problems/daily-temperatures/)

每日温度是单调栈求「下一个更大元素」的入门必刷题，用单调递减栈暂存还没等到升温的日期下标，遇上更暖和的一天就连续弹栈结算天数差，把 O(n²) 压成 O(n) 时间和 O(n) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(n)` | `O(n)` |

![#739 每日温度 Whiteboard](../../../assets/whiteboard/monotonicStack-zh.jpg)

## 题目核心要求

给你一份连续多天的气温记录，请你算出对于每一天来说，至少还要往后等几天才能碰上一个更暖和的日子。如果后面再也没有比这天更热的时候，就填 0。

## 别站在今天傻等未来

鱼皮最近天冷懒得穿羽绒服，每天刷天气预报都想知道「还要熬几天才能暖和一点」。

如果顺着字面意思写两层循环，每天都往后挨天翻，直到找到第一个气温更高的日子再相减，遇到气温一路走低的寒潮（比如连降几万天），几乎每天都要扫到尾巴，时间直接飙到 $O(n^2)$ 超时。

想压缩到 $O(n)$，得反过来想。

**与其每天主动往后张望，不如让那些「还没等到升温的日子」先排队坐着，哪天突然升温了，回头一口气帮前面比今天冷的日子全把账结了！**

## 为什么单调递减栈最顺手

用来装这些「等待升温的日期」的容器，就是**单调递减栈**。注意栈里存的是**日期下标**，因为我们要算的是天数差 `i - prev`，而且拿着下标随时能去原数组查回当天的温度。

每当遍历到第 `i` 天，就拿今天的温度 `temperatures[i]` 和栈顶那一天 `prev` 比一比。只要今天更暖和，说明第 `prev` 天苦等的首个升温日终于来了，立马把 `prev` 弹出来，在 `answer[prev]` 里填上 `i - prev`。

这个弹栈动作一定要写成 `while` 循环，别手滑写成 `if`。因为今天这一波猛升温，很可能一口气治好了前面好几个冷天。

## 套了 while 为啥还是 O(n)

等栈空了，或者栈顶那天的气温已经不低于今天了，我们就把今天的下标 `i` 压进栈里，轮到它等自己的升温日。

零基础同学看到 `for` 里套 `while` 容易慌，以为又是 $O(n^2)$。其实算笔总账就明白了，每一天的下标最多只入栈 1 次、出栈 1 次，哪怕 `while` 偶尔一口气弹空好几个，整趟下来的总操作次数也绝对不超过 $2n$！

至于遍历完还留在栈里的日子，说明往后再没遇到过更热的天气，因为 `answer` 一开始全初始化成了 `0`，压根不用再管它们。

## 手算推演示例

来看一组连续 6 天的气温 `[20, 22, 19, 18, 25, 21]`。先备好全 0 的结果数组 `answer = [0, 0, 0, 0, 0, 0]` 和空栈 `stack = []`。

第 `0` 天 `20` 度，栈空直接入栈，`stack = [0]`。第 `1` 天 `22` 度比栈顶的 `20` 度高，弹出 `0` 填上 `answer[0] = 1 - 0 = 1`，随后 `1` 入栈，`stack = [1]`。

第 `2` 天 `19` 度不比 `22` 度高，下标 `2` 入栈，`stack = [1, 2]`。第 `3` 天 `18` 度也不比 `19` 度高，下标 `3` 入栈，`stack = [1, 2, 3]`。你看栈里对应的气温是 `22、19、18`，一路递减排得整整齐齐。

第 `4` 天突然升温到 `25` 度，直接触发连环弹栈！先弹 `3`（`18` 度）填上 `answer[3] = 4 - 3 = 1`，再弹 `2`（`19` 度）填上 `answer[2] = 4 - 2 = 2`，接着弹 `1`（`22` 度）填上 `answer[1] = 4 - 1 = 3`，最后栈空把 `4` 压进去，`stack = [4]`。

第 `5` 天 `21` 度比 `25` 度冷，下标 `5` 入栈。循环结束，下标 `4` 和 `5` 自然保持 `0`，最终返回 `[1, 3, 2, 1, 0, 0]`。

**复杂度分析**: `O(n)` / `O(n)` — 每个日期下标恰好入栈 1 次、最多出栈 1 次，均摊到每一天都是 O(1) 开销，总时间复杂度严格是 O(n)。最坏情况下气温一路走低，全部 n 个下标都留在栈里，辅助空间复杂度为 O(n)。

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

**Q: 要是两天温度一样高，为什么不能触发弹栈？**

题目要找的是气温「严格更高」的日子，今天和栈顶那天同温的话，栈顶那天压根不算等到升温，还得继续留在栈里等后面更高的温度。所以判断条件必须严格写成 `temperatures[i] > temperatures[stackTop]`。

**Q: 能不能不开额外的栈，把辅助空间压到 `O(1)`？**

可以做到。从右往左倒着遍历，直接拿已经算好的 `answer` 数组当跳板，如果右边紧挨着那天气温不够高、且它记着自己要等 `answer[j]` 天才升温，我们就直接跳到 `j + answer[j]` 继续比，一口气跳过中间所有更冷的日子。不过面试时单调栈模板最通用，依然建议优先写单调栈。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
