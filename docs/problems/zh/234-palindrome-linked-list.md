# #234 回文链表 (Palindrome Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/234-palindrome-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/palindrome-linked-list/](https://leetcode.cn/problems/palindrome-linked-list/)

回文链表的 O(1) 空间最优解法由三步串起来，先用快慢指针找到链表前半段的末尾，再把后半段链表原地反转，最后用双指针同步比对前后两半并在返回前复原链表结构，总时间复杂度是 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给你一条单向链表的头节点，请判断里面的元素从前往后读、从后往前读是不是一模一样。最好能想个办法，不用额外开数组也能判断出来。

判断一个数组是不是回文特别轻松，两根手指一左一右往中间夹就行。但单向链表就像一条单行道，每个节点只知道下一个是谁，压根没法从尾巴倒车往回走。

如果允许拿草稿纸记一下，咱们可以把整条链表的数字全抄进数组，再用双指针夹逼。这样写确实省事，但会多占 $O(n)$ 空间，面试官往往会接着问你能不能做到 $O(1)$ 空间。

想省掉这张草稿纸，咱们就得想办法让后半截单行道也能「倒着走」。这道题其实就是把两个经典招式拼到一起，一个是快慢指针找中点，另一个是刚学过的原地反转链表。

咱们让慢指针 `slow` 每次走 1 步、快指针 `fast` 每次走 2 步，只要 `fast.next` 和 `fast.next.next` 都不为空就继续往前走。循环停下来时，不管链表总长度是奇数还是偶数，`slow` 都会稳稳停在前半段的最后一个节点上。

找到正中间的分界线后，咱们把从 `slow.next` 开始的后半段链表原地反转，拿到后半段的新头节点。接着派出两个指针，一个从原链表头出发，一个从反转后的后半段头出发，一边往前走一边对暗号。

只要遇到哪一对数字对不上，就说明它不是回文。因为后半段长度要么和前半段一样长，要么刚好少一个正中间的节点，所以只要比对到后半段走完为空就足够了。

**最后还有一个特别加分的工程好习惯，就像鱼皮借同事东西用完一定会原样还回去一样。**

在返回结果之前，咱们顺手把反转过的后半段再反转一次，重新接回 `slow.next`。虽然多遍历了半条链表，时间复杂度依然是 $O(n)$，却能保证调用方传进来的链表完好无损，不会给后面的代码埋下暗坑。

## 手算推演示例

咱们来跟踪一条奇数长度的链表 `3 -> 8 -> 5 -> 8 -> 3`。

一开始 `slow` 和 `fast` 都站在第一个 `3` 上。第 1 轮后 `slow` 走到 `8`、`fast` 走到 `5`，第 2 轮后 `slow` 走到正中间的 `5`、`fast` 走到末尾的 `3`。这时 `fast.next` 已经是 `null`，找中点结束。

接着咱们把 `slow.next` 也就是 `8 -> 3` 原地反转成 `3 -> 8`。然后 `p1` 从原表头 `3` 出发，`p2` 从反转后的 `3` 出发。第 1 轮比对 `3` 和 `3` 相等，第 2 轮比对 `8` 和 `8` 相等，随后 `p2` 变成 `null`，比对全部通过。

返回 `true` 之前，咱们把 `3 -> 8` 再翻回 `8 -> 3` 接在节点 `5` 后面，整条链表恢复成原来的 `3 -> 8 -> 5 -> 8 -> 3`，干干净净收尾。

**复杂度分析**: `O(n)` / `O(1)` — 找中点、反转后半段、逐个比对和复原链表这 4 步，每一步最多只走半条链表，加起来总时间复杂度依然是 O(n)，全程只用了常数个指针变量。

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

**Q: 为什么找中点时循环条件要写 `fast.next && fast.next.next`，不写 `fast && fast.next`？**

当链表有偶数个节点（比如 4 个）时，用 `fast.next && fast.next.next` 会让 `slow` 停在第 2 个节点也就是前半段的结尾，这样 `slow.next` 刚好指着第 3 个节点作为后半段起点。要是写成 `fast && fast.next`，`slow` 会多走一步到第 3 个节点，手里就丢了前半段结尾的引用，后面就没法把链表接回原样了。

**Q: 在多线程环境里，这种原地反转后半段的做法有风险吗？**

有风险。虽然函数返回前把链表复原了，但在比对的那一小段时间里链表结构被临时改过，如果别的线程正好在读这条链表就会读到断掉或乱掉的数据。遇到并发只读场景，要么加锁保护，要么老老实实退回拷贝数组的 O(n) 空间写法。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
