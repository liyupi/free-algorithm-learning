# Array (数组)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Array stores elements of the same type side by side inside one contiguous block of memory, giving each slot a fixed zero-based index. Reading or updating any slot by index takes one instant O(1) calculation, while inserting or deleting in the middle shifts trailing elements in O(n).

Arrays power everyday product feeds, leaderboards, database page buffers, image pixel matrices, and GPU tensors.

If you are learning data structures for the first time, remember one core truth first: contiguous memory explains every superpower and every trade-off an array has.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![Array Whiteboard Diagram](../../../../assets/whiteboard/array-en.jpg)

## Understanding Arrays Through a Row of Lockers

Imagine walking into a gym and seeing a long row of identical lockers numbered starting from `0`. If you remember your key is for locker `2`, you walk straight to locker `2` without checking `0` and `1` first.

An **Array** works the exact same way inside computer memory. The operating system reserves one **contiguous** block of RAM and packs elements of the same type directly side by side, with every slot occupying the exact same byte width.

![Gym lockers aligned with contiguous array memory slots](../../../../assets/whiteboard/array-locker-en.jpg)

For example, suppose an array stores 32-bit integers (4 bytes each) starting at memory address `0x1000`. Element `[0]` lives at `0x1000`, element `[1]` lives at `0x1004`, and element `[2]` lives at `0x1008`. Give the CPU any index `i`, and one multiplication plus one addition computes the exact byte address immediately.

$$\text{address}(i) = \text{base} + i \times \text{elementSize}$$

This formula also answers a question almost every beginner asks: why do array indices start at `0` instead of `1`? An index measures the **offset** from the first slot. Starting at `0` computes `base + i * size` directly, whereas 1-based indexing would waste an extra subtraction `(i - 1)` on every single access.

**Whether an array holds 10 numbers or 10 million, reading or updating `arr[i]` always finishes in strict $O(1)$ time.**

## Two Sides of Contiguous Memory

Keeping every element tightly packed gives arrays two major strengths and one clear trade-off.

![Two sides of contiguous memory: CPU cache prefetch vs middle insert shifts](../../../../assets/whiteboard/array-cache-queue-en.jpg)

Beyond instant $O(1)$ random access, arrays enjoy extraordinary **CPU cache locality**. Modern CPUs fetch RAM in contiguous 64-byte chunks called cache lines. When you scan an array from left to right, the next dozen elements are already sitting warm inside L1 cache, making sequential array iteration dramatically faster than hopping across scattered pointers.

The trade-off shows up when you insert or delete near the front or middle. Picture a tightly packed coffee queue: joining at the tail disturbs nobody ($O(1)$), yet squeezing into the middle forces everyone behind you to step back one slot ($O(n)$). Deleting from the middle leaves a hole that trailing elements must shift left to close ($O(n)$).

| Operation | What Happens in Memory | Time Complexity |
| --- | --- | --- |
| Read `arr[i]` | Compute `base + i * size` and read directly | $O(1)$ |
| Update `arr[i] = x` | Compute address and overwrite slot in place | $O(1)$ |
| Tail Append | Write directly into the next open rear slot | Amortized $O(1)$ |
| Tail Pop | Decrement length counter | $O(1)$ |
| Linear Search (Unsorted) | Scan slots one by one until found | $O(n)$ |
| Head / Middle Insert | Shift all trailing elements right by 1 slot | $O(n)$ |
| Head / Middle Delete | Shift all trailing elements left to close gap | $O(n)$ |

If the array is sorted, pairing it with [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) drops lookup time from $O(n)$ down to $O(\log n)$.

## Where Arrays Power Real-World Engineering

Arrays are far more than coding-interview arguments—they form the bedrock of production software across every engineering stack.

In frontend and product engineering, feed lists, search results, and virtual scrolling rely on arrays. To render 50,000 rows smoothly in the browser, virtual lists divide scroll offset by row height to calculate `startIndex` and `endIndex`, slicing only the ~20 visible elements in $O(1)$.

![Virtual scrolling slices visible viewport rows from an array in O(1)](../../../../assets/whiteboard/array-virtual-list-en.jpg)

Inside databases and operating systems, MySQL InnoDB reads 16 KB disk pages into contiguous byte buffers, and OS network stacks stream packets through flat byte arrays to maximize sequential throughput and cache hit rates.

In graphics, video processing, and AI, high-resolution images are tightly packed pixel arrays, and LLM matrix multiplications execute across memory-aligned numerical arrays fed straight into thousands of parallel GPU cores. High-throughput event queues such as LMAX Disruptor even pre-allocate fixed-size circular arrays to eliminate garbage-collection pauses completely.

## Array vs. Linked List and Static vs. Dynamic

Beginners commonly mix up two pairs of concepts: **Array vs. Linked List**, and **Static Array vs. Dynamic Array**.

![Array vs Linked List memory layout and CPU cache locality](../../../../assets/whiteboard/array-vs-linked-en.jpg)

Arrays demand one unbroken row of memory, whereas linked lists scatter nodes anywhere in RAM and connect them via `next` pointers. Choose an array when reads, iteration, and memory compactness matter most; choose a linked list only when you already hold a node reference and need frequent $O(1)$ splices. See our full [Array vs. Linked List Guide](https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for interview decision rules.

As for static vs. dynamic arrays: low-level arrays like C's `int a[5]` or Java's `int[]` lock their capacity forever at creation. Everyday containers like Java's `ArrayList`, C++'s `std::vector`, Go's `slice`, Python's `list`, and JS's `Array` wrap a static array with automatic resizing—those are **Dynamic Arrays**.

## How Dynamic Arrays Grow Automatically

When a dynamic array of capacity 4 fills up with `[10, 20, 30, 40]` and you call `push(50)`, adjacent memory might already belong to another object. The array therefore performs a three-step move.

![Dynamic Array 2x doubling resize and amortized O(1) append](../../../../assets/whiteboard/array-resize-en.jpg)

First, it allocates a brand-new contiguous block—typically 1.5× or 2× larger (Java `ArrayList` grows 1.5×, while C++ `std::vector` and small Go slices commonly double). Second, it copies the existing 4 elements over. Third, it frees the old block and writes `50` at index `4`.

Why is tail `push` still **Amortized $O(1)$** even though resizing costs $O(n)$? Tally the total copies across 8 appends starting from capacity 1: resizes copy `1 + 2 + 4 = 7` elements total—less than `n`. Every $O(n)$ resize buys the next `n` tail appends for free, keeping average writes per element strictly under 3.

Two engineering habits pay off immediately: pre-allocate capacity when you know the approximate item count (`new ArrayList<>(5000)`, `vec.reserve(5000)`, `make([]T, 0, 5000)`), and if implementing shrink-on-delete, shrink by half only when `size <= capacity / 4` to prevent resize thrashing at the midpoint boundary.

## Build a Static Array, Then Upgrade It to Dynamic

Implementing an array from scratch makes bounds checks, shift directions, and capacity limits click permanently. Let's start with a plain fixed-capacity array first, and then add just one resizing method to upgrade it into a full dynamic array.

### 1. Start With a Basic Fixed-Capacity Array

Watch the shift direction carefully—this is the #1 beginner bug. When **inserting** at `index`, shift elements **from back to front** so you never overwrite uncopied values. When **deleting** at `index`, shift **from front to back** to pull trailing values left into the gap.

![Array insert and delete shift direction diagram](../../../../assets/whiteboard/array-shift-direction-en.jpg)

Switch between 6 programming languages below, or click **Run** on JavaScript to execute and edit the self-checked code directly in your browser.

#### 💻 Fixed-Capacity Static Array (MyStaticArray)

<details open>
<summary><b>Python</b></summary>

```python
class MyStaticArray:
    def __init__(self, capacity: int = 4):
        self.capacity = capacity
        self.data = [None] * capacity
        self.size = 0

    def get(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        return self.data[index]

    def set(self, index: int, value):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        self.data[index] = value

    def index_of(self, target) -> int:
        for i in range(self.size):
            if self.data[i] == target:
                return i
        return -1

    def insert_at(self, index: int, value):
        if self.size == self.capacity:
            raise OverflowError("数组已满，定长数组无法继续插入")
        if index < 0 or index > self.size:
            raise IndexError("插入位置越界")
        # 从后往前右移，防止覆盖旧数据
        for i in range(self.size, index, -1):
            self.data[i] = self.data[i - 1]
        self.data[index] = value
        self.size += 1

    def remove_at(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("删除位置越界")
        removed = self.data[index]
        # 从前往后左移补位
        for i in range(index, self.size - 1):
            self.data[i] = self.data[i + 1]
        self.size -= 1
        self.data[self.size] = None
        return removed
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyStaticArray {
  constructor(capacity = 4) {
    this.capacity = capacity;
    this.data = new Array(capacity);
    this.size = 0;
  }

  // O(1) 按下标读取
  get(index) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    return this.data[index];
  }

  // O(1) 按下标修改
  set(index, value) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    this.data[index] = value;
  }

  // O(n) 顺序查找
  indexOf(target) {
    for (let i = 0; i < this.size; i++) {
      if (this.data[i] === target) return i;
    }
    return -1;
  }

  // O(n) 中间插入：从后往前右移，防止覆盖旧数据
  insertAt(index, value) {
    if (this.size === this.capacity) throw new Error("数组已满，定长数组无法继续插入");
    if (index < 0 || index > this.size) throw new RangeError("插入位置越界");
    for (let i = this.size; i > index; i--) {
      this.data[i] = this.data[i - 1];
    }
    this.data[index] = value;
    this.size++;
  }

  // O(n) 中间删除：从前往后左移补位
  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("删除位置越界");
    const removed = this.data[index];
    for (let i = index; i < this.size - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    this.data[--this.size] = undefined;
    return removed;
  }

  toArray() {
    return this.data.slice(0, this.size);
  }
}

// 运行演示与自测
const arr = new MyStaticArray(4);
arr.insertAt(0, 10);
arr.insertAt(1, 30);
arr.insertAt(1, 20);
console.log("插入后数组:", arr.toArray(), "查找 20 下标:", arr.indexOf(20));
console.log("删除下标 1:", arr.removeAt(1), "剩余:", arr.toArray());
console.log(arr.get(0) === 10 && arr.get(1) === 30 ? "✅ 基础定长数组运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyStaticArray<T> {
  private data: (T | undefined)[];
  public size = 0;

  constructor(public readonly capacity: number = 4) {
    this.data = new Array<T | undefined>(capacity);
  }

  get(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    return this.data[index] as T;
  }

  set(index: number, value: T): void {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    this.data[index] = value;
  }

  indexOf(target: T): number {
    for (let i = 0; i < this.size; i++) {
      if (this.data[i] === target) return i;
    }
    return -1;
  }

  insertAt(index: number, value: T): void {
    if (this.size === this.capacity) throw new Error("Static array is full");
    if (index < 0 || index > this.size) throw new RangeError("Insert index out of bounds");
    for (let i = this.size; i > index; i--) {
      this.data[i] = this.data[i - 1];
    }
    this.data[index] = value;
    this.size++;
  }

  removeAt(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Delete index out of bounds");
    const removed = this.data[index] as T;
    for (let i = index; i < this.size - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    this.data[--this.size] = undefined;
    return removed;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyStaticArray {
    private final int[] data;
    private int size = 0;

    public MyStaticArray(int capacity) {
        this.data = new int[capacity];
    }

    public int get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        return data[index];
    }

    public void set(int index, int value) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        data[index] = value;
    }

    public int indexOf(int target) {
        for (int i = 0; i < size; i++) {
            if (data[i] == target) return i;
        }
        return -1;
    }

    public void insertAt(int index, int value) {
        if (size == data.length) throw new IllegalStateException("数组已满，无法继续插入");
        if (index < 0 || index > size) throw new IndexOutOfBoundsException("插入位置越界");
        // 从后往前右移
        for (int i = size; i > index; i--) {
            data[i] = data[i - 1];
        }
        data[index] = value;
        size++;
    }

    public int removeAt(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("删除位置越界");
        int removed = data[index];
        // 从前往后左移补位
        for (int i = index; i < size - 1; i++) {
            data[i] = data[i + 1];
        }
        size--;
        return removed;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>

class MyStaticArray {
    int* data;
    int capacity;
    int size = 0;

public:
    explicit MyStaticArray(int cap = 4) : data(new int[cap]), capacity(cap) {}
    ~MyStaticArray() { delete[] data; }

    int get(int index) const {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        return data[index];
    }

    void set(int index, int value) {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        data[index] = value;
    }

    int indexOf(int target) const {
        for (int i = 0; i < size; ++i) {
            if (data[i] == target) return i;
        }
        return -1;
    }

    void insertAt(int index, int value) {
        if (size == capacity) throw std::overflow_error("Static array is full");
        if (index < 0 || index > size) throw std::out_of_range("Insert index out of bounds");
        for (int i = size; i > index; --i) data[i] = data[i - 1];
        data[index] = value;
        ++size;
    }

    int removeAt(int index) {
        if (index < 0 || index >= size) throw std::out_of_range("Delete index out of bounds");
        int removed = data[index];
        for (int i = index; i < size - 1; ++i) data[i] = data[i + 1];
        --size;
        return removed;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyStaticArray struct {
	data     []int
	capacity int
	size     int
}

func NewStaticArray(cap int) *MyStaticArray {
	return &MyStaticArray{data: make([]int, cap), capacity: cap}
}

func (a *MyStaticArray) Get(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("index out of bounds")
	}
	return a.data[index], nil
}

func (a *MyStaticArray) IndexOf(target int) int {
	for i := 0; i < a.size; i++ {
		if a.data[i] == target {
			return i
		}
	}
	return -1
}

func (a *MyStaticArray) InsertAt(index, value int) error {
	if a.size == a.capacity {
		return errors.New("static array is full")
	}
	if index < 0 || index > a.size {
		return errors.New("insert index out of bounds")
	}
	for i := a.size; i > index; i-- {
		a.data[i] = a.data[i-1]
	}
	a.data[index] = value
	a.size++
	return nil
}

func (a *MyStaticArray) RemoveAt(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("delete index out of bounds")
	}
	removed := a.data[index]
	for i := index; i < a.size-1; i++ {
		a.data[i] = a.data[i+1]
	}
	a.size--
	return removed, nil
}
```

</details>


### 2. Upgrade to an Auto-Resizing Dynamic Array

Once `MyStaticArray` hits `size === capacity`, it refuses new items. Adding a single `_resize` helper turns that exact static array into a dynamic array with 2× growth and quarter-capacity shrinking:

#### 💻 Auto-Resizing Dynamic Array (MyDynamicArray)

<details open>
<summary><b>Python</b></summary>

```python
class MyDynamicArray:
    def __init__(self, initial_capacity: int = 4):
        self.capacity = max(1, initial_capacity)
        self.data = [None] * self.capacity
        self.size = 0

    def _resize(self, new_capacity: int):
        next_data = [None] * new_capacity
        for i in range(self.size):
            next_data[i] = self.data[i]
        self.data = next_data
        self.capacity = new_capacity

    def get(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        return self.data[index]

    def push(self, value):
        if self.size == self.capacity:
            self._resize(self.capacity * 2)
        self.data[self.size] = value
        self.size += 1

    def insert_at(self, index: int, value):
        if index < 0 or index > self.size:
            raise IndexError("插入位置越界")
        if self.size == self.capacity:
            self._resize(self.capacity * 2)
        for i in range(self.size, index, -1):
            self.data[i] = self.data[i - 1]
        self.data[index] = value
        self.size += 1

    def remove_at(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("删除位置越界")
        removed = self.data[index]
        for i in range(index, self.size - 1):
            self.data[i] = self.data[i + 1]
        self.size -= 1
        self.data[self.size] = None
        if 0 < self.size <= self.capacity // 4 and self.capacity > 4:
            self._resize(self.capacity // 2)
        return removed
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyDynamicArray {
  constructor(initialCapacity = 4) {
    this.capacity = Math.max(1, initialCapacity);
    this.data = new Array(this.capacity);
    this.size = 0;
  }

  get(index) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    return this.data[index];
  }

  _resize(newCapacity) {
    console.log(`[动态数组搬家] 容量 ${this.capacity} -> ${newCapacity}，搬移 ${this.size} 个元素`);
    const nextData = new Array(newCapacity);
    for (let i = 0; i < this.size; i++) nextData[i] = this.data[i];
    this.data = nextData;
    this.capacity = newCapacity;
  }

  // 均摊 O(1) 尾部追加，满容时触发 2 倍扩容
  push(value) {
    if (this.size === this.capacity) this._resize(this.capacity * 2);
    this.data[this.size++] = value;
  }

  insertAt(index, value) {
    if (index < 0 || index > this.size) throw new RangeError("插入位置越界");
    if (this.size === this.capacity) this._resize(this.capacity * 2);
    for (let i = this.size; i > index; i--) this.data[i] = this.data[i - 1];
    this.data[index] = value;
    this.size++;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("删除位置越界");
    const removed = this.data[index];
    for (let i = index; i < this.size - 1; i++) this.data[i] = this.data[i + 1];
    this.data[--this.size] = undefined;
    // 跌到四分之一再缩容一半，防止在临界点反复震荡
    if (this.size > 0 && this.size <= Math.floor(this.capacity / 4) && this.capacity > 4) {
      this._resize(Math.floor(this.capacity / 2));
    }
    return removed;
  }

  toArray() {
    return this.data.slice(0, this.size);
  }
}

// 运行演示与自测（你可以点「编辑代码」试着新增 pop() 方法！）
const dyn = new MyDynamicArray(4);
[10, 20, 30, 40, 50].forEach((n) => dyn.push(n)); // 第 5 个元素触发 4 -> 8 扩容
dyn.insertAt(1, 15);
const removed = dyn.removeAt(2);
console.log("删除", removed, "后内容:", dyn.toArray(), "当前容量:", dyn.capacity);
console.log(dyn.get(1) === 15 && dyn.size === 5 && dyn.capacity === 8 ? "✅ 动态数组扩容与增删全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyDynamicArray<T> {
  private data: (T | undefined)[];
  public capacity: number;
  public size = 0;

  constructor(initialCapacity = 4) {
    this.capacity = Math.max(1, initialCapacity);
    this.data = new Array<T | undefined>(this.capacity);
  }

  private resize(newCapacity: number): void {
    const nextData = new Array<T | undefined>(newCapacity);
    for (let i = 0; i < this.size; i++) nextData[i] = this.data[i];
    this.data = nextData;
    this.capacity = newCapacity;
  }

  get(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    return this.data[index] as T;
  }

  push(value: T): void {
    if (this.size === this.capacity) this.resize(this.capacity * 2);
    this.data[this.size++] = value;
  }

  insertAt(index: number, value: T): void {
    if (index < 0 || index > this.size) throw new RangeError("Insert index out of bounds");
    if (this.size === this.capacity) this.resize(this.capacity * 2);
    for (let i = this.size; i > index; i--) this.data[i] = this.data[i - 1];
    this.data[index] = value;
    this.size++;
  }

  removeAt(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Delete index out of bounds");
    const removed = this.data[index] as T;
    for (let i = index; i < this.size - 1; i++) this.data[i] = this.data[i + 1];
    this.data[--this.size] = undefined;
    if (this.size > 0 && this.size <= Math.floor(this.capacity / 4) && this.capacity > 4) {
      this.resize(Math.floor(this.capacity / 2));
    }
    return removed;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyDynamicArray {
    private int[] data;
    private int size = 0;

    public MyDynamicArray(int initialCapacity) {
        this.data = new int[Math.max(1, initialCapacity)];
    }

    private void resize(int newCapacity) {
        int[] nextData = new int[newCapacity];
        System.arraycopy(data, 0, nextData, 0, size);
        data = nextData;
    }

    public int get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        return data[index];
    }

    public void push(int value) {
        if (size == data.length) resize(data.length * 2);
        data[size++] = value;
    }

    public void insertAt(int index, int value) {
        if (index < 0 || index > size) throw new IndexOutOfBoundsException("插入位置越界");
        if (size == data.length) resize(data.length * 2);
        for (int i = size; i > index; i--) data[i] = data[i - 1];
        data[index] = value;
        size++;
    }

    public int removeAt(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("删除位置越界");
        int removed = data[index];
        for (int i = index; i < size - 1; i++) data[i] = data[i + 1];
        size--;
        if (size > 0 && size <= data.length / 4 && data.length > 4) {
            resize(data.length / 2);
        }
        return removed;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <stdexcept>

class MyDynamicArray {
    int* data;
    int capacity;
    int size = 0;

    void resize(int newCap) {
        int* nextData = new int[newCap];
        for (int i = 0; i < size; ++i) nextData[i] = data[i];
        delete[] data;
        data = nextData;
        capacity = newCap;
    }

public:
    explicit MyDynamicArray(int initialCap = 4)
        : data(new int[std::max(1, initialCap)]), capacity(std::max(1, initialCap)) {}
    ~MyDynamicArray() { delete[] data; }

    int get(int index) const {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        return data[index];
    }

    void push(int value) {
        if (size == capacity) resize(capacity * 2);
        data[size++] = value;
    }

    void insertAt(int index, int value) {
        if (index < 0 || index > size) throw std::out_of_range("Insert index out of bounds");
        if (size == capacity) resize(capacity * 2);
        for (int i = size; i > index; --i) data[i] = data[i - 1];
        data[index] = value;
        ++size;
    }

    int removeAt(int index) {
        if (index < 0 || index >= size) throw std::out_of_range("Delete index out of bounds");
        int removed = data[index];
        for (int i = index; i < size - 1; ++i) data[i] = data[i + 1];
        --size;
        if (size > 0 && size <= capacity / 4 && capacity > 4) resize(capacity / 2);
        return removed;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyDynamicArray struct {
	data []int
	size int
}

func NewDynamicArray(initialCap int) *MyDynamicArray {
	if initialCap < 1 {
		initialCap = 4
	}
	return &MyDynamicArray{data: make([]int, initialCap)}
}

func (a *MyDynamicArray) resize(newCap int) {
	nextData := make([]int, newCap)
	copy(nextData, a.data[:a.size])
	a.data = nextData
}

func (a *MyDynamicArray) Push(value int) {
	if a.size == len(a.data) {
		a.resize(len(a.data) * 2)
	}
	a.data[a.size] = value
	a.size++
}

func (a *MyDynamicArray) InsertAt(index, value int) error {
	if index < 0 || index > a.size {
		return errors.New("insert index out of bounds")
	}
	if a.size == len(a.data) {
		a.resize(len(a.data) * 2)
	}
	for i := a.size; i > index; i-- {
		a.data[i] = a.data[i-1]
	}
	a.data[index] = value
	a.size++
	return nil
}

func (a *MyDynamicArray) RemoveAt(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("delete index out of bounds")
	}
	removed := a.data[index]
	for i := index; i < a.size-1; i++ {
		a.data[i] = a.data[i+1]
	}
	a.size--
	if a.size > 0 && a.size <= len(a.data)/4 && len(a.data) > 4 {
		a.resize(len(a.data) / 2)
	}
	return removed, nil
}
```

</details>


Click **Run** above to watch 2× resizing logs live, or click **Edit** to try adding your own `pop()` method and re-running the checks.

## Common Array Variants & Extensions

Once 1D arrays click, four specialized array variants appear everywhere in interviews and systems work:

**2D Arrays & Matrices** are flattened row-by-row (Row-Major order) inside RAM. Iterating row-first instead of column-first stays aligned with CPU cache lines and often runs several times faster on large grids.

![2D matrix flattened row-major into 1D RAM: row scan vs column scan](../../../../assets/whiteboard/array-2d-rowmajor-en.jpg)

**Circular Arrays (Ring Buffers)** wrap indices around via `(index + 1) % capacity`, unlocking $O(1)$ head dequeue without shifting—the core trick behind [Circular Queues](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![Circular array wraps head and tail pointers via modulo with zero shifting](../../../../assets/whiteboard/array-ring-buffer-en.jpg)

**Typed Arrays & BitSets** strip away object wrapper overhead—containers like JS `Int32Array` / `Uint8Array` or C++ `bitset` pack tight bytes or single bits for binary protocols and massive deduplication.

![BitSet packs 8 boolean flags into 1 byte compared to 32 bytes in an int32 array](../../../../assets/whiteboard/array-bitset-en.jpg)

**Prefix Sum & Difference Arrays** precompute companion arrays that turn repeated range-sum queries or batch range updates into $O(1)$ operations—explore [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) next.

![Prefix Sum O(1) range queries and Difference Array O(1) batch range updates](../../../../assets/whiteboard/array-prefix-diff-en.jpg)

## What to Learn Next

Keep the momentum going along this natural progression:

1. Study [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away to contrast pointer-based memory against contiguous arrays.
2. Unlock the two highest-ROI array interview patterns: [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Cement your intuition by solving two beginner-friendly classics linked below: [Two Sum](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Move Zeroes](https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1 Two Sum](https://leetcode.com/problems/two-sum/) (Easy)
- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)
- [#53 Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (Medium)
- [#56 Merge Intervals](https://leetcode.com/problems/merge-intervals/) (Medium)
- [#189 Rotate Array](https://leetcode.com/problems/rotate-array/) (Medium)

## Frequently Asked Questions

**Q: Why do almost all mainstream programming languages use 0-based array indexing instead of 1-based?**

An array index represents the offset from the base pointer. With 0-based indexing, address calculation is simply base + i * elementSize, avoiding an extra subtraction (i - 1) on every memory access.

**Q: What is the difference between a static array and a dynamic array, and which should I use in practice?**

Static arrays have a fixed compile-time or creation-time capacity with zero wrapper overhead. Dynamic arrays (ArrayList, std::vector, Go slice) wrap a static array with automatic geometric resizing and are the default choice for everyday application development—just pre-allocate capacity when you know the approximate size.

**Q: Why do dynamic arrays resize by 1.5x or 2x instead of adding a fixed +1 or +10 slots?**

Growing by a constant number of slots triggers O(n) resizes and O(n²) total copies, degrading push to amortized O(n). Geometric growth (1.5x or 2x) spaces resizes exponentially further apart, keeping total copies O(n) and each push amortized O(1).

**Q: Why is iterating a large 2D array row-by-row much faster than column-by-column?**

Most languages store 2D arrays in row-major order, keeping elements of the same row adjacent in RAM. Row-wise iteration rides CPU cache-line prefetching, whereas column-wise jumps trigger frequent cache misses.

**Q: JavaScript arrays and Python lists can mix any types—are they still contiguous in memory?**

Yes—Python lists and heterogeneous JS arrays store a contiguous array of uniform-width object pointers/references, preserving O(1) indexing. Engines like V8 also optimize homogeneous numeric arrays into tightly packed unboxed storage, and TypedArrays (like Int32Array) offer explicit raw contiguous memory.

**Q: Which core array problem-solving patterns should beginners practice first for coding interviews?**

Focus on four high-ROI patterns in order: Two Pointers (in-place partitioning, Move Zeroes, 3Sum), Sliding Window (contiguous subarray/substring bounds), Prefix Sum & Difference Arrays (range queries/updates), and Binary Search on sorted arrays.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
