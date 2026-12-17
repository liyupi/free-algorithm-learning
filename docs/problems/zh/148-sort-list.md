# #148 排序链表 (Sort List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sort-list/](https://leetcode.cn/problems/sort-list/)

排序链表最契合的排序算法是归并排序。先用快慢指针找到链表中点并把左右两半彻底断开，分别递归排好序后再调用有序链表合并函数拼回一条升序链表，整体时间复杂度严格稳定在 O(n log n)，自顶向下递归栈空间为 O(log n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n log n)` | `O(log n)` |

## 题目核心要求

给你一条乱序单向链表的头节点，请你把里面的节点按数值从小到大重新排好序，再返回排好后的新头节点，而且要求时间复杂度达到 O(n log n)。

在数组上排序，大家一般最先想到快排或者堆排序，可把它们搬到单向链表上立马处处碰壁。堆排序特别依赖数组下标随机访问，快排硬搬到链表上最坏还是会退化到 $O(n^2)$。

反观归并排序，在数组上一直被吐槽要额外开一块 $O(n)$ 的辅助拷贝数组。可一旦放到链表上，合并两段链表只要改改 `next` 指针就能原地完成，这个缺点瞬间消失，简直是为链表量身定做的！

你可以想象鱼皮在整理一摞打乱顺序的面试鸭题卡。先把卡片从正中间掰成两半，左边递归排好，右边递归排好，最后把两叠排好序的卡片拉链式合到一起。落到代码里，就是把「快慢指针找中点」和「合并两个有序链表」这两件老装备拼起来。

遇到空链表或者只有 1 个节点时，它本来就是有序的，直接返回当作递归终点。

**把链表一分为二时，藏着一个新手极易踩中的死循环大坑！**

假如当前链表只剩 2 个节点（比如 `4 -> 2`），如果你让 `slow` 和 `fast` 都从 `head` 出发且循环判断 `fast` 和 `fast.next` 都不为空，`slow` 会走到第 2 个节点 `2`。这时你要是从 `slow` 后面断开，左边还是 `4 -> 2`、右边变成空，递归立马无限原地打转！

想稳稳避开这个坑特别简单，初始化时咱们让 `slow = head`，同时让 `fast` 先迈一步站在 `head.next` 上。

只要 `fast` 和 `fast.next` 都不为空就继续推进，这样哪怕只剩 2 个节点，`slow` 也会稳稳停在第 1 个节点上。咱们先记下右半段起点 `mid = slow.next`，再果断把 `slow.next` 设为 `null` 彻底切断，分别递归排好左右两半后一合并就大功告成。

## 手算推演示例

咱们来走一遍乱序链表 `7 -> 3 -> 9 -> 1 -> 5` 的归并排序全过程。

第一层拆分时，`slow` 从 `7` 出发，`fast` 从 `3` 出发。循环停下后 `slow` 落在 `9`，咱们从 `9` 后面切断，拆成左半段 `7 -> 3 -> 9` 和右半段 `1 -> 5`。

先排左半段 `7 -> 3 -> 9`，继续拆成 `7 -> 3` 和 `9`。`7 -> 3` 拆成单节点合并得到 `3 -> 7`，再和 `9` 合并，左半段变成 `3 -> 7 -> 9`。

再排右半段 `1 -> 5`，拆成单节点 `1` 和 `5`，合并后还是 `1 -> 5`。

最后回到顶层，把有序的 `3 -> 7 -> 9` 和 `1 -> 5` 像拉拉链一样合在一起，顺顺当当输出最终的升序链表 `1 -> 3 -> 5 -> 7 -> 9`。

**复杂度分析**: `O(n log n)` / `O(log n)` — 链表每次从正中间均匀劈成两半，递归深度是 O(log n)，每一层所有子链表加起来合并耗时 O(n)，所以总时间严格是 O(n log n)，递归调用栈占 O(log n) 空间。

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

**Q: 如果面试官追问怎么把额外空间从 O(log n) 进一步降到严格的 O(1)，该怎么做？**

可以把自顶向下的递归归并改成自底向上的迭代归并。先数出链表总长度 n，再让步长 `subLen` 从 1 开始每轮翻倍（比如 1、2、4、8 等等），每轮把相邻两段长度为 `subLen` 的子链表截下来合并并接回主链。彻底去掉递归调用栈之后，额外空间就降到了严格的 O(1)。

**Q: 链表的归并排序是稳定排序吗？**

是的。只要咱们在合并两个有序链表时用 `<=` 比较，遇到一样大的值优先选左半段的节点，相等元素原来的先后顺序就绝对不会被打乱，属于标准的稳定排序。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
