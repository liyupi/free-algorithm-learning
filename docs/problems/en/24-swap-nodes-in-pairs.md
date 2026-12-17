# #24 Swap Nodes in Pairs (两两交换链表中的节点)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/swap-nodes-in-pairs/](https://leetcode.com/problems/swap-nodes-in-pairs/)

Swap Nodes in Pairs uses a dummy head and a predecessor pointer prev to rewire pairs iteratively in O(n) time and O(1) space. For each adjacent pair (first, second), we link prev -> second, first -> second.next, and second -> first, then move prev to first for the next pair.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## Original Summary

Given a singly linked list, swap every two adjacent nodes by rewiring their actual node links rather than swapping their stored values, leaving any lone trailing node untouched.

Swapping nodes in pairs is the ideal stepping stone between reversing an entire list and reversing nodes in k-groups. Because we must rewire actual node pointers rather than swapping values, any extra fields attached to real-world nodes move along cleanly.

The classic mistake in local list rewiring is focusing only on the two nodes being swapped while forgetting the node immediately before them. If that predecessor still points to the old first node, the chain breaks. Adding a `dummy` head handles the fact that the list's very first node changes after the first swap, and keeping a `prev` pointer positioned right before each pair keeps the entire chain seamlessly connected.

While both `prev.next` and `prev.next.next` exist, we label `first = prev.next` and `second = first.next`. Then three pointer updates perform the swap without losing any reference: point `prev.next` to `second`, connect `first.next` to `second.next` so the remaining suffix stays attached, and finally link `second.next` back to `first`.

Once those three arrows flip, `first` now sits in the second slot of the swapped pair—making it the exact predecessor for the next pair! Advancing `prev = first` prepares the next iteration, and any single leftover node at the end naturally terminates the loop untouched.

## Fresh Dry-Run Example

Let us trace `11 -> 22 -> 33 -> 44 -> 55` starting with `dummy -> 11 -> 22 -> 33 -> 44 -> 55` and `prev = dummy`.

In round 1, `first = 11` and `second = 22`. Rewiring links `dummy -> 22`, `11 -> 33`, and `22 -> 11`, producing `dummy -> 22 -> 11 -> 33 -> 44 -> 55`. We advance `prev` to `11`.

In round 2, `first = 33` and `second = 44`. Rewiring links `11 -> 44`, `33 -> 55`, and `44 -> 33`, producing `dummy -> 22 -> 11 -> 44 -> 33 -> 55`. We advance `prev` to `33`.

In round 3, `prev.next` is `55` but `prev.next.next` is `null`, so the loop stops and leaves `55` in place. Returning `dummy.next` yields `22 -> 11 -> 44 -> 33 -> 55`.

**Complexity**: `O(n)` / `O(1)` — Each iteration processes two nodes in a single linear pass for O(n) time, using only constant pointer variables for O(1) space.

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


def swap_pairs(head: Optional[ListNode]) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    prev = dummy

    while prev.next is not None and prev.next.next is not None:
        first = prev.next
        second = first.next

        prev.next = second
        first.next = second.next
        second.next = first

        prev = first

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

function swapPairs(head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first = prev.next;
    const second = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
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

function swapPairs(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first: ListNode = prev.next;
    const second: ListNode = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
  }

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

    public ListNode swapPairs(ListNode head) {
        ListNode dummy = new ListNode(0, head);
        ListNode prev = dummy;

        while (prev.next != null && prev.next.next != null) {
            ListNode first = prev.next;
            ListNode second = first.next;

            prev.next = second;
            first.next = second.next;
            second.next = first;

            prev = first;
        }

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
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* prev = &dummy;

        while (prev->next != nullptr && prev->next->next != nullptr) {
            ListNode* first = prev->next;
            ListNode* second = first->next;

            prev->next = second;
            first->next = second->next;
            second->next = first;

            prev = first;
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

type ListNode struct {
	Val  int
	Next *ListNode
}

func swapPairs(head *ListNode) *ListNode {
	dummy := &ListNode{Next: head}
	prev := dummy

	for prev.Next != nil && prev.Next.Next != nil {
		first := prev.Next
		second := first.Next

		prev.Next = second
		first.Next = second.Next
		second.Next = first

		prev = first
	}

	return dummy.Next
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: After swapping a pair, why do we advance prev to first instead of second?**

Swapping flips their order from prev -> first -> second into prev -> second -> first -> rest. Because first now sits immediately before the next pair, moving prev to first positions it as the next predecessor.

**Q: How does the recursive solution compare with the iterative one?**

The recursive version is concise—swap the first two nodes and link the first node to swapPairs(second.next)—yet uses O(n) stack space. The iterative dummy-head version keeps space at O(1) and avoids stack overflow on large lists.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
