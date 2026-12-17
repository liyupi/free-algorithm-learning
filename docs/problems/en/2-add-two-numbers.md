# #2 Add Two Numbers (两数相加)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/add-two-numbers/](https://leetcode.com/problems/add-two-numbers/)

Add Two Numbers simulates elementary column-by-column addition from least significant digit upward. Using a dummy head and a carry variable, we sum available digits while either list or carry remains non-zero, cleanly handling unequal lengths and a final overflow digit in O(max(m, n)) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(max(m, n))` | `O(1)` |

## Original Summary

Two non-negative integers are stored in singly linked lists with their digits arranged in reverse order from least significant to most significant. Add the two numbers and return their sum as a linked list in the same reverse-digit format.

A common first instinct is to convert both linked lists into native integers, add them, and convert the result back into a list. That breaks down immediately once the lists hold dozens or hundreds of digits and overflow 64-bit integer limits.

In fact, storing the digits in reverse order is a gift rather than a hurdle. Elementary school addition always starts at the ones place and carries excess tens leftward to higher places. Because each list head is already the ones digit, we can simulate column addition directly in a single forward pass.

We create a `dummy` head with a `tail` pointer for the result list and initialize `carry = 0`. In each iteration, we read the current digit from `l1` and `l2` (substituting 0 whenever a list has already finished) and compute `sum = v1 + v2 + carry`.

We then append a new node storing `sum % 10`, update `carry` to the integer quotient `sum / 10`, and advance whichever input pointers are non-null. The classic edge case is a leftover carry after both lists finish—such as `99 + 1 = 100`. Writing the loop condition as `l1 !== null || l2 !== null || carry > 0` handles unequal lengths and that final carry seamlessly in one clean loop.

## Fresh Dry-Run Example

Let us trace `246 + 187`, represented in reverse as `l1: 6 -> 4 -> 2` and `l2: 7 -> 8 -> 1`.

Round 1 adds the ones place: `6 + 7 + 0 = 13`. We append `3` and set `carry = 1`.

Round 2 adds the tens place: `4 + 8 + 1 = 13`. We append `3` and keep `carry = 1`.

Round 3 adds the hundreds place: `2 + 1 + 1 = 4`. We append `4` and reset `carry = 0`. Both lists are now `null` and `carry` is 0, so the loop finishes and returns `3 -> 3 -> 4` (`433`). On `9 -> 9` plus `1`, the `carry > 0` clause triggers one extra iteration to append the leading `1`, producing `0 -> 0 -> 1`.

**Complexity**: `O(max(m, n))` / `O(1)` — The loop runs at most max(m, n) + 1 times for O(max(m, n)) time, using O(1) auxiliary space excluding the output list itself.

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


def add_two_numbers(
    l1: Optional[ListNode], l2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy
    carry = 0

    while l1 is not None or l2 is not None or carry > 0:
        v1 = l1.val if l1 is not None else 0
        v2 = l2.val if l2 is not None else 0
        total = v1 + v2 + carry

        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next

        if l1 is not None:
            l1 = l1.next
        if l2 is not None:
            l2 = l2.next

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

function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const v1 = l1 !== null ? l1.val : 0;
    const v2 = l2 !== null ? l2.val : 0;
    const sum = v1 + v2 + carry;

    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1 !== null) l1 = l1.next;
    if (l2 !== null) l2 = l2.next;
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

function addTwoNumbers(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const v1 = l1 !== null ? l1.val : 0;
    const v2 = l2 !== null ? l2.val : 0;
    const sum = v1 + v2 + carry;

    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1 !== null) l1 = l1.next;
    if (l2 !== null) l2 = l2.next;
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
    }

    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        int carry = 0;

        while (l1 != null || l2 != null || carry > 0) {
            int v1 = (l1 != null) ? l1.val : 0;
            int v2 = (l2 != null) ? l2.val : 0;
            int sum = v1 + v2 + carry;

            carry = sum / 10;
            tail.next = new ListNode(sum % 10);
            tail = tail.next;

            if (l1 != null) l1 = l1.next;
            if (l2 != null) l2 = l2.next;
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
};

class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        int carry = 0;

        while (l1 != nullptr || l2 != nullptr || carry > 0) {
            int v1 = (l1 != nullptr) ? l1->val : 0;
            int v2 = (l2 != nullptr) ? l2->val : 0;
            int sum = v1 + v2 + carry;

            carry = sum / 10;
            tail->next = new ListNode(sum % 10);
            tail = tail->next;

            if (l1 != nullptr) l1 = l1->next;
            if (l2 != nullptr) l2 = l2->next;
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

func addTwoNumbers(l1 *ListNode, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	carry := 0

	for l1 != nil || l2 != nil || carry > 0 {
		v1, v2 := 0, 0
		if l1 != nil {
			v1 = l1.Val
			l1 = l1.Next
		}
		if l2 != nil {
			v2 = l2.Val
			l2 = l2.Next
		}
		sum := v1 + v2 + carry
		carry = sum / 10
		tail.Next = &ListNode{Val: sum % 10}
		tail = tail.Next
	}

	return dummy.Next
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How would you handle the follow-up where digits are stored in forward order (most significant digit first)?**

If mutating the inputs is allowed, reverse both lists, apply this exact algorithm, and reverse the sum. If the input lists cannot be modified, push both lists onto two stacks so you pop from least significant digit upward and prepend each new node to the result.

**Q: Can the carry variable ever exceed 1 when adding two decimal lists?**

Never. Each digit is at most 9, so even with an incoming carry of 1 the maximum column sum is 9 + 9 + 1 = 19, meaning carry is always 0 or 1.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
