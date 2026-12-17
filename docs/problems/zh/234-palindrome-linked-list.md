# #234 回文链表 (Palindrome Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/palindrome-linked-list/](https://leetcode.cn/problems/palindrome-linked-list/)

回文链表的 O(1) 空间最优解法由三步串联而成：先用快慢指针定位链表前半段的末尾，再原地反转后半段链表，最后双指针同步比对前后两半的节点值并在返回前复原链表结构，总时间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给定一条单向链表的头节点，请判断链表里的元素从前往后读与从后往前读是否完全一致。你可以尝试在不借助额外数组存储的前提下完成检查。

判断一个数组是不是回文非常简单，只要从头尾各放一个指针往中间靠拢即可。但单向链表最大的痛点在于每个节点只能往后走，根本没法从尾巴倒着往回走。如果允许额外开辟内存，我们可以先把整条链表的值放进数组再用双指针检查，但这会用掉 $O(n)$ 的空间。

想要把额外空间压到 $O(1)$，我们就得想办法让后半段链表能够“倒着走”。这道题其实是两道经典链表题的优雅组合：快慢指针找中点，加上原地反转链表。我们先让慢指针每次走一步、快指针每次走两步，循环条件写成 `fast.next !== null && fast.next.next !== null`。这样结束时，无论链表长度是奇数还是偶数，慢指针都会稳稳地停在前半段的最后一个节点上。

找到分界点之后，我们把 `slow.next` 开始的后半段链表原地反转，拿到反转后的后半段新头节点。接着，我们派两个指针分别从原链表头和反转后的后半段头同时出发，逐一比对节点里的数值。一旦发现任意一对数值不相等，就能判定它不是回文；由于后半段长度要么等于前半段，要么比前半段少一个正中间的节点，我们只要比对到后半段走完为空就足够了。

还有一个让面试官眼前一亮的工程细节，那就是在比对结束、返回结果之前，顺手把刚才反转过的后半段再次反转回来并接回 `slow.next`。这样做虽然只多花了一次线性遍历，时间复杂度仍然是 $O(n)$，却保证了调用方的原始链表结构完好无损，避免了并发读取或后续使用时的隐蔽缺陷。

## 手算推演示例

我们来跟踪一条奇数长度的链表 `3 -> 8 -> 5 -> 8 -> 3`。

初始时 `slow` 和 `fast` 都在第一个 `3` 上。第一轮移动后，`slow` 来到 `8`，`fast` 来到 `5`；第二轮移动后，`slow` 来到正中间的 `5`，`fast` 来到最后一个 `3`。此时 `fast.next` 已经是 `null`，找中点循环结束。

接着我们对 `slow.next` 也就是 `8 -> 3` 执行反转，得到后半段新链表 `3 -> 8`。随后前半段指针 `p1` 从第一个 `3` 出发，后半段指针 `p2` 从反转后的 `3` 出发。第一轮两者都是 `3`，相等；第二轮两者都是 `8`，再次相等；随后 `p2` 变为 `null`，比对全部通过。

返回结果前，我们把 `3 -> 8` 再次反转回 `8 -> 3` 接回节点 `5` 的后面，整条链表恢复成原来的 `3 -> 8 -> 5 -> 8 -> 3`，最后返回 `true`。

**复杂度分析**: `O(n)` / `O(1)` — 找中点、反转后半段、逐个比对和复原链表这四个阶段各自最多遍历半条链表，合计时间复杂度为 O(n)，全程只用了常数个指针变量。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么找中点时循环条件写成 fast.next && fast.next.next，而不是 fast && fast.next？**

当链表有偶数个节点（比如 4 个节点）时，使用 fast.next && fast.next.next 会让 slow 停在第 2 个节点也就是前半段的结尾，这样 slow.next 正好指向第 3 个节点作为后半段起点。如果写成 fast && fast.next，slow 会走到第 3 个节点，我们就失去了指向前半段末尾的引用，后续无法顺利复原链表。

**Q: 在多线程环境中，这种原地反转后半段的方法有没有风险？**

存在风险。虽然我们在函数返回前复原了链表，但在检查过程中链表结构被短暂修改过，如果另一个线程正在同时读取这条链表就会看到断裂或错乱的数据。如果遇到并发只读场景，我们需要加锁保护，或者退回到拷贝数组的 O(n) 空间方案。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
