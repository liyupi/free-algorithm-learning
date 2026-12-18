# 队列 (Queue)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

队列是一种严格遵守「先进先出（FIFO）」公平原则的线性数据结构，新元素一律从队尾入队，待处理元素一律从队头出队，两端各司其职且操作都是 O(1)。

后端高并发消息队列、线程池任务缓冲、网卡数据包排队、打印机任务池以及算法里的广度优先搜索（BFS），底层全都靠队列维系秩序。

新手学队列时，第一时间要牢记的核心坑点就是「千万别用普通数组的 shift() 或 pop(0) 冒充队列」，理解真 O(1) 队头出队的实现原理，才算真正踏进队列大门。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

![队列 Whiteboard Diagram](../../../../assets/whiteboard/queue-zh.jpg)

## 从楼下咖啡店的排队通道认清队列

鱼皮中午去公司楼下买冰美式，点单台旁边拉起了一条单向隔离带。新到的顾客老老实实排到队伍末尾（队尾），咖啡师每做好一杯，就从队伍最前面（队头）按先后顺序叫号交付，谁先来谁就先喝上。

计算机里的**队列（Queue）**就是这条秩序井然的排队通道。它只开放两个明确分工的端口，队尾（`rear` / `tail`）专管**入队（Enqueue）**，队头（`front` / `head`）专管**出队（Dequeue）**和**查看队头（Peek）**。

这种「先来先走」的公平规矩，英文叫做 **FIFO（First-In, First-Out）**。

## 为什么千万别用普通数组 shift 冒充队列

很多同学刚用 JavaScript 或 Python 刷题时，一碰到队列题顺手就开个普通数组，入队写 `arr.push(x)`，出队写 `arr.shift()` 或者 Python 的 `list.pop(0)`，跑几个小样例看着好像也能通过。

![普通数组 shift() 导致 O(n) 整体左移 vs 链式队列 O(1) 改指针](../../../../assets/whiteboard/queue-shift-trap-zh.jpg)

可只要题目数据规模涨到 10 万条，这份代码立刻就会超时卡死。

问题出在底层内存搬移上。普通数组把所有元素紧紧挨在一起存放在连续内存里，一旦你调用 `arr.shift()` 拿走下标 `0` 的队头元素，为了不让前面空出一格，后面剩下的 $n - 1$ 个元素就得齐刷刷全部向左搬移一格，单次出队竟然要花费 $O(n)$ 时间！循环出队 $n$ 次，总耗时瞬间暴涨到 $O(n^2)$。

想要让入队和出队双双稳稳达到真正的 $O(1)$，工程里主要有两条正道。

第一条路是用**带头尾指针的单向链表（链式队列）**。队头出队直接移动 `head = head.next`，队尾入队直接挂到 `tail.next = newNode` 再更新 `tail`，完全不搬移任何元素，严格 $O(1)$ 且天然支持无限扩容。

第二条路是用**定长环形数组（顺序循环队列）**，只移动队头下标 `head = (head + 1) % cap`，既做到 $O(1)$ 零搬移，又保留了数组的极致 CPU 缓存性能，这正是我们在 [循环队列](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 一节会深挖的利器。

我们可以对照下面这张操作复杂度表，把真正队列的理想耗时记牢。

| 常见操作 | 真队列底层动作（链表或环形数组） | 时间复杂度 |
| --- | --- | --- |
| 队尾入队 `enqueue(x)` | 写入 `tail` 后方并推进尾指针 | $O(1)$ |
| 队头出队 `dequeue()` | 取出 `head` 元素并推进头指针 | $O(1)$ |
| 查看队头 `peek()` | 直接读取 `head` 元素不移出 | $O(1)$ |
| 判断队空 `isEmpty()` | 检查元素个数是否为 0 | $O(1)$ |
| 按值查找队列中间元素 | 从头到尾依次遍历比对 | $O(n)$ |
| 错误示范 `arr.shift()` | 弹出首位并搬移全部后续元素 | $O(n)$（严禁踩坑） |

## 真实项目里队列都在解决什么难题

队列是后端高并发架构里出场率最高的基础组件之一，几乎所有需要「削峰填谷」和「按序解耦」的地方都离不开它。

最典型的例子是**分布式消息队列（Kafka、RabbitMQ、RocketMQ）**。每逢双十一大促或者热门活动开抢，一秒钟可能涌进几十万个下单请求，如果直接全砸向 MySQL 数据库，数据库几秒钟就会被打挂。架构师会在接口层和数据库之间架起一条消息队列，前端请求先以 $O(1)$ 极速塞进队列立刻返回「排队处理中」，后端消费者再按数据库扛得住的匀速从队头逐个取单落盘，这就是大厂面试高频词「异步解耦与削峰填谷」。

在服务端多线程编程里，像 Java 的 `ThreadPoolExecutor` 线程池或 Go 的 `channel` 缓冲通道，底层都藏着阻塞队列。当所有工作线程都在满负荷处理任务（比如面试鸭批量生成 AI 题解点评）时，新来的任务就老老实实进任务队列排队等待，等有线程腾出手立刻从队头领走下一单。

再看算法领域，队列更是 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的灵魂引擎。

![广度优先搜索借助队列按层向外扩张寻找无权图最短路](../../../../assets/whiteboard/bfs-zh.jpg)

BFS 就像往平静的湖面丢进一颗石子，水波严格按照距离起点 1 步、2 步、3 步的层次一圈圈向外扩散。正因为队列保证「第 1 层所有节点一定排在第 2 层前面出队」，所以 BFS 在无权图迷宫、社交网络几度好友推荐和二叉树层序遍历里，天然保证第一次碰到终点就是最短路径。

而在操作系统与网络协议栈里，网卡驱动的收发包缓冲队列、磁盘调度等待队列以及办公楼共享打印机的文档队列，也全都依赖 FIFO 保证每个请求都能得到公平响应，不会有人被永久饿死。

## 队列和栈、双端队列怎么分清

新手最容易把队列和 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混用。其实在写图或树遍历时，只要把容器从栈换成队列，原本一条路扎到底的深度优先搜索（DFS）瞬间就会变成按层扩张的广度优先搜索（BFS），两者的完整差异和选型口诀可以直接看 [栈 vs 队列深度对比](https://algo.codefather.cn/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果你发现业务除了「队尾进、队头出」之外，偶尔还需要从队头插队或者从队尾踢掉不合格的元素，那就该顺手升级到两端全开放的 [双端队列（Deque）](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 了。

## 动手实现真 O(1) 链式队列与双栈模拟队列

下面我们通过两段实战代码把队列的核心实现和大厂高频面试题一网打尽。

### 1、手写带头尾指针的 O(1) 链式队列

这份 `LinkedQueue` 同时维护 `head` 和 `tail` 两根指针，彻底告别 `arr.shift()` 的 $O(n)$ 搬移坑。写代码时盯紧两个边界细节：空队列迎进第一个节点时 `head` 和 `tail` 要同时指向它；删掉队列里仅剩的那个节点时，别忘了顺手把 `tail` 也重置成 `null`。

#### 💻 真 O(1) 链式队列（LinkedQueue）

<details open>
<summary><b>Python</b></summary>

```python
class QNode:
    def __init__(self, val):
        self.val = val
        self.next = None


class LinkedQueue:
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0

    def enqueue(self, val) -> None:
        node = QNode(val)
        if not self.tail:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.size += 1

    def dequeue(self):
        if not self.head:
            raise IndexError("空队列无法出队")
        val = self.head.val
        self.head = self.head.next
        if not self.head:
            self.tail = None
        self.size -= 1
        return val

    def peek(self):
        if not self.head:
            raise IndexError("空队列无法查看队头")
        return self.head.val
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class QNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedQueue {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // O(1) 队尾入队
  enqueue(val) {
    const node = new QNode(val);
    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  // O(1) 队头出队，彻底告别 arr.shift() 的 O(n) 搬移
  dequeue() {
    if (!this.head) throw new Error("空队列无法出队");
    const val = this.head.val;
    this.head = this.head.next;
    if (!this.head) this.tail = null; // 删掉最后一个节点时同步重置 tail
    this.size--;
    return val;
  }

  peek() {
    if (!this.head) throw new Error("空队列无法查看队头");
    return this.head.val;
  }

  isEmpty() {
    return this.size === 0;
  }
}

// 运行演示与自测
const q = new LinkedQueue();
q.enqueue("订单A");
q.enqueue("订单B");
q.enqueue("订单C");
const first = q.dequeue();
const second = q.dequeue();
q.enqueue("订单D");
const third = q.dequeue();
const fourth = q.dequeue();
console.log("依次出队:", [first, second, third, fourth], "已空:", q.isEmpty());
console.log(first === "订单A" && fourth === "订单D" && q.isEmpty() ? "✅ O(1) 链式队列运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class QNode<T> {
  public next: QNode<T> | null = null;
  constructor(public val: T) {}
}

class LinkedQueue<T> {
  private head: QNode<T> | null = null;
  private tail: QNode<T> | null = null;
  public size = 0;

  enqueue(val: T): void {
    const node = new QNode<T>(val);
    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  dequeue(): T {
    if (!this.head) throw new Error("Queue is empty");
    const val = this.head.val;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    this.size--;
    return val;
  }

  peek(): T {
    if (!this.head) throw new Error("Queue is empty");
    return this.head.val;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinkedQueue<T> {
    private static class Node<T> {
        T val;
        Node<T> next;
        Node(T val) { this.val = val; }
    }

    private Node<T> head, tail;
    private int size = 0;

    public void enqueue(T val) {
        Node<T> node = new Node<>(val);
        if (tail == null) {
            head = tail = node;
        } else {
            tail.next = node;
            tail = node;
        }
        size++;
    }

    public T dequeue() {
        if (head == null) throw new IllegalStateException("Queue is empty");
        T val = head.val;
        head = head.next;
        if (head == null) tail = null;
        size--;
        return val;
    }

    public T peek() {
        if (head == null) throw new IllegalStateException("Queue is empty");
        return head.val;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>

template <typename T>
class LinkedQueue {
    struct Node {
        T val;
        Node* next = nullptr;
        explicit Node(const T& v) : val(v) {}
    };

    Node* head = nullptr;
    Node* tail = nullptr;
    int count = 0;

public:
    ~LinkedQueue() {
        while (head) dequeue();
    }

    void enqueue(const T& val) {
        Node* node = new Node(val);
        if (!tail) {
            head = tail = node;
        } else {
            tail->next = node;
            tail = node;
        }
        ++count;
    }

    T dequeue() {
        if (!head) throw std::underflow_error("Queue is empty");
        Node* old = head;
        T val = old->val;
        head = head->next;
        if (!head) tail = nullptr;
        delete old;
        --count;
        return val;
    }

    bool empty() const { return count == 0; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type qNode struct {
	val  int
	next *qNode
}

type LinkedQueue struct {
	head *qNode
	tail *qNode
	size int
}

func (q *LinkedQueue) Enqueue(val int) {
	node := &qNode{val: val}
	if q.tail == nil {
		q.head = node
		q.tail = node
	} else {
		q.tail.next = node
		q.tail = node
	}
	q.size++
}

func (q *LinkedQueue) Dequeue() (int, error) {
	if q.head == nil {
		return 0, errors.New("queue is empty")
	}
	val := q.head.val
	q.head = q.head.next
	if q.head == nil {
		q.tail = nil
	}
	q.size--
	return val, nil
}
```

</details>


### 2、用两个栈实现一个队列

大厂一面特别爱考一道脑筋急转弯式的经典设计题：手里只有两个后进先出的栈，怎么拼出一个先进先出的队列（对应 LeetCode 232），而且均摊复杂度还得保持 $O(1)$？

![双栈懒倾倒模拟先进先出队列的两次反转过程](../../../../assets/whiteboard/queue-two-stacks-zh.jpg)

想通之后其实拍案叫绝！准备一个专管接收新元素的「输入栈 `inStack`」和一个专管对外吐元素的「输出栈 `outStack`」。入队时一股脑压进 `inStack`；出队时先看 `outStack` 里有没有存货，有就直接弹栈顶，如果 `outStack` 空了，就把 `inStack` 里的全部元素一次性倒进 `outStack`。经过两次「后进先出」负负得正，顺序瞬间翻正成「先进先出」！

因为每个元素一生最多只会被压进 `inStack` 一次、倒进 `outStack` 一次、弹出一次，总操作次数严格不超过 3 次，均摊时间复杂度稳稳就是 $O(1)$。

#### 💻 双栈懒倾倒实现均摊 O(1) 队列

<details open>
<summary><b>Python</b></summary>

```python
class MyQueueByStacks:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def _pour_if_needed(self) -> None:
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())

    def enqueue(self, val) -> None:
        self.in_stack.append(val)

    def dequeue(self):
        self._pour_if_needed()
        if not self.out_stack:
            raise IndexError("队列为空")
        return self.out_stack.pop()

    def peek(self):
        self._pour_if_needed()
        return self.out_stack[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyQueueByStacks {
  constructor() {
    this.inStack = [];  // 专管入队
    this.outStack = []; // 专管出队
  }

  // 仅当 outStack 为空时，一次性把 inStack 全倒过去，保证 FIFO 顺序与均摊 O(1)
  _pourIfNeeded() {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        this.outStack.push(this.inStack.pop());
      }
    }
  }

  enqueue(val) {
    this.inStack.push(val);
  }

  dequeue() {
    this._pourIfNeeded();
    if (this.outStack.length === 0) throw new Error("队列为空");
    return this.outStack.pop();
  }

  peek() {
    this._pourIfNeeded();
    return this.outStack[this.outStack.length - 1];
  }

  isEmpty() {
    return this.inStack.length === 0 && this.outStack.length === 0;
  }
}

// 运行演示与自测（交叉入队出队检验保序能力）
const q = new MyQueueByStacks();
q.enqueue(1);
q.enqueue(2);
const a = q.dequeue(); // 触发倒栈，弹出 1
q.enqueue(3);          // 3 留在 inStack，绝不能提前压到 outStack 里的 2 上面
const b = q.dequeue(); // 弹出 2
const c = q.dequeue(); // outStack 空了再倒 3，弹出 3
console.log("交叉出队顺序:", [a, b, c], "已空:", q.isEmpty());
console.log(a === 1 && b === 2 && c === 3 && q.isEmpty() ? "✅ 双栈队列保序测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyQueueByStacks<T> {
  private inStack: T[] = [];
  private outStack: T[] = [];

  private pourIfNeeded(): void {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        this.outStack.push(this.inStack.pop() as T);
      }
    }
  }

  enqueue(val: T): void {
    this.inStack.push(val);
  }

  dequeue(): T {
    this.pourIfNeeded();
    if (this.outStack.length === 0) throw new Error("Queue is empty");
    return this.outStack.pop() as T;
  }

  peek(): T {
    this.pourIfNeeded();
    return this.outStack[this.outStack.length - 1];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class MyQueueByStacks {
    private final Deque<Integer> inStack = new ArrayDeque<>();
    private final Deque<Integer> outStack = new ArrayDeque<>();

    private void pourIfNeeded() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) outStack.push(inStack.pop());
        }
    }

    public void enqueue(int val) {
        inStack.push(val);
    }

    public int dequeue() {
        pourIfNeeded();
        return outStack.pop();
    }

    public int peek() {
        pourIfNeeded();
        return outStack.peek();
    }

    public boolean isEmpty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>

class MyQueueByStacks {
    std::stack<int> inStack, outStack;

    void pourIfNeeded() {
        if (outStack.empty()) {
            while (!inStack.empty()) {
                outStack.push(inStack.top());
                inStack.pop();
            }
        }
    }

public:
    void enqueue(int val) { inStack.push(val); }

    int dequeue() {
        pourIfNeeded();
        int val = outStack.top();
        outStack.pop();
        return val;
    }

    int peek() {
        pourIfNeeded();
        return outStack.top();
    }

    bool empty() const { return inStack.empty() && outStack.empty(); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MyQueueByStacks struct {
	inStack  []int
	outStack []int
}

func (q *MyQueueByStacks) pourIfNeeded() {
	if len(q.outStack) == 0 {
		for len(q.inStack) > 0 {
			n := len(q.inStack) - 1
			q.outStack = append(q.outStack, q.inStack[n])
			q.inStack = q.inStack[:n]
		}
	}
}

func (q *MyQueueByStacks) Enqueue(val int) {
	q.inStack = append(q.inStack, val)
}

func (q *MyQueueByStacks) Dequeue() int {
	q.pourIfNeeded()
	n := len(q.outStack) - 1
	val := q.outStack[n]
	q.outStack = q.outStack[:n]
	return val
}
```

</details>


你可以点上面 JavaScript 标签页的「运行代码」，观察连续交叉执行入队和出队时，两个栈是怎么默契配合且绝不打乱 FIFO 顺序的。

## 队列家族的衍生变种与下一步路线

普通队列只是整个排队家族的起点，沿着业务需求往前演进，衍生出了三位各怀绝技的重量级成员。

第一位是两端都能 $O(1)$ 进出的 [双端队列（Deque）](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，它同时兼任栈和队列的角色，也是滑窗最值算法的核心载体；第二位是用定长数组首尾相连彻底榨干 CPU 缓存的 [循环队列](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；第三位是打破「先来后到」改按紧急程度插队放行的 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

学完队列之后，推荐按这个节奏继续推进。

第一步立刻把 [双端队列](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [循环队列](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 连着学完，把数组队列、链表队列、双端队列、环形队列的底层关系彻底串联起来。

第二步马上用刚写好的真 $O(1)$ 队列去攻克 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，并动手刷两道站内关联真题：[二叉树的层序遍历](https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验用队列按层推进解最短时间的爽感。

## 配套 LeetCode 真题

- [#102 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) (Medium)
- [#994 腐烂的橘子](https://leetcode.cn/problems/rotting-oranges/) (Medium)
- [#200 岛屿数量](https://leetcode.cn/problems/number-of-islands/) (Medium)
- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)

## 常见问题 (FAQ)

**Q: 在 JavaScript 里写算法题，没有内置 Queue 类怎么办，怎么写出真 O(1) 队列？**

有两种特别省事的实战写法。数据量不大且无需长期复用时，可以用一个普通数组加一个只增不减的读指针 head，入队用 q.push(x)，出队用 q[head++]，全程 O(1) 而且只要两行代码；如果是需要长期运行的后端服务或者高频流式处理，则应该写带 head/tail 指针的链式队列或定长循环队列，防止旧数据滞留内存。

**Q: 为什么大厂面试官特别爱问「用两个栈实现队列」和「用两个队列实现栈」？**

这类题并不是让你在线上真这么写，而是专门考察三件事：是否透彻理解 LIFO 与 FIFO 的本质反差、能否想到「输出栈为空再一次性倒栈」来保序，以及能不能用算总账的方式清晰解释「为什么单次倒栈 O(n)，整体操作依然是均摊 O(1)」。

**Q: 普通队列、双端队列、循环队列和优先队列分别有什么区别？**

普通队列只允许队尾入、队头出（FIFO）；双端队列（Deque）在队头和队尾两边都支持 O(1) 插入和删除；循环队列是普通队列用定长数组取模首尾相连的高性能底层实现；优先队列则彻底改变了出队规则，不看先来后到，每次以 O(log n) 弹出优先级最高（最大或最小）的元素。

**Q: 为什么后端高并发系统里提倡使用「有界队列」并配合背压策略？**

如果上游请求突发速度远超下游消费能力，无界队列会默默把几十万甚至上百万个请求全堆在内存里，最终引发内存溢出（OOM）导致整台服务节点宕机。有界队列在装满时会主动触发拒绝、限流或降级信号（背压），宁可优雅拒绝超载请求也要保住核心系统活着。

**Q: Java 里常用的 Queue 实现类有哪些，面试和项目里分别该用哪个？**

单线程算法题和普通业务首选 ArrayDeque，它基于环形数组实现、不支持 null 元素、速度和内存效率全面优于 LinkedList；多线程生产者消费者场景按需选用线程安全的 ArrayBlockingQueue（有界锁队列）、LinkedBlockingQueue 或高并发无锁队列 ConcurrentLinkedQueue。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
