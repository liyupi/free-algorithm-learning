# Binary Heap (二叉堆)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Heap — Array-packed complete binary tree with arithmetic child indexing for O(1) peek and O(log n) push/pop. Typical complexities: Access O(1) peek, Search O(n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Intuition First

**Binary Heap** is a foundational pillar of **Tree Data Structures**. In plain English: Array-packed complete binary tree with arithmetic child indexing for O(1) peek and O(log n) push/pop.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1) peek` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(log n)` | Add an item while preserving invariants |
| Delete | `O(log n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for Binary Heap

Whenever a problem mentions cues like 二叉堆, Binary Heap, binary-heap, 大根堆, or your brute-force draft risks Time Limit Exceeded, check whether **Binary Heap** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class MaxHeap:
    def __init__(self, arr: list[int] | None = None):
        self.data = list(arr or [])
        for i in range(len(self.data) // 2 - 1, -1, -1):
            self._sift_down(i)

    def push(self, val: int) -> None:
        self.data.append(val)
        i = len(self.data) - 1
        while i > 0:
            p = (i - 1) // 2
            if self.data[p] >= self.data[i]:
                break
            self.data[p], self.data[i] = self.data[i], self.data[p]
            i = p

    def pop(self) -> int:
        top = self.data[0]
        last = self.data.pop()
        if self.data:
            self.data[0] = last
            self._sift_down(0)
        return top

    def _sift_down(self, i: int) -> None:
        n = len(self.data)
        while True:
            m, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and self.data[l] > self.data[m]: m = l
            if r < n and self.data[r] > self.data[m]: m = r
            if m == i: break
            self.data[i], self.data[m] = self.data[m], self.data[i]
            i = m
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MaxHeap {
  constructor(arr = []) {
    this.data = [...arr];
    // Floyd 建堆：从最后一个非叶节点自底向上下滤，时间复杂度严格 O(n)
    for (let i = (this.data.length >> 1) - 1; i >= 0; i--) this._siftDown(i);
  }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p] >= this.data[i]) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop() {
    if (!this.data.length) return undefined;
    const top = this.data[0], last = this.data.pop();
    if (this.data.length) { this.data[0] = last; this._siftDown(0); }
    return top;
  }
  _siftDown(i) {
    const n = this.data.length;
    while (true) {
      let largest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.data[l] > this.data[largest]) largest = l;
      if (r < n && this.data[r] > this.data[largest]) largest = r;
      if (largest === i) break;
      [this.data[i], this.data[largest]] = [this.data[largest], this.data[i]];
      i = largest;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class MaxHeap {
  private data: number[];
  constructor(arr: number[] = []) {
    this.data = [...arr];
    for (let i = (this.data.length >> 1) - 1; i >= 0; i--) this.siftDown(i);
  }
  push(val: number): void {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p] >= this.data[i]) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop(): number | undefined {
    if (!this.data.length) return undefined;
    const top = this.data[0], last = this.data.pop()!;
    if (this.data.length) { this.data[0] = last; this.siftDown(0); }
    return top;
  }
  private siftDown(i: number): void {
    const n = this.data.length;
    while (true) {
      let m = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.data[l] > this.data[m]) m = l;
      if (r < n && this.data[r] > this.data[m]) m = r;
      if (m === i) break;
      [this.data[i], this.data[m]] = [this.data[m], this.data[i]];
      i = m;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BinaryHeap {
    private final List<Integer> data = new ArrayList<>();
    public void push(int val) {
        data.add(val);
        int i = data.size() - 1;
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data.get(p) >= data.get(i)) break;
            Collections.swap(data, p, i);
            i = p;
        }
    }
    public int pop() {
        int top = data.get(0);
        int last = data.remove(data.size() - 1);
        if (!data.isEmpty()) {
            data.set(0, last);
            siftDown(0);
        }
        return top;
    }
    private void siftDown(int i) {
        int n = data.size();
        while (true) {
            int m = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && data.get(l) > data.get(m)) m = l;
            if (r < n && data.get(r) > data.get(m)) m = r;
            if (m == i) break;
            Collections.swap(data, i, m);
            i = m;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

class MaxHeap {
    std::vector<int> d;
    void siftDown(int i) {
        int n = (int)d.size();
        while (true) {
            int m = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && d[l] > d[m]) m = l;
            if (r < n && d[r] > d[m]) m = r;
            if (m == i) break;
            std::swap(d[i], d[m]);
            i = m;
        }
    }
public:
    void push(int v) {
        d.push_back(v);
        int i = (int)d.size() - 1;
        while (i > 0 && d[(i - 1) / 2] < d[i]) {
            std::swap(d[(i - 1) / 2], d[i]);
            i = (i - 1) / 2;
        }
    }
    int pop() {
        int top = d[0];
        d[0] = d.back();
        d.pop_back();
        if (!d.empty()) siftDown(0);
        return top;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package ds

type MaxHeap struct{ data []int }

func (h *MaxHeap) Push(v int) {
	h.data = append(h.data, v)
	for i := len(h.data) - 1; i > 0; {
		p := (i - 1) / 2
		if h.data[p] >= h.data[i] { break }
		h.data[p], h.data[i] = h.data[i], h.data[p]
		i = p
	}
}
func (h *MaxHeap) Pop() int {
	top := h.data[0]
	n := len(h.data) - 1
	h.data[0] = h.data[n]
	h.data = h.data[:n]
	for i := 0; ; {
		m, l, r := i, 2*i+1, 2*i+2
		if l < len(h.data) && h.data[l] > h.data[m] { m = l }
		if r < len(h.data) && h.data[r] > h.data[m] { m = r }
		if m == i { break }
		h.data[i], h.data[m] = h.data[m], h.data[i]
		i = m
	}
	return top
}
```

</details>

## Curated LeetCode Practice

- [#295 Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) (Hard)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Heap?**

Binary Heap operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Binary Heap?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Heap over alternatives?**

Array-packed complete binary tree with arithmetic child indexing for O(1) peek and O(log n) push/pop. Inside Tree Data Structures workflows, reach for Binary Heap whenever you see 二叉堆, Binary Heap, binary-heap requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Heap?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Heap actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Binary Heap powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Heap?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
