# #148 排序链表 (Sort List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sort-list/](https://leetcode.cn/problems/sort-list/)

排序链表最契合的数据结构排序算法是归并排序。通过快慢指针定位链表中点并将左右两半彻底断开，分别递归排好序后再调用有序链表合并函数将两段拼回一条有序链表，整体时间复杂度严格稳定在 O(n log n)，自顶向下递归栈空间为 O(log n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n log n)` | `O(log n)` |

## 题目核心要求

给定一条乱序单向链表的头节点，请你将其中的所有节点按照数值从小到大的升序重新排列，并返回排序后的新头节点，要求时间复杂度达到 O(n log n)。

在数组上排序我们通常最先想到快速排序或堆排序，但把这些算法搬到单向链表上就会处处碰壁。堆排序严重依赖数组下标的随机访问能力，快速排序虽然能在链表上硬写，可最坏情况仍会退化到 $O(n^2)$。反观归并排序，它在数组上一直被诟病需要 $O(n)$ 的辅助拷贝数组，可一旦放到链表上，合并两段链表只需改改 `next` 指针就能原地完成，这个缺点瞬间消失，归并排序几乎就是为链表量身定制的。

要把归并排序干净地落在链表上，我们依然是在组合两个已经掌握的经典武器：快慢指针找中点，以及合并两个有序链表。当遇到空链表或者只有一个节点的链表时，它天然已经有序，直接返回即可作为递归终点。

在把链表一分为二的时候，有一个新手非常容易写出死循环的细节。假如当前子链表只剩下两个节点（比如 `4 -> 2`），如果快慢指针都从 `head` 出发且循环条件写成 `fast && fast.next`，那么 `slow` 会走到第二个节点 `2`，如果我们从 `slow` 处拆分，左边还是 `4 -> 2` 而右边变成了空，递归就会陷入无限死循环！

解决这个陷阱的办法非常优雅：初始化时我们让 `slow = head` 而 `fast = head.next`，再执行 `while (fast !== null && fast.next !== null)`。这样一来，哪怕链表只有两个节点，`slow` 也会稳稳停在第一个节点上。此时我们记录右半段的起点 `mid = slow.next`，然后果断把 `slow.next` 置为 `null` 彻底断开两段联系，接着分别递归排序左半段和右半段，最后把两段排好序的链表合并起来就大功告成了。

## 手算推演示例

我们来追踪乱序链表 `7 -> 3 -> 9 -> 1 -> 5` 的归并排序全过程。

第一层拆分时，`slow` 从 `7` 出发，`fast` 从 `3` 出发。循环走完后 `slow` 停在 `9`，我们从 `9` 后面断开，拆出左半段 `7 -> 3 -> 9` 和右半段 `1 -> 5`。

进入左半段 `7 -> 3 -> 9`，继续拆分成 `7 -> 3` 与 `9`。其中 `7 -> 3` 拆成单节点 `7` 和 `3`，合并后得到 `3 -> 7`；再把 `3 -> 7` 与 `9` 合并，左半段排序完成变成 `3 -> 7 -> 9`。

进入右半段 `1 -> 5`，拆成单节点 `1` 和 `5`，合并后得到 `1 -> 5`。

最后在顶层合并有序的 `3 -> 7 -> 9` 和 `1 -> 5`，拉链式比对节点大小后输出最终的升序链表 `1 -> 3 -> 5 -> 7 -> 9`。

**复杂度分析**: `O(n log n)` / `O(log n)` — 链表每次从正中间均匀分成两半，递归树高度为 O(log n)，每一层所有子链表合计合并耗时 O(n)，总时间严格为 O(n log n)，递归调用栈占用 O(log n) 空间。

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


def _merge_two(
    l1: Optional[ListNode], l2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy
    while l1 is not None and l2 is not None:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 is not None else l2
    return dummy.next


def sort_list(head: Optional[ListNode]) -> Optional[ListNode]:
    if head is None or head.next is None:
        return head

    slow = head
    fast: Optional[ListNode] = head.next
    while fast is not None and fast.next is not None:
        assert slow.next is not None
        slow = slow.next
        fast = fast.next.next

    mid = slow.next
    slow.next = None

    left = sort_list(head)
    right = sort_list(mid)
    return _merge_two(left, right)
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

function mergeTwo(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 !== null ? l1 : l2;
  return dummy.next;
}

function sortList(head) {
  if (head === null || head.next === null) {
    return head;
  }

  let slow = head;
  let fast = head.next;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  const mid = slow.next;
  slow.next = null;

  const left = sortList(head);
  const right = sortList(mid);
  return mergeTwo(left, right);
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

function mergeTwo(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 !== null ? l1 : l2;
  return dummy.next;
}

function sortList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) {
    return head;
  }

  let slow: ListNode = head;
  let fast: ListNode | null = head.next;
  while (fast !== null && fast.next !== null) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  const mid = slow.next;
  slow.next = null;

  const left = sortList(head);
  const right = sortList(mid);
  return mergeTwo(left, right);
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

    private ListNode mergeTwo(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                tail.next = l1;
                l1 = l1.next;
            } else {
                tail.next = l2;
                l2 = l2.next;
            }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }

    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) {
            return head;
        }

        ListNode slow = head;
        ListNode fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        ListNode mid = slow.next;
        slow.next = null;

        ListNode left = sortList(head);
        ListNode right = sortList(mid);
        return mergeTwo(left, right);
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
    ListNode* mergeTwo(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        while (l1 != nullptr && l2 != nullptr) {
            if (l1->val <= l2->val) {
                tail->next = l1;
                l1 = l1->next;
            } else {
                tail->next = l2;
                l2 = l2->next;
            }
            tail = tail->next;
        }
        tail->next = (l1 != nullptr) ? l1 : l2;
        return dummy.next;
    }

public:
    ListNode* sortList(ListNode* head) {
        if (head == nullptr || head->next == nullptr) {
            return head;
        }

        ListNode* slow = head;
        ListNode* fast = head->next;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        ListNode* mid = slow->next;
        slow->next = nullptr;

        ListNode* left = sortList(head);
        ListNode* right = sortList(mid);
        return mergeTwo(left, right);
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

func mergeTwo(l1, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	for l1 != nil && l2 != nil {
		if l1.Val <= l2.Val {
			tail.Next = l1
			l1 = l1.Next
		} else {
			tail.Next = l2
			l2 = l2.Next
		}
		tail = tail.Next
	}
	if l1 != nil {
		tail.Next = l1
	} else {
		tail.Next = l2
	}
	return dummy.Next
}

func sortList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}

	slow, fast := head, head.Next
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	mid := slow.Next
	slow.Next = nil

	left := sortList(head)
	right := sortList(mid)
	return mergeTwo(left, right)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 面试官追问进阶要求：怎么把额外空间从 O(log n) 进一步降到严格的 O(1)？**

我们可以把自顶向下的递归归并改成自底向上的迭代归并。先统计链表总长度 n，接着用步长 subLen 从 1 开始每次翻倍（1、2、4、8...），每一轮把相邻的两段长度为 subLen 的子链表截断下来合并并接回主链。因为完全消除了递归调用栈，额外空间就会降到严格的 O(1)。

**Q: 链表的归并排序是稳定排序吗？**

只要我们在合并两个有序链表时使用 <= 比较（也就是值相等时优先选取左半段的节点），整个归并排序就能严格保持相等元素原有的先后顺序，属于稳定排序。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
