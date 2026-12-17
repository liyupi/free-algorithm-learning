# #19 删除链表的倒数第 N 个结点 (Remove Nth Node From End of List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/19-remove-nth-node-from-end-of-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/remove-nth-node-from-end-of-list/](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

删除链表的倒数第 N 个结点只需一次遍历就能搞定，先在头节点前放一个虚拟头节点 dummy 统一兜底删头节点的情况，再让快指针先走 n 步拉开固定间距，随后快慢指针齐步走到末尾，这时慢指针正好停在待删节点的前一位，直接跳过目标节点即可。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(L)` | `O(1)` |

## 题目核心要求

给你一条单向链表的头节点和一个正整数 n，请你删掉从末尾倒着数的第 n 个节点，再返回改完后的新头节点，而且最好只遍历一遍就搞定。

在单向链表里删一个节点，最关键的前提是你手里必须拽着它的前一个节点，才能通过 `prev.next = prev.next.next` 把目标节点绕过去摘掉。

最朴素的办法当然是走两遍。第一遍从头数到尾算出总长度 $L$，推算出目标节点是正数第 $L - n + 1$ 个，第二遍再从头走 $L - n$ 步停在它前面把它删掉。

可面试官总喜欢追问一句，能不能只走一遍就精准定位到倒数第 $n$ 个节点的前一位？

这时候你可以想象鱼皮手里拿着一根长度固定为 $n$ 的木尺在书架上往右滑。只要把木尺右端顶到书架最末尾那本书，木尺左端自然就指着倒数第 $n$ 本书的前一本！

落到代码里，这根「固定长度的尺子」就是 `fast` 和 `slow` 两个指针。咱们先让 `fast` 独自往前走 $n$ 步，把两人的距离稳稳拉开到 $n$。

接着让 `fast` 和 `slow` 步调一致一起往前挪。等到 `fast` 稳稳停在链表最后一个节点上时，落后它 $n$ 步的 `slow` 一定刚好停在待删节点的前驱位置。

**这道题还有个特别隐蔽的坑，就是万一要删的偏偏是第 1 个头节点怎么办（比如 3 个节点删倒数第 3 个）？**

原本头节点前面压根没有前驱节点，硬写就得专门加一个 `if` 分支。咱们老规矩，直接在前面塞一个虚拟头节点 `dummy` 并让 `dummy.next = head`，让 `fast` 和 `slow` 一开始都站在 `dummy` 上出发。

这样一来，哪怕删的是原链表的头节点，`slow` 也会老老实实停在 `dummy` 上，照样执行一句 `slow.next = slow.next.next` 就干净删掉，最后返回 `dummy.next`，全程零特判！

## 手算推演示例

假设链表是 `10 -> 20 -> 30 -> 40 -> 50`，咱们要删除倒数第 `2` 个节点，也就是数值为 `40` 的那个节点。

咱们先把整条链表挂到虚拟头节点后面，变成 `dummy -> 10 -> 20 -> 30 -> 40 -> 50`，让 `fast` 和 `slow` 都从 `dummy` 出发。

先让 `fast` 单独往前走 2 步，第 1 步到 `10`，第 2 步到 `20`。现在 `fast` 和 `slow` 之间已经稳稳拉开了 2 格距离。

接着两个指针齐步往前走，直到 `fast.next` 变成 `null`。第 1 轮 `fast` 到 `30`、`slow` 到 `10`，第 2 轮 `fast` 到 `40`、`slow` 到 `20`，第 3 轮 `fast` 到尾节点 `50`、`slow` 到 `30`。

此时 `fast.next` 为 `null`，循环停下。`slow` 站在 `30` 上，它的下一个节点正是要删的 `40`，咱们把 `30.next` 改指向 `50`，返回 `dummy.next` 就得到 `10 -> 20 -> 30 -> 50`。

**复杂度分析**: `O(L)` / `O(1)` — 快指针从虚拟头节点出发，把长度为 L 的链表刚好遍历一遍，时间复杂度是 O(L)，额外只用了常数个指针变量。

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

**Q: 我老是分不清快指针该先走 n 步还是 n + 1 步，有什么不记混的诀窍？**

诀窍是把「先走几步」和「循环停在哪儿」绑在一起记。想让 `fast` 停在最后一个真实节点上（循环判断 `fast.next` 不为空），就让 `fast` 先走 n 步；想让 `fast` 一直走到末尾的 `null`（循环判断 `fast` 不为空），就让 `fast` 先走 n + 1 步，两种都能让 `slow` 稳稳停在目标前一位。

**Q: 如果题目没保证 n 一定合法（比如 n 比链表还长），代码怎么防崩溃？**

在 `fast` 先走 n 步的那层循环里，每次往前迈之前顺手判一下 `fast.next` 是不是空。一旦提前触底，说明整条链表长度还不到 n，直接原样返回 `head` 或者抛参数错误，就能彻底避开空指针异常。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
