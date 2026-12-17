# 循环队列 (Circular Queue (Ring Buffer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

循环队列（Circular Queue (Ring Buffer)）是用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。典型操作复杂度：访问 O(1) front、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度 O(k)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(k)` | `O(1)` |

## 一句话建立直觉

**循环队列** 属于「线性结构」核心板块。用最通俗的大白话来理解，用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **循环队列**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) front` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(k)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「循环队列、Circular Queue (Ring Buffer)、circularQueue、环形队列」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **循环队列** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class CircularQueue:
    def __init__(self, k: int):
        self.data = [0] * k
        self.cap = k
        self.head = 0
        self.count = 0

    def en_queue(self, val: int) -> bool:
        if self.count == self.cap:
            return False
        self.data[(self.head + self.count) % self.cap] = val
        self.count += 1
        return True

    def de_queue(self) -> bool:
        if self.count == 0:
            return False
        self.head = (self.head + 1) % self.cap
        self.count -= 1
        return True

    def front(self) -> int:
        return -1 if self.count == 0 else self.data[self.head]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class CircularQueue {
  constructor(k) {
    this.data = new Array(k);
    this.cap = k;
    this.head = 0;
    this.count = 0;
  }
  enQueue(val) {
    if (this.isFull()) return false;
    const tail = (this.head + this.count) % this.cap;
    this.data[tail] = val;
    this.count++;
    return true;
  }
  deQueue() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return true;
  }
  front() { return this.isEmpty() ? -1 : this.data[this.head]; }
  rear() { return this.isEmpty() ? -1 : this.data[(this.head + this.count - 1) % this.cap]; }
  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.cap; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class CircularQueue<T> {
  private data: (T | undefined)[];
  private head = 0;
  private count = 0;
  constructor(private readonly cap: number) {
    this.data = new Array(cap);
  }
  enQueue(val: T): boolean {
    if (this.count === this.cap) return false;
    this.data[(this.head + this.count) % this.cap] = val;
    this.count++;
    return true;
  }
  deQueue(): boolean {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return true;
  }
  front(): T | undefined { return this.count === 0 ? undefined : this.data[this.head]; }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class CircularQueue {
    private final int[] data;
    private int head = 0, count = 0;

    public CircularQueue(int k) { this.data = new int[k]; }

    public boolean enQueue(int val) {
        if (count == data.length) return false;
        data[(head + count) % data.length] = val;
        count++;
        return true;
    }

    public boolean deQueue() {
        if (count == 0) return false;
        head = (head + 1) % data.length;
        count--;
        return true;
    }

    public int front() { return count == 0 ? -1 : data[head]; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
class CircularQueue {
    std::vector<int> data;
    int head = 0, count = 0;
public:
    explicit CircularQueue(int k) : data(k) {}
    bool enQueue(int val) {
        if (count == (int)data.size()) return false;
        data[(head + count) % data.size()] = val;
        count++;
        return true;
    }
    bool deQueue() {
        if (count == 0) return false;
        head = (head + 1) % data.size();
        count--;
        return true;
    }
    int front() const { return count == 0 ? -1 : data[head]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
type CircularQueue struct {
    data        []int
    head, count int
}

func NewCircularQueue(k int) *CircularQueue {
    return &CircularQueue{data: make([]int, k)}
}

func (q *CircularQueue) EnQueue(val int) bool {
    if q.count == len(q.data) { return false }
    q.data[(q.head+q.count)%len(q.data)] = val
    q.count++
    return true
}

func (q *CircularQueue) DeQueue() bool {
    if q.count == 0 { return false }
    q.head = (q.head + 1) % len(q.data)
    q.count--
    return true
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
typedef struct {
    int *data;
    int cap, head, count;
} CircularQueue;

int enQueue(CircularQueue *q, int val) {
    if (q->count == q->cap) return 0;
    q->data[(q->head + q->count) % q->cap] = val;
    q->count++;
    return 1;
}

int deQueue(CircularQueue *q) {
    if (q->count == 0) return 0;
    q->head = (q->head + 1) % q->cap;
    q->count--;
    return 1;
}
```

</details>

## 配套 LeetCode 真题

- [#622 设计循环队列](https://leetcode.cn/problems/design-circular-queue/) (Medium)
- [#641 设计循环双端队列](https://leetcode.cn/problems/design-circular-deque/) (Medium)

## 常见问题 (FAQ)

**Q: 循环队列 的时间和空间复杂度分别是多少？**

循环队列 的核心时间复杂度为 O(1)，空间复杂度为 O(k)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 循环队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 循环队列？**

用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。在线性结构相关的刷题或工程研发中，当你遇到与 循环队列、Circular Queue (Ring Buffer)、circularQueue 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，循环队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 循环队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 循环队列 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，循环队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 循环队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
