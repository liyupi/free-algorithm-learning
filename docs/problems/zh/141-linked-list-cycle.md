# #141 环形链表 (Linked List Cycle)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/linked-list-cycle/](https://leetcode.cn/problems/linked-list-cycle/)

环形链表的经典最优解是 Floyd 快慢指针算法。慢指针每次前进 1 步、快指针每次前进 2 步，如果链表没环，快指针会率先走到空指针，如果链表有环，快指针一定会在环里套圈追上慢指针，只要 O(n) 时间和 O(1) 空间就能给出答案。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给你一条单向链表的头节点，请你判断里面有没有首尾相连的闭合环路。也就是说，沿着 next 指针一直往下走，会不会兜一圈又踩回曾经走过的节点。

判断链表里有没有环，最直觉的办法是拿个哈希集合当小本本，每走到一个节点就记下来。如果哪一步踩到了小本本里早就写过的节点，说明兜回老路有环了；要是顺顺利利走到 `null`，那就没环。

这个小本本法确实一看就懂，可它得把所有走过的节点全存下来，空间复杂度是 $O(n)$。有没有办法不带本子、只靠 2 个人跑一趟就测出跑道是不是闭合的圈？

这就要请出经典的「龟兔赛跑」，也就是 Floyd 快慢指针算法。想象鱼皮和同事去操场跑步，两人同时站在起跑线 `head` 上，鱼皮慢跑（`slow`）每轮往前迈 1 步，同事冲刺（`fast`）每轮往前迈 2 步。

结果其实只有两种可能。如果这条链表是笔直走到头的普通跑道，跑得快的同事一定会先冲出终点，要么 `fast` 自己变成 `null`，要么下一步 `fast.next` 变成 `null`，咱们立马就能宣布链表没环。

如果链表里真藏着一个闭环，那两人迟早都会跑进这个环形跑道。进环之后，每过一轮，快指针都比慢指针多迈 1 步，两人在环里的距离每次都会稳稳缩短 1 格。

**因为距离是一格一格精准缩小的，快指针绝对不可能直接跨过慢指针，迟早会「套圈」撞在一起。**

写循环条件时有个小坑一定要防住。咱们必须同时检查 `fast` 和 `fast.next` 都不为空，这样下一步去读 `fast.next.next` 才绝对不会触发空指针报错。

## 手算推演示例

假设链表节点依次是 `5 -> 8 -> 12 -> 16`，并且尾节点 `16` 的 `next` 指针又指回了节点 `8`，围成了一个 3 个节点的小环。

出发时 `slow` 和 `fast` 都站在 `5` 上。第 1 轮移动后，`slow` 走 1 步到 `8`，`fast` 走 2 步到 `12`。第 2 轮移动后，`slow` 到 `12`，`fast` 从 `12` 经过 `16` 绕回了 `8`。

第 3 轮迎来相遇时刻，`slow` 从 `12` 走到 `16`，`fast` 从 `8` 跨过 `12` 也刚好落在 `16` 上。此刻 `slow === fast` 成立，算法立刻确认有环并返回 `true`。

**复杂度分析**: `O(n)` / `O(1)` — 没环时快指针走 n / 2 步就到头了，有环时慢指针进环不到一圈就会被追上，总时间是 O(n)，全程只用了 2 个指针。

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

速度差变成 2 之后，快指针在环里有可能直接跨过慢指针，得多绕好几圈才碰得上，而且每轮还得额外多判一层空指针。相比之下，2 步配 1 步的速度差正好是 1，既不会跳过慢指针，也能保证在慢指针走完第一圈之前稳稳追上。

**Q: 为什么把 `slow === fast` 的判断放在移动指针之后，不在循环一开头就比对？**

因为 `slow` 和 `fast` 一出发就同时站在 `head` 上，要是还没迈步就先比较，哪怕没环的普通链表也会在起跑线上被误判成有环。先各自走一步再比对，才能真正抓到套圈相遇的那一刻。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
