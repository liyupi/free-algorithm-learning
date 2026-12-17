# 二叉堆 (Binary Heap)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉堆（Binary Heap）是用一维数组紧凑表示的完全二叉树，父子节点坐标 `2i+1`/`2i+2` 算术直达，O(1) 查极值、O(log n) 维护。典型操作复杂度：访问 O(1) peek、查找 O(n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 急诊室里的插队队列

平时去奶茶店点单，大家老老实实按先来后到排队。可鱼皮有次陪朋友去医院挂急诊，发现急诊分诊台根本不按到达时间叫号，只要送来一位病情更危急的患者，不管排在第几位，都必须立刻冲到最前面优先救治。

如果用普通数组存所有病人，每次新来病人或者叫走最危急的病人，都要把整个数组重新排序一遍，耗时 `O(n log n)`，病人多了系统早就卡死了。其实分诊台压根儿不关心第 5 名和第 6 名谁更急，它每次只想知道「当前最危急的那个人是谁」。

**二叉堆就是专门用来极速拿下当前最大值或最小值的数据结构。**

## 藏在数组里的二叉树

二叉堆在逻辑上是一棵「完全二叉树」，意思是除了最后一层之外每一层都填满，最后一层也严格从左往右挨个排。

它分为两种。大顶堆要求每个父节点都大于或等于它的左右孩子，堆顶永远是老大；小顶堆正好反过来，每个父节点都小于或等于它的孩子，堆顶永远是最小的那个。

更妙的是，正因为完全二叉树中间没有任何空洞，写代码时根本不需要定义左右指针，直接拿一个普通一维数组就能原封不动装下整棵树！只要根节点放在下标 `0`，任意下标 `i` 的左孩子就在 `2 * i + 1`，右孩子就在 `2 * i + 2`，它的父节点就在 `(i - 1) / 2` 向下取整的位置。

## 上浮和下沉手算一遍

咱们拿一个小顶堆 `[3, 8, 5, 10]` 来演练两下核心动作。下标 `0` 是根 `3`，它的孩子是下标 `1` 的 `8` 和下标 `2` 的 `5`，下标 `3` 的 `10` 挂在 `8` 左边。

现在新来一个紧急度为 `2` 的任务，先追加到数组末尾下标 `4`，数组变成 `[3, 8, 5, 10, 2]`。接着开始「上浮」操作，下标 `4` 的父节点下标 `1` 值为 `8`，`2 < 8` 交换位置得到 `[3, 2, 5, 10, 8]`。

继续跟新父节点下标 `0`（值为 `3`）对比，`2 < 3` 再次交换变成 `[2, 3, 5, 10, 8]`。到达堆顶停止，新老大 `2` 登基，全程只要 `O(log n)` 步。

如果要弹出堆顶 `2`，千万别直接删除下标 `0` 导致后面全部左移。把数组末尾的 `8` 挪到堆顶变成 `[8, 3, 5, 10]`，再让 `8` 一路「下沉」。

比较它的孩子 `3` 和 `5`，挑更小的 `3` 交换变成 `[3, 8, 5, 10]`。再看新孩子 `10` 已经合规，下沉结束。

## 落地场景和注意点

几乎所有语言的优先队列（比如 Java `PriorityQueue`、Python `heapq`）底层全都是二叉堆。实时热搜 Top K、Dijkstra 最短路和操作系统定时调度器，处处都有它的身影。

新手用二叉堆容易踩两个误区。第一是误以为堆整体有序，其实它只管父子大小，兄弟谁大谁小并不保证，查找任意元素依然要 `O(n)` 遍历。

第二是建堆耗时，很多人以为把 `n` 个元素建成堆需要 `O(n log n)`，其实从最后一个非叶子节点自底向上下沉，总耗时严格只有 `O(n)`！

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
