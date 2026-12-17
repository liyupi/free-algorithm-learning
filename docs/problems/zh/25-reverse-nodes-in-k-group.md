# #25 K 个一组翻转链表 (Reverse Nodes in k-Group)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/25-reverse-nodes-in-k-group?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/reverse-nodes-in-k-group/](https://leetcode.cn/problems/reverse-nodes-in-k-group/)

K 个一组翻转链表的核心是把整条链表按段拆开、原地翻转再把前后接稳。借助虚拟头节点和分组前驱指针 groupPrev，每轮先往前探测 k 步确认凑齐一组，接着把这一段原地反转并顺手接上下一组头部，最后重新接回 groupPrev 并推进前驱指针，时间 O(n)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给你一条单向链表和一个正整数 k，请你每 k 个连续节点划成一组，把每一组内部的节点顺序原地翻转过来。如果链表最后剩下的节点不够 k 个，就让这最后几节保持原样不动。

不少同学一看到这道标着 Hard 的链表题，心里就先凉了半截。其实它真没那么吓人，你可以把它想象成鱼皮帮「鱼厂」分批打包快递包裹，每凑满 $k$ 个包裹就原地掉个头贴好单，再跟前后两批接上线，最后剩下凑不够 $k$ 个的零散包裹就原地不动。

刚上手最容易把指针绕成一团麻，只要把每一轮拆成「先数人数」「组内掉头」「前后缝合」三个独立小动作，思路瞬间就清爽了。

老规矩，咱们先在最前面放一个虚拟头节点 `dummy` 指向 `head`，再让 `groupPrev` 站在当前这一组的正前方。每轮动手前千万别急着翻，万一后面剩下的不够 $k$ 个就得保持原样。

所以咱们先派一个探路指针 `groupEnd` 从 `groupPrev` 出发往前走 $k$ 步。只要半路撞上了 `null`，说明剩下的人数凑不齐一组，直接退出循环收工就行。

确认凑齐了一整组 $k$ 个节点之后，咱们把这一组的 4 个关键边界全部钉死。分组前驱是 `groupPrev`，当前组开头是 `groupStart = groupPrev.next`，当前组末尾是 `groupEnd`，下一组的开头则是 `nextGroupHead = groupEnd.next`。

**接下来有个特别省事的小技巧，能让缝合代码直接少写好几行！**

平时写普通反转链表，咱们都会把 `prev` 初始化成 `null`。可在这里，咱们直接把 `prev` 初始化成 `nextGroupHead`，然后让 `curr` 从 `groupStart` 一路反转，直到 `curr` 撞上 `nextGroupHead` 为止。

这么干妙在哪儿呢？第一步翻转 `groupStart` 的时候，它的 `next` 指针会自动顺理成章连上 `nextGroupHead`，后端缝合白捡一个免费的，完全不用担心断链！

等这 $k$ 个节点全部掉完头，原来的末尾 `groupEnd` 变成了新排头，原来的开头 `groupStart` 变成了新尾巴。咱们把 `groupPrev.next` 指向 `groupEnd` 完成前端缝合，再把 `groupPrev` 挪到 `groupStart` 上，就能稳稳开启下一组了。

## 手算推演示例

假设链表是 `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70`，每组大小 `k = 3`。挂上虚拟头节点后变成 `dummy -> 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70`，初始 `groupPrev = dummy`。

第 1 轮探路，`groupEnd` 从 `dummy` 走 3 步停在 `30`，记下 `groupStart = 10` 和 `nextGroupHead = 40`。咱们以 `prev = 40` 为起点反转 `10 -> 20 -> 30`，直接得到 `30 -> 20 -> 10 -> 40`，再把 `dummy.next` 指向 `30` 并让 `groupPrev` 挪到 `10`。

第 2 轮探路，`groupEnd` 从 `10` 走 3 步停在 `60`，记下 `groupStart = 40` 和 `nextGroupHead = 70`。把 `40 -> 50 -> 60` 反转并接上 `70` 得到 `60 -> 50 -> 40 -> 70`，再让 `10.next` 指向 `60` 并把 `groupPrev` 挪到 `40`。

第 3 轮探路，`groupEnd` 从 `40` 走第 1 步到 `70`，走第 2 步就碰到 `null`，说明剩下凑不够 3 个，循环立刻结束。最后返回 `dummy.next`，稳稳输出 `30 -> 20 -> 10 -> 60 -> 50 -> 40 -> 70`。

**复杂度分析**: `O(n)` / `O(1)` — 每个节点在探路阶段最多被扫 1 次，在反转阶段最多被改 1 次指针，总耗时严格是线性 O(n)，全程只用了常数个指针变量。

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

**Q: 如果面试官改题，要求从链表末尾开始每 k 个一组翻转，头部不够 k 个的保持不动，该怎么做？**

这里有个特别省脑子的复用招数，先把整条链表整体反转 1 次，接着直接调用这题的 `reverseKGroup` 从头按 k 个一组翻转，最后再把整条链表整体反转回来。三趟都是线性操作，既不用算绕人的长度偏移，又能稳稳保持 O(n) 时间和 O(1) 空间。

**Q: 如果题目要求末尾不够 k 个的零散节点也要一起翻转，代码改哪儿就行？**

往前探路移动 `groupEnd` 时，如果还没走满 k 步就发现 `groupEnd.next` 为空，先别急着直接返回。只要这一组至少还有 1 个节点，就让 `groupEnd` 停在最后一个真实节点上继续跑后面的反转逻辑，最后这一小截就会跟着一起翻过来。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
