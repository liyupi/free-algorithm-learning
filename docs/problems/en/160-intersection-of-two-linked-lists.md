# #160 Intersection of Two Linked Lists (相交链表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/intersection-of-two-linked-lists/](https://leetcode.com/problems/intersection-of-two-linked-lists/)

Intersection of Two Linked Lists is solved in O(m + n) time and O(1) space using two pointers that switch to the opposite head upon reaching null. Both pointers cover the exact same combined distance, guaranteeing they meet at the first shared node or both reach null together.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## Original Summary

Given the heads of two singly linked lists that may merge into a shared tail at some point, find and return the first node where the two lists intersect without modifying either list. Return null if they never share a node.

The most natural first attempt is to store every node reference from list A inside a hash set and then walk down list B looking for the first match. That works in $O(m + n)$ time, yet it consumes $O(m)$ extra memory, and interviewers almost always ask if we can drop the space to $O(1)$.

Think about why two pointers starting at `headA` and `headB` miss each other even when the lists share a tail. Suppose list A has $a$ unique nodes before the merge, list B has $b$ unique nodes, and the shared tail has $c$ nodes. Whenever $a \neq b$, the pointer on the shorter prefix reaches the merge point earlier and walks right past it before the other pointer arrives.

To eliminate that length offset automatically without even counting nodes, we let each pointer finish its own list and then immediately continue from the other list's head. Pointer `pA` travels list A followed by list B, while pointer `pB` travels list B followed by list A.

Checking the distances makes the alignment crystal clear. Before reaching the intersection for the second time, `pA` walks $a + c + b$ steps and `pB` walks $b + c + a$ steps—the exact same total distance—so they collide right at the first shared node. Better yet, if the lists never intersect ($c = 0$), both pointers finish $a + b$ steps and become `null` on the exact same iteration, exiting the loop cleanly without any special-case guards. Always remember to compare node references rather than node values, because two distinct nodes can hold the same integer.

## Fresh Dry-Run Example

Consider list A as `3 -> 7 -> 10 -> 15` and list B as `6 -> 10 -> 15`, where both lists share the exact same node objects starting at `10`.

Initially `pA` sits at `3` and `pB` sits at `6`. After step 1, `pA = 7` and `pB = 10`. After step 2, `pA = 10` and `pB = 15`. After step 3, `pA = 15` and `pB = null`.

On step 4, `pA` reaches `null` while `pB` redirects to `headA` at `3`. On step 5, `pA` redirects to `headB` at `6` while `pB` advances to `7`.

On step 6, `pA` steps from `6` to `10` and `pB` steps from `7` to `10`. Both pointers now reference the identical node `10`, so the loop terminates and returns it.

**Complexity**: `O(m + n)` / `O(1)` — Each pointer traverses at most both lists once for O(m + n) total steps while keeping only two pointer variables in O(1) space.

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


def get_intersection_node(
    head_a: Optional[ListNode], head_b: Optional[ListNode]
) -> Optional[ListNode]:
    pa, pb = head_a, head_b
    while pa is not pb:
        pa = head_b if pa is None else pa.next
        pb = head_a if pb is None else pb.next
    return pa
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

function getIntersectionNode(headA, headB) {
  let pA = headA;
  let pB = headB;
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }
  return pA;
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

function getIntersectionNode(
  headA: ListNode | null,
  headB: ListNode | null
): ListNode | null {
  let pA: ListNode | null = headA;
  let pB: ListNode | null = headB;
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }
  return pA;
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

    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode pA = headA;
        ListNode pB = headB;
        while (pA != pB) {
            pA = (pA == null) ? headB : pA.next;
            pB = (pB == null) ? headA : pB.next;
        }
        return pA;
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
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        ListNode* pA = headA;
        ListNode* pB = headB;
        while (pA != pB) {
            pA = (pA == nullptr) ? headB : pA->next;
            pB = (pB == nullptr) ? headA : pB->next;
        }
        return pA;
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

func getIntersectionNode(headA, headB *ListNode) *ListNode {
	pA, pB := headA, headB
	for pA != pB {
		if pA == nil {
			pA = headB
		} else {
			pA = pA.Next
		}
		if pB == nil {
			pB = headA
		} else {
			pB = pB.Next
		}
	}
	return pA
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must each pointer step onto null before switching heads, rather than switching directly from the tail node?**

If the lists do not intersect and you switch from the tail node before hitting null, both pointers bounce forever between the two lists. Stepping through null guarantees they become null simultaneously after m + n steps and exit safely.

**Q: Is there another O(1)-space approach besides pointer switching?**

You can also measure both lengths first, advance the longer list's pointer by their difference d, and then walk both pointers in lockstep until they meet. Both run in O(m + n) time and O(1) space, though the switching trick is shorter and less prone to off-by-one slips.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
