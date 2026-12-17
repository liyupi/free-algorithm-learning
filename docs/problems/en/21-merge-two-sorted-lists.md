# #21 Merge Two Sorted Lists (合并两个有序链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/merge-two-sorted-lists/](https://leetcode.com/problems/merge-two-sorted-lists/)

Merge Two Sorted Lists is solved iteratively in O(m + n) time and O(1) space using a dummy head and a tail pointer. Each iteration attaches whichever front node is smaller, and once either list empties, the remaining list is linked in one constant-time step.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## Original Summary

Given the heads of two singly linked lists that are each sorted in non-decreasing order, splice their nodes together into a single sorted linked list and return its head.

Merging two sorted linked lists is both the backbone of merge sort and the best introduction to the dummy-head technique. Without a dummy head, you have to write special startup branches to handle empty inputs and decide which list provides the very first node.

Creating a sentinel `dummy` node wipes out every special case. We initialize a `tail` pointer at `dummy` so it always marks the end of our merged result. While both `list1` and `list2` still have nodes, we compare their current values, link the smaller node onto `tail.next`, advance the list we picked from, and move `tail` forward to that newly attached node.

Like zipping a jacket, this loop runs until one list hits `null`. Whatever remains in the other list is already sorted and guaranteed to be at least as large as every node we have attached so far, so we splice the entire leftover tail in a single pointer assignment without looping over it.

Returning `dummy.next` discards the sentinel and hands back the merged head. Because we rewire the original nodes directly in place, the algorithm needs only $O(1)$ auxiliary space.

## Fresh Dry-Run Example

Suppose `list1` is `2 -> 5 -> 9` and `list2` is `1 -> 6 -> 8 -> 12`.

Starting with `tail = dummy`, round 1 compares `2` vs `1` and attaches `1`, advancing `list2` to `6`. Round 2 compares `2` vs `6` and attaches `2`, advancing `list1` to `5`.

Round 3 picks `5`, round 4 picks `6`, round 5 picks `8`, and round 6 picks `9`, exhausting `list1` to `null` and exiting the loop.

Finally we attach the leftover `list2` (`12`) directly onto node `9`, yielding `1 -> 2 -> 5 -> 6 -> 8 -> 9 -> 12` from `dummy.next`.

**Complexity**: `O(m + n)` / `O(1)` — Each iteration permanently places one node into the merged list for O(m + n) total work, using only constant pointer overhead.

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


def merge_two_lists(
    list1: Optional[ListNode], list2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy

    while list1 is not None and list2 is not None:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next

    tail.next = list1 if list1 is not None else list2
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

function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  tail.next = list1 !== null ? list1 : list2;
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

function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  tail.next = list1 !== null ? list1 : list2;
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
    }

    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;

        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }

        tail.next = (list1 != null) ? list1 : list2;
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
};

class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;

        while (list1 != nullptr && list2 != nullptr) {
            if (list1->val <= list2->val) {
                tail->next = list1;
                list1 = list1->next;
            } else {
                tail->next = list2;
                list2 = list2->next;
            }
            tail = tail->next;
        }

        tail->next = (list1 != nullptr) ? list1 : list2;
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

func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy

	for list1 != nil && list2 != nil {
		if list1.Val <= list2.Val {
			tail.Next = list1
			list1 = list1.Next
		} else {
			tail.Next = list2
			list2 = list2.Next
		}
		tail = tail.Next
	}

	if list1 != nil {
		tail.Next = list1
	} else {
		tail.Next = list2
	}
	return dummy.Next
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does using <= versus < matter when comparing list1.val and list2.val?**

For plain integers the resulting values look identical, yet using <= preserves stability by keeping elements from list1 ahead of equal elements from list2. That makes the helper directly suitable for stable merge sort.

**Q: Why is the iterative solution generally preferred over the recursive one here?**

Although recursion takes only a few lines, it pushes one stack frame per node, raising space complexity to O(m + n) and risking stack overflow on long lists. Iteration stays strictly O(1) in auxiliary space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
