# #19 Remove Nth Node From End of List (删除链表的倒数第 N 个结点)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/remove-nth-node-from-end-of-list/](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)

Remove Nth Node From End of List solves the task in one O(L) pass and O(1) space using a dummy head and a fixed n-step gap between fast and slow pointers. When fast reaches the final node, slow sits right before the target node, allowing clean removal even when deleting the head.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(L)` | `O(1)` |

## Original Summary

Given the head of a singly linked list and a positive integer n, remove the nth node counting backward from the end of the list and return the updated head—ideally in a single pass.

To remove any node from a singly linked list, you need a pointer to its predecessor so you can bypass it with `prev.next = prev.next.next`. A simple two-pass approach counts the total length $L$ first and then walks $L - n$ steps on the second pass.

We can turn that into a single clean pass by keeping a fixed ruler of length $n$ between two pointers. Start both `fast` and `slow` together, advance `fast` alone by $n$ steps, and then move both pointers in lockstep until `fast` reaches the very last node (`fast.next === null`). Because `slow` trails `fast` by exactly $n$ steps, `slow` lands directly on the predecessor of the nth node from the end.

The classic edge case is removing the head node itself (for example, deleting the 3rd node from the end of a 3-node list), because the head normally has no predecessor.

Placing a sentinel `dummy` node right before `head` and starting both `fast` and `slow` at `dummy` solves this cleanly. Even when deleting the head, `fast` stops on the last node while `slow` remains on `dummy`, so `slow.next = slow.next.next` removes the head identically to every other node and `dummy.next` always returns the right result.

## Fresh Dry-Run Example

Suppose the list is `10 -> 20 -> 30 -> 40 -> 50` and we want to remove the 2nd node from the end (`40`).

We attach `dummy -> 10 -> 20 -> 30 -> 40 -> 50` and place both `fast` and `slow` on `dummy`.

First, `fast` advances 2 steps alone: `dummy -> 10 -> 20`, establishing our exact 2-step gap.

Next, both pointers move together while `fast.next !== null`. Round 1 moves `fast = 30, slow = 10`; round 2 moves `fast = 40, slow = 20`; round 3 moves `fast = 50, slow = 30`.

Since `fast.next` is now `null`, the loop ends with `slow` at `30` and `slow.next` pointing right at `40`. Rewiring `slow.next = slow.next.next` links `30 -> 50`, and `dummy.next` returns `10 -> 20 -> 30 -> 50`.

**Complexity**: `O(L)` / `O(1)` — The fast pointer traverses the list of length L exactly once for O(L) time, using only constant auxiliary space.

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


def remove_nth_from_end(
    head: Optional[ListNode], n: int
) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    fast = dummy
    slow = dummy

    for _ in range(n):
        assert fast.next is not None
        fast = fast.next

    while fast.next is not None:
        assert slow.next is not None
        fast = fast.next
        slow = slow.next

    assert slow.next is not None
    slow.next = slow.next.next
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

function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;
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

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode = dummy;
  let slow: ListNode = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next!;
  }

  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next!;
  }

  slow.next = slow.next!.next;
  return dummy.next;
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

    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy;
        ListNode slow = dummy;

        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }

        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }

        slow.next = slow.next.next;
        return dummy.next;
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
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;

        for (int i = 0; i < n; ++i) {
            fast = fast->next;
        }

        while (fast->next != nullptr) {
            fast = fast->next;
            slow = slow->next;
        }

        ListNode* toDelete = slow->next;
        slow->next = toDelete->next;
        return dummy.next;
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

func removeNthFromEnd(head *ListNode, n int) *ListNode {
	dummy := &ListNode{Next: head}
	fast, slow := dummy, dummy

	for i := 0; i < n; i++ {
		fast = fast.Next
	}

	for fast.Next != nil {
		fast = fast.Next
		slow = slow.Next
	}

	slow.Next = slow.Next.Next
	return dummy.Next
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: I always mix up whether fast should advance n steps or n + 1 steps first. How can I keep it straight?**

Pair the initial offset with the loop's stopping condition. If you stop when fast sits on the last real node (while fast.next !== null), advance fast by n steps. If you walk fast all the way to null (while fast !== null), advance fast by n + 1 steps. Either pairing lands slow squarely on the predecessor.

**Q: How should we guard the code if n is not guaranteed to be within the list length?**

Inside the initial n-step loop, check whether fast.next is null before advancing. If fast runs out of nodes early, the list has fewer than n elements, so you can return head unchanged or raise an error instead of crashing.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
