# #234 Palindrome Linked List (回文链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/palindrome-linked-list/](https://leetcode.com/problems/palindrome-linked-list/)

Palindrome Linked List runs in O(n) time and O(1) extra space by finding the midpoint with fast and slow pointers, reversing the second half in place, comparing both halves node by node, and restoring the original list links before returning.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## Original Summary

Given the head of a singly linked list, determine whether its sequence of node values reads the same forward and backward—ideally without copying the nodes into an extra array.

Checking whether an array is a palindrome is trivial with two pointers closing in from both ends. A singly linked list makes that awkward because nodes only point forward. Copying every value into an array solves it in $O(n)$ space, yet the classic interview challenge is doing it in $O(1)$ extra space.

To walk backward from the end without extra arrays, we combine two core linked-list moves: finding the midpoint with fast and slow pointers, and reversing a sublist in place. Starting both `slow` and `fast` at `head`, we loop while `fast.next` and `fast.next.next` exist. When the loop stops, `slow` lands squarely on the last node of the first half for both even and odd lengths.

Next, we reverse the second half starting at `slow.next` and compare it node by node against the first half starting at `head`. Because the second half has the same length as the first half (or one fewer node when the total length is odd, skipping the lone center element), we only need to compare until the reversed second half reaches `null`.

One thoughtful engineering touch that interviewers love is restoring the second half back to its original order before returning the boolean result. Calling the reverse helper one more time and reattaching it to `slow.next` keeps total time strictly $O(n)$ while leaving the caller's data structure completely intact.

## Fresh Dry-Run Example

Let us trace the odd-length list `3 -> 8 -> 5 -> 8 -> 3`.

Both `slow` and `fast` begin at the first `3`. Step 1 moves `slow` to `8` and `fast` to `5`. Step 2 moves `slow` to the center `5` and `fast` to the tail `3`. Because `fast.next` is now `null`, the midpoint loop stops.

We reverse `slow.next` (`8 -> 3`) into `3 -> 8`. Now `p1` starts at the original head `3` and `p2` starts at the reversed half `3`. Round 1 matches `3 == 3`, round 2 matches `8 == 8`, and then `p2` reaches `null`, confirming a palindrome.

Before returning `true`, we reverse `3 -> 8` back into `8 -> 3` and reconnect `slow.next`, restoring `3 -> 8 -> 5 -> 8 -> 3` cleanly.

**Complexity**: `O(n)` / `O(1)` — Finding the midpoint, reversing the second half, comparing values, and restoring the list each take linear passes for O(n) total time and O(1) extra space.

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


def _reverse_sublist(head: Optional[ListNode]) -> Optional[ListNode]:
    prev: Optional[ListNode] = None
    curr = head
    while curr is not None:
        next_temp = curr.next
        curr.next = prev
        prev = curr
        curr = next_temp
    return prev


def is_palindrome(head: Optional[ListNode]) -> bool:
    if head is None or head.next is None:
        return True

    slow = head
    fast = head
    while fast.next is not None and fast.next.next is not None:
        assert slow.next is not None
        slow = slow.next
        fast = fast.next.next

    second_half_head = _reverse_sublist(slow.next)
    p1: Optional[ListNode] = head
    p2: Optional[ListNode] = second_half_head
    matched = True
    while p2 is not None:
        assert p1 is not None
        if p1.val != p2.val:
            matched = False
            break
        p1 = p1.next
        p2 = p2.next

    slow.next = _reverse_sublist(second_half_head)
    return matched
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

function reverseSublist(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}

function isPalindrome(head) {
  if (head === null || head.next === null) {
    return true;
  }
  let slow = head;
  let fast = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  const secondHalfHead = reverseSublist(slow.next);
  let p1 = head;
  let p2 = secondHalfHead;
  let matched = true;
  while (p2 !== null) {
    if (p1.val !== p2.val) {
      matched = false;
      break;
    }
    p1 = p1.next;
    p2 = p2.next;
  }

  slow.next = reverseSublist(secondHalfHead);
  return matched;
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

function reverseSublist(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr: ListNode | null = head;
  while (curr !== null) {
    const nextTemp: ListNode | null = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}

function isPalindrome(head: ListNode | null): boolean {
  if (head === null || head.next === null) {
    return true;
  }
  let slow: ListNode = head;
  let fast: ListNode = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  const secondHalfHead = reverseSublist(slow.next);
  let p1: ListNode | null = head;
  let p2: ListNode | null = secondHalfHead;
  let matched = true;
  while (p2 !== null) {
    if (p1!.val !== p2.val) {
      matched = false;
      break;
    }
    p1 = p1!.next;
    p2 = p2.next;
  }

  slow.next = reverseSublist(secondHalfHead);
  return matched;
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

    private ListNode reverseSublist(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }

    public boolean isPalindrome(ListNode head) {
        if (head == null || head.next == null) {
            return true;
        }
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        ListNode secondHalfHead = reverseSublist(slow.next);
        ListNode p1 = head;
        ListNode p2 = secondHalfHead;
        boolean matched = true;
        while (p2 != null) {
            if (p1.val != p2.val) {
                matched = false;
                break;
            }
            p1 = p1.next;
            p2 = p2.next;
        }

        slow.next = reverseSublist(secondHalfHead);
        return matched;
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
    ListNode* reverseSublist(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }

public:
    bool isPalindrome(ListNode* head) {
        if (head == nullptr || head->next == nullptr) {
            return true;
        }
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast->next != nullptr && fast->next->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        ListNode* secondHalfHead = reverseSublist(slow->next);
        ListNode* p1 = head;
        ListNode* p2 = secondHalfHead;
        bool matched = true;
        while (p2 != nullptr) {
            if (p1->val != p2->val) {
                matched = false;
                break;
            }
            p1 = p1->next;
            p2 = p2->next;
        }

        slow->next = reverseSublist(secondHalfHead);
        return matched;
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

func reverseSublist(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		nextTemp := curr.Next
		curr.Next = prev
		prev = curr
		curr = nextTemp
	}
	return prev
}

func isPalindrome(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return true
	}
	slow, fast := head, head
	for fast.Next != nil && fast.Next.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	secondHalfHead := reverseSublist(slow.Next)
	p1, p2 := head, secondHalfHead
	matched := true
	for p2 != nil {
		if p1.Val != p2.Val {
			matched = false
			break
		}
		p1 = p1.Next
		p2 = p2.Next
	}

	slow.Next = reverseSublist(secondHalfHead)
	return matched
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does the midpoint loop check fast.next && fast.next.next instead of fast && fast.next?**

On an even-length list such as 4 nodes, checking fast.next && fast.next.next stops slow on node 2 (the end of the first half), so slow.next points cleanly to node 3. Using fast && fast.next advances slow to node 3, losing the pointer needed to reattach and restore the list.

**Q: Is reversing the second half in place safe in a multithreaded environment?**

Not without synchronization. Even though the links are restored before returning, another thread reading the list mid-execution would observe mutated pointers. In concurrent read-only workloads, either hold a lock or copy values into an auxiliary array.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
