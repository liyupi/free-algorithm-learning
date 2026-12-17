# #155 最小栈 (Min Stack)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/min-stack/](https://leetcode.cn/problems/min-stack/)

最小栈通过维护一个与数据栈同步升降的辅助最小值栈，在每次压栈时记录截至当前层的历史最小值，从而让 push、pop、top 和 getMin 全部严格达到 O(1) 时间复杂度，总空间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(1)` | `O(n)` |

## 题目核心要求

请你设计一个数据结构，除了完整支持普通栈的压栈、弹栈与查看栈顶元素之外，还要提供一个能在常数时间内直接返回当前栈内最小数值的查询接口。

如果只用一个单独的变量 minVal 来记录当前栈里的最小值，压栈时更新它确实只需要 O(1) 时间，可是一旦执行弹栈操作并且恰好把那个最小值弹出了，问题就暴露出来了：剩下的元素里谁才是新的最小值？单靠一个变量我们根本无从得知，只能重新遍历整个栈来找次小值，导致 pop 或 getMin 退化成 O(n)。

解决这个困境的关键在于认清栈的「历史快照」特性：每当一个新元素压到栈顶时，在它下方压着的所有旧元素在它被弹出之前永远不会发生任何变化。也就是说，每一个栈深度位置都天然对应着一个固定不变的「截至本层为止的最小值」。

既然每一层都有自己专属的最小值快照，我们只需要额外开辟一个与主数据栈 dataStack 等高的辅助栈 minStack。当 push(val) 被调用时，我们先把 val 压入 dataStack；随后如果 minStack 为空，就把 val 压入 minStack，否则把 val 和当前 minStack 栈顶两者中的较小值压入 minStack。这样无论压入多少层，minStack 的栈顶永远精准记录着此刻整座栈的最小值。

最妙的地方体现在弹栈与查询上：每当调用 pop() 时，我们同时从 dataStack 和 minStack 各弹出一个元素，原本记录在上一层的历史最小值瞬间自动露出来成为新的 minStack 栈顶；调用 top() 时直接读取 dataStack 栈顶；调用 getMin() 时直接读取 minStack 栈顶。四个接口全部只涉及数组尾部常数次操作，没有任何循环或分情况讨论，既优雅又极难出错。

## 手算推演示例

让我们按顺序执行一组操作来观察两座栈的同步变化：依次执行 push(6)、push(4)、push(7)、push(2)、getMin()、pop()、top()、getMin()。

开始时两座栈都为空。执行 push(6) 后，dataStack = [6]，minStack = [6]。接着 push(4)，因为 4 小于当前最小栈顶 6，两座栈变为 dataStack = [6, 4]、minStack = [6, 4]。接着 push(7)，7 大于最小栈顶 4，所以 minStack 继续压入 4 作为本层快照，两座栈变为 dataStack = [6, 4, 7]、minStack = [6, 4, 4]。接着 push(2)，2 刷新了最小值，两座栈变为 dataStack = [6, 4, 7, 2]、minStack = [6, 4, 4, 2]。

此时调用 getMin()，直接读取 minStack 栈顶得到 2。接着调用 pop()，两座栈同步弹出末尾元素，恢复为 dataStack = [6, 4, 7] 与 minStack = [6, 4, 4]。此时调用 top() 返回 7，再调用 getMin() 读取 minStack 栈顶立刻返回 4，完全无需遍历扫描。

**复杂度分析**: `O(1)` / `O(n)` — push、pop、top 和 getMin 四个操作都只执行常数次的数组尾部读写，单次操作时间复杂度严格为 O(1)。辅助栈 minStack 与主栈始终保持相同长度 n，总空间复杂度为 O(n)。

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

**Q: 如果面试官要求只用一个栈（不额外开 minStack），能实现 O(1) 吗？**

可以有两种单栈做法：一种是在单个栈里直接存储二元组 (val, currentMin)，语义和双栈完全一致；另一种是用 64 位长整型保存差值 diff = val - minVal 并维护一个全局 minVal 变量，当遇到 diff < 0 时说明刚刚压入或弹出的是新最小值，可以反推出旧最小值。不过差值法在 32 位语言里极易溢出，工程与面试中更推荐清晰稳健的同步辅助栈或二元组栈。

**Q: 当栈里压入大量比当前最小值更大的数字时，如何节省辅助栈空间？**

我们可以只在 val <= minStack.top() 时才向 minStack 压入新值，在 pop() 时只在被弹出的元素恰好等于 minStack.top() 时才弹出 minStack。注意压栈条件必须是小于等于号 <=，如果写成了严格小于号 <，重复压入两个相同的最小值并在弹出第一个时就会把唯一的最小值记录提前弹光。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
