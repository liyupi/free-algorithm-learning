# Stack (栈)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Stack is a restricted linear data structure that strictly enforces Last-In, First-Out (LIFO) ordering—every push, pop, and peek happens exclusively at the top end in O(1) time.

Stacks drive program function call frames, editor undo/redo history, syntax bracket validation, expression evaluation, and Depth-First Search (DFS).

The single intuition to remember first is simple: whatever arrived most recently is always the first to leave, which naturally mirrors nested calls and step-by-step backtracking.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

![Stack Whiteboard Diagram](../../../../assets/whiteboard/stack-en.jpg)

## Understanding Stacks Through a Spring-Loaded Plate Dispenser

Picture a cafeteria plate dispenser with a spring-loaded cylinder. Clean plates can only be pushed onto the top, and diners always lift off the very plate placed most recently—you can never pull a plate out from the bottom.

A **Stack** follows that exact **LIFO (Last-In, First-Out)** rule. All three core actions—`push` (insert), `pop` (remove), and `peek` (inspect)—happen strictly at the top in $O(1)$ time. Restricting operations to one end is not a limitation; it is an intentional safety guardrail that makes nested scopes, backtracking, and undo workflows crystal clear and bug-resistant.

## Array-Backed vs. Linked-List Stacks

As an abstract data type, a stack is usually backed by either a dynamic array (top = rear index, giving superb CPU cache locality and amortized $O(1)$ push) or a singly linked list (top = `head`, giving strict worst-case $O(1)$ with zero resize spikes).

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| `push(x)` | Write at top and increment top index | Amortized $O(1)$ (strict $O(1)$ linked) |
| `pop()` | Read top value and decrement top index | $O(1)$ |
| `peek()` | Inspect top element without removing | $O(1)$ |
| `isEmpty()` | Check whether size equals 0 | $O(1)$ |
| Search interior item | Must pop items sequentially (not intended) | $O(n)$ |

## Real-World Engineering Applications

Every program runs continuously on a **Call Stack**. Each function invocation pushes a stack frame containing arguments, local variables, and a return address; returning pops that frame and restores the caller. Missing a recursion base case exhausts the thread's fixed stack budget and triggers `StackOverflowError`.

![Call stack frames stacking up during recursion and popping on return](../../../../assets/whiteboard/stack-call-frames-en.jpg)

Compilers, linters, and browsers rely on stacks to match nested parentheses, validate HTML tags, and parse arithmetic expressions—whatever opens last must close first. Editors like VS Code and Photoshop implement **Undo / Redo** with two stacks (popping from undo pushes onto redo). Finally, converting deep recursive DFS into an explicit heap-allocated stack eliminates stack-overflow crashes on massive graphs.

## Stack vs. Queue

Remember the mental contrast: a stack is a plate pile (LIFO), while a queue is a coffee line (FIFO). Explore full interview comparisons in [Stack vs. Queue](https://algo.codefather.cn/en/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). In Java, avoid the legacy synchronized `java.util.Stack` class and use `ArrayDeque` instead.

## Hands-On: Basic Stack, Brackets, and MinStack

### 1. Array-Backed Stack & Valid Parentheses

Push opening brackets onto the stack and pop to verify matching pairs on every closing bracket; a valid string ends with an empty stack.

![Step-by-step stack validation on {(())}](../../../../assets/whiteboard/stack-brackets-en.jpg)

#### 💻 Array-Backed Stack + Valid Parentheses

<details open>
<summary><b>Python</b></summary>

```python
class MyStack:
    def __init__(self):
        self._items = []

    def push(self, val) -> None:
        self._items.append(val)

    def pop(self):
        if self.is_empty():
            raise IndexError("空栈无法弹栈")
        return self._items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("空栈无法查看栈顶")
        return self._items[-1]

    def is_empty(self) -> bool:
        return len(self._items) == 0


def is_valid_brackets(s: str) -> bool:
    stack = MyStack()
    pair = {")": "(", "]": "[", "}": "{"}
    for ch in s:
        if ch in "([{":
            stack.push(ch)
        elif ch in pair:
            if stack.is_empty() or stack.pop() != pair[ch]:
                return False
    return stack.is_empty()
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyStack {
  constructor() {
    this.items = [];
  }

  push(val) {
    this.items.push(val);
  }

  pop() {
    if (this.isEmpty()) throw new Error("空栈无法弹栈");
    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) throw new Error("空栈无法查看栈顶");
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}

// 经典应用：O(n) 校验括号匹配（LeetCode 20）
function isValidBrackets(s) {
  const stack = new MyStack();
  const pair = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (pair[ch]) {
      if (stack.isEmpty() || stack.pop() !== pair[ch]) return false;
    }
  }
  return stack.isEmpty();
}

// 运行演示与自测
const ok1 = isValidBrackets("{[()]}");
const ok2 = isValidBrackets("([)]");
const ok3 = isValidBrackets("(((");
console.log("{[()]} ->", ok1, "| ([)] ->", ok2, "| ((( ->", ok3);
console.log(ok1 && !ok2 && !ok3 ? "✅ 基础栈与括号匹配全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyStack<T> {
  private items: T[] = [];

  push(val: T): void {
    this.items.push(val);
  }

  pop(): T {
    if (this.isEmpty()) throw new Error("Stack is empty");
    return this.items.pop() as T;
  }

  peek(): T {
    if (this.isEmpty()) throw new Error("Stack is empty");
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

function isValidBrackets(s: string): boolean {
  const stack = new MyStack<string>();
  const pair: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (pair[ch]) {
      if (stack.isEmpty() || stack.pop() !== pair[ch]) return false;
    }
  }
  return stack.isEmpty();
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;

public class BracketValidator {
    public static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        Map<Character, Character> pair = Map.of(')', '(', ']', '[', '}', '{');
        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);
            } else if (pair.containsKey(ch)) {
                if (stack.isEmpty() || stack.pop() != pair.get(ch)) return false;
            }
        }
        return stack.isEmpty();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <string>
#include <unordered_map>

bool isValidBrackets(const std::string& s) {
    std::stack<char> st;
    std::unordered_map<char, char> pair{{')', '('}, {']', '['}, {'}', '{'}};
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push(ch);
        } else if (pair.count(ch)) {
            if (st.empty() || st.top() != pair[ch]) return false;
            st.pop();
        }
    }
    return st.empty();
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func IsValidBrackets(s string) bool {
	stack := make([]rune, 0, len(s))
	pair := map[rune]rune{')': '(', ']': '[', '}': '{'}
	for _, ch := range s {
		if ch == '(' || ch == '[' || ch == '{' {
			stack = append(stack, ch)
		} else if open, ok := pair[ch]; ok {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false
			}
			stack = stack[:len(stack)-1]
		}
	}
	return len(stack) == 0
}
```

</details>


### 2. Upgrade to an O(1) MinStack (LeetCode 155)

Pair the main stack with a companion `minStack` that pushes `Math.min(x, currentMin)` in lockstep with every push and pops in lockstep on every pop, answering `getMin()` in strict $O(1)$.

#### 💻 Dual-Stack Design: O(1) MinStack

<details open>
<summary><b>Python</b></summary>

```python
class MinStack:
    def __init__(self):
        self.data_stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.data_stack.append(val)
        cur_min = val if not self.min_stack else min(val, self.min_stack[-1])
        self.min_stack.append(cur_min)

    def pop(self) -> int:
        self.min_stack.pop()
        return self.data_stack.pop()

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
    this.minStack = []; // 与主栈同步升降，栈顶永远记录当前历史最小值
  }

  push(val) {
    this.dataStack.push(val);
    const curMin = this.minStack.length === 0 ? val : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(curMin);
  }

  pop() {
    if (this.dataStack.length === 0) throw new Error("空栈无法弹出");
    this.minStack.pop();
    return this.dataStack.pop();
  }

  top() {
    return this.dataStack[this.dataStack.length - 1];
  }

  // 严格 O(1) 查当前最小值
  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

// 运行演示与自测
const ms = new MinStack();
ms.push(5);
ms.push(3);
ms.push(7);
ms.push(2);
const min1 = ms.getMin(); // 2
ms.pop();                 // 弹走 2
const min2 = ms.getMin(); // 立刻恢复 3
console.log("弹走 2 前最小值:", min1, "弹走后最小值:", min2, "当前栈顶:", ms.top());
console.log(min1 === 2 && min2 === 3 && ms.top() === 7 ? "✅ O(1) 最小栈运行通过" : "❌ 检查实现");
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
    const curMin = this.minStack.length === 0 ? val : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(curMin);
  }

  pop(): number {
    if (this.dataStack.length === 0) throw new Error("Stack is empty");
    this.minStack.pop();
    return this.dataStack.pop() as number;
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
import java.util.ArrayDeque;
import java.util.Deque;

public class MinStack {
    private final Deque<Integer> dataStack = new ArrayDeque<>();
    private final Deque<Integer> minStack = new ArrayDeque<>();

    public void push(int val) {
        dataStack.push(val);
        int curMin = minStack.isEmpty() ? val : Math.min(val, minStack.peek());
        minStack.push(curMin);
    }

    public int pop() {
        minStack.pop();
        return dataStack.pop();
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

class MinStack {
    std::stack<int> dataStack;
    std::stack<int> minStack;

public:
    void push(int val) {
        dataStack.push(val);
        int curMin = minStack.empty() ? val : std::min(val, minStack.top());
        minStack.push(curMin);
    }

    void pop() {
        dataStack.pop();
        minStack.pop();
    }

    int top() const { return dataStack.top(); }
    int getMin() const { return minStack.top(); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MinStack struct {
	data []int
	mins []int
}

func (s *MinStack) Push(val int) {
	s.data = append(s.data, val)
	curMin := val
	if len(s.mins) > 0 && s.mins[len(s.mins)-1] < curMin {
		curMin = s.mins[len(s.mins)-1]
	}
	s.mins = append(s.mins, curMin)
}

func (s *MinStack) Pop() int {
	n := len(s.data) - 1
	val := s.data[n]
	s.data = s.data[:n]
	s.mins = s.mins[:n]
	return val
}

func (s *MinStack) Top() int    { return s.data[len(s.data)-1] }
func (s *MinStack) GetMin() int { return s.mins[len(s.mins)-1] }
```

</details>


## Monotonic Stack & What to Learn Next

Level up your stack intuition with the [Monotonic Stack](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) pattern, which pops elements violating sorted order before pushing to solve Next Greater Element and Largest Rectangle problems in linear $O(n)$ time.

![Monotonic Stack maintaining sorted candidates in O(n)](../../../../assets/whiteboard/monotonicStack-en.jpg)

1. Learn [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) next to complete your LIFO vs. FIFO foundation.
2. Explore [Monotonic Stack](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Recursion & Call Stack](https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice immediately on [Valid Parentheses](https://algo.codefather.cn/en/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Min Stack](https://algo.codefather.cn/en/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Decode String](https://algo.codefather.cn/en/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#20 Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) (Easy)
- [#155 Min Stack](https://leetcode.com/problems/min-stack/) (Medium)
- [#394 Decode String](https://leetcode.com/problems/decode-string/) (Medium)
- [#739 Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) (Medium)
- [#84 Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) (Hard)

## Frequently Asked Questions

**Q: Are the Stack data structure and OS/JVM Stack memory the same thing?**

They are closely related at different layers: the Stack data structure is an abstract LIFO model, while stack memory is the physical region where the OS/runtime applies that exact LIFO model to store function call frames.

**Q: Why does a recursive function often have O(n) space complexity even without creating arrays or maps?**

Every nested recursive call pushes a frame onto the thread call stack. If recursion reaches depth n, n frames live simultaneously on the stack, costing O(n) auxiliary space.

**Q: Why does Java recommend ArrayDeque instead of java.util.Stack?**

java.util.Stack inherits from synchronized Vector, incurring unnecessary locking overhead and leaking random-access Vector methods. ArrayDeque is faster, cleaner, and officially recommended.

**Q: When should you rewrite recursion using an explicit stack?**

Switch to an explicit stack whenever recursion depth could exceed thousands of frames and risk StackOverflowError, or when you need pausable iterators.

**Q: How do you recognize when an interview problem calls for a Monotonic Stack?**

Keywords like 'first greater/smaller element to the left or right' or 'width times minimum bar height' strongly signal a Monotonic Stack (e.g., Daily Temperatures, Trapping Rain Water, Largest Rectangle).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
