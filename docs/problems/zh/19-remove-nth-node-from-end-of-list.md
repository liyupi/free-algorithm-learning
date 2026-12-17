# #19 删除链表的倒数第 N 个结点 (Remove Nth Node From End of List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/remove-nth-node-from-end-of-list/](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

删除链表的倒数第 N 个结点只需一次遍历即可完成：在头节点前添加虚拟头节点 dummy 统一处理删除头节点的情况，接着让快指针先走 n 步拉开固定间距，随后快慢指针同步前进直到快指针抵达尾节点，此时慢指针恰好停在待删除节点的前驱位置，直接跳过目标节点即可。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(L)` | `O(1)` |

## 题目核心要求

给定一条单向链表的头节点以及一个正整数 n，请你删除这条链表中从末尾往前数的第 n 个节点，并返回修改后的链表头节点，尽量只用一次遍历就完成任务。

要想删除单向链表里的某一个节点，我们手里必须握着它的前驱节点，才能执行 `prev.next = prev.next.next` 把它从链条上摘除。最朴素的方法是分两次遍历来完成：第一遍从头走到尾统计出总长度 $L$，算出目标节点是正数第 $L - n + 1$ 个，第二遍再从头走 $L - n$ 步找到它的前驱节点进行删除。

可面试官常常会追问，能不能只遍历一遍就定位到倒数第 $n$ 个节点的前驱呢？这时候一把“固定长度的尺子”就能派上大用场。我们准备两个指针 `fast` 和 `slow`，先让 `fast` 独自向前走 $n$ 步，把两人的间距精准拉开到 $n$。接下来，只要让 `fast` 和 `slow` 以相同的步伐一起往前推进，当 `fast` 稳稳停在链表的最后一个节点上时，落后它 $n$ 步的 `slow` 必然恰好停在倒数第 $n$ 个节点的前驱位置。

这道题还有一个特别容易踩坑的边界，那就是题目要求删除的恰好是第一个头节点（比如链表长度为 3 而 $n = 3$）。由于真正的头节点前面原本没有前驱，如果我们直接在原链表上操作，就得单独写分支去判断头节点删除。

为了彻底消除这个麻烦，我们在头节点前面放一个虚拟头节点 `dummy` 并让 `dummy.next = head`，然后让 `fast` 和 `slow` 一开始都站在 `dummy` 上。哪怕要删除的是原链表的头节点，此时 `slow` 也会稳稳地停在 `dummy` 上，执行 `slow.next = slow.next.next` 就能自然地删除原头节点，最后返回 `dummy.next` 即可，全程不需要任何特殊判断。

## 手算推演示例

假设链表是 `10 -> 20 -> 30 -> 40 -> 50`，我们需要删除倒数第 `2` 个节点（也就是数值为 `40` 的节点）。

我们先把链表挂到虚拟头节点后面，变成 `dummy -> 10 -> 20 -> 30 -> 40 -> 50`，并且让 `fast` 和 `slow` 都指向 `dummy`。

第一步先让 `fast` 单独走 2 步：走第 1 步来到 `10`，走第 2 步来到 `20`。此时 `fast` 与 `slow` 之间已经精准拉开了 2 格距离。

第二步我们让两个指针齐步前进，直到 `fast.next` 为 `null`。第一轮前进后，`fast` 到 `30`，`slow` 到 `10`；第二轮前进后，`fast` 到 `40`，`slow` 到 `20`；第三轮前进后，`fast` 抵达末尾 `50`，`slow` 来到 `30`。

此时 `fast.next` 为 `null`，循环停止。`slow` 指向 `30`，它的后继 `slow.next` 正好是待删除的 `40`。我们把 `30.next` 改指向 `50`，返回 `dummy.next` 得到最终链表 `10 -> 20 -> 30 -> 50`。

**复杂度分析**: `O(L)` / `O(1)` — 快指针从虚拟头节点出发恰好走完长度为 L 的整条链表一次，时间复杂度为 O(L)，全程仅使用常数个指针变量。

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


def remove_nth_from_end(
    head: Optional[ListNode], n: int
) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    fast = dummy
    slow = dummy

    for _ in range(n):
        assert fast.next is not None
        fast = fast.next

    while fast.next is not None:
        assert slow.next is not None
        fast = fast.next
        slow = slow.next

    assert slow.next is not None
    slow.next = slow.next.next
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

function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;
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

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode = dummy;
  let slow: ListNode = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast.next!;
  }

  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next!;
  }

  slow.next = slow.next!.next;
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
        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy;
        ListNode slow = dummy;

        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }

        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }

        slow.next = slow.next.next;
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
    ListNode(int x, ListNode* nxt) : val(x), next(nxt) {}
};

class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;

        for (int i = 0; i < n; ++i) {
            fast = fast->next;
        }

        while (fast->next != nullptr) {
            fast = fast->next;
            slow = slow->next;
        }

        ListNode* toDelete = slow->next;
        slow->next = toDelete->next;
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

func removeNthFromEnd(head *ListNode, n int) *ListNode {
	dummy := &ListNode{Next: head}
	fast, slow := dummy, dummy

	for i := 0; i < n; i++ {
		fast = fast.Next
	}

	for fast.Next != nil {
		fast = fast.Next
		slow = slow.Next
	}

	slow.Next = slow.Next.Next
	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 我经常分不清快指针到底应该先走 n 步还是 n + 1 步，有什么不会记混的诀窍？**

秘诀在于把先走步数和 while 循环的终止条件绑定在一起记忆。如果你希望 fast 停在最后一个真实节点上（也就是循环条件写 fast.next !== null），那么 fast 先走 n 步即可；如果你希望 fast 一直走到末尾的 null（也就是循环条件写 fast !== null），那么 fast 就需要先走 n + 1 步。两者都能保证 slow 最终精准停在待删除节点的前驱位置。

**Q: 如果题目没有保证 n 一定合法（比如 n 大于链表长度），代码应该怎么防御？**

在让 fast 先走 n 步的循环里，我们在每次前移前额外检查 fast.next 是否为空。一旦发现提前触底，说明链表总长度还不够 n，直接原样返回 head 或抛出参数错误即可，这样就能彻底避免空指针异常。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
