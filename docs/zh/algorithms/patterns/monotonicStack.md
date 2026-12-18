# 单调栈 (Monotonic Stack)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调栈是在普通栈的基础上，通过出栈操作始终维持栈内元素单调递增或单调递减的高频算法模式。它能把寻找每个元素左侧或右侧「第一个更大或更小元素」的问题从 $O(n^2)$ 暴力回溯压缩到均摊 $O(n)$。

金融行情里的股价连续跨度、柱状图最大内接矩形以及接雨水问题，背后几乎都是单调栈在干活。

初学者最需要记住的核心直觉是「新元素顺手帮栈里等待的旧元素结账」。因为每个下标最多进栈一次、出栈一次，总操作次数绝不会超过 $2n$。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(n)` | `O(n)` |

![单调栈 Whiteboard Diagram](../../../../assets/whiteboard/monotonicStack-zh.jpg)

## 哪一天会比今天更暖和

鱼皮打算挑个暖和天去海边露营，打开天气软件看了一眼 7 天气温预报 `[73, 74, 75, 71, 69, 72, 76]`。

每天都在琢磨同一件事，从今天往后数，需要等几天才会迎来第一天更暖和的天气？这就是大厂面试常客 LeetCode 739 每日温度。

用最朴素的双层循环当然也能算出来，站在每一天拿个内层循环一天天往后找，直到碰见更高的温度。可一旦碰上连续降温十万天的输入，每一天都得数到数组尽头，时间复杂度直奔 $O(n^2)$，当场超时。

单调栈（Monotonic Stack）干脆把思考方向反过来了。过去的元素不用傻傻主动往后找答案，改由**新到来的元素顺手帮过去排队的旧元素结账**。

你可以想象路边搭了一间只有一个进出口的候客栈，暂时还没等到升温的日子全走进栈里排队。每当新的一天到来，先看一眼站在栈顶的那一天，只要今天温度高于栈顶，就说明栈顶苦苦等待的「右边第一个更暖和的日子」刚好就是今天！立刻让它出栈并算出等待天数 `i - prev`，接着继续检查露出来的新栈顶，直到栈空或者栈顶已经不低于今天，再把今天压进栈顶。

## 单调递减栈怎么保证线性时间

回头看一眼上面白板图里留守在候客栈里的元素 `75、71、69`，你会发现它们从栈底到栈顶天然按**单调递减**排列，因为任何比新元素矮的旧栈顶早就被弹出去结账了。

为了把下标入栈和弹出结账的节奏看明白，我们拿 `[73, 74, 75, 71, 69, 72, 76]` 一步步手算一遍。

| 当前下标 `i`（温度） | 弹出结算动作（栈顶温度小于当前） | 弹出后写入答案 | 入栈后的栈内下标（对应温度） |
| --- | --- | --- | --- |
| `0`（`73`） | 栈空，不弹出 | 无 | `[0]`（`73`） |
| `1`（`74`） | 弹出 `0`（`73 < 74`） | `ans[0] = 1 - 0 = 1` | `[1]`（`74`） |
| `2`（`75`） | 弹出 `1`（`74 < 75`） | `ans[1] = 2 - 1 = 1` | `[2]`（`75`） |
| `3`（`71`） | `75 >= 71`，不弹出 | 无 | `[2, 3]`（`75, 71`） |
| `4`（`69`） | `71 >= 69`，不弹出 | 无 | `[2, 3, 4]`（`75, 71, 69`） |
| `5`（`72`） | 连续弹出 `4`（`69`）、`3`（`71`） | `ans[4] = 1`，`ans[3] = 2` | `[2, 5]`（`75, 72`） |
| `6`（`76`） | 连续弹出 `5`（`72`）、`2`（`75`） | `ans[5] = 1`，`ans[2] = 4` | `[6]`（`76`） |

遍历结束时还留在栈里的 `6`（`76`）后面再也没有更暖和的日子，答案自然保持默认值 `0`，整组输出就是 `[1, 1, 4, 2, 1, 1, 0]`。

为什么外层 `for` 循环里套了一个 `while` 弹栈循环，总耗时却依然只有 $O(n)$？

答案其实特别朴素。**数组里的每个下标一生最多只会进栈一次、出栈一次，哪怕某一步一口气弹出十个元素，那些元素今后也再也不会重新入栈。**把所有进栈和出栈操作加起来绝不会超过 $2n$ 次，所以时间复杂度稳稳落在 $O(n)$，空间复杂度最坏为 $O(n)$。

很多同学写单调栈总分不清该维持单调递增还是单调递减，记住下面这张选栈速查表就不会再纠结。

| 你想找的目标 | 栈底到栈顶的顺序 | 触发出栈的条件 | 典型代表题目 |
| --- | --- | --- | --- |
| 右边第一个更大元素 | 单调递减栈 | `nums[i] > nums[top]` | 每日温度、下一个更大元素 |
| 右边第一个更小元素 | 单调递增栈 | `nums[i] < nums[top]` | 商品折扣价、子数组最小值之和 |
| 同时找左右两侧第一个更小 | 单调递增栈 | `nums[i] < nums[top]` | 柱状图中最大的矩形 |
| 同时找左右两侧第一个更大 | 单调递减栈 | `nums[i] > nums[top]` | 接雨水（按行逐层积水） |

注意表格里最关键的一条实战经验，那就是**单调栈里永远优先存数组下标，不直接存数值**。存了下标之后，你随时能通过 `nums[idx]` 取回数值，还能用下标相减直接算出间隔天数或者矩形宽度，一举两得。

## 真实工程里单调栈都在干什么

别以为单调栈只是算法竞赛的炫技套路，它在金融行情、图形布局和编译器领域都藏得很深。

量化交易和金融行情软件里的「股票价格跨度分析（Stock Span）」就是单调栈的经典应用。交易终端每天都会统计某只股票今天的价格已经连续多少天创出新高，或者向上突破最近一次阻力位间隔了几个交易日。借助单调递减栈，行情引擎在每条 K 线到达时都能以均摊 $O(1)$ 延迟刷新跨度指标，百万级历史数据也能瞬间回测完毕。

在图形处理、OCR 文档版面分析和地图标注布局引擎里，系统经常需要在一张二值化掩码图里快速找出「最大的空白矩形区域」，用来摆放不遮挡地标的弹窗或文字标签。工程师把二维网格按行累加转换成每一行的柱状图高度，再对每一行跑一遍单调递增栈求最大矩形，就能把原本立方级的暴力扫描压到与像素数量成正比的线性时间。

到了编程语言编译器和公式引擎里，中缀表达式求值（如调度场算法 Shunting-Yard）同样用到了单调栈思想。运算符栈内部严格维持优先级单调递增，每当读到一个优先级更低的新运算符，就把栈顶所有优先级更高的旧运算符依次弹出先算完，保证乘除先于加减执行。

在后端可观测性监控平台里，像 [编程导航](https://www.codefather.cn) 和 [面试鸭](https://www.mianshiya.com) 的慢查询分析面板，如果需要定位某次接口耗时毛刺前后最近一次恢复正常的边界区间并估算持续影响面积，底层用的也是同一套找左右最近边界的单调栈逻辑。

## 单调栈和单调队列怎么分清

因为名字只差一个字，不少同学学完单调栈后再遇到「滑动窗口最大值」，经常下意识掏出单调栈结果卡壳。

![单调栈单端弹出找最近边界对比单调队列双端淘汰维护滑动窗口极值](../../../../assets/whiteboard/monotonicStack-vs-queue-zh.jpg)

其实两者的分工界限非常清楚。普通 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 只能在一端进出，所以单调栈只关心「离我最近的那个更大或更小边界」，元素只要被弹出就永久结账，完全不管窗口有没有过期；而当问题限制了**固定长度的滑动窗口**，队头旧元素随时会因为滑出左边界而失效，这时候必须换用两端都能弹出的 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。想看完整的场景拆解和选型口诀，可以点开 [单调栈 vs 单调队列深度对比](https://algo.codefather.cn/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [栈 vs 队列深度对比](https://algo.codefather.cn/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现每日温度与柱状图最大矩形

接下来我们从基础模板一路写到面试压轴难题，亲手把单调栈最核心的两种用法写透。

### 1、基础模板写每日温度

每日温度（LC 739）是单调递减栈最纯粹的样板。每遍历到第 `i` 天，只要栈不空且今天温度高于栈顶下标对应的温度，就弹出栈顶 `prev` 并填上 `ans[prev] = i - prev`，结束后再把 `i` 压入栈中。

#### 💻 基础单调递减栈解每日温度（LC 739）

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


### 2、进阶难题用左右哨兵攻克柱状图最大矩形

柱状图最大矩形（LC 84）是单调栈里含金量最高的 Hard 题。试着从「每根柱子最多能向左右各延伸多远」来思考，如果以某根柱子 `mid` 的高度作为矩形的高，它向左最多只能停在「左边第一个比它矮的柱子」右侧，向右最多只能停在「右边第一个比它矮的柱子」左侧。

![首尾加 0 哨兵防栈空且自动清空残留柱子](../../../../assets/whiteboard/monotonicStack-sentinel-zh.jpg)

![柱状图最大矩形中弹出栈顶 mid 时左右最近矮柱边界与宽度 i - left - 1 拆解](../../../../assets/whiteboard/monotonicStack-histogram-bounds-zh.jpg)

单调递增栈刚好能在一瞬间把这两个边界全给你！当新来的柱子 `i` 比栈顶 `mid` 更矮时，说明 `i` 就是 `mid` 右边第一个更矮的边界；把 `mid` 弹出之后，露出来的新栈顶 `left` 天然就是 `mid` 左边第一个更矮的边界！于是以 `mid` 为高的最大矩形宽度直接等于 `i - left - 1`。

这里分享一个大厂刷题人手必备的**首尾加零哨兵技巧**。在原数组最前面和最末尾各塞入一个高度 `0`，开头的 `0` 保证栈永远不会弹空（不用反复判空写三元表达式），末尾的 `0` 会在循环结束时强制把前面还没结账的所有柱子统统弹出算完面积，整段代码瞬间清爽一半。

#### 💻 进阶单调递增栈加哨兵解柱状图最大矩形（LC 84）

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


## 常见单调栈变种与下一步路线

掌握了基础递减栈与双边界递增栈后，下面三类高频变形题都能顺手举一反三。

第一类是**循环数组找下一个更大元素**（如 LC 503）。数组首尾相连时，你不需要真的把数组拷贝拼成两份，只需要让循环跑 `2 * n` 步并用 `i % n` 取模映射下标，前半圈正常入栈、后半圈只负责帮还留在栈里的元素结账即可。

第二类是**单调栈解接雨水**（LC 42）。按行分层积水时，维护单调递减栈，每当新柱子比栈顶高就弹出低洼凹槽 `mid`，此时新栈顶是左墙、当前柱子是右墙，这一层能接住的雨水高是 `min(左墙, 右墙) - mid高度`，宽是 `i - left - 1`。你也可以和双指针按列积水的写法对照着体会。

第三类是**贪心构造最小字典序字符串**（如移掉 K 位数字）。维护单调递增栈，只要新数字比栈顶小而且还能继续删字符，就把高位大数字弹出，用更小的数字占住高位。

接下来推荐沿着这条路线趁热打铁。先立刻学习姐妹模式 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 补齐窗口极值短板，顺便巩固一下底层容器 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。实战方面，马上刷掉站内的 [每日温度](https://algo.codefather.cn/problems/739-daily-temperatures?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[柱状图中最大的矩形](https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [接雨水](https://algo.codefather.cn/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 三道核心真题，单调栈从此再也不怕面试官深挖。

## 配套 LeetCode 真题

- [#739 每日温度](https://leetcode.cn/problems/daily-temperatures/) (Medium)
- [#84 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/) (Hard)
- [#42 接雨水](https://leetcode.cn/problems/trapping-rain-water/) (Hard)
- [#496 下一个更大元素 I](https://leetcode.cn/problems/next-greater-element-i/) (Easy)
- [#503 下一个更大元素 II](https://leetcode.cn/problems/next-greater-element-ii/) (Medium)

## 常见问题 (FAQ)

**Q: 看到题目里有什么特征时，应该立刻想到用单调栈？**

只要题目核心需求可以抽象成「对每个元素寻找左侧或右侧第一个比它大（或小）的元素」，或者需要围绕每根柱子向左右扩散直到碰见更矮边界（如最大矩形、接雨水、子数组最小值之和），基本就是单调栈的拿手好戏。

**Q: 单调栈里有双层循环，面试官问时间复杂度为什么是 O(n) 怎么回答最加分？**

直接用「均摊计数法」回答即可。数组总共有 n 个下标，每个下标在整趟算法里最多入栈 1 次、被弹出 1 次，弹出后永远不会再次入栈。因此内层 while 循环在整个程序执行期间累计执行的总次数绝不超过 n 次，总操作量被严格锁死在 2n 以内，时间复杂度是严格的 O(n)。

**Q: 柱状图最大矩形里，弹出栈顶 mid 时为什么宽度是 i - left - 1，不是 i - left？**

因为 left 是左边第一个严格比 mid 矮的柱子，i 是右边第一个严格比 mid 矮的柱子，这两根矮柱子本身都不能算进以 mid 为高度的矩形里。真正能连成片的柱子是开区间 (left, i) 里的格子，也就是闭区间 [left + 1, i - 1]，格子数量恰好是 (i - 1) - (left + 1) + 1 = i - left - 1。

**Q: 接雨水既能用单调栈又能用双指针，面试手写推荐哪一种？**

如果追求代码极简和 O(1) 极致空间，相向双指针按列算水量往往更受面试官喜欢；但如果面试官接着追问柱状图最大矩形等关联题，掌握单调栈按行逐层积水的思路能把两道高频 Hard 题彻底打通，建议两种解法都理解透彻。

**Q: 处理循环数组的下一个更大元素（LC 503）时，需要真的把数组复制成两倍吗？**

完全不需要额外开辟两倍数组空间。只要让下标 i 从 0 遍历到 2n - 1，每次读取元素都用 idx = i % n，并且只在 i < n 时把下标压入栈中即可。第二圈遍历专门负责帮第一圈还没找到更大值的残留元素结账，空间依然维持在 O(n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
