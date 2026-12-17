# #23 Merge k Sorted Lists (合并 K 个升序链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/merge-k-sorted-lists/](https://leetcode.com/problems/merge-k-sorted-lists/)

Merge k Sorted Lists runs in O(N log k) time and O(k) space by maintaining a min-heap of at most k frontier nodes. Push the head of every non-empty list into the heap, repeatedly pop the smallest node onto the output tail, and push that node's successor back into the heap until empty.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | linked-list | `O(N log k)` | `O(k)` |

## Original Summary

Given an array of k singly linked lists where each individual list is already sorted in ascending order, merge all of them into a single sorted linked list and return its head.

When merging two sorted lists, each step compares just two front candidates. Scaling up to $k$ lists exposes the bottleneck of naive strategies: scanning all $k$ fronts to pick every single minimum takes $O(N \times k)$ time across $N$ total nodes, and merging lists one by one sequentially repeatedly re-traverses an ever-growing accumulator for the same $O(N \times k)$ cost.

Notice that in every step we only need one operation: extract the smallest node among at most $k$ active list heads, then replace it with that node's immediate successor. A min-heap (priority queue) is built precisely for this dynamic minimum query.

We start with a `dummy` head, a `tail` pointer, and an empty min-heap ordered by node value. First, we push the head of every non-empty list into the heap, keeping the heap size bounded at most by $k$.

Then, while the heap is non-empty, we pop the globally smallest node, attach it to `tail.next`, advance `tail`, and push `node.next` into the heap if it exists. Since each of the $N$ nodes enters and leaves a heap of size at most $k$ exactly once, the entire multi-way merge finishes in $O(N \log k)$ time—the exact same engine used in external merge sort and distributed log aggregation.

## Fresh Dry-Run Example

Suppose we have three sorted lists: `2 -> 6 -> 11`, `1 -> 5 -> 9`, and `4 -> 7`.

Initially we push the three heads `2`, `1`, and `4` into the min-heap, putting `1` at the top.

Round 1 pops `1` onto the output and pushes its successor `5`, leaving `[2, 4, 5]` in the heap. Round 2 pops `2` and pushes `6`, leaving `[4, 5, 6]`. Round 3 pops `4` and pushes `7`, leaving `[5, 6, 7]`.

Continuing pops `5` (push `9`), `6` (push `11`), `7` (done), `9` (done), and `11` (done), emptying the heap and producing `1 -> 2 -> 4 -> 5 -> 6 -> 7 -> 9 -> 11`.

**Complexity**: `O(N log k)` / `O(k)` — With N total nodes across k lists, the heap holds at most k nodes at once; each node performs one O(log k) push and pop for O(N log k) total time and O(k) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How does divide-and-conquer pairwise merging compare with the min-heap approach?**

Pairwise divide-and-conquer merging also runs in O(N log k) time, and its bottom-up iterative variant uses O(1) extra space—making it very concise in languages without a built-in heap. The min-heap shines in streaming scenarios because it emits sorted output immediately without waiting for full lists.

**Q: Why does the Python implementation push a 3-tuple (head.val, idx, head) instead of (head.val, head)?**

When two nodes share the same val, Python breaks ties by comparing the next tuple item. Comparing two ListNode instances raises a TypeError unless __lt__ is defined, so inserting the unique list index idx as a tiebreaker avoids that crash cleanly.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
