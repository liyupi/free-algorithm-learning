# #141 Linked List Cycle (环形链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/linked-list-cycle/](https://leetcode.com/problems/linked-list-cycle/)

Linked List Cycle is solved in O(n) time and O(1) space using Floyd's Tortoise and Hare algorithm. A slow pointer advances one step while a fast pointer advances two steps; without a cycle fast reaches null, and with a cycle fast inevitably laps and meets slow.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## Original Summary

Given the head of a singly linked list, determine whether following its next pointers ever leads back to a previously visited node, forming a cycle.

The straightforward way to detect a cycle is to record every visited node reference in a hash set and return true the first time a node repeats. While easy to code, that costs $O(n)$ extra memory.

We can drop the extra memory to $O(1)$ using Floyd's Tortoise and Hare technique. Imagine two runners starting together at `head`: in every round, `slow` steps forward by 1 node while `fast` leaps forward by 2 nodes.

Two clear outcomes cover every possible list. If the list has no cycle, the faster runner reaches the end first—either `fast` becomes `null` or `fast.next` becomes `null`—allowing us to return `false` right away. If a cycle exists, both pointers eventually enter the loop. Inside the loop, `fast` closes the gap behind `slow` by exactly 1 node every iteration.

Because the relative distance decreases by 1 on each move, `fast` can never jump over `slow` without colliding, guaranteeing they meet on the same node in linear time. Guarding the loop with `fast !== null && fast.next !== null` ensures advancing `fast.next.next` never dereferences a null pointer.

## Fresh Dry-Run Example

Suppose the list contains `5 -> 8 -> 12 -> 16`, where the tail `16` links back to `8` to form a 3-node loop.

Both `slow` and `fast` start at `5`. After round 1, `slow` reaches `8` while `fast` jumps to `12`. After round 2, `slow` reaches `12` while `fast` travels `12 -> 16 -> 8`.

In round 3, `slow` steps from `12` to `16`, and `fast` leaps `8 -> 12 -> 16`. Both pointers now land on node `16`, so `slow === fast` triggers and the function immediately returns `true`.

**Complexity**: `O(n)` / `O(1)` — Without a cycle fast reaches the end in n/2 steps; with a cycle fast catches slow within one lap of the loop, keeping time at O(n) and space at O(1).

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


def has_cycle(head: Optional[ListNode]) -> bool:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        assert slow is not None
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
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

function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }
  return false;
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

function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }
  return false;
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
    }

    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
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
};

class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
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

func hasCycle(head *ListNode) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What happens if the fast pointer moves 3 steps per iteration instead of 2?**

With a speed difference of 2, fast can hop right over slow on the first pass and require extra laps, plus you must check an additional null pointer each round. A speed difference of 1 guarantees fast never skips slow and catches it within a single lap.

**Q: Why do we check slow === fast after advancing the pointers rather than at the top of the loop?**

Both pointers start on head, so comparing them before moving would falsely report a cycle on every non-empty list. Advancing first ensures equality only happens when fast genuinely laps slow.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
