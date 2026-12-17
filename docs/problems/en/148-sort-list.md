# #148 Sort List (排序链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/sort-list/](https://leetcode.com/problems/sort-list/)

Sort List is ideally solved with Merge Sort, which fits linked lists naturally without requiring random access. Using fast and slow pointers to split the list at its midpoint, recursively sorting both halves, and merging them runs in guaranteed O(n log n) time with O(log n) recursion stack space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n log n)` | `O(log n)` |

## Original Summary

Given the head of an unsorted singly linked list, sort all of its nodes in ascending order and return the new head in O(n log n) time.

While quicksort and heapsort shine on arrays, both struggle on singly linked lists: heapsort depends on random index access, and quicksort risks $O(n^2)$ worst-case behavior. Merge sort, by contrast, is practically tailor-made for linked lists—its usual $O(n)$ auxiliary-array downside disappears because merging two sorted lists simply rewires `next` pointers in place.

Top-down merge sort combines two familiar building blocks: splitting the list at its midpoint and merging two sorted lists. If a sublist has zero or one node, it is already sorted and serves as our base case.

There is one classic infinite-recursion trap when splitting a 2-node list like `4 -> 2`. If both `slow` and `fast` start at `head` and loop while `fast && fast.next`, `slow` moves to the second node `2`, leaving the left half with both nodes again and recursing forever.

Starting `slow = head` and `fast = head.next` fixes this cleanly. On a 2-node list, `fast.next` is already `null`, so `slow` stays on the first node. We save `mid = slow.next`, sever the two halves by setting `slow.next = null`, recursively sort both halves, and merge the sorted results back together.

## Fresh Dry-Run Example

Let us trace `7 -> 3 -> 9 -> 1 -> 5`.

At the top level, `slow = 7` and `fast = 3` advance until `slow` stops at `9`, splitting the list into left `7 -> 3 -> 9` and right `1 -> 5`.

The left half splits into `7 -> 3` and `9`. Sorting `7 -> 3` splits into `7` and `3` and merges into `3 -> 7`; merging that with `9` gives `3 -> 7 -> 9`.

The right half `1 -> 5` splits into `1` and `5` and merges into `1 -> 5`.

Finally, merging `3 -> 7 -> 9` with `1 -> 5` produces the fully sorted list `1 -> 3 -> 5 -> 7 -> 9`.

**Complexity**: `O(n log n)` / `O(log n)` — Splitting evenly produces O(log n) recursion levels with O(n) total merging work per level, giving O(n log n) time and O(log n) call-stack space.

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


def _merge_two(
    l1: Optional[ListNode], l2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy
    while l1 is not None and l2 is not None:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 is not None else l2
    return dummy.next


def sort_list(head: Optional[ListNode]) -> Optional[ListNode]:
    if head is None or head.next is None:
        return head

    slow = head
    fast: Optional[ListNode] = head.next
    while fast is not None and fast.next is not None:
        assert slow.next is not None
        slow = slow.next
        fast = fast.next.next

    mid = slow.next
    slow.next = None

    left = sort_list(head)
    right = sort_list(mid)
    return _merge_two(left, right)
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

function mergeTwo(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 !== null ? l1 : l2;
  return dummy.next;
}

function sortList(head) {
  if (head === null || head.next === null) {
    return head;
  }

  let slow = head;
  let fast = head.next;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  const mid = slow.next;
  slow.next = null;

  const left = sortList(head);
  const right = sortList(mid);
  return mergeTwo(left, right);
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

function mergeTwo(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 !== null ? l1 : l2;
  return dummy.next;
}

function sortList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) {
    return head;
  }

  let slow: ListNode = head;
  let fast: ListNode | null = head.next;
  while (fast !== null && fast.next !== null) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  const mid = slow.next;
  slow.next = null;

  const left = sortList(head);
  const right = sortList(mid);
  return mergeTwo(left, right);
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

    private ListNode mergeTwo(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                tail.next = l1;
                l1 = l1.next;
            } else {
                tail.next = l2;
                l2 = l2.next;
            }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }

    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) {
            return head;
        }

        ListNode slow = head;
        ListNode fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        ListNode mid = slow.next;
        slow.next = null;

        ListNode left = sortList(head);
        ListNode right = sortList(mid);
        return mergeTwo(left, right);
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
    ListNode* mergeTwo(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        while (l1 != nullptr && l2 != nullptr) {
            if (l1->val <= l2->val) {
                tail->next = l1;
                l1 = l1->next;
            } else {
                tail->next = l2;
                l2 = l2->next;
            }
            tail = tail->next;
        }
        tail->next = (l1 != nullptr) ? l1 : l2;
        return dummy.next;
    }

public:
    ListNode* sortList(ListNode* head) {
        if (head == nullptr || head->next == nullptr) {
            return head;
        }

        ListNode* slow = head;
        ListNode* fast = head->next;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        ListNode* mid = slow->next;
        slow->next = nullptr;

        ListNode* left = sortList(head);
        ListNode* right = sortList(mid);
        return mergeTwo(left, right);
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

func mergeTwo(l1, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	for l1 != nil && l2 != nil {
		if l1.Val <= l2.Val {
			tail.Next = l1
			l1 = l1.Next
		} else {
			tail.Next = l2
			l2 = l2.Next
		}
		tail = tail.Next
	}
	if l1 != nil {
		tail.Next = l1
	} else {
		tail.Next = l2
	}
	return dummy.Next
}

func sortList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}

	slow, fast := head, head.Next
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	mid := slow.Next
	slow.Next = nil

	left := sortList(head)
	right := sortList(mid)
	return mergeTwo(left, right)
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we satisfy the follow-up requirement of strict O(1) extra space?**

Switch from top-down recursion to bottom-up iterative merge sort. Measure total length n first, then iterate with sub-list sizes subLen = 1, 2, 4, 8..., detaching and merging adjacent pairs of length subLen and reattaching them onto a dummy list. Eliminating recursion drops auxiliary space to strict O(1).

**Q: Is linked-list merge sort stable?**

Yes, as long as the merge step compares with <= so ties favor nodes from the left sublist, equal elements retain their original relative order.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
