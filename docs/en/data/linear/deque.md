# Deque (双端队列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Deque (Double-Ended Queue) supports O(1) insertion, deletion, and peeking at both its front and rear ends. Restrict operations to one end and it acts as a Stack; push rear and pop front and it acts as a Queue.

Deques power Sliding Window Maximum (Monotonic Queue), 0-1 BFS shortest paths, bounded undo histories, and work-stealing thread schedulers in Java's ForkJoinPool and the Go runtime.

The key intuition to lock in is two-ended O(1) control—especially how popping weaker candidates from the back and expired indices from the front unlocks linear-time sliding-window extrema.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

![Deque Whiteboard Diagram](../../../../assets/whiteboard/deque-en.jpg)

## Understanding Deques Through a Two-Ended Ticket Tray

Picture an open-ended transparent tray on your desk holding work tickets. Regular tickets enter from the right and get picked up from the left (like a normal Queue). Yet if an urgent outage ticket arrives, you can slide it straight into the front left slot, or pull back a mistaken ticket you just dropped into the right slot.

A **Deque (Double-Ended Queue, pronounced "deck")** generalizes both Stacks and Queues by exposing strict $O(1)$ `pushFront`, `popFront`, `pushBack`, and `popBack`. Standard libraries like Java's `ArrayDeque` and Python's `collections.deque` are officially recommended as the default implementation for *both* stacks and queues.

## Three Common Backing Implementations

Production standard libraries build deques in three ways: a **resizing circular array** (Java `ArrayDeque`, winning on cache speed), a **doubly linked list** (Java `LinkedList`, avoiding bulk resizes), or a **block-array / chunked deque** (C++ `std::deque` and Python `collections.deque`, blending contiguous block locality with zero full-array copies).

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| `pushFront(x)` | Step `head` backward by 1 and write | Amortized $O(1)$ |
| `pushBack(x)` | Write at `tail` and step forward by 1 | Amortized $O(1)$ |
| `popFront()` | Read `head` and advance forward by 1 | $O(1)$ |
| `popBack()` | Step `tail` backward by 1 and read | $O(1)$ |
| `peekFront` / `peekBack` | Direct endpoint read | $O(1)$ |
| Search interior item | Sequential scan | $O(n)$ |

## Real-World Engineering Applications

The crown jewel of deque engineering is **Work-Stealing Thread Scheduling** (powering Java's `ForkJoinPool`, Rust's `Tokio`, and the Go scheduler). Each worker thread owns a local deque: it pushes and pops its own subtasks LIFO from the local end for hot L1 CPU cache reuse, while idle peer threads steal older tasks FIFO from the opposite end with minimal lock contention.

![Work-stealing thread pool: local LIFO at bottom end, idle peer FIFO stealing at top end](../../../../assets/whiteboard/deque-work-stealing-en.jpg)

Deques also power bounded undo histories (push new actions at the back, drop oldest action from the front in $O(1)$ once capacity exceeds 50) and **0-1 BFS** shortest paths (push weight-0 neighbors to the front and weight-1 neighbors to the back for linear $O(V + E)$ shortest paths).

## The Monotonic Deque Superpower

In coding interviews, the #1 showcase for a deque is the [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) pattern solving **Sliding Window Maximum (LeetCode 239)** in $O(n)$ time.

![Monotonic deque evicting weaker tail values and expired front indices for O(n) window max](../../../../assets/whiteboard/deque-monotonic-window-en.jpg)

![Sliding window moving across an array while maintaining dynamic bounds](../../../../assets/whiteboard/slidingWindow-en.jpg)

Store indices in the deque obeying two simple rules: pop smaller outdated values from the **back** (they are both smaller and older than the incoming element, so they can never be the maximum again), and pop expired indices outside `[i - k + 1, i]` from the **front**. The front index always points to the current window maximum in $O(1)$, and each element enters and leaves the deque at most once. Compare this with [Monotonic Stack vs. Monotonic Queue](https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On: Circular Deque & Sliding Window Maximum

### 1. Circular-Array Deque (MyCircularDeque)

Watch the negative-modulo trap when stepping `head` backward: in JS, Java, C++, and Go, `-1 % cap` yields `-1`, so always wrap backward via `(head - 1 + cap) % cap`.

#### 💻 Circular-Array Deque (MyCircularDeque)

<details open>
<summary><b>Python</b></summary>

```python
class MyCircularDeque:
    def __init__(self, capacity: int = 5):
        self.cap = capacity
        self.data = [None] * capacity
        self.head = 0
        self.tail = 0
        self.size = 0

    def is_empty(self) -> bool:
        return self.size == 0

    def is_full(self) -> bool:
        return self.size == self.cap

    def push_front(self, val) -> bool:
        if self.is_full():
            return False
        self.head = (self.head - 1 + self.cap) % self.cap
        self.data[self.head] = val
        self.size += 1
        return True

    def push_back(self, val) -> bool:
        if self.is_full():
            return False
        self.data[self.tail] = val
        self.tail = (self.tail + 1) % self.cap
        self.size += 1
        return True

    def pop_front(self):
        if self.is_empty():
            raise IndexError("双端队列为空")
        val = self.data[self.head]
        self.head = (self.head + 1) % self.cap
        self.size -= 1
        return val

    def pop_back(self):
        if self.is_empty():
            raise IndexError("双端队列为空")
        self.tail = (self.tail - 1 + self.cap) % self.cap
        val = self.data[self.tail]
        self.size -= 1
        return val
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyCircularDeque {
  constructor(capacity = 5) {
    this.cap = capacity;
    this.data = new Array(capacity);
    this.head = 0; // 指向队头第一个有效元素
    this.tail = 0; // 指向队尾下一个待写入空槽
    this.size = 0;
  }

  isEmpty() { return this.size === 0; }
  isFull() { return this.size === this.cap; }

  // O(1) 队头入队：注意负数取模保护 (head - 1 + cap) % cap
  pushFront(val) {
    if (this.isFull()) return false;
    this.head = (this.head - 1 + this.cap) % this.cap;
    this.data[this.head] = val;
    this.size++;
    return true;
  }

  // O(1) 队尾入队
  pushBack(val) {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.size++;
    return true;
  }

  // O(1) 队头出队
  popFront() {
    if (this.isEmpty()) throw new Error("双端队列为空");
    const val = this.data[this.head];
    this.head = (this.head + 1) % this.cap;
    this.size--;
    return val;
  }

  // O(1) 队尾出队
  popBack() {
    if (this.isEmpty()) throw new Error("双端队列为空");
    this.tail = (this.tail - 1 + this.cap) % this.cap;
    const val = this.data[this.tail];
    this.size--;
    return val;
  }

  peekFront() { return this.isEmpty() ? undefined : this.data[this.head]; }
  peekBack() { return this.isEmpty() ? undefined : this.data[(this.tail - 1 + this.cap) % this.cap]; }
}

// 运行演示与自测
const dq = new MyCircularDeque(4);
dq.pushBack(20);
dq.pushBack(30);
dq.pushFront(10); // [10, 20, 30]
dq.pushFront(5);  // [5, 10, 20, 30] 满容
const fullPush = dq.pushBack(99); // false
const f = dq.popFront(); // 5
const b = dq.popBack();  // 30
console.log("满容拒收:", fullPush, "头出:", f, "尾出:", b, "剩余头尾:", dq.peekFront(), dq.peekBack());
console.log(!fullPush && f === 5 && b === 30 && dq.peekFront() === 10 && dq.peekBack() === 20 ? "✅ 环形双端队列测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyCircularDeque<T> {
  private data: (T | undefined)[];
  private head = 0;
  private tail = 0;
  public size = 0;

  constructor(private readonly cap: number = 5) {
    this.data = new Array<T | undefined>(cap);
  }

  isEmpty(): boolean { return this.size === 0; }
  isFull(): boolean { return this.size === this.cap; }

  pushFront(val: T): boolean {
    if (this.isFull()) return false;
    this.head = (this.head - 1 + this.cap) % this.cap;
    this.data[this.head] = val;
    this.size++;
    return true;
  }

  pushBack(val: T): boolean {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.size++;
    return true;
  }

  popFront(): T {
    if (this.isEmpty()) throw new Error("Deque is empty");
    const val = this.data[this.head] as T;
    this.head = (this.head + 1) % this.cap;
    this.size--;
    return val;
  }

  popBack(): T {
    if (this.isEmpty()) throw new Error("Deque is empty");
    this.tail = (this.tail - 1 + this.cap) % this.cap;
    const val = this.data[this.tail] as T;
    this.size--;
    return val;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyCircularDeque {
    private final int[] data;
    private final int cap;
    private int head = 0, tail = 0, size = 0;

    public MyCircularDeque(int capacity) {
        this.cap = capacity;
        this.data = new int[capacity];
    }

    public boolean pushFront(int val) {
        if (size == cap) return false;
        head = (head - 1 + cap) % cap;
        data[head] = val;
        size++;
        return true;
    }

    public boolean pushBack(int val) {
        if (size == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        size++;
        return true;
    }

    public int popFront() {
        if (size == 0) throw new IllegalStateException("Deque is empty");
        int val = data[head];
        head = (head + 1) % cap;
        size--;
        return val;
    }

    public int popBack() {
        if (size == 0) throw new IllegalStateException("Deque is empty");
        tail = (tail - 1 + cap) % cap;
        size--;
        return data[tail];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>
#include <vector>

class MyCircularDeque {
    std::vector<int> data;
    int cap, head = 0, tail = 0, size = 0;

public:
    explicit MyCircularDeque(int capacity) : data(capacity), cap(capacity) {}

    bool pushFront(int val) {
        if (size == cap) return false;
        head = (head - 1 + cap) % cap;
        data[head] = val;
        ++size;
        return true;
    }

    bool pushBack(int val) {
        if (size == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        ++size;
        return true;
    }

    int popFront() {
        if (size == 0) throw std::underflow_error("Deque is empty");
        int val = data[head];
        head = (head + 1) % cap;
        --size;
        return val;
    }

    int popBack() {
        if (size == 0) throw std::underflow_error("Deque is empty");
        tail = (tail - 1 + cap) % cap;
        --size;
        return data[tail];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyCircularDeque struct {
	data []int
	cap  int
	head int
	tail int
	size int
}

func NewCircularDeque(capacity int) *MyCircularDeque {
	return &MyCircularDeque{data: make([]int, capacity), cap: capacity}
}

func (d *MyCircularDeque) PushFront(val int) bool {
	if d.size == d.cap {
		return false
	}
	d.head = (d.head - 1 + d.cap) % d.cap
	d.data[d.head] = val
	d.size++
	return true
}

func (d *MyCircularDeque) PushBack(val int) bool {
	if d.size == d.cap {
		return false
	}
	d.data[d.tail] = val
	d.tail = (d.tail + 1) % d.cap
	d.size++
	return true
}

func (d *MyCircularDeque) PopFront() (int, error) {
	if d.size == 0 {
		return 0, errors.New("deque is empty")
	}
	val := d.data[d.head]
	d.head = (d.head + 1) % d.cap
	d.size--
	return val, nil
}

func (d *MyCircularDeque) PopBack() (int, error) {
	if d.size == 0 {
		return 0, errors.New("deque is empty")
	}
	d.tail = (d.tail - 1 + d.cap) % d.cap
	d.size--
	return d.data[d.tail], nil
}
```

</details>


### 2. Monotonic Deque for Sliding Window Maximum (LC 239)

#### 💻 Monotonic Deque: O(n) Sliding Window Maximum (LC 239)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq = deque()
    ans = []
    for i, val in enumerate(nums):
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            ans.append(nums[dq[0]])
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(n) 滑动窗口最大值：队尾清弱、队头清过期
function maxSlidingWindow(nums, k) {
  const dq = []; // 存放候选元素下标，对应数值从头到尾严格递减
  let head = 0;  // 读指针替代 shift()，保证队头弹出严格 O(1)
  const ans = [];

  for (let i = 0; i < nums.length; i++) {
    // 1. 队尾淘汰弱者：比新元素小且更早过期的旧下标全部出队
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);

    // 2. 队头淘汰过期者：滑出当前窗口 [i - k + 1, i] 左侧的下标
    if (dq[head] <= i - k) head++;

    // 3. 窗口形成后，队头就是当前窗口最大值
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}

// 运行演示与自测
const nums = [1, 3, -1, -3, 5, 3, 6, 7];
const res = maxSlidingWindow(nums, 3);
console.log("数组:", nums, "k=3 最大值序列:", res);
console.log(res.join(",") === "3,3,5,5,6,7" ? "✅ 单调双端队列滑窗最大值通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  let head = 0;
  const ans: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) head++;
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class SlidingWindowMax {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();
        int[] ans = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <deque>
#include <vector>

std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    std::deque<int> dq;
    std::vector<int> ans;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func MaxSlidingWindow(nums []int, k int) []int {
	dq := make([]int, 0, len(nums))
	ans := make([]int, 0, len(nums)-k+1)
	for i, val := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= val {
			dq = dq[:len(dq)-1]
		}
		dq = append(dq, i)
		if dq[0] <= i-k {
			dq = dq[1:]
		}
		if i >= k-1 {
			ans = append(ans, nums[dq[0]])
		}
	}
	return ans
}
```

</details>


## What to Learn Next

1. Deep-dive into [Circular Queue](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master ring-buffer full/empty checks and power-of-two bitmask tricks.
2. Explore [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and solve [Sliding Window Maximum](https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#239 Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (Hard)
- [#3 Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) (Medium)
- [#76 Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (Hard)

## Frequently Asked Questions

**Q: How is 'Deque' pronounced, and is it the same word as 'dequeue'?**

Deque stands for Double-Ended Queue and is pronounced 'deck', whereas dequeue is the verb meaning to remove an element from the front of a queue.

**Q: Why do Java and Python standard libraries recommend Deque for both stacks and queues?**

Standard deques offer fast O(1) operations at both ends with cache-friendly implementations, avoiding both Python list.pop(0)'s O(n) shift trap and Java's legacy synchronized Stack.

**Q: How does C++ std::deque differ from std::vector?**

std::vector uses one contiguous block (O(n) front insert, full reallocation on resize), while std::deque uses chunked fixed blocks indexed by a map (O(1) at both ends with no full relocation, at the cost of slightly slower random access).

**Q: Why should a monotonic deque store array indices instead of values in Sliding Window Maximum?**

Storing indices lets you both read nums[idx] for value comparisons and test idx < i - k + 1 to evict expired elements cleanly even when duplicate values exist.

**Q: What is 0-1 BFS and why does it require a Deque?**

In graphs with only 0 and 1 edge weights, pushing 0-weight neighbors to the front and 1-weight neighbors to the back keeps queue distances sorted without a heap, finding shortest paths in O(V + E).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
