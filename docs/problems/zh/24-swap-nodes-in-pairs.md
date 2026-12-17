# #24 两两交换链表中的节点 (Swap Nodes in Pairs)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/swap-nodes-in-pairs/](https://leetcode.cn/problems/swap-nodes-in-pairs/)

两两交换链表中的节点采用虚拟头节点加前驱指针 prev 的迭代方案。每轮锁定相邻节点 first 与 second 后，按照 prev 指向 second、first 指向后续链表、second 指向 first 的三步顺序完成局部互换，再将 prev 移至 first 继续下一对，时间 O(n) 且空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给定一条单向链表，请你把其中每两个相邻的节点互换位置，并且要求真正调整节点的指针连接而不是只交换节点里面的数值。如果链表末尾落单了一个节点，就保持它原地不动。

这道题其实是“反转链表”向“K 个一组翻转链表”过渡的绝佳桥梁。题目明确禁止我们偷懒去交换两个节点的 `val` 值，而是要求真正改变节点的内存连接关系，这样在真实工程中节点附带的其他业务字段也能跟着一起移动。

写链表局部重排题时，最容易出现的失误就是一上来只盯着当前要交换的两个节点 `first` 和 `second`，却忘了交换完之后前面那个节点依然指着原来的 `first`，导致整条链表瞬间断链。因此，我们不仅要给头部加上虚拟头节点 `dummy`（因为第 1 个节点和第 2 个节点互换后，整个链表的头节点也会跟着改变），还要始终用指针 `prev` 站在待交换这一对节点的正前方。

每一轮循环，我们先检查 `prev.next` 和 `prev.next.next` 是否同时存在，确认后面确实还凑得齐一对节点。随后我们用两个清晰命名的局部变量 `first = prev.next` 和 `second = first.next` 把这对节点固定下来。

接下来的三步改指针顺序一定要理清楚：首先我们让前驱 `prev.next` 直接指向新的排头兵 `second`；接着我们把即将退居第二位的 `first.next` 接到 `second.next` 上，牢牢牵住后面剩下的链表；最后再把 `second.next` 指回 `first`，让这一对节点彻底调换位置。这一步完成之后，原本的 `first` 已经变成了这对节点里的最后一个，正好充当下一对节点的正前方前驱，于是我们只需把 `prev` 移动到 `first`，就能干净利落地进入下一轮。

## 手算推演示例

我们来追踪一条奇数长度的链表 `11 -> 22 -> 33 -> 44 -> 55`。加上虚拟头节点后，结构是 `dummy -> 11 -> 22 -> 33 -> 44 -> 55`，初始 `prev = dummy`。

第一轮开始时，`first = 11`，`second = 22`。我们依次把 `dummy.next` 指向 `22`，把 `11.next` 指向 `33`，再把 `22.next` 指向 `11`。现在链表变成了 `dummy -> 22 -> 11 -> 33 -> 44 -> 55`，我们把 `prev` 推进到 `11`。

第二轮检查 `11` 后面还有 `33` 和 `44`，于是 `first = 33`，`second = 44`。同样执行三步改线后，`11.next` 指向 `44`，`33.next` 指向 `55`，`44.next` 指向 `33`。此时链表变成 `dummy -> 22 -> 11 -> 44 -> 33 -> 55`，我们把 `prev` 推进到 `33`。

第三轮检查时，`prev.next` 是 `55`，但 `prev.next.next` 是 `null`，说明只剩一个落单节点，循环自动结束。返回 `dummy.next`，结果正是 `22 -> 11 -> 44 -> 33 -> 55`。

**复杂度分析**: `O(n)` / `O(1)` — 每轮循环处理两个节点，整条链表只被线性遍历一次，耗时 O(n)，迭代过程仅使用常数个指针变量，空间复杂度 O(1)。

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


def swap_pairs(head: Optional[ListNode]) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    prev = dummy

    while prev.next is not None and prev.next.next is not None:
        first = prev.next
        second = first.next

        prev.next = second
        first.next = second.next
        second.next = first

        prev = first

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

function swapPairs(head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first = prev.next;
    const second = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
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

function swapPairs(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first: ListNode = prev.next;
    const second: ListNode = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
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
        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    public ListNode swapPairs(ListNode head) {
        ListNode dummy = new ListNode(0, head);
        ListNode prev = dummy;

        while (prev.next != null && prev.next.next != null) {
            ListNode first = prev.next;
            ListNode second = first.next;

            prev.next = second;
            first.next = second.next;
            second.next = first;

            prev = first;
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
    ListNode(int x, ListNode* nxt) : val(x), next(nxt) {}
};

class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* prev = &dummy;

        while (prev->next != nullptr && prev->next->next != nullptr) {
            ListNode* first = prev->next;
            ListNode* second = first->next;

            prev->next = second;
            first->next = second->next;
            second->next = first;

            prev = first;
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

func swapPairs(head *ListNode) *ListNode {
	dummy := &ListNode{Next: head}
	prev := dummy

	for prev.Next != nil && prev.Next.Next != nil {
		first := prev.Next
		second := first.Next

		prev.Next = second
		first.Next = second.Next
		second.Next = first

		prev = first
	}

	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 交换完一对节点之后，为什么 prev 要移动到 first 而不是 second？**

因为交换动作把 first 和 second 的前后顺序调换了过来，现在的排列顺序变成了 prev -> second -> first -> 后续节点。此时排在后面、紧挨着下一对节点的是原来的 first，所以把 prev 移动到 first 才能让它充当下一对节点的前驱。

**Q: 这道题的递归写法和迭代写法相比各有什么特点？**

递归写法把头两个节点交换后，直接让原来的头节点接上 swapPairs(second.next) 的返回结果，逻辑十分精炼，但递归深度会达到 n / 2，需要消耗 O(n) 的调用栈空间。迭代法借助虚拟头节点把空间复杂度稳稳压在 O(1)，在生产环境和面试中都更受青睐。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
