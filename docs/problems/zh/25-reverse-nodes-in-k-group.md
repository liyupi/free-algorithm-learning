# #25 K 个一组翻转链表 (Reverse Nodes in k-Group)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/reverse-nodes-in-k-group/](https://leetcode.cn/problems/reverse-nodes-in-k-group/)

K 个一组翻转链表的核心是将整条链表按段拆分并衔接前后边界。借助虚拟头节点和分组前驱指针 groupPrev，每轮先向前探测 k 步确认凑齐一组，接着将该区间原地反转并自动挂接到下一组头部，最后重新接回 groupPrev 并将前驱移至当前组翻转后的尾节点，时间 O(n) 且空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给定一条单向链表和一个正整数 k，请你每 k 个连续节点划分为一组并在组内原地翻转它们的连接顺序。如果链表最后剩下的节点数量不足 k 个，就保持这一小段原有的排列顺序不动。

这道题是面试中检验链表指针功底的终极试金石，经常被字节跳动、腾讯等公司用来考察编码的严谨程度。很多人在刚上手时容易把指针改得一团乱麻，其实只要把整件事拆成“探测分组”“原地反转”“重新缝合”三个清晰的小动作，整道题就会立刻变得井井有条。

首先我们还是请出老朋友虚拟头节点 `dummy` 指向 `head`，并用 `groupPrev` 指向当前待处理分组的前驱节点。每一轮开始时，我们不能盲目动手翻转，因为末尾如果不够 $k$ 个节点就必须保持原样。所以我们先派一个探路指针 `groupEnd` 从 `groupPrev` 出发向前走 $k$ 步，如果半路遇到 `null`，就说明剩下的节点不足 $k$ 个，直接跳出循环结束整道题即可。

确认凑齐了一组完整的 $k$ 个节点之后，我们把这一组的四个关键边界全部标记清楚：分组前驱是 `groupPrev`，当前组的起始节点是 `groupStart = groupPrev.next`，当前组的末尾节点是 `groupEnd`，而下一组的起始节点则是 `nextGroupHead = groupEnd.next`。

接下来有一个非常精妙的小技巧，能让缝合代码少写好几行。在做普通的反转链表时，我们通常把 `prev` 初始化为 `null`；但在这里，我们可以直接把 `prev` 初始化为 `nextGroupHead`，让 `curr` 从 `groupStart` 一路反转直到 `curr === nextGroupHead` 为止。这样一来，当 `groupStart` 翻转完成后，它的 `next` 指针会自动无缝连上 `nextGroupHead`，绝不会发生断链！

当这一组 $k$ 个节点翻转结束时，原来的末尾 `groupEnd` 变成了这一组的新头节点，原来的开头 `groupStart` 变成了这一组的新尾节点。我们只需要把 `groupPrev.next` 指向 `groupEnd` 完成前端缝合，再把 `groupPrev` 移动到 `groupStart` 上，就完美做好了翻转下一组的全部准备。

## 手算推演示例

假设链表是 `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70`，分组大小 `k = 3`。初始结构为 `dummy -> 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70`，`groupPrev = dummy`。

第一轮探测时，`groupEnd` 从 `dummy` 走 3 步落在 `30`。我们记录 `groupStart = 10`，`nextGroupHead = 40`。接着我们以 `prev = 40` 为起点反转 `10 -> 20 -> 30`，得到 `30 -> 20 -> 10 -> 40`。然后让 `dummy.next` 指向 `30`，并把 `groupPrev` 移动到 `10`。

第二轮探测时，`groupEnd` 从 `10` 走 3 步落在 `60`。我们记录 `groupStart = 40`，`nextGroupHead = 70`。把 `40 -> 50 -> 60` 反转并接上 `70`，得到 `60 -> 50 -> 40 -> 70`。再让 `10.next` 指向 `60`，把 `groupPrev` 移动到 `40`。

第三轮探测时，`groupEnd` 从 `40` 走第 1 步到 `70`，走第 2 步变成 `null`，说明剩余节点不足 3 个，循环立刻终止。最后返回 `dummy.next`，整条链表变为 `30 -> 20 -> 10 -> 60 -> 50 -> 40 -> 70`。

**复杂度分析**: `O(n)` / `O(1)` — 每个节点在探测阶段最多被访问一次，在反转阶段最多被重新连线一次，总操作次数严格线性 O(n)，且迭代过程仅使用常数个指针变量。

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


def reverse_k_group(head: Optional[ListNode], k: int) -> Optional[ListNode]:
    if head is None or k <= 1:
        return head

    dummy = ListNode(0, head)
    group_prev = dummy

    while True:
        group_end: Optional[ListNode] = group_prev
        for _ in range(k):
            group_end = group_end.next
            if group_end is None:
                return dummy.next

        assert group_prev.next is not None
        group_start = group_prev.next
        next_group_head = group_end.next

        prev: Optional[ListNode] = next_group_head
        curr: Optional[ListNode] = group_start
        while curr is not next_group_head:
            assert curr is not None
            next_temp = curr.next
            curr.next = prev
            prev = curr
            curr = next_temp

        group_prev.next = group_end
        group_prev = group_start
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

function reverseKGroup(head, k) {
  if (head === null || k <= 1) {
    return head;
  }
  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    let groupEnd = groupPrev;
    for (let i = 0; i < k; i++) {
      groupEnd = groupEnd.next;
      if (groupEnd === null) {
        return dummy.next;
      }
    }

    const groupStart = groupPrev.next;
    const nextGroupHead = groupEnd.next;

    let prev = nextGroupHead;
    let curr = groupStart;
    while (curr !== nextGroupHead) {
      const nextTemp = curr.next;
      curr.next = prev;
      prev = curr;
      curr = nextTemp;
    }

    groupPrev.next = groupEnd;
    groupPrev = groupStart;
  }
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

function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1) {
    return head;
  }
  const dummy = new ListNode(0, head);
  let groupPrev: ListNode = dummy;

  while (true) {
    let groupEnd: ListNode | null = groupPrev;
    for (let i = 0; i < k; i++) {
      groupEnd = groupEnd.next;
      if (groupEnd === null) {
        return dummy.next;
      }
    }

    const groupStart = groupPrev.next!;
    const nextGroupHead = groupEnd.next;

    let prev: ListNode | null = nextGroupHead;
    let curr: ListNode | null = groupStart;
    while (curr !== nextGroupHead) {
      const nextTemp: ListNode | null = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = nextTemp;
    }

    groupPrev.next = groupEnd;
    groupPrev = groupStart;
  }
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

    public ListNode reverseKGroup(ListNode head, int k) {
        if (head == null || k <= 1) {
            return head;
        }
        ListNode dummy = new ListNode(0, head);
        ListNode groupPrev = dummy;

        while (true) {
            ListNode groupEnd = groupPrev;
            for (int i = 0; i < k; i++) {
                groupEnd = groupEnd.next;
                if (groupEnd == null) {
                    return dummy.next;
                }
            }

            ListNode groupStart = groupPrev.next;
            ListNode nextGroupHead = groupEnd.next;

            ListNode prev = nextGroupHead;
            ListNode curr = groupStart;
            while (curr != nextGroupHead) {
                ListNode nextTemp = curr.next;
                curr.next = prev;
                prev = curr;
                curr = nextTemp;
            }

            groupPrev.next = groupEnd;
            groupPrev = groupStart;
        }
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
    ListNode* reverseKGroup(ListNode* head, int k) {
        if (head == nullptr || k <= 1) {
            return head;
        }
        ListNode dummy(0, head);
        ListNode* groupPrev = &dummy;

        while (true) {
            ListNode* groupEnd = groupPrev;
            for (int i = 0; i < k; ++i) {
                groupEnd = groupEnd->next;
                if (groupEnd == nullptr) {
                    return dummy.next;
                }
            }

            ListNode* groupStart = groupPrev->next;
            ListNode* nextGroupHead = groupEnd->next;

            ListNode* prev = nextGroupHead;
            ListNode* curr = groupStart;
            while (curr != nextGroupHead) {
                ListNode* nextTemp = curr->next;
                curr->next = prev;
                prev = curr;
                curr = nextTemp;
            }

            groupPrev->next = groupEnd;
            groupPrev = groupStart;
        }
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

func reverseKGroup(head *ListNode, k int) *ListNode {
	if head == nil || k <= 1 {
		return head
	}
	dummy := &ListNode{Next: head}
	groupPrev := dummy

	for {
		groupEnd := groupPrev
		for i := 0; i < k; i++ {
			groupEnd = groupEnd.Next
			if groupEnd == nil {
				return dummy.Next
			}
		}

		groupStart := groupPrev.Next
		nextGroupHead := groupEnd.Next

		prev := nextGroupHead
		curr := groupStart
		for curr != nextGroupHead {
			nextTemp := curr.Next
			curr.Next = prev
			prev = curr
			curr = nextTemp
		}

		groupPrev.Next = groupEnd
		groupPrev = groupStart
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官改题，要求从链表末尾开始每 k 个一组翻转，头部不足 k 个保持不变，应该怎么做？**

有一个非常巧妙的复用策略：先整条反转一次链表，然后直接调用本题的 reverseKGroup 从头按 k 个一组翻转，最后再把整条链表整体反转回来。三次操作都是线性的，既不用重新推导复杂的偏移量，又能保持 O(n) 时间和 O(1) 空间。

**Q: 如果题目要求末尾不足 k 个的剩余节点也要一并翻转，代码需要修改哪里？**

我们在向前探测 groupEnd 时，如果还没走满 k 步就发现 groupEnd.next 为空，不要直接返回，而是停在最后一个真实节点上继续执行后面的反转流程即可，这样最后这一小段也会被正常翻转。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
