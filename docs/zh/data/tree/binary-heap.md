# 二叉堆 (Binary Heap)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉堆（Binary Heap）是用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。典型操作复杂度：访问 O(1) peek、查找 O(n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**二叉堆**属于「树形结构」核心板块。用最通俗的话来说：用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **二叉堆** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) peek` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「二叉堆、Binary Heap、binary-heap、大根堆」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **二叉堆** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#295 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/) (Hard)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)

## 常见问题 (FAQ)

**Q: 二叉堆 的时间和空间复杂度分别是多少？**

二叉堆 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 二叉堆？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二叉堆？**

用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。 遇到 二叉堆、Binary Heap、binary-heap 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二叉堆 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
