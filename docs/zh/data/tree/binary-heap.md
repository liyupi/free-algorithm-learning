# 二叉堆 (Binary Heap)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉堆是一棵用一维数组紧凑存放的完全二叉树，只要求每个父节点始终小于等于（小根堆）或大于等于（大根堆）它的左右子节点。它不费力维持全局有序，却能以 $O(1)$ 瞬间拿到当前最大值或最小值，并在 $O(\log n)$ 内完成插入与弹出。

日常后端和算法工程里的 Top-K 热搜榜单、操作系统定时器、优先级任务调度以及地图导航 Dijkstra 最短路，底层全都在靠二叉堆提速。

新手学二叉堆，第一时间只需死死记住「完全二叉树映射数组」和「局部有序维护极值」这两条核心直觉。想通了这一点，父子节点下标公式、上浮下沉动作以及优先队列的底层逻辑就能瞬间串成一条线。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![二叉堆 Whiteboard Diagram](../../../../assets/whiteboard/binary-heap-zh.jpg)

## 从医院急诊分诊台看懂二叉堆

去普通窗口办业务讲究先来后到，用普通 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能稳稳搞定。可到了医院急诊分诊台，规则就完全变了。鱼皮陪朋友去急诊时发现，护士根本不会让刚送来的危重伤员老老实实排在 30 号感冒患者后面，而是立刻把最紧急的人安排到 1 号诊室。

这时候仔细琢磨一下，分诊台其实没必要把候诊区里的 50 位患者从第 1 名到第 50 名逐个精准排好队。只要新病人进来或者当前最紧急的病人被叫走时，系统能飞快挑出「此刻最危急的那一位」就完全够用了。

二叉堆（Binary Heap）干的就是这套活儿。它是一种专门用来动态维护「当前最大或最小元素」的树形结构，同时只用极低的成本应对数据随时插进和弹出。

很多同学一听「堆」，脑子里马上会蹦出 Java 或 C++ 内存模型里的「堆内存（Heap Memory）」。注意，这两个词只是碰巧撞了名，实际上毫无关系。内存里的堆是操作系统用来动态分配对象的大池子，而数据结构里的二叉堆是一棵遵守严格规则的完全二叉树。

## 一维数组怎么装下一棵树

普通二叉树节点大多得用对象包起来，再靠 `left` 和 `right` 指针东拉西扯。可二叉堆有一个特别巧妙的规定，它必须是一棵**完全二叉树**，也就是说除了最底层可以靠左留出空位外，上面每一层都必须从左到右塞得严严实实，中间绝对不能出现空洞。

正因为没有任何空洞，我们可以按从上到下、从左到右的层序，把整棵树直接铺平塞进一个普通的 [一维数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，一根指针都不用存。

如果把数组下标从 `0` 开始编号，任意一个站在下标 `i` 上的节点，它和亲戚之间的坐标关系靠极其简单的算术就能一步算出来。

$$\text{parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor, \quad \text{left}(i) = 2i + 1, \quad \text{right}(i) = 2i + 2$$

你可以拿顶部封面白板图里的 `[10, 20, 15, 40, 50, 30]` 现场验证一下。下标 `1` 住着 `20`，它的左孩子在 `2 × 1 + 1 = 3`（正好是 `40`），右孩子在 `2 × 1 + 2 = 4`（正好是 `50`），父节点在 `Math.floor((1 - 1) / 2) = 0`（正好是堆顶 `10`）。

因为数据紧挨着躺在连续数组里，二叉堆不仅省掉了海量指针内存，遍历和交换时还顺带享受了极高的 CPU 缓存命中率。

光有完全二叉树的骨架还不够，二叉堆还必须守住第二条铁律，叫做**堆序性**。在小根堆里，任何父节点的值都必须小于等于它的左右子节点，所以整棵树最小的那个数永远稳稳坐在下标 `0` 的堆顶位置。在大根堆里刚好反过来，任何父节点都大于等于左右子节点，堆顶永远住着全局最大值。

**注意，二叉堆只约束上下级父子关系，左右兄弟之间完全没有谁大谁小的规定。** 比如上面例子里下标 `1` 的 `20` 就比右边的堂兄 `15` 要大，这在合法的小根堆里再正常不过。

## 上浮与下沉怎么维持秩序

往二叉堆里塞一个新数，或者把堆顶的最小值弹走，都会暂时打破堆序性。二叉堆修复秩序只靠两个非常清爽的动作，一个是「上浮（Sift-Up）」，另一个是「下沉（Sift-Down）」。

![二叉堆插入上浮与弹出下沉过程](../../../../assets/whiteboard/binary-heap-sift-zh.jpg)

往小根堆里插入 `5` 时，我们绝对不会硬塞到数组开头去引发大片搬移，而是顺着完全二叉树的规矩，直接把 `5` 追加到数组最末尾。接着让 `5` 抬头看一眼自己的父节点 `15`，发现 `5 < 15` 违反了小根堆规矩，俩人立刻互换位置。换上去之后再和新的父节点 `10` 比，还是更小，继续互换，直到浮到堆顶或者遇到比自己更小的父节点才停手。

弹出堆顶最小值 `10` 的套路同样机智。如果直接删掉 `arr[0]`，整棵树就会瞬间裂成两半。正确做法是先把堆顶 `10` 存起来准备返回，再把数组最末尾的 `30` 揪出来直接顶替到 `arr[0]` 的位置并把数组长度减一，这样完全二叉树的形状丝毫未损。

顶上来的 `30` 显然太大了，接下来让它开启下沉模式。它在左孩子 `20` 和右孩子 `15` 里挑出**更小**的那一位 `15` 出来比，发现 `30 > 15` 就和 `15` 交换位置，然后继续往下和新的子节点比对，直到比左右孩子都小或者落到叶子层为止。

因为完全二叉树有 $n$ 个节点时，树高被死死压在 $\lfloor \log_2 n \rfloor + 1$ 层。不管上浮还是下沉，一路最多走完一条树高路径，所以插入和弹出永远是稳稳的 $O(\log n)$。

| 常见操作 | 底层执行动作 | 时间复杂度 |
| --- | --- | --- |
| 读取堆顶 `peek()` | 直接返回连续数组 `arr[0]` | $O(1)$ |
| 插入新元素 `push(x)` | 写到数组末尾，再一路向上对比交换（上浮） | $O(\log n)$ |
| 弹出极值 `pop()` | 末尾元素顶替堆顶，再一路向下挑更优孩子交换（下沉） | $O(\log n)$ |
| 批量原地建堆 `heapify` | 从最靠后的非叶子节点倒序逐个执行下沉 | $O(n)$ |
| 查找任意指定值 | 堆不保证左右有序，只能遍历数组 | $O(n)$ |

这里藏着一个大厂面试非常爱追问的冷知识。如果你手里已经有一整组乱序数组，逐个调用 `push` 建堆需要 $O(n \log n)$，但如果直接从最靠后的非叶子节点 `Math.floor(n / 2) - 1` 开始倒序往 `0` 逐个调用 `siftDown`，总耗时其实是严格的 **$O(n)$**。原因很直观，整棵树有一半节点是根本不用动的叶子，四分之一节点最多下沉 1 层，真正需要一路沉到底的只有堆顶那 1 个节点，把各层工作量加起来是一个收敛的几何级数，总操作数严格小于 $2n$。

## 企业级项目里的二叉堆实战

真正写进线上生产环境后，二叉堆的出镜率高得惊人，几乎所有涉及「动态选最优」的系统都绕不开它。

最经典的场景就是实时热搜与 **Top-K 榜单**。比如编程导航社区要从当天上百万条帖子浏览流水里算出热度最高的 Top 100，或者面试鸭要统计高频刷题榜。如果你把一百万条记录全塞进内存做全量排序，内存和耗时都会炸掉。

真正高效的工程解法反而有点反直觉，求**最大**的 K 个数，我们偏偏建一个容量固定为 K 的**小根堆**来当「门槛守门员」。

![容量为 K 的小根堆实现 Top-K 守门员机制](../../../../assets/whiteboard/binary-heap-topk-zh.jpg)

你看图里一目了然，容量为 3 的小根堆堆顶 `85` 守着当前榜单的第 3 名门槛。新数据 `70` 进来，跟堆顶比一眼就小了，直接 $O(1)$ 拒之门外；新数据 `95` 进来比 `85` 大，立刻把 `85` 踢出局，让 `95` 下沉调整，新门槛瞬间涨成 `92`。百万条流水单趟扫完只需 $O(n \log K)$ 时间，内存常驻只占可怜的 $O(K)$。

第二个大厂高频场景是操作系统与后端框架的**定时任务调度**。Go 语言运行时的 `runtime.timer`、Java 的 `ScheduledThreadPoolExecutor` 以及各类延时队列，都需要同时盯着成千上万个在不同时间戳触发的定时任务。把所有任务按「到期时间戳」塞进小根堆后，调度线程每次只要 $O(1)$ 瞄一眼堆顶离现在还差几毫秒，睡到点再 $O(\log n)$ 弹出执行，彻底告别每秒轮询全量任务的 CPU 空转。

第三个经典舞台在图论与压缩算法里。打车软件和地图导航算最快路线用的 [Dijkstra 最短路](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，每一轮都要挑出「当前距离起点最近的未确定路口」，把候选路口放进小根堆就能把复杂度从 $O(V^2)$ 压到 $O((V + E) \log V)$。无损压缩里的 [赫夫曼编码](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 也靠小根堆反复合并频次最低的两个字符节点。

到了大数据离线计算里，当你手头有 100 个各自排好序的 1GB 日志文件，内存根本装不下 100GB 数据，工程师就会做 **K 路外部归并**。每次只把 100 个文件当前的队头元素放进小根堆里，弹一个最小的写进输出流，再从它对应的文件补读下一行，花极小的内存就能把海量数据顺滑合并。

## 容易搞混的几个概念

初学二叉堆时，有三组概念特别容易搅成一团，我们干脆一口气分清。

第一组是**二叉堆和优先队列**。你在 Java 里写的 `PriorityQueue`、C++ 里的 `std::priority_queue`、Python 里的 `heapq`，对外呈现的都是 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 这种抽象概念，它只规定「每次弹出优先级最高的」。而二叉堆就是优先队列最常见、综合性能最强的底层数据结构实现。

第二组是**二叉堆和二叉搜索树（BST）**。不少同学看到「树」字就以为堆也能快速查任意元素。其实它们定位截然不同，[二叉搜索树](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 追求全局有序，支持 $O(\log n)$ 查任意键、找前驱后继和做区间扫描；而二叉堆只盯着全局最大或最小值，用放弃全局有序换来了 $O(1)$ 取极值、$O(n)$ 原地建堆和无指针紧凑内存。想看完整选型对照，可以直接读一遍 [堆 vs 二叉搜索树深度对比](https://algo.codefather.cn/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三组是**堆排序和快速排序**。用二叉堆原地做 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最坏时间也是稳稳的 $O(n \log n)$ 且只需 $O(1)$ 额外空间，可绝大多数语言标准库还是更爱快排，原因在于堆排序每次下沉都在数组里跨步跳跃（`i -> 2i + 1`），对 CPU 缓存局部性不太友好。这块细节在 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里拆得很透。

## 动手实现小根堆与 Top-K 守门员

纸上谈兵再多遍，不如亲手把 `siftUp` 和 `siftDown` 敲出来跑一遍。下面我们先写一个完整的通用小根堆 `MinHeap`，把 `push`、`pop` 和 $O(n)$ 原地建堆一次性串通。

写下沉逻辑时一定要盯紧一个高频出错点，比较左右孩子之前必须先检查右孩子下标 `right < n` 是否还在合法范围内，而且只要父节点已经小于等于更小的那个孩子，循环就要立刻 `break` 结束。

#### 💻 手写通用小根堆与 O(n) 原地建堆（MinHeap）

<details open>
<summary><b>Python</b></summary>

```python
class MinHeap:
    def __init__(self, items=None):
        self.data = list(items) if items else []
        # O(n) 自底向上建堆
        for i in range(len(self.data) // 2 - 1, -1, -1):
            self._sift_down(i)

    def peek(self):
        return self.data[0] if self.data else None

    def push(self, val: int) -> None:
        self.data.append(val)
        self._sift_up(len(self.data) - 1)

    def pop(self):
        if not self.data:
            return None
        min_val = self.data[0]
        tail = self.data.pop()
        if self.data:
            self.data[0] = tail
            self._sift_down(0)
        return min_val

    def _sift_up(self, i: int) -> None:
        while i > 0:
            parent = (i - 1) // 2
            if self.data[i] >= self.data[parent]:
                break
            self.data[i], self.data[parent] = self.data[parent], self.data[i]
            i = parent

    def _sift_down(self, i: int) -> None:
        n = len(self.data)
        while True:
            smallest = i
            left, right = 2 * i + 1, 2 * i + 2
            if left < n and self.data[left] < self.data[smallest]:
                smallest = left
            if right < n and self.data[right] < self.data[smallest]:
                smallest = right
            if smallest == i:
                break
            self.data[i], self.data[smallest] = self.data[smallest], self.data[i]
            i = smallest
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor(items = []) {
    this.data = items.slice();
    // O(n) 自底向上原地建堆，跳过全部叶子节点
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this._siftDown(i);
    }
  }

  get size() {
    return this.data.length;
  }

  // O(1) 读取堆顶最小值
  peek() {
    return this.size > 0 ? this.data[0] : undefined;
  }

  // O(log n) 尾部插入并上浮
  push(val) {
    this.data.push(val);
    this._siftUp(this.size - 1);
  }

  // O(log n) 弹出堆顶并用末位补位下沉
  pop() {
    if (this.size === 0) return undefined;
    const minVal = this.data[0];
    const tail = this.data.pop();
    if (this.size > 0) {
      this.data[0] = tail;
      this._siftDown(0);
    }
    return minVal;
  }

  _siftUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.data[i] >= this.data[parent]) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
      i = parent;
    }
  }

  _siftDown(i) {
    const n = this.size;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.data[left] < this.data[smallest]) smallest = left;
      if (right < n && this.data[right] < this.data[smallest]) smallest = right;
      if (smallest === i) break;
      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}

// 运行演示与自测
const heap = new MinHeap([40, 20, 30, 10, 50, 15]);
console.log("O(n) 原地建堆数组:", heap.data, "堆顶:", heap.peek());
heap.push(5);
console.log("插入 5 上浮后堆顶:", heap.peek());
const sorted = [];
while (heap.size > 0) sorted.push(heap.pop());
console.log("依次弹出结果:", sorted);
console.log(JSON.stringify(sorted) === "[5,10,15,20,30,40,50]" ? "✅ 小根堆建堆与上浮下沉全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MinHeap {
  private data: number[];

  constructor(items: number[] = []) {
    this.data = items.slice();
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this.siftDown(i);
    }
  }

  get size(): number {
    return this.data.length;
  }

  peek(): number | undefined {
    return this.data[0];
  }

  push(val: number): void {
    this.data.push(val);
    this.siftUp(this.data.length - 1);
  }

  pop(): number | undefined {
    if (this.data.length === 0) return undefined;
    const minVal = this.data[0];
    const tail = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = tail;
      this.siftDown(0);
    }
    return minVal;
  }

  private siftUp(i: number): void {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.data[i] >= this.data[parent]) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
      i = parent;
    }
  }

  private siftDown(i: number): void {
    const n = this.data.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.data[left] < this.data[smallest]) smallest = left;
      if (right < n && this.data[right] < this.data[smallest]) smallest = right;
      if (smallest === i) break;
      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MinHeap {
    private final List<Integer> data = new ArrayList<>();

    public MinHeap(int[] items) {
        for (int v : items) data.add(v);
        for (int i = data.size() / 2 - 1; i >= 0; i--) siftDown(i);
    }

    public int peek() {
        return data.get(0);
    }

    public void push(int val) {
        data.add(val);
        siftUp(data.size() - 1);
    }

    public int pop() {
        int minVal = data.get(0);
        int tail = data.remove(data.size() - 1);
        if (!data.isEmpty()) {
            data.set(0, tail);
            siftDown(0);
        }
        return minVal;
    }

    private void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data.get(i) >= data.get(p)) break;
            Collections.swap(data, i, p);
            i = p;
        }
    }

    private void siftDown(int i) {
        int n = data.size();
        while (true) {
            int smallest = i, left = 2 * i + 1, right = 2 * i + 2;
            if (left < n && data.get(left) < data.get(smallest)) smallest = left;
            if (right < n && data.get(right) < data.get(smallest)) smallest = right;
            if (smallest == i) break;
            Collections.swap(data, i, smallest);
            i = smallest;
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

class MinHeap {
    std::vector<int> data;

    void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data[i] >= data[p]) break;
            std::swap(data[i], data[p]);
            i = p;
        }
    }

    void siftDown(int i) {
        int n = (int)data.size();
        while (true) {
            int smallest = i, left = 2 * i + 1, right = 2 * i + 2;
            if (left < n && data[left] < data[smallest]) smallest = left;
            if (right < n && data[right] < data[smallest]) smallest = right;
            if (smallest == i) break;
            std::swap(data[i], data[smallest]);
            i = smallest;
        }
    }

public:
    explicit MinHeap(std::vector<int> items = {}) : data(std::move(items)) {
        for (int i = (int)data.size() / 2 - 1; i >= 0; --i) siftDown(i);
    }

    int peek() const { return data[0]; }
    void push(int val) { data.push_back(val); siftUp((int)data.size() - 1); }

    int pop() {
        int minVal = data[0];
        data[0] = data.back();
        data.pop_back();
        if (!data.empty()) siftDown(0);
        return minVal;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MinHeap struct {
	data []int
}

func NewMinHeap(items []int) *MinHeap {
	h := &MinHeap{data: append([]int(nil), items...)}
	for i := len(h.data)/2 - 1; i >= 0; i-- {
		h.siftDown(i)
	}
	return h
}

func (h *MinHeap) Push(val int) {
	h.data = append(h.data, val)
	h.siftUp(len(h.data) - 1)
}

func (h *MinHeap) Pop() int {
	minVal := h.data[0]
	last := len(h.data) - 1
	h.data[0] = h.data[last]
	h.data = h.data[:last]
	if len(h.data) > 0 {
		h.siftDown(0)
	}
	return minVal
}

func (h *MinHeap) siftUp(i int) {
	for i > 0 {
		p := (i - 1) / 2
		if h.data[i] >= h.data[p] {
			break
		}
		h.data[i], h.data[p] = h.data[p], h.data[i]
		i = p
	}
}

func (h *MinHeap) siftDown(i int) {
	n := len(h.data)
	for {
		smallest, left, right := i, 2*i+1, 2*i+2
		if left < n && h.data[left] < h.data[smallest] {
			smallest = left
		}
		if right < n && h.data[right] < h.data[smallest] {
			smallest = right
		}
		if smallest == i {
			break
		}
		h.data[i], h.data[smallest] = h.data[smallest], h.data[i]
		i = smallest
	}
}
```

</details>


把基础小根堆跑绿之后，我们立刻用它搭一个真实的流式 Top-K 统计器，亲手验证「找最大 K 个数为什么要建容量为 K 的小根堆」。你可以直接点击运行看流式筛选过程，也能编辑代码试试把数据流换成上百个随机数。

#### 💻 容量为 K 的小根堆实现流式 Top-K 筛选

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def top_k_largest(stream, k: int):
    heap = []
    for val in stream:
        if len(heap) < k:
            heapq.heappush(heap, val)
        elif val > heap[0]:
            heapq.heapreplace(heap, val)  # 一步弹出旧门槛并压入新值
    return sorted(heap, reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topKLargest(stream, k) {
  const heap = []; // 容量不超过 k 的小根堆
  const siftUp = (i) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] >= heap[p]) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const siftDown = (i) => {
    const n = heap.length;
    while (true) {
      let s = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] < heap[s]) s = l;
      if (r < n && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
  };

  for (const val of stream) {
    if (heap.length < k) {
      heap.push(val);
      siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      // 新数大于门槛守门员，直接踢掉堆顶并下沉
      heap[0] = val;
      siftDown(0);
    }
  }
  return heap.sort((a, b) => b - a);
}

const scores = [42, 85, 92, 98, 70, 95, 61, 88, 99, 73];
const top3 = topKLargest(scores, 3);
console.log("数据流 Top 3 最大值:", top3);
console.log(JSON.stringify(top3) === "[99,98,95]" ? "✅ 流式 Top-K 小根堆筛选通过" : "❌ 检查结果");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKLargest(stream: number[], k: number): number[] {
  const heap: number[] = [];
  const siftUp = (i: number) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] >= heap[p]) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const siftDown = (i: number) => {
    const n = heap.length;
    while (true) {
      let s = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] < heap[s]) s = l;
      if (r < n && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
  };
  for (const val of stream) {
    if (heap.length < k) {
      heap.push(val);
      siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      heap[0] = val;
      siftDown(0);
    }
  }
  return heap.sort((a, b) => b - a);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopKStream {
    public static List<Integer> topKLargest(int[] stream, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(k);
        for (int val : stream) {
            if (minHeap.size() < k) {
                minHeap.offer(val);
            } else if (val > minHeap.peek()) {
                minHeap.poll();
                minHeap.offer(val);
            }
        }
        List<Integer> res = new ArrayList<>(minHeap);
        res.sort(Collections.reverseOrder());
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <algorithm>

std::vector<int> topKLargest(const std::vector<int>& stream, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int val : stream) {
        if ((int)minHeap.size() < k) {
            minHeap.push(val);
        } else if (val > minHeap.top()) {
            minHeap.pop();
            minHeap.push(val);
        }
    }
    std::vector<int> res;
    while (!minHeap.empty()) {
        res.push_back(minHeap.top());
        minHeap.pop();
    }
    std::reverse(res.begin(), res.end());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"container/heap"
	"sort"
)

type IntMinHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntMinHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func TopKLargest(stream []int, k int) []int {
	h := &IntMinHeap{}
	for _, val := range stream {
		if h.Len() < k {
			heap.Push(h, val)
		} else if val > (*h)[0] {
			(*h)[0] = val
			heap.Fix(h, 0)
		}
	}
	res := append([]int(nil), (*h)...)
	sort.Sort(sort.Reverse(sort.IntSlice(res)))
	return res
}
```

</details>


## 常见变种与下一步路线

吃透标准二叉堆后，面试和底层系统里还有三款非常实用的进阶变种值得留个印象。

第一种是**双堆结构（对顶堆）**，同时维护一个大根堆和一个小根堆，大根堆装较小的一半数，小根堆装较大的一半数，两个堆顶一碰头就能在 $O(1)$ 内吐出动态数据流的实时中位数。第二种是**d 叉堆**，把每个节点的孩子数从 2 扩成 4（Go 运行时定时器底层就是四叉堆），进一步压低树高并减少缓存行切换。第三种是**索引堆（Indexed Heap）**，额外挂一张哈希表记住每个业务 ID 在数组里的实时下标，让你能以 $O(\log n)$ 直接修改堆中间某个元素的优先级。

学完这一节，建议顺着下面这条路径继续练手，先对照看一眼 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固同类结构，再直接刷两道大厂面试最爱考的真题，先用 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟 Top-K 小根堆模板，再挑战 [数据流的中位数](https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 解锁双堆神技。

## 配套 LeetCode 真题

- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)
- [#295 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/) (Hard)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)

## 常见问题 (FAQ)

**Q: 数据结构里的二叉堆和 Java、C++ 内存模型里的「堆内存」是一回事吗？**

完全不是一回事，只是中文和英文恰好撞名。操作系统和虚拟机里的「堆内存」是用来动态存放对象实例的自由内存池，内部并没有树形父子大小关系；而数据结构里的二叉堆是一棵用数组存起来的完全二叉树，专门用来 O(1) 取最大或最小值。

**Q: 为什么找最大的 K 个数偏偏要用小根堆，找最小的 K 个数反而要用大根堆？**

因为你需要把最容易被淘汰的「守门员」放在 O(1) 一眼就能看到的堆顶。找前 K 大时，留在榜单里的 K 个人中实力最弱的那个（最小值）站在堆顶当门槛，新人只要赢过门槛就能踢掉他进榜；同理找前 K 小时，榜单里最大的那个站在堆顶负责拦截更大的数。

**Q: 原地建堆（heapify）和逐个 push 建堆有什么区别，复杂度怎么差那么多？**

逐个 push 是自顶向下逐步扩大堆，底部那一半叶子节点每次插入都可能一路上浮 log n 层，总耗时 O(n log n)。而自底向上原地 heapify 直接跳过全部叶子，从最靠后的非叶子节点开始往根下沉，大量底层节点最多走一两步，累加起来只有 O(n)。

**Q: 如果业务需要删除二叉堆中间的某个指定元素，该怎么高效处理？**

工程和刷题里最常用的办法是「延迟删除（懒删除）」，准备一张哈希表记录被标记删除的元素及次数，不立刻去堆里找它，等这个失效元素某天浮到堆顶准备被读取或弹出时再顺手丢弃。如果确实要原地高频修改中间优先级，再使用带下标映射表的索引堆。

**Q: JavaScript 标准库没有内置优先队列，面试遇到堆题怎么办？**

手写一个极简的 MinHeap 类只需要不到 30 行代码（数组 + push 上浮 + pop 下沉），把本文里的模板练熟，两分钟就能稳稳敲出来。很多大厂前端或 Node.js 面试官其实非常欣赏候选人能干净利落地手撕一个无 bug 的二叉堆。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
