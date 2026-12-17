# 二叉堆 (Binary Heap)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉堆（Binary Heap）是用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。典型操作复杂度：访问 O(1) peek、查找 O(n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**二叉堆** 属于「树形结构」核心板块。用最通俗的大白话来理解，用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **二叉堆**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) peek` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「二叉堆、Binary Heap、binary-heap、大根堆」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **二叉堆** 来打破性能瓶颈。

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

二叉堆 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 二叉堆？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 二叉堆？**

用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。在树形结构相关的刷题或工程研发中，当你遇到与 二叉堆、Binary Heap、binary-heap 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，二叉堆 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 二叉堆 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 二叉堆 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，二叉堆 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 二叉堆 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
