# 循环队列 (Circular Queue (Ring Buffer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

循环队列（Circular Queue (Ring Buffer)）是用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。典型操作复杂度：访问 O(1) front、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度 O(k)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(n)` | `O(k)` | `O(n)` |

## 一句话建立直觉

**循环队列**属于「线性结构」核心板块。用最通俗的话来说：用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **循环队列** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) front` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(k)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「循环队列、Circular Queue (Ring Buffer)、circularQueue、环形队列」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **循环队列** 能否把瓶颈降维打击。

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

循环队列 的核心时间复杂度为 O(n)，空间复杂度为 O(k)。

**Q: 零基础怎么最快掌握 循环队列？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 循环队列？**

用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。 遇到 循环队列、Circular Queue (Ring Buffer)、circularQueue 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 循环队列 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
