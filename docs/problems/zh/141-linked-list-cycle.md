# #141 环形链表 (Linked List Cycle)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/linked-list-cycle/](https://leetcode.cn/problems/linked-list-cycle/)

环形链表的经典最优解是 Floyd 快慢指针算法。我们让慢指针每次前进 1 步、快指针每次前进 2 步，如果链表无环，快指针会率先抵达空指针；如果链表存在环，快指针必定会在环内套圈追上慢指针，整个判定只需 O(n) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给定一条单向链表的头节点，请判断这条链表内部是否存在一个首尾相连的闭合环路。也就是说，沿着 next 指针不断走下去时，我们是否会重复踩到曾经走过的节点。

检测链表有没有环，最直接的思路是用一个哈希集合记住我们访问过的每一个节点。每走到一个新节点，我们就检查它是不是已经在集合里出现过，如果出现过就说明兜回了老路，如果一路走到 `null` 就说明没有环。这个方案虽然很好理解，但它需要额外存储所有走过的节点，空间复杂度达到了 $O(n)$。

有没有办法不记任何笔记、只靠两个跑步选手就测出跑道是不是闭合的环形呢？这就是著名的龟兔赛跑算法，也就是 Floyd 快慢指针法。我们把慢指针 `slow` 和快指针 `fast` 同时放在起跑线 `head` 上，每一轮比赛让 `slow` 往前走 1 步，让 `fast` 往前走 2 步。

我们可以分两种情况来观察比赛结果。如果链表是一条笔直走到头的普通单链表，跑得更快的 `fast` 会率先冲出终点变成 `null`，或者它的下一步 `fast.next` 变成 `null`，这时候我们就能果断宣布链表无环。如果链表里真的藏着一个环，那么两个指针迟早都会进入这个环形跑道，之后每一轮 `fast` 都会比 `slow` 多跑 1 步，两者在环上的距离每次恰好缩短 1 格。

因为距离是按 1 格 1 格稳定缩小的，快指针绝对不可能直接跨过慢指针而不碰面，最终它们必定会在环里的某个节点撞在一起。写循环条件时，我们一定要同时检查 `fast !== null && fast.next !== null`，这样才能确保读取 `fast.next.next` 时绝对不会触发空指针报错。

## 手算推演示例

假设链表节点依次是 `5 -> 8 -> 12 -> 16`，并且尾节点 `16` 的 `next` 指针重新指回了节点 `8`，形成了一个包含 3 个节点的环。

出发时 `slow` 和 `fast` 都停在 `5`。第一轮移动后，`slow` 走 1 步来到 `8`，`fast` 走 2 步来到 `12`。第二轮移动后，`slow` 来到 `12`，`fast` 从 `12` 经由 `16` 绕回 `8`。

第三轮移动成为相遇时刻，`slow` 从 `12` 走到 `16`，而 `fast` 从 `8` 跳过 `12` 同样落在了 `16` 上。此时 `slow === fast` 成立，算法立刻判定存在环路并返回 `true`。

**复杂度分析**: `O(n)` / `O(1)` — 无环时快指针只需走 n/2 步就会到达末尾，有环时慢指针进入环后不到一圈就会被快指针追上，总时间为 O(n)，且只用了两个指针。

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


def has_cycle(head: Optional[ListNode]) -> bool:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        assert slow is not None
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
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

function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }
  return false;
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

function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }
  return false;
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

    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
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
    bool hasCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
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

func hasCycle(head *ListNode) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果把快指针的速度改成每次走 3 步，还会保证一定相遇吗？**

在偶数长度的环里，每次距离缩小 2 步是有可能跳过慢指针并多绕好几圈的，虽然最终在有限环里仍会相遇，但最坏情况的步数更差且需要额外检查多级空指针。相比之下，2 步和 1 步的速度差恰好是 1，保证快指针绝不跳过慢指针，在慢指针走完第一圈之前必然相遇。

**Q: 为什么把 slow === fast 的判断放在移动指针之后，而不是循环刚开始的时候？**

因为 slow 和 fast 在出发时都初始化为 head，如果还没走第一步就立刻比较，哪怕是没有环的普通链表也会在起跑线上被错误判断为相等。先各自迈出一步再比对，才能准确捕捉到真正的套圈相遇。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
