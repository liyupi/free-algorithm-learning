# #23 合并 K 个升序链表 (Merge k Sorted Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-k-sorted-lists/](https://leetcode.cn/problems/merge-k-sorted-lists/)

合并 K 个升序链表的经典最优解是维护一个容量不超过 k 的最小堆（优先队列）。先把每条非空链表的头节点放进最小堆，接着反复弹出堆顶最小节点接到结果链表尾巴上，并把它的后继节点压回堆里补位，在 O(N log k) 时间和 O(k) 空间内搞定全部合并。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | linked-list | `O(N log k)` | `O(k)` |

## 题目核心要求

给你一个数组，里面装着 k 条各自已经按从小到大排好序的单向链表。请你把这 k 条链表的所有节点汇总合并成一条完整的升序链表，并返回最终的头节点。

合并 2 条有序链表的时候，咱们每一步只要盯着 2 个排头兵比大小就行。可现在链表一下子涨到了 $k$ 条，好比鱼皮同时在排查 $k$ 台服务器各自按时间排好序的日志流，要把它们汇成一条按时间先后排列的总日志。

要是还用笨办法硬来，每选一个节点就把 $k$ 条链表的头部从头扫一遍，假设总共有 $N$ 个节点，总耗时直接飙到 $O(N \times k)$。就算一条接一条依次两两合并，前面拼好的结果链表越滚越长、被反复遍历无数遍，时间复杂度依然是 $O(N \times k)$。

仔细想想，咱们每一步其实只关心一个问题，就是在这最多 $k$ 个当前排头兵里，谁的数值最小？

只要能快速揪出最小值，并且在这条链表交出排头兵之后，立刻把它的下一个节点补进候选池，瓶颈立马就破了。专门用来「动态维护最小值」的利器，正是最小堆（优先队列）。

整个实现流程特别顺滑。咱们先准备好虚拟头节点 `dummy` 和尾指针 `tail`，把数组里每一条非空链表的第 1 个节点全部丢进最小堆里。因为每条链表最多只有一个排头兵待在堆里，堆的容量永远不会超过 $k$。

**接下来只要堆还没空，就循环做两件事，弹出最小的接上，再把它的下一位送进堆里补位。**

具体来说，每次从堆顶弹出全局最小节点，挂到 `tail.next` 后面并推进 `tail`。如果这个刚出队的节点后面还有 `node.next`，咱们顺手把 `node.next` 压回最小堆。

每次入堆和出堆只要 $O(\log k)$ 时间，全部 $N$ 个节点各进出 1 次，总时间就稳稳收敛到了 $O(N \log k)$。这套多路归并思想在分布式日志汇总、数据库外部排序里天天都在用，学会了特别划算！

## 手算推演示例

咱们来走一遍 3 条有序链表的合并，链表 A 是 `2 -> 6 -> 11`，链表 B 是 `1 -> 5 -> 9`，链表 C 是 `4 -> 7`。

起步阶段，把三条链表的排头兵 `2`、`1`、`4` 全部压进最小堆，此时堆顶最小值是 `1`。

第 1 轮弹出 `1` 接进结果链表，顺手把 `1` 的后继 `5` 压进堆里，堆里变成 `[2, 4, 5]`。第 2 轮弹出 `2` 并压入 `6`，堆里变成 `[4, 5, 6]`。第 3 轮弹出 `4` 并压入 `7`，堆里变成 `[5, 6, 7]`。

照着同样的节奏，后面依次弹出 `5`（压入 `9`）、弹出 `6`（压入 `11`）、弹出 `7`、弹出 `9`，最后弹出 `11` 清空最小堆。结果链表稳稳拼出 `1 -> 2 -> 4 -> 5 -> 6 -> 7 -> 9 -> 11`。

**复杂度分析**: `O(N log k)` / `O(k)` — 设 N 是所有链表的节点总数、k 是链表条数，最小堆大小永远不超过 k，每个节点进出堆一次花 O(log k)，总时间是 O(N log k)，最小堆本身占 O(k) 空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
import heapq
from typing import Optional


class ListNode:
    def __init__(self, val: int = 0, next: Optional[ListNode] = None) -> None:
        self.val = val
        self.next = next


def merge_k_lists(lists: list[Optional[ListNode]]) -> Optional[ListNode]:
    heap: list[tuple[int, int, ListNode]] = []
    for idx, head in enumerate(lists):
        if head is not None:
            heapq.heappush(heap, (head.val, idx, head))

    dummy = ListNode(0)
    tail = dummy
    while heap:
        _, idx, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next is not None:
            heapq.heappush(heap, (node.next.val, idx, node.next))

    return dummy.next
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MinHeap {
  constructor() {
    this.data = [];
  }

  get size() {
    return this.data.length;
  }

  push(node) {
    this.data.push(node);
    this._siftUp(this.data.length - 1);
  }

  pop() {
    if (this.data.length === 0) return null;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this._siftDown(0);
    }
    return top;
  }

  _siftUp(idx) {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.data[idx].val < this.data[parent].val) {
        [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
        idx = parent;
      } else {
        break;
      }
    }
  }

  _siftDown(idx) {
    const n = this.data.length;
    while (true) {
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      let smallest = idx;
      if (left < n && this.data[left].val < this.data[smallest].val) {
        smallest = left;
      }
      if (right < n && this.data[right].val < this.data[smallest].val) {
        smallest = right;
      }
      if (smallest !== idx) {
        [this.data[idx], this.data[smallest]] = [this.data[smallest], this.data[idx]];
        idx = smallest;
      } else {
        break;
      }
    }
  }
}

function mergeKLists(lists) {
  const heap = new MinHeap();
  for (const head of lists) {
    if (head !== null) {
      heap.push(head);
    }
  }

  const dummy = new ListNode(0);
  let tail = dummy;
  while (heap.size > 0) {
    const node = heap.pop();
    tail.next = node;
    tail = tail.next;
    if (node.next !== null) {
      heap.push(node.next);
    }
  }
  return dummy.next;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

class MinHeap {
  private data: ListNode[] = [];

  get size(): number {
    return this.data.length;
  }

  push(node: ListNode): void {
    this.data.push(node);
    this.siftUp(this.data.length - 1);
  }

  pop(): ListNode | null {
    if (this.data.length === 0) return null;
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  private siftUp(idx: number): void {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.data[idx].val < this.data[parent].val) {
        [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
        idx = parent;
      } else {
        break;
      }
    }
  }

  private siftDown(idx: number): void {
    const n = this.data.length;
    while (true) {
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      let smallest = idx;
      if (left < n && this.data[left].val < this.data[smallest].val) {
        smallest = left;
      }
      if (right < n && this.data[right].val < this.data[smallest].val) {
        smallest = right;
      }
      if (smallest !== idx) {
        [this.data[idx], this.data[smallest]] = [this.data[smallest], this.data[idx]];
        idx = smallest;
      } else {
        break;
      }
    }
  }
}

function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  const heap = new MinHeap();
  for (const head of lists) {
    if (head !== null) {
      heap.push(head);
    }
  }

  const dummy = new ListNode(0);
  let tail = dummy;
  while (heap.size > 0) {
    const node = heap.pop()!;
    tail.next = node;
    tail = tail.next;
    if (node.next !== null) {
      heap.push(node.next);
    }
  }
  return dummy.next;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) {
            this.val = val;
        }
    }

    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>(
            (a, b) -> Integer.compare(a.val, b.val)
        );
        for (ListNode head : lists) {
            if (head != null) {
                pq.offer(head);
            }
        }

        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (!pq.isEmpty()) {
            ListNode node = pq.poll();
            tail.next = node;
            tail = tail.next;
            if (node.next != null) {
                pq.offer(node.next);
            }
        }
        return dummy.next;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

class Solution {
    struct CompareNode {
        bool operator()(ListNode* a, ListNode* b) const {
            return a->val > b->val;
        }
    };

public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        priority_queue<ListNode*, vector<ListNode*>, CompareNode> pq;
        for (ListNode* head : lists) {
            if (head != nullptr) {
                pq.push(head);
            }
        }

        ListNode dummy(0);
        ListNode* tail = &dummy;
        while (!pq.empty()) {
            ListNode* node = pq.top();
            pq.pop();
            tail->next = node;
            tail = tail->next;
            if (node->next != nullptr) {
                pq.push(node->next);
            }
        }
        return dummy.next;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "container/heap"

type ListNode struct {
	Val  int
	Next *ListNode
}

type nodeHeap []*ListNode

func (h nodeHeap) Len() int           { return len(h) }
func (h nodeHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h nodeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *nodeHeap) Push(x interface{}) {
	*h = append(*h, x.(*ListNode))
}
func (h *nodeHeap) Pop() interface{} {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

func mergeKLists(lists []*ListNode) *ListNode {
	h := &nodeHeap{}
	heap.Init(h)
	for _, head := range lists {
		if head != nil {
			heap.Push(h, head)
		}
	}

	dummy := &ListNode{}
	tail := dummy
	for h.Len() > 0 {
		node := heap.Pop(h).(*ListNode)
		tail.Next = node
		tail = tail.Next
		if node.Next != nil {
			heap.Push(h, node.Next)
		}
	}
	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 除了最小堆，分治两两归并在复杂度上有什么优缺点？**

把 k 条链表像淘汰赛一样两两合并，一共跑 log k 轮，时间复杂度同样是 O(N log k)。写成自底向上的迭代合并还能把额外空间降到 O(1)，在 JavaScript 这种没内置堆的语言里手写也更短。不过最小堆胜在支持流式输出，面对源源不断的数据流也能立刻吐出当前最小元素。

**Q: Python 代码里往 `heapq` 压入 `(head.val, idx, head)` 三元组，为什么不能直接压 `(head.val, head)`？**

遇到两条链表当前节点值一样大时，Python 比较元组会自动接着比第 2 个元素。要是第 2 个元素直接放 `ListNode` 对象，咱们又没给它写小于号比较方法，Python 立马就会报 `TypeError`。中间塞一个唯一的链表编号 `idx` 当决胜键，就能彻底绕开对象之间的直接比较。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
