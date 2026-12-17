# #155 Min Stack (最小栈)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/min-stack/](https://leetcode.com/problems/min-stack/)

Min Stack pairs the main stack with a synchronized minimum stack storing the running minimum at each depth, guaranteeing strict O(1) time for push, pop, top, and getMin in O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | stack | `O(1)` | `O(n)` |

## Original Summary

Design a stack data structure that supports standard push, pop, and top operations along with retrieving the minimum element currently in the stack, all in O(1) time.

Tracking the minimum in a single scalar variable works during push, yet breaks the instant pop removes that minimum element: without historical context, recovering the next smallest value forces an O(n) scan of the entire stack.

The breakthrough comes from observing a stack's strict LIFO history. When any element sits at depth k, the elements beneath it remain completely frozen until that element is popped. Therefore, every stack level has a permanent, unchanging minimum covering all elements from the bottom up to that level.

We capture those snapshots with a parallel auxiliary stack called minStack that always stays the exact same height as dataStack. On push(val), we append val to dataStack and append Math.min(val, currentMin) to minStack (or val itself when minStack is empty). At every moment, the top of minStack holds the exact minimum of the entire stack.

On pop(), we simply pop both dataStack and minStack in lockstep—automatically restoring the previous layer's minimum in O(1) time. Calling top() reads the top of dataStack, and calling getMin() reads the top of minStack. All four operations run in strict O(1) time with minimal branching.

## Fresh Dry-Run Example

Let us trace push(6), push(4), push(7), push(2), getMin(), pop(), top(), and getMin().

Both stacks start empty. push(6) sets dataStack = [6] and minStack = [6]. push(4) sees 4 < 6, giving dataStack = [6, 4] and minStack = [6, 4]. push(7) sees min(7, 4) = 4, producing dataStack = [6, 4, 7] and minStack = [6, 4, 4]. push(2) lowers the minimum again, yielding dataStack = [6, 4, 7, 2] and minStack = [6, 4, 4, 2].

Calling getMin() reads the top of minStack and returns 2 in O(1). Calling pop() removes the top element from both stacks, leaving dataStack = [6, 4, 7] and minStack = [6, 4, 4]. Now top() returns 7 and getMin() instantly returns 4.

**Complexity**: `O(1)` / `O(n)` — Every push, pop, top, and getMin call performs only O(1) tail operations on the underlying arrays. Storing up to n elements across both stacks uses O(n) total space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Can MinStack be implemented in O(1) time without a second auxiliary stack?**

Yes—either push pairs (val, currentMin) onto a single stack, or store differences (val - minVal) in a 64-bit integer stack alongside a running minVal variable. In interviews, the synchronized auxiliary stack or pair stack is usually preferred because it avoids 32-bit overflow pitfalls completely.

**Q: How can we save memory in minStack when many larger numbers are pushed?**

Only push onto minStack when val <= minStack.top(), and only pop minStack when the popped value equals minStack.top(). Be sure to use <= rather than strict < so duplicate minimum values are tracked accurately.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
