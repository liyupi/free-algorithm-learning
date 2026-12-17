# #23 合并 K 个升序链表 (Merge k Sorted Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-k-sorted-lists/](https://leetcode.cn/problems/merge-k-sorted-lists/)

合并 K 个升序链表的经典最优解法是维护一个容量不超过 k 的最小堆（优先队列）。先把每条非空链表的头节点放入最小堆，随后反复弹出全局最小节点接到结果链表末尾，并将其后继节点压回堆中，从而在 O(N log k) 时间和 O(k) 空间内完成全部合并。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | linked-list | `O(N log k)` | `O(k)` |

## 题目核心要求

给定一个数组，里面装有 k 条各自已经按升序排好队的单向链表。请你把这 k 条链表里的所有节点汇总合并成一条完整的升序链表，并返回合并后的头节点。

合并两条有序链表的时候，我们每一步只需要比较两个候选头节点的大小。现在链表数量一下子扩展到了 $k$ 条，如果我们还沿着老路子硬来——每放一个节点进结果链表，就从头到尾遍历 $k$ 条链表的当前头部去挑最小值——那么假如所有链表合计有 $N$ 个节点，总耗时就会膨胀到 $O(N \times k)$。另一个朴素做法是把第 1 条和第 2 条合并、再合并第 3 条、以此类推，可结果链表会越滚越长，前面合并过的节点会被反复遍历很多遍，时间复杂度同样是 $O(N \times k)$。

仔细想想，我们每一轮其实只关心一件事：在这最多 $k$ 个排头兵里，谁的数值最小？只要能快速取出最小值，并且当某条链表交出它的排头兵之后，能够迅速把这条链表的下一个节点补进候选池，瓶颈就会迎刃而解。专门为“动态维护最小值”而生的经典数据结构，正是最小堆（优先队列）。

整个流程非常流畅。我们先准备好虚拟头节点 `dummy` 和尾指针 `tail`，然后把数组中每一条非空链表的第一个节点全部投入最小堆。由于每条链表最多只有一个当前排头兵待在堆里，这个最小堆的大小永远不会超过 $k$。

接下来只要堆还没有清空，我们就从堆顶弹出全局最小的那个节点，把它挂到 `tail.next` 后面并推进 `tail`。紧接着，如果这个刚刚出队的节点后面还有后继节点 `node.next`，我们就把 `node.next` 压入最小堆补位。因为每次入堆和出堆都只花 $O(\log k)$ 时间，全部 $N$ 个节点各进出堆一次，总时间就精准收敛到了 $O(N \log k)$。这套思想在分布式日志多路归并和数据库外部排序里几乎无处不在。

## 手算推演示例

假设我们有 3 条有序链表：链表 A 为 `2 -> 6 -> 11`，链表 B 为 `1 -> 5 -> 9`，链表 C 为 `4 -> 7`。

起步阶段，我们把三条链表的头节点 `2`、`1`、`4` 压入最小堆，此时堆顶最小值是 `1`。

第一轮弹出 `1` 接入结果链表，同时把 `1` 的后继 `5` 压入堆中，堆里现在有 `[2, 4, 5]`。第二轮弹出 `2` 接入结果，并把后继 `6` 压入堆中，堆里变成 `[4, 5, 6]`。第三轮弹出 `4` 并压入 `7`，堆里变成 `[5, 6, 7]`。

按照同样节奏继续弹出 `5`（压入 `9`）、弹出 `6`（压入 `11`）、弹出 `7`（无后继）、弹出 `9`（无后继），最后弹出 `11`，最小堆彻底清空。最终结果链表依次拼出 `1 -> 2 -> 4 -> 5 -> 6 -> 7 -> 9 -> 11`。

**复杂度分析**: `O(N log k)` / `O(k)` — 设 N 为所有链表的节点总数、k 为链表条数，最小堆的容量始终不超过 k，每个节点进出堆一次耗时 O(log k)，因此总时间复杂度为 O(N log k)，堆本身占用 O(k) 额外空间。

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

**Q: 除了最小堆，分治两两归并的写法在复杂度上有什么优势和劣势？**

把 k 条链表像淘汰赛一样两两合并，总共需要 log k 轮，时间复杂度同样是 O(N log k)。如果写成自底向上的迭代两两合并，额外空间甚至可以降到 O(1)，在 JavaScript 这类没有内置优先队列的语言里手写也更短。不过最小堆的优势在于它能流式输出，即使面对无限长的数据流也能立刻吐出当前最小元素。

**Q: 在 Python 代码里，为什么往 heapq 压入的是 (head.val, idx, head) 三元组而不是 (head.val, head)？**

当两条链表的当前节点数值相等时，Python 的元组比较会自动继续比较第二个元素。如果第二个元素直接是 ListNode 对象，而我们没有给它实现小于号魔术方法，Python 就会立刻抛出 TypeError。加入唯一的链表序号 idx 充当决胜键，就能彻底避免节点对象之间的直接比较。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
