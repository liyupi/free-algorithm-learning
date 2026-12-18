# 栈 (Stack)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

栈是一种严格遵循「后进先出（LIFO）」规则的受限线性数据结构，所有放入和取出的动作都只允许在栈顶这唯一一个开口进行。正因为操作被锁死在栈顶，压栈、弹栈和查看栈顶统统只需要 O(1) 时间。

程序运行时的函数调用栈、文档编辑器的撤销重做、代码语法括号校验、浏览器后退历史以及图论的深度优先搜索，底层全都在用栈。

零基础同学认识栈时，最该牢记的直觉是「刚刚放进去的永远最先被拿出来」。看似给自己套上了操作枷锁，恰恰是这种克制让嵌套结构和回退逻辑变得无比可控。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

![栈 Whiteboard Diagram](../../../../assets/whiteboard/stack-zh.jpg)

## 从食堂一摞弹簧餐盘认清栈

鱼皮中午去公司食堂打饭，打饭窗口旁边嵌着一个装满餐盘的弹簧圆桶。后厨阿姨洗好一个新盘子，只能从桶口压到最顶上；鱼皮伸手拿盘子时，也只能把最顶上那个刚刚放进去的盘子端走，压根没法从桶底抽盘子。

计算机里的**栈（Stack）**就和这个弹簧盘子桶一模一样。它只开放「栈顶（Top）」这唯一一个出入口，新元素进来叫**压栈（Push）**，取出栈顶元素叫**弹栈（Pop）**，只瞄一眼栈顶不拿走叫**查看栈顶（Peek）**。

这种「后放进去的先出来」的规矩，英文叫 **LIFO（Last-In, First-Out）**。

刚学数据结构的新手常常会问一个特别好的问题，明明数组和链表哪里都能插、哪里都能删，为什么还要专门发明一个「只能动一头」的栈，这不是自断手脚吗？

恰恰相反，**克制才是工程里最值钱的设计**。当你的业务逻辑天然只应该从末尾进出（比如撤销最近一次编辑、逐层返回上层函数）时，改用栈就能从接口层面彻底杜绝同事不小心从中间乱改数据，不仅把代码语义表达得一清二楚，而且所有操作稳稳锁定在 $O(1)$。

## 栈的两种底层实现与复杂度

栈本身是一种「逻辑规范（抽象数据类型）」，在内存里落地通常有两种成熟方案。

第一种是用动态数组实现（工程里叫做**顺序栈**），把数组尾部当成栈顶，压栈就是尾部 `push`，弹栈就是尾部 `pop`。因为数组元素紧挨在连续内存里，CPU 缓存命中率极高，而且没有额外指针开销，哪怕偶尔满容触发倍增扩容，均摊耗时依然是 $O(1)$，所以 C++ `std::stack`、Java `ArrayDeque` 和 JavaScript 数组栈基本都优先采用数组实现。

第二种是用单向链表实现（叫做**链式栈**），把链表头节点 `head` 当成栈顶，每次压栈头插、弹栈头删，严格 $O(1)$ 绝不会有单次扩容抖动，只是每个元素多花一份指针空间。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 压栈 `push(x)` | 写入栈顶位置并把栈顶指针加一 | 均摊 $O(1)$（链表严格 $O(1)$） |
| 弹栈 `pop()` | 取出栈顶元素并把栈顶指针减一 | $O(1)$ |
| 查看栈顶 `peek()` | 直接读取栈顶元素不移除 | $O(1)$ |
| 判断空栈 `isEmpty()` | 检查元素个数是否为 0 | $O(1)$ |
| 查找任意内部元素 | 只能逐个弹出扫描（栈不推荐做搜索） | $O(n)$ |

## 真实项目里栈都在干什么

哪怕你写代码从来没手动写过 `new Stack()`，你的每一行程序其实每一微秒都在栈上奔跑。

![函数递归调用栈帧的逐层压栈与返回弹栈过程](../../../../assets/whiteboard/stack-call-frames-zh.jpg)

最核心的场景是**程序函数调用栈（Call Stack）**。每当 `main()` 调用 `fact(3)`，`fact(3)` 又调用 `fact(2)` 时，操作系统就会把当前函数的局部变量、参数和返回地址打包成一个「栈帧（Stack Frame）」压到线程调用栈顶。等到最内层的 `fact(1)` 算完返回，它的栈帧才弹出释放，把控制权交回上一层 `fact(2)`。如果递归忘了写终止条件，栈帧无限往上叠，很快就会撞穿线程几兆字节的栈空间上限，抛出程序员都见过的经典报错 `StackOverflowError`（栈溢出）。

在编译器和前端框架底层，栈是解析嵌套语法的绝对主力。比如解析数学公式 `(3 + 5) * 2`、校验代码里的 `{[()]}` 括号是否成对闭合，或者检查 HTML 标签 `<div><p></p></div>` 有没有漏写闭合标签，都天然遵循「越晚打开的标签必须越早闭合」的 LIFO 规律，一个栈一趟遍历就能精准抓出语法错误。

回到日常办公软件，Word、Photoshop、VS Code 的 **Ctrl+Z 撤销与重做**功能靠的就是一对双栈协作。你每敲一个字就往「撤销栈」压一条操作记录；按下撤销时，从撤销栈弹出最近一步回退，顺手把这一步压进「重做栈」；要是回退后你又打了新字，直接清空重做栈即可。浏览器的后退与前进历史同样是这套双栈模型。

而在算法与后端工程里，深度优先搜索（DFS）和二叉树遍历如果不方便用递归（比如树的深度高达几十万层怕触发栈溢出），工程师就会在堆内存里自己维护一个显式栈，把递归无缝改写成绝对安全的迭代循环。

## 栈和队列总放在一起怎么区分

栈和队列就像数据结构世界的双胞胎，很多零基础同学一开始总把 LIFO 和 FIFO 念混。只要记住两幅生活画面就绝不会忘：栈是食堂叠盘子（后放先拿），队列是奶茶店排队（先来先买）。想看更全面的面试题型与适用场景对照，可以顺手浏览 [栈 vs 队列深度对比](https://algo.codefather.cn/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外还要提醒一个 Java 面试高频小细节：Java 早期遗留的 `java.util.Stack` 类因为继承自古老的同步类 `Vector`，每次压栈弹栈都要加锁拖慢速度，如今官方和企业规范已经明确推荐改用 `ArrayDeque` 来当栈使用。

## 动手实现基础栈与面试常客最小栈

下面我们通过两段实战代码把栈彻底用活。

### 1、手写顺序栈并用它校验嵌套括号

我们先用数组封装一个清爽的 `MyStack`，接着立刻用它实现大厂一面常考热身题「有效括号（LeetCode 20）」：遇到左括号 `(`、`[`、`{` 就压栈，遇到右括号就弹出栈顶比对是否匹配，扫描结束时如果栈恰好空了，说明所有括号严丝合缝。

![用栈逐步匹配嵌套括号 {(())} 的压栈与弹栈过程](../../../../assets/whiteboard/stack-brackets-zh.jpg)

#### 💻 基础顺序栈 + 有效括号匹配（MyStack）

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


点击「运行代码」看看括号校验结果，你也可以点「编辑代码」把测试字符串改成 `"([)]"` 体验一下栈是怎么一秒抓出交叉嵌套错误的。

### 2、进阶实战设计 O(1) 查询最小值的最小栈

面试官经常会顺着基础栈继续追问：如果要求在常规 `push`、`pop`、`top` 全是 $O(1)$ 的基础上，再加一个 `getMin()` 方法随时 $O(1)$ 返回当前栈里的最小值，该怎么设计（对应 LeetCode 155）？

直接遍历整个栈找最小值需要 $O(n)$，肯定不合格。妙招是用空间换时间，在主栈旁边配一个同步升降的**辅助最小值栈 `minStack`**。每次主栈压入新值 `x` 时，辅助栈顺手压入 `Math.min(x, 当前栈顶最小值)`；主栈弹栈时，辅助栈同步弹出。这样无论弹走多少个元素，辅助栈顶永远稳稳记录着「当前剩余所有元素的历史最小值」，`getMin()` 一步直达 $O(1)$！

#### 💻 双栈同步维护 O(1) 最小栈（MinStack）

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


## 栈的高阶大招与下一步路线

吃透普通栈之后，算法面试里还有一柄由栈进化出来的神兵利器，那就是 [单调栈（Monotonic Stack）](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

![单调栈保持栈内单调性在线性时间寻找下一个更大元素](../../../../assets/whiteboard/monotonicStack-zh.jpg)

单调栈在普通栈的基础上多加了一条铁律：每当新元素准备压栈时，先把栈顶所有破坏单调顺序的旧元素统统弹掉。靠着每个元素最多进栈一次、出栈一次的均摊账本，单调栈能把「每日温度」「接雨水」「柱状图最大矩形」这类原本需要 $O(n^2)$ 嵌套循环的难题一举压缩到 $O(n)$。

推荐沿着下面三条路继续巩固今天的手感。

第一步把栈的另一位双胞胎兄弟 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 紧接着学完，建立 LIFO 与 FIFO 的完整对照。

第二步深入攻克 [单调栈](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [递归思维与调用栈](https://algo.codefather.cn/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底打通迭代模拟与递归底层。

第三步直接刷两道站内关联真题检验成果。先做 [有效的括号](https://algo.codefather.cn/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [最小栈](https://algo.codefather.cn/problems/155-min-stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 拿到满满成就感，有余力再顺手挑战 [字符串解码](https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#20 有效的括号](https://leetcode.cn/problems/valid-parentheses/) (Easy)
- [#155 最小栈](https://leetcode.cn/problems/min-stack/) (Medium)
- [#394 字符串解码](https://leetcode.cn/problems/decode-string/) (Medium)
- [#739 每日温度](https://leetcode.cn/problems/daily-temperatures/) (Medium)
- [#84 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/) (Hard)

## 常见问题 (FAQ)

**Q: 数据结构里的「栈」和内存分区里的「栈内存（Stack）」是同一个东西吗？**

它们关系极其紧密但属于两个层面的概念。数据结构里的栈是一种遵循后进先出（LIFO）规则的通用逻辑模型；而操作系统或 JVM 里的栈内存，正是硬件和运行时用「栈」这种数据结构在物理内存里开辟的一块专用区域，用来压入和弹出每个函数调用的栈帧。

**Q: 为什么写递归算法时，明明代码里没有 new 任何容器，空间复杂度却常常是 O(n)？**

因为每一次函数递归调用，系统都会往线程调用栈里压入一层新的栈帧来保存当前参数、局部变量和返回位置。如果递归深度达到 n 层（比如遍历一条长为 n 的单链表），调用栈里同时堆积着 n 个栈帧，因此隐式空间复杂度就是 O(n)。

**Q: Java 里为什么官方不推荐使用 java.util.Stack，而推荐用 ArrayDeque？**

java.util.Stack 是 JDK 1.0 遗留类，它直接继承了古老的 Vector，不仅每个方法都套着 synchronized 同步锁在单线程下白白拖慢性能，还违背封装原则把 Vector 的按索引插入删除方法也暴露出来了。ArrayDeque 基于高效环形数组实现，无锁开销且接口干净，是官方指定的栈和队列首选实现。

**Q: 什么情况下应该把递归手动改写成显式栈？**

当输入规模可能触发极深递归（例如几万甚至几十万层倾斜二叉树或长链图），有打爆默认调用栈抛出 StackOverflowError 风险时，或者当你需要随时暂停、恢复和自定义遍历状态（如实现迭代器）时，就应该把递归改写成堆内存里的显式栈循环。

**Q: 怎么判断一道算法题能不能往「单调栈」方向去想？**

只要题目里出现「为数组中每个元素寻找左边或右边第一个比它更大（或更小）的元素」「计算连续区间的最小高度乘以宽度」这类关键词，几乎都是单调栈的经典信号，例如每日温度、下一个更大元素、接雨水和柱状图最大矩形。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
