# #142 环形链表 II (Linked List Cycle II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/142-linked-list-cycle-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/linked-list-cycle-ii/](https://leetcode.cn/problems/linked-list-cycle-ii/)

环形链表 II 在 Floyd 快慢指针相遇后增加第二阶段双指针同步前进。第一次相遇后将新指针放回链表头部，与停留在相遇点的慢指针同时每次前进 1 步，由距离推导公式可知两者必然在环的入口节点相遇，时间复杂度 O(n) 且空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给定一条可能存在环路的单向链表头节点，请你找出链表开始进入环的那个入口节点并返回它；如果整条链表没有环，就返回空。

上一道题只需要回答链表有没有环，而这道升级版要求我们精准指出环的入口究竟是哪一个节点。如果允许额外开辟内存，我们可以沿用哈希集合的方法，一路遍历一路记录节点，第一次重复遇到的那个节点天然就是环的入口，不过这样做需要消耗 $O(n)$ 空间。

为了把额外空间压缩到 $O(1)$，我们继续请出 Floyd 快慢指针，只不过这次我们需要揭开相遇位置背后隐藏的数学规律。我们先用同样的方式让慢指针每次走 1 步、快指针每次走 2 步，直到两者在环内某处首次碰面。如果快指针中途遇到了 `null`，那就直接返回 `null` 表示没有环。

现在我们把链表分成三段距离来算一笔账。假设从头节点走到环入口的距离是 $a$，从环入口顺着走到首次相遇点的距离是 $b$，从相遇点继续沿着环走回入口的剩余弧长是 $c$，那么整个环的周长就是 $b + c$。当快慢指针首次相遇时，慢指针走过的路程是 $a + b$，而快指针已经在环里多绕了 $k$ 圈（$k \ge 1$），走过的总路程是 $a + k(b + c) + b$。

因为快指针的速度始终是慢指针的两倍，所以快指针走过的距离恰好等于慢指针的两倍，也就是 $2(a + b) = a + k(b + c) + b$。把等式两边同时消去一个 $a + b$ 之后，我们得到一个非常漂亮的关系式：$a = (k - 1)(b + c) + c$。

这个等式直接给出了第二阶段的操作方法。等式左边是从链表头出发走向入口的距离 $a$，等式右边是从相遇点出发绕环 $k - 1$ 整圈之后再走剩余弧长 $c$ 恰好回到入口的距离。因此我们只需要派一个新指针 `finder` 从 `head` 出发，同时让留在相遇点的 `slow` 也继续往前走，两人每次都迈出 1 步，最后他们必定会在环的入口节点准时汇合。

## 手算推演示例

假设链表是 `2 -> 4 -> 6 -> 8 -> 10`，其中尾节点 `10` 的 `next` 指针指回了节点 `6`。这里从头节点 `2` 到入口 `6` 的距离 $a = 2$，环 `6 -> 8 -> 10 -> 6` 的周长是 3。

第一阶段开始时，`slow` 和 `fast` 都在 `2`。第 1 步后 `slow = 4`、`fast = 6`；第 2 步后 `slow = 6`、`fast = 10`；第 3 步后 `slow = 8`、`fast = 8`，两者在节点 `8` 首次相遇。

紧接着进入第二阶段，我们让 `finder` 站在头节点 `2`，而 `slow` 留在相遇点 `8`。两人同步前进 1 步后，`finder` 来到 `4`，`slow` 从 `8` 来到 `10`。两人再同步前进 1 步后，`finder` 来到 `6`，`slow` 也恰好从 `10` 绕回 `6`。此时两者指向同一个节点 `6`，我们顺利找出环的入口并返回它。

**复杂度分析**: `O(n)` / `O(1)` — 第一阶段慢指针在进环后一圈内被追上，第二阶段新指针只需走过环前路径即可相遇，总步数为线性 O(n)，额外空间仅为常数个指针 O(1)。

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

**Q: 为什么慢指针在第一阶段进入环后，一定在走完第一圈之前就被快指针追上？**

当慢指针刚刚踏入环入口时，快指针已经在环内的某个位置，两者沿环顺向的距离严格小于环的周长 L。此后每经过一轮，快指针都比慢指针多走 1 步，因此最多经过 L - 1 轮快指针就会把距离缩小到 0，此时慢指针连完整的一圈都还没有走完。

**Q: 如果环的入口正好就是头节点本身，第二阶段的代码还能正确工作吗？**

完全可以。当头节点就是入口时，环前距离 a 为 0，快慢指针绕完一整圈后恰好在头节点本身首次相遇。进入第二阶段时 finder 和 slow 都指向 head，内层循环一次都不执行就会直接返回 head。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
