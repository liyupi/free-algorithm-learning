# #155 最小栈 (Min Stack)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/min-stack/](https://leetcode.cn/problems/min-stack/)

最小栈给主数据栈配一个同步升降的辅助最小值栈，每次压栈顺手记下截至当前层的历史最小值，让 push、pop、top 和 getMin 全部严格达到 O(1) 时间，总空间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(1)` | `O(n)` |

## 题目核心要求

请你设计一个栈，除了支持普通栈的压栈、弹栈和查看栈顶之外，还要多提供一个能在 O(1) 时间内立刻返回当前栈里最小值的接口。

## 单个变量为什么扛不住弹栈

很多同学第一反应是顺手加个变量 `minVal` 记当前最小值，压栈时顺手比一下确实只要 $O(1)$。

可一旦执行弹栈，刚好把那个最小值弹走了，麻烦立马就来了。剩下的元素里谁才是新的老小？光靠一个变量压根记不住历史，只能从头遍历整座栈重新找，`pop` 或 `getMin` 直接退化成 $O(n)$。

## 给每一层贴一张最小值便签

其实栈有个特别好利用的特性。假如鱼皮往储物角一摞摞叠快递盒，只要最上面那个盒子没搬走，它底下压着的所有旧盒子永远纹丝不动。

也就是说，**每一层高度对应的「截至这一层最轻的重量」都是固定不变的快照**。

那我们在旁边多放一叠便签纸（也就是和主数据栈 `dataStack` 一样高的辅助栈 `minStack`）就完事了！

每次调用 `push(val)` 放进新数时，除了把 `val` 压进 `dataStack`，顺手拿 `val` 和 `minStack` 当前栈顶比个大小，把较小的那个写进便签压到 `minStack` 顶上（如果辅助栈本来是空的，就直接压 `val`）。

## 同步弹栈，历史瞬间回档

最爽的地方在弹栈和查询上。每当调用 `pop()` 时，我们同时从 `dataStack` 和 `minStack` 顶上各拿走一个，就像撕掉最上面那张便签，上一层记着的历史最小值立马露出来变成新的 `minStack` 栈顶！

至于 `top()` 和 `getMin()`，一个直接瞄 `dataStack` 栈顶，一个直接瞄 `minStack` 栈顶。四个接口全都是数组尾部的常数级操作，没有循环也没有绕弯的分支，好写又稳当。

## 手算推演示例

按顺序执行一组操作看看两座栈怎么同步升降，依次跑 `push(6)`、`push(4)`、`push(7)`、`push(2)`、`getMin()`、`pop()`、`top()`、`getMin()`。

开头两座栈都空着。执行 `push(6)` 后，`dataStack = [6]`，`minStack = [6]`。接着 `push(4)`，`4` 比当前最小栈顶 `6` 小，两座栈变成 `dataStack = [6, 4]` 和 `minStack = [6, 4]`。

再来 `push(7)`，`7` 比 `4` 大，所以便签栈继续记下 `4`，两座栈变成 `dataStack = [6, 4, 7]` 和 `minStack = [6, 4, 4]`。接着 `push(2)`，刷新了新低，变成 `dataStack = [6, 4, 7, 2]` 和 `minStack = [6, 4, 4, 2]`。

这时调 `getMin()`，直接看 `minStack` 栈顶拿到 `2`。紧接着调 `pop()`，两座栈一起弹出尾巴，退回 `dataStack = [6, 4, 7]` 和 `minStack = [6, 4, 4]`。再调 `top()` 返回 `7`，调 `getMin()` 直接瞄一眼 `minStack` 栈顶就返回 `4`，压根不用回头翻找。

**复杂度分析**: `O(1)` / `O(n)` — push、pop、top 和 getMin 四个操作都只做常数次的数组尾部读写，单次操作严格 O(1)。辅助栈 minStack 和主栈一样高，总空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
class MinStack:
    def __init__(self) -> None:
        self.data_stack: list[int] = []
        self.min_stack: list[int] = []

    def push(self, val: int) -> None:
        self.data_stack.append(val)
        current_min = val if not self.min_stack else min(val, self.min_stack[-1])
        self.min_stack.append(current_min)

    def pop(self) -> None:
        self.data_stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.data_stack[-1]

    def get_min(self) -> int:
        return self.min_stack[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinStack {
  constructor() {
    this.dataStack = [];
    this.minStack = [];
  }

  push(val) {
    this.dataStack.push(val);
    const currentMin =
      this.minStack.length === 0
        ? val
        : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(currentMin);
  }

  pop() {
    this.dataStack.pop();
    this.minStack.pop();
  }

  top() {
    return this.dataStack[this.dataStack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MinStack {
  private dataStack: number[] = [];
  private minStack: number[] = [];

  push(val: number): void {
    this.dataStack.push(val);
    const currentMin =
      this.minStack.length === 0
        ? val
        : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(currentMin);
  }

  pop(): void {
    this.dataStack.pop();
    this.minStack.pop();
  }

  top(): number {
    return this.dataStack[this.dataStack.length - 1];
  }

  getMin(): number {
    return this.minStack[this.minStack.length - 1];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class MinStack {
    private final Deque<Integer> dataStack = new ArrayDeque<>();
    private final Deque<Integer> minStack = new ArrayDeque<>();

    public MinStack() {}

    public void push(int val) {
        dataStack.push(val);
        int currentMin = minStack.isEmpty() ? val : Math.min(val, minStack.peek());
        minStack.push(currentMin);
    }

    public void pop() {
        dataStack.pop();
        minStack.pop();
    }

    public int top() {
        return dataStack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <stack>
using namespace std;

class MinStack {
private:
    stack<int> dataStack;
    stack<int> minStack;

public:
    MinStack() {}

    void push(int val) {
        dataStack.push(val);
        int currentMin = minStack.empty() ? val : min(val, minStack.top());
        minStack.push(currentMin);
    }

    void pop() {
        dataStack.pop();
        minStack.pop();
    }

    int top() {
        return dataStack.top();
    }

    int getMin() {
        return minStack.top();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type MinStack struct {
	dataStack []int
	minStack  []int
}

func Constructor() MinStack {
	return MinStack{}
}

func (s *MinStack) Push(val int) {
	s.dataStack = append(s.dataStack, val)
	currentMin := val
	if len(s.minStack) > 0 && s.minStack[len(s.minStack)-1] < currentMin {
		currentMin = s.minStack[len(s.minStack)-1]
	}
	s.minStack = append(s.minStack, currentMin)
}

func (s *MinStack) Pop() {
	s.dataStack = s.dataStack[:len(s.dataStack)-1]
	s.minStack = s.minStack[:len(s.minStack)-1]
}

func (s *MinStack) Top() int {
	return s.dataStack[len(s.dataStack)-1]
}

func (s *MinStack) GetMin() int {
	return s.minStack[len(s.minStack)-1]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官要求只开一个栈（不额外建 `minStack`），还能做到 `O(1)` 吗？**

有两种单栈写法都能搞定。一种是在单个栈里直接存二元组 `(val, currentMin)`，逻辑和双栈一模一样；另一种是用 64 位长整型存差值 `val - minVal` 并维护全局 `minVal`，遇到负差值就能反推出旧最小值。不过差值法在 32 位语言里很容易溢出，面试时直接写同步双栈或二元组栈更稳妥。

**Q: 要是连续压入一大堆比当前最小值更大的数，怎么帮辅助栈省内存？**

可以只在 `val <= minStack.top()` 时才往 `minStack` 压新数，弹栈时也只在弹出的数刚好等于 `minStack.top()` 时才弹出 `minStack`。注意压栈条件一定要写小于等于 `<=`，写成严格小于 `<` 的话，连续压入两个一样的最小值再弹走第一个，就会把唯一的最小值记录提前弹没了。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
