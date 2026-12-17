# Stack (栈)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Stack — Last-In First-Out (LIFO) container with O(1) push/pop — powers call stacks, undo, and bracket matching. Typical complexities: Access O(1) top, Search O(n), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

## A Pile of Cafeteria Trays

A Stack works just like a pile of cafeteria trays: **Last-In, First-Out (LIFO)**. Both `push` and `pop` happen strictly at the top in $O(1)$ time.

## Step-by-Step Bracket Matching Trace (LC 20)

Push every opening bracket `(`, `[`, `{` onto the stack; on every closing bracket, pop the top and check whether it forms a matching pair. Tracing `"{[()]}"`:

| Char | Action | Stack (bottom → top) |
| --- | --- | --- |
| `{`, `[`, `(` | Push each opening bracket | `['{', '[', '(']` |
| `)` | Pop `(`, matches! | `['{', '[']` |
| `]` | Pop `[`, matches! | `['{']` |
| `}` | Pop `{`, matches! | `[]` (empty → valid!) |

On `"{[(])}"`, reading `]` pops `(` and fails immediately. Always verify the stack is empty at the end so unclosed inputs like `"(("` return `false`.

## Where Stacks Power Real Systems

- **Call Stack**: Tracks active function frames (`Stack Overflow` happens when recursion overflows it).
- **Undo & Browser Back**: Each action pushes onto history; undo simply pops.
- **Expression Parsing & DFS**: Evaluates nested parentheses and simulates recursion iteratively.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 使用列表实现栈
class Stack:
    def __init__(self):
        self.items = []
    
    # 入栈操作 - O(1)
    def push(self, item):
        self.items.append(item)
    
    # 出栈操作 - O(1)
    def pop(self):
        if self.is_empty():
            return "栈为空"
        return self.items.pop()
    
    # 查看栈顶元素而不移除 - O(1)
    def peek(self):
        if self.is_empty():
            return "栈为空"
        return self.items[-1]
    
    # 检查栈是否为空 - O(1)
    def is_empty(self):
        return len(self.items) == 0
    
    # 获取栈的大小 - O(1)
    def size(self):
        return len(self.items)
    
    # 清空栈 - O(1)
    def clear(self):
        self.items = []

# 使用例子
stack = Stack()
stack.push("编")
stack.push("程")
stack.push("导")
stack.push("航")
print("栈顶元素:", stack.peek())  # 输出: 栈顶元素: 航
print("出栈:", stack.pop())  # 输出: 出栈: 航
print("是否为空:", stack.is_empty())  # 输出: 是否为空: False
print("栈大小:", stack.size())  # 输出: 栈大小: 3
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 使用数组实现栈
class Stack {
  constructor() {
    this.items = [];
  }
  
  // 入栈操作 - O(1)
  push(element) {
    this.items.push(element);
  }
  
  // 出栈操作 - O(1)
  pop() {
    if (this.isEmpty()) {
      return "栈为空";
    }
    return this.items.pop();
  }
  
  // 查看栈顶元素而不移除 - O(1)
  peek() {
    if (this.isEmpty()) {
      return "栈为空";
    }
    return this.items[this.items.length - 1];
  }
  
  // 检查栈是否为空 - O(1)
  isEmpty() {
    return this.items.length === 0;
  }
  
  // 获取栈的大小 - O(1)
  size() {
    return this.items.length;
  }
  
  // 清空栈 - O(1)
  clear() {
    this.items = [];
  }
}

// 使用例子
const stack = new Stack();
stack.push("编");
stack.push("程");
stack.push("导");
stack.push("航");
console.log("栈顶元素:", stack.peek()); // 输出: 栈顶元素: 航
console.log("出栈:", stack.pop()); // 输出: 出栈: 航
console.log("是否为空:", stack.isEmpty()); // 输出: 是否为空: false
console.log("栈大小:", stack.size()); // 输出: 栈大小: 3
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Stack
// 使用数组实现栈
class Stack {
  constructor() {
    this.items = [];
  }
  
  // 入栈操作 - O(1)
  push(element) {
    this.items.push(element);
  }
  
  // 出栈操作 - O(1)
  pop() {
    if (this.isEmpty()) {
      return "栈为空";
    }
    return this.items.pop();
  }
  
  // 查看栈顶元素而不移除 - O(1)
  peek() {
    if (this.isEmpty()) {
      return "栈为空";
    }
    return this.items[this.items.length - 1];
  }
  
  // 检查栈是否为空 - O(1)
  isEmpty() {
    return this.items.length === 0;
  }
  
  // 获取栈的大小 - O(1)
  size() {
    return this.items.length;
  }
  
  // 清空栈 - O(1)
  clear() {
    this.items = [];
  }
}

// 使用例子
const stack = new Stack();
stack.push("编");
stack.push("程");
stack.push("导");
stack.push("航");
console.log("栈顶元素:", stack.peek()); // 输出: 栈顶元素: 航
console.log("出栈:", stack.pop()); // 输出: 出栈: 航
console.log("是否为空:", stack.isEmpty()); // 输出: 是否为空: false
console.log("栈大小:", stack.size()); // 输出: 栈大小: 3
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.EmptyStackException;

// 使用数组实现栈
public class Stack<T> {
    private Object[] elements;
    private int size = 0;
    private static final int DEFAULT_CAPACITY = 10;
    
    public Stack() {
        elements = new Object[DEFAULT_CAPACITY];
    }
    
    // 入栈操作 - O(1)，考虑扩容则为均摊O(1)
    public void push(T element) {
        ensureCapacity();
        elements[size++] = element;
    }
    
    // 出栈操作 - O(1)
    @SuppressWarnings("unchecked")
    public T pop() {
        if (isEmpty()) {
            throw new EmptyStackException();
        }
        T element = (T) elements[--size];
        elements[size] = null; // 帮助垃圾回收
        return element;
    }
    
    // 查看栈顶元素而不移除 - O(1)
    @SuppressWarnings("unchecked")
    public T peek() {
        if (isEmpty()) {
            throw new EmptyStackException();
        }
        return (T) elements[size - 1];
    }
    
    // 检查栈是否为空 - O(1)
    public boolean isEmpty() {
        return size == 0;
    }
    
    // 获取栈的大小 - O(1)
    public int size() {
        return size;
    }
    
    // 清空栈 - O(n)
    public void clear() {
        for (int i = 0; i < size; i++) {
            elements[i] = null; // 帮助垃圾回收
        }
        size = 0;
    }
    
    // 确保容量足够，如果不够则扩容
    private void ensureCapacity() {
        if (size == elements.length) {
            Object[] newElements = new Object[2 * size + 1];
            System.arraycopy(elements, 0, newElements, 0, size);
            elements = newElements;
        }
    }
}

// 使用例子
class StackExample {
    public static void main(String[] args) {
        Stack<String> stack = new Stack<>();
        stack.push("编");
        stack.push("程");
        stack.push("导");
        stack.push("航");
        System.out.println("栈顶元素: " + stack.peek()); // 输出: 栈顶元素: 航
        System.out.println("出栈: " + stack.pop()); // 输出: 出栈: 航
        System.out.println("栈大小: " + stack.size()); // 输出: 栈大小: 3
        System.out.println("是否为空: " + stack.isEmpty()); // 输出: 是否为空: false
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>

template <typename T>
class Stack {
private:
    std::vector<T> items;
    
public:
    // 入栈
    void push(T item) {
        items.push_back(item);
    }
    
    // 出栈
    T pop() {
        if (isEmpty()) {
            throw std::runtime_error("栈为空");
        }
        T item = items.back();
        items.pop_back();
        return item;
    }
    
    // 查看栈顶
    T peek() {
        if (isEmpty()) {
            throw std::runtime_error("栈为空");
        }
        return items.back();
    }
    
    // 判断栈是否为空
    bool isEmpty() {
        return items.empty();
    }
    
    // 获取栈大小
    size_t size() {
        return items.size();
    }
};

int main() {
    Stack<int> stack;
    
    stack.push(10);
    stack.push(20);
    stack.push(30);
    
    std::cout << "栈顶元素: " << stack.peek() << std::endl; // 输出: 30
    std::cout << "弹出的元素: " << stack.pop() << std::endl; // 输出: 30
    std::cout << "栈大小: " << stack.size() << std::endl; // 输出: 2
    std::cout << "栈是否为空: " << (stack.isEmpty() ? "是" : "否") << std::endl; // 输出: 否
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "errors"
    "fmt"
)

// Stack 结构体
type Stack struct {
    items []interface{}
}

// 创建新栈
func NewStack() *Stack {
    return &Stack{
        items: []interface{}{},
    }
}

// Push 入栈
func (s *Stack) Push(item interface{}) {
    s.items = append(s.items, item)
}

// Pop 出栈
func (s *Stack) Pop() (interface{}, error) {
    if s.IsEmpty() {
        return nil, errors.New("栈为空")
    }
    
    n := len(s.items)
    item := s.items[n-1]
    s.items = s.items[:n-1]
    return item, nil
}

// Peek 查看栈顶
func (s *Stack) Peek() (interface{}, error) {
    if s.IsEmpty() {
        return nil, errors.New("栈为空")
    }
    
    return s.items[len(s.items)-1], nil
}

// IsEmpty 判断栈是否为空
func (s *Stack) IsEmpty() bool {
    return len(s.items) == 0
}

// Size 获取栈大小
func (s *Stack) Size() int {
    return len(s.items)
}

func main() {
    stack := NewStack()
    
    stack.Push(10)
    stack.Push(20)
    stack.Push(30)
    
    top, _ := stack.Peek()
    fmt.Println("栈顶元素:", top) // 输出: 30
    
    popped, _ := stack.Pop()
    fmt.Println("弹出的元素:", popped) // 输出: 30
    
    fmt.Println("栈大小:", stack.Size()) // 输出: 2
    fmt.Println("栈是否为空:", stack.IsEmpty()) // 输出: false
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int items[MAX_SIZE];
    int top;
} Stack;

// 初始化栈
void initialize(Stack *stack) {
    stack->top = -1;
}

// 判断栈是否为空
bool isEmpty(Stack *stack) {
    return stack->top == -1;
}

// 判断栈是否已满
bool isFull(Stack *stack) {
    return stack->top == MAX_SIZE - 1;
}

// 获取栈大小
int size(Stack *stack) {
    return stack->top + 1;
}

// 入栈
void push(Stack *stack, int item) {
    if (isFull(stack)) {
        printf("栈已满，无法入栈\n");
        return;
    }
    stack->items[++stack->top] = item;
}

// 出栈
int pop(Stack *stack) {
    if (isEmpty(stack)) {
        printf("栈为空，无法出栈\n");
        return -1;
    }
    return stack->items[stack->top--];
}

// 查看栈顶元素
int peek(Stack *stack) {
    if (isEmpty(stack)) {
        printf("栈为空，无法查看栈顶\n");
        return -1;
    }
    return stack->items[stack->top];
}

int main() {
    Stack stack;
    initialize(&stack);
    
    push(&stack, 10);
    push(&stack, 20);
    push(&stack, 30);
    
    printf("栈顶元素: %d\n", peek(&stack)); // 输出: 30
    printf("弹出的元素: %d\n", pop(&stack)); // 输出: 30
    printf("栈大小: %d\n", size(&stack)); // 输出: 2
    printf("栈是否为空: %s\n", isEmpty(&stack) ? "是" : "否"); // 输出: 否
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Stack?**

Stack operates in O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Stack?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Stack over alternatives?**

Last-In First-Out (LIFO) container with O(1) push/pop — powers call stacks, undo, and bracket matching. Inside Linear Data Structures workflows, reach for Stack whenever you see 栈, Stack, stack requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Stack?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Stack actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Stack powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Stack?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
