# #25 Reverse Nodes in k-Group (K 个一组翻转链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/reverse-nodes-in-k-group/](https://leetcode.com/problems/reverse-nodes-in-k-group/)

Reverse Nodes in k-Group partitions the list iteratively using a dummy head and a groupPrev pointer. Each round probes k nodes ahead to verify a full group exists, reverses that exact segment while linking its new tail directly to the next group, reconnects groupPrev to the new group head, and advances groupPrev in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | linked-list | `O(n)` | `O(1)` |

## Original Summary

Given a singly linked list and a positive integer k, reverse the nodes of the list k at a time in place. Any remaining nodes at the end that total fewer than k should keep their original order.

Reverse Nodes in k-Group is the quintessential interview test of pointer discipline. It feels intimidating only when you try to manipulate every link at once; breaking each iteration into three clean stages—probe, reverse, and stitch—makes the code remarkably calm and bug-free.

As usual, we place a `dummy` head before `head` and maintain `groupPrev` immediately ahead of the next group to process. Because any leftover tail shorter than $k$ must remain untouched, we first walk a probe pointer `groupEnd` forward $k$ steps from `groupPrev`. If `groupEnd` hits `null` early, fewer than $k$ nodes remain and we break immediately.

Once a full group is confirmed, we anchor all four boundaries: `groupPrev` before the group, `groupStart = groupPrev.next` as the first node of the group, `groupEnd` as the last node, and `nextGroupHead = groupEnd.next` as the node immediately following the group.

Here is the trick that eliminates messy tail rewiring: instead of initializing `prev = null` during the reversal, initialize `prev = nextGroupHead` and run the standard reverse loop while `curr !== nextGroupHead`. On the very first step, `groupStart.next` automatically links straight to `nextGroupHead`, sealing the back boundary for free.

When the loop finishes, `groupEnd` has become the new head of this segment and `groupStart` has become its new tail. We stitch the front boundary by setting `groupPrev.next = groupEnd`, then slide `groupPrev` forward to `groupStart` so it sits directly in front of the next group.

## Fresh Dry-Run Example

Let us trace `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70` with `k = 3`, starting from `groupPrev = dummy`.

In round 1, probing 3 steps lands `groupEnd = 30`, with `groupStart = 10` and `nextGroupHead = 40`. Reversing `10 -> 20 -> 30` with `prev = 40` produces `30 -> 20 -> 10 -> 40`. Stitching `dummy.next = 30` and moving `groupPrev = 10` completes group 1.

In round 2, probing 3 steps from `10` lands `groupEnd = 60`, with `groupStart = 40` and `nextGroupHead = 70`. Reversing produces `60 -> 50 -> 40 -> 70`. Stitching `10.next = 60` and moving `groupPrev = 40` completes group 2.

In round 3, probing from `40` reaches `70` on step 1 and `null` on step 2, so the loop exits leaving `70` untouched. Returning `dummy.next` gives `30 -> 20 -> 10 -> 60 -> 50 -> 40 -> 70`.

**Complexity**: `O(n)` / `O(1)` — Each node is touched at most twice—once during probing and once during reversal—yielding O(n) time and O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class ListNode:
    def __init__(self, val: int = 0, next: Optional[ListNode] = None) -> None:
        self.val = val
        self.next = next


def reverse_k_group(head: Optional[ListNode], k: int) -> Optional[ListNode]:
    if head is None or k <= 1:
        return head

    dummy = ListNode(0, head)
    group_prev = dummy

    while True:
        group_end: Optional[ListNode] = group_prev
        for _ in range(k):
            group_end = group_end.next
            if group_end is None:
                return dummy.next

        assert group_prev.next is not None
        group_start = group_prev.next
        next_group_head = group_end.next

        prev: Optional[ListNode] = next_group_head
        curr: Optional[ListNode] = group_start
        while curr is not next_group_head:
            assert curr is not None
            next_temp = curr.next
            curr.next = prev
            prev = curr
            curr = next_temp

        group_prev.next = group_end
        group_prev = group_start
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

function reverseKGroup(head, k) {
  if (head === null || k <= 1) {
    return head;
  }
  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    let groupEnd = groupPrev;
    for (let i = 0; i < k; i++) {
      groupEnd = groupEnd.next;
      if (groupEnd === null) {
        return dummy.next;
      }
    }

    const groupStart = groupPrev.next;
    const nextGroupHead = groupEnd.next;

    let prev = nextGroupHead;
    let curr = groupStart;
    while (curr !== nextGroupHead) {
      const nextTemp = curr.next;
      curr.next = prev;
      prev = curr;
      curr = nextTemp;
    }

    groupPrev.next = groupEnd;
    groupPrev = groupStart;
  }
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

function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1) {
    return head;
  }
  const dummy = new ListNode(0, head);
  let groupPrev: ListNode = dummy;

  while (true) {
    let groupEnd: ListNode | null = groupPrev;
    for (let i = 0; i < k; i++) {
      groupEnd = groupEnd.next;
      if (groupEnd === null) {
        return dummy.next;
      }
    }

    const groupStart = groupPrev.next!;
    const nextGroupHead = groupEnd.next;

    let prev: ListNode | null = nextGroupHead;
    let curr: ListNode | null = groupStart;
    while (curr !== nextGroupHead) {
      const nextTemp: ListNode | null = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = nextTemp;
    }

    groupPrev.next = groupEnd;
    groupPrev = groupStart;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) {
            this.val = val;
        }
        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    public ListNode reverseKGroup(ListNode head, int k) {
        if (head == null || k <= 1) {
            return head;
        }
        ListNode dummy = new ListNode(0, head);
        ListNode groupPrev = dummy;

        while (true) {
            ListNode groupEnd = groupPrev;
            for (int i = 0; i < k; i++) {
                groupEnd = groupEnd.next;
                if (groupEnd == null) {
                    return dummy.next;
                }
            }

            ListNode groupStart = groupPrev.next;
            ListNode nextGroupHead = groupEnd.next;

            ListNode prev = nextGroupHead;
            ListNode curr = groupStart;
            while (curr != nextGroupHead) {
                ListNode nextTemp = curr.next;
                curr.next = prev;
                prev = curr;
                curr = nextTemp;
            }

            groupPrev.next = groupEnd;
            groupPrev = groupStart;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* nxt) : val(x), next(nxt) {}
};

class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        if (head == nullptr || k <= 1) {
            return head;
        }
        ListNode dummy(0, head);
        ListNode* groupPrev = &dummy;

        while (true) {
            ListNode* groupEnd = groupPrev;
            for (int i = 0; i < k; ++i) {
                groupEnd = groupEnd->next;
                if (groupEnd == nullptr) {
                    return dummy.next;
                }
            }

            ListNode* groupStart = groupPrev->next;
            ListNode* nextGroupHead = groupEnd->next;

            ListNode* prev = nextGroupHead;
            ListNode* curr = groupStart;
            while (curr != nextGroupHead) {
                ListNode* nextTemp = curr->next;
                curr->next = prev;
                prev = curr;
                curr = nextTemp;
            }

            groupPrev->next = groupEnd;
            groupPrev = groupStart;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type ListNode struct {
	Val  int
	Next *ListNode
}

func reverseKGroup(head *ListNode, k int) *ListNode {
	if head == nil || k <= 1 {
		return head
	}
	dummy := &ListNode{Next: head}
	groupPrev := dummy

	for {
		groupEnd := groupPrev
		for i := 0; i < k; i++ {
			groupEnd = groupEnd.Next
			if groupEnd == nil {
				return dummy.Next
			}
		}

		groupStart := groupPrev.Next
		nextGroupHead := groupEnd.Next

		prev := nextGroupHead
		curr := groupStart
		for curr != nextGroupHead {
			nextTemp := curr.Next
			curr.Next = prev
			prev = curr
			curr = nextTemp
		}

		groupPrev.Next = groupEnd
		groupPrev = groupStart
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What if the interviewer changes the problem so groups are counted from the tail, leaving any leftover prefix at the head untouched?**

A clean trick is to reverse the entire list once, run standard reverseKGroup from the front, and reverse the entire list back again. All three passes are linear and preserve O(n) time and O(1) space without tricky length-offset arithmetic.

**Q: How would the code change if a final group with fewer than k nodes should also be reversed?**

During the k-step probe, stop on the last non-null node instead of returning early whenever groupEnd.next is null (as long as groupPrev.next is non-null). The exact same reversal loop will then reverse that shorter tail segment as well.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
