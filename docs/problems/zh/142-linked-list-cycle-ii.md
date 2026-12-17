# #142 环形链表 II (Linked List Cycle II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/linked-list-cycle-ii/](https://leetcode.cn/problems/linked-list-cycle-ii/)

环形链表 II 在 Floyd 快慢指针首次相遇后，紧接着开启第二阶段双指针同步前进。把一个新指针放回链表头，和停在相遇点的慢指针一起每次走 1 步，根据路程推导等式，两人一定会在环的入口节点碰面，时间复杂度 O(n)，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给你一条可能带环的单向链表头节点，请你找出链表开始进入环的那个入口节点并把它返回。要是整条链表压根没环，就直接返回空。

上一道题只需要判断链表有没有环，这道升级版要求咱们精准揪出环的入口究竟是哪个节点。如果允许开额外内存，继续用哈希集合一路走一路记就行，第一次撞见重复节点，它天然就是环的入口，但代价是要吃掉 $O(n)$ 空间。

想把额外空间压到 $O(1)$，咱们继续请出 Floyd 快慢指针，只不过这次得把相遇点背后藏着的小算术拆明白。

第一步和上一题完全一样，慢指针每次走 1 步、快指针每次走 2 步，直到两人在环里某处第一次碰面。如果快指针半路先碰到了 `null`，说明压根没环，直接返回 `null` 收工。

重点来了，咱们把整条跑道切成三截来算一笔小学方程账。假设从链表头走到环入口的距离是 $a$，从环入口顺着走到首次相遇点的距离是 $b$，从相遇点再走回入口的剩余弧长是 $c$，那整个环一圈的长度就是 $b + c$。

两人首次碰面时，慢指针一共走了 $a + b$ 步。快指针因为跑得快，已经在环里多绕了 $k$ 圈（$k \ge 1$），总路程就是 $a + k(b + c) + b$ 步。

因为快指针速度永远是慢指针的 2 倍，它的总路程也正好是慢指针的 2 倍，也就是 $2(a + b) = a + k(b + c) + b$。等式两边同时减掉一个 $a + b$，瞬间就能化简出一个特别漂亮的结论，那就是 $a = (k - 1)(b + c) + c$。

**这个等式直接把第二阶段的走法拍在了咱们脸上！**

等式左边 $a$，是从链表头走到环入口的距离。等式右边 $(k - 1)(b + c) + c$，是从相遇点出发绕环 $k - 1$ 整圈再走完剩下弧长 $c$、刚好回到环入口的距离。

所以咱们只需要派一个新指针 `finder` 从 `head` 出发，同时让留在相遇点的 `slow` 也继续往前走，两人步伐一致，每次都迈 1 步。不管中间绕了几圈，最后两人必定会在环的入口节点准时汇合！

## 手算推演示例

假设链表是 `2 -> 4 -> 6 -> 8 -> 10`，尾节点 `10` 的 `next` 指针指回了节点 `6`。这里从头节点 `2` 到入口 `6` 的距离是 $a = 2$，环 `6 -> 8 -> 10 -> 6` 的周长是 3。

第一阶段开始时，`slow` 和 `fast` 都站在 `2` 上。第 1 步后 `slow = 4`、`fast = 6`，第 2 步后 `slow = 6`、`fast = 10`，第 3 步后 `slow = 8`、`fast = 8`，两人在节点 `8` 第一次相遇。

接下来进入第二阶段，咱们把 `finder` 放到头节点 `2`，`slow` 原地留在 `8`。同步走 1 步后，`finder` 来到 `4`，`slow` 从 `8` 来到 `10`。

两人再同步走 1 步，`finder` 来到 `6`，`slow` 也恰好从 `10` 绕回了 `6`。此时两个指针重合在节点 `6`，咱们精准抓到环的入口并直接返回它。

**复杂度分析**: `O(n)` / `O(1)` — 第一阶段慢指针进环不到一圈就会被追上，第二阶段新指针走完环前那一段就会相遇，总步数是 O(n)，额外只开了常数个指针变量。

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


def detect_cycle(head: Optional[ListNode]) -> Optional[ListNode]:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        assert slow is not None
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            finder = head
            while finder is not slow:
                assert finder is not None and slow is not None
                finder = finder.next
                slow = slow.next
            return finder
    return None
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

function detectCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let finder = head;
      while (finder !== slow) {
        finder = finder.next;
        slow = slow.next;
      }
      return finder;
    }
  }
  return null;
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

function detectCycle(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      let finder: ListNode | null = head;
      while (finder !== slow) {
        finder = finder!.next;
        slow = slow!.next;
      }
      return finder;
    }
  }
  return null;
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

    public ListNode detectCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                ListNode finder = head;
                while (finder != slow) {
                    finder = finder.next;
                    slow = slow.next;
                }
                return finder;
            }
        }
        return null;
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
    ListNode* detectCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                ListNode* finder = head;
                while (finder != slow) {
                    finder = finder->next;
                    slow = slow->next;
                }
                return finder;
            }
        }
        return nullptr;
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

func detectCycle(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			finder := head
			for finder != slow {
				finder = finder.Next
				slow = slow.Next
			}
			return finder
		}
	}
	return nil
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么慢指针刚进环，一定在走完第 1 圈之前就被快指针追上？**

慢指针刚踏进环入口时，快指针早就在环里了，两者顺着环的距离严格小于环的周长 L。之后每过一轮快指针都会追近 1 格，最多 L - 1 轮距离就归零了，这时慢指针连完整 1 圈都没跑完呢。

**Q: 如果环的入口正好就是头节点自己，第二阶段代码还能正常工作吗？**

完全没问题。当头节点就是入口时，环前距离 a 等于 0，快慢指针绕完一圈正好在头节点首次碰面。进了第二阶段，`finder` 和 `slow` 一开始就都指着 `head`，内层循环压根不用执行，直接返回 `head`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
