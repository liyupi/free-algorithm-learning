# #206 Reverse Linked List (反转链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/reverse-linked-list/](https://leetcode.com/problems/reverse-linked-list/)

Reverse Linked List is the foundational linked-list building block, solved iteratively in O(n) time and O(1) space using three pointers: prev, curr, and next. Saving curr.next before rewiring curr.next to prev prevents losing the remaining list while advancing step by step.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

![#206 Reverse Linked List Whiteboard](../../../assets/whiteboard/prob-reverse-list-en.jpg)

## Original Summary

Given the head of a singly linked list, reverse all of its node links in place so that the original tail becomes the new head, and return that new head.

Reversing a singly linked list is the single most important linked-list primitive in coding interviews—problems like Palindrome Linked List and Reverse Nodes in k-Group rely directly on it. Copying values into an array and rebuilding the list works, yet it wastes $O(n)$ memory and misses the point of pointer manipulation.

To reverse the links in place, picture walking down a single-file line of people and asking each person to turn around and point to the person behind them. We maintain two pointers: `prev` represents the new head of the already-reversed prefix (starting at `null`), and `curr` points to the node we are about to flip.

The one trap every beginner hits happens right when we rewire `curr.next`. If we point `curr.next` to `prev` directly, we sever the only link to the rest of the list and lose all remaining nodes. That is why every loop iteration follows an exact four-step rhythm: save `nextTemp = curr.next`, reverse the link with `curr.next = prev`, advance `prev = curr`, and move `curr = nextTemp`.

Once `curr` reaches `null`, every arrow has been flipped and `prev` sits squarely on the original tail, which is our new head. Empty lists and single-node lists work out of the box with zero extra boundary branches.

## Fresh Dry-Run Example

Let us trace `10 -> 20 -> 30 -> 40 -> null` step by step.

Initially `prev = null` and `curr = 10`. In round 1, we save `nextTemp = 20`, set `10.next = null`, and advance to `prev = 10`, `curr = 20`.

In round 2, we save `nextTemp = 30`, set `20.next = 10`, and advance to `prev = 20`, `curr = 30`. The reversed prefix is now `20 -> 10 -> null`.

In round 3, we save `nextTemp = 40`, set `30.next = 20`, and advance to `prev = 30`, `curr = 40`. In round 4, we save `nextTemp = null`, set `40.next = 30`, and advance to `prev = 40`, `curr = null`. The loop stops and returns `prev`, giving `40 -> 30 -> 20 -> 10 -> null`.

**Complexity**: `O(n)` / `O(1)` — Each node is visited and rewired once in O(n) time, using only three pointer variables for O(1) auxiliary space.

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


def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev: Optional[ListNode] = None
    curr = head
    while curr is not None:
        next_temp = curr.next
        curr.next = prev
        prev = curr
        curr = next_temp
    return prev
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

function reverseList(head) {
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

function reverseList(head: ListNode | null): ListNode | null {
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

    public ListNode reverseList(ListNode head) {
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
    ListNode* reverseList(ListNode* head) {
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

func reverseList(head *ListNode) *ListNode {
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
```

</details>

## Interview Follow-Ups & FAQ

**Q: Should I write the iterative or recursive version in an interview?**

Start with the iterative version because it uses strict O(1) space and cannot overflow the call stack on very long lists. If asked for recursion as a follow-up, reverse head.next recursively and then rewire head.next.next = head and head.next = null, noting its O(n) stack space.

**Q: In the recursive version, why is setting head.next = null mandatory?**

After setting head.next.next = head, the original first two nodes point to each other in a 2-node cycle. Without setting head.next = null, any traversal of the reversed list will loop forever at the tail.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
