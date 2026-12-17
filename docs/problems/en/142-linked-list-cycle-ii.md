# #142 Linked List Cycle II (环形链表 II)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/linked-list-cycle-ii/](https://leetcode.com/problems/linked-list-cycle-ii/)

Linked List Cycle II extends Floyd's algorithm with a second phase: once fast and slow meet inside the cycle, reset one pointer to head and advance both pointers one step at a time. The distance identity guarantees they collide directly at the cycle entry in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## Original Summary

Given the head of a singly linked list that may contain a cycle, locate and return the exact node where the cycle begins, or return null if no cycle exists.

Whereas Linked List Cycle only asks whether a loop exists, this follow-up asks for the exact node where the loop begins. Storing visited nodes in a hash set finds that entry immediately on the first duplicate, yet consumes $O(n)$ memory.

To reach $O(1)$ extra space, we extend Floyd's fast and slow pointers using a crisp distance equation. First, we run the standard race where `slow` moves 1 step and `fast` moves 2 steps. If `fast` hits `null`, there is no cycle and we return `null`. Otherwise, they collide at some meeting point inside the loop.

Now label three path lengths: let $a$ be the distance from `head` to the cycle entry, $b$ be the distance from the entry to the meeting point, and $c$ be the remaining arc from the meeting point back to the entry (so the loop length is $b + c$). At first collision, `slow` has traveled $a + b$ steps while `fast` has traveled $a + k(b + c) + b$ steps for some positive integer $k$.

Since `fast` covers twice the distance of `slow`, we have $2(a + b) = a + k(b + c) + b$. Subtracting $a + b$ from both sides yields the remarkable identity $a = (k - 1)(b + c) + c$.

That equation tells us exactly what to do in phase two. Walking $a$ steps from `head` reaches the cycle entry, and walking $c$ steps plus $k - 1$ full laps from the meeting point reaches that very same entry. So we start a new pointer `finder` at `head`, keep `slow` at the meeting point, and advance both by 1 step at a time until they meet at the cycle's entrance.

## Fresh Dry-Run Example

Consider `2 -> 4 -> 6 -> 8 -> 10` where node `10` links back to node `6`. Here the prefix length is $a = 2$ and the cycle `6 -> 8 -> 10` has length 3.

In phase one, both pointers start at `2`. Step 1 moves `slow = 4` and `fast = 6`. Step 2 moves `slow = 6` and `fast = 10`. Step 3 moves `slow = 8` and `fast = 8`, producing our first collision at `8`.

In phase two, we set `finder = 2` while `slow` remains at `8`. One step later, `finder = 4` and `slow = 10`. One more step moves `finder = 6` and `slow = 6`. They collide squarely on node `6`, which is the cycle entrance.

**Complexity**: `O(n)` / `O(1)` — Phase one collides within one loop lap and phase two walks at most the prefix length a, giving O(n) total time and O(1) extra space.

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


def detect_cycle(head: Optional[ListNode]) -> Optional[ListNode]:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        assert slow is not None
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            finder = head
            while finder is not slow:
                assert finder is not None and slow is not None
                finder = finder.next
                slow = slow.next
            return finder
    return None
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

function detectCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let finder = head;
      while (finder !== slow) {
        finder = finder.next;
        slow = slow.next;
      }
      return finder;
    }
  }
  return null;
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

function detectCycle(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      let finder: ListNode | null = head;
      while (finder !== slow) {
        finder = finder!.next;
        slow = slow!.next;
      }
      return finder;
    }
  }
  return null;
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

    public ListNode detectCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                ListNode finder = head;
                while (finder != slow) {
                    finder = finder.next;
                    slow = slow.next;
                }
                return finder;
            }
        }
        return null;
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
    ListNode* detectCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                ListNode* finder = head;
                while (finder != slow) {
                    finder = finder->next;
                    slow = slow->next;
                }
                return finder;
            }
        }
        return nullptr;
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

func detectCycle(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			finder := head
			for finder != slow {
				finder = finder.Next
				slow = slow.Next
			}
			return finder
		}
	}
	return nil
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why is slow guaranteed to be caught by fast before completing its very first lap around the cycle?**

The moment slow enters the cycle, fast is already inside it at some distance strictly less than the loop length L behind slow. Closing that gap by 1 node per iteration takes at most L - 1 rounds, so slow cannot even finish one full lap before collision.

**Q: Does phase two still work when the entire list is a cycle starting right at head?**

Yes. When head itself is the entry, prefix distance a is 0, so fast and slow first collide right back at head. Phase two initializes finder = head, sees finder === slow immediately, and returns head.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
