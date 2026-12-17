# 栈 (Stack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

栈（Stack），后进先出（LIFO）结构，仅在栈顶做 O(1) 压栈弹栈，驱动函数调用、撤销重做、括号匹配与 DFS。它的典型操作复杂度为访问 O(1) top、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

## 食堂里叠成一摞的餐盘

中午鱼皮去食堂打饭，窗口摆着一摞刚洗干净、高高叠起来的餐盘。不管谁排在最前面，都只能伸手拿走最顶上那个最后放上去的盘子。

栈（Stack）守的就是这条「**后进先出（LIFO）**」的规矩。你只能在最顶端的「栈顶」放元素（入栈 `push`）或者取元素（出栈 `pop`），两项操作统统只要 $O(1)$，压在底下的元素必须等头顶上的全出去了才能露面。

## 一步步手算括号匹配

检查括号字符串是不是合法闭合（LeetCode 20），是栈最经典的入门题。规则很直白，遇到左括号 `(`、`[`、`{` 就压进栈顶，遇到右括号立刻弹出栈顶，看看它俩配不配对。

我们拿合法的 `"{[()]}"` 走一遍，看看栈里怎么起落。

| 读到字符 | 执行动作 | 当前栈内状态（底 → 顶） |
| --- | --- | --- |
| `{`、`[`、`(` | 都是左括号，依次压栈 | `['{', '[', '(']` |
| `)` | 弹出栈顶 `(`，匹配成功 | `['{', '[']` |
| `]` | 弹出栈顶 `[`，匹配成功 | `['{']` |
| `}` | 弹出栈顶 `{`，匹配成功 | `[]`（栈空，合法！） |

要是换成错位的 `"{[(])}"`，读到 `]` 时栈顶露出的是 `(`，对不上号当场返回 `false`。最后还得检查栈是不是清空了，像 `"(("` 这种光开不关的字符串，扫完栈里还剩货，同样不合法。

## 编程里常见的栈场景

别看栈只有短短两个动作，程序世界里到处都在用它。

平时写代码 `A()` 调 `B()` 再调 `C()`，系统全靠「函数调用栈」记住返回地址，必须等 `C()` 算完返回才轮到 `B()`。递归漏写终止条件报出来的 `Stack Overflow`，撑爆的就是这个栈。

浏览器点后退、写文档疯狂按 `Ctrl+Z` 撤销，还有计算器解析带括号的四则运算，底层全靠栈记历史。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 栈 的时间和空间复杂度分别是多少？**

栈 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 栈？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 栈？**

后进先出（LIFO）结构，仅在栈顶做 O(1) 压栈弹栈，驱动函数调用、撤销重做、括号匹配与 DFS。在线性结构相关的刷题或工程研发中，当你遇到与 栈、Stack、stack 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，栈 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 栈 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 栈 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，栈 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 栈 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
