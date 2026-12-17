# #21 合并两个有序链表 (Merge Two Sorted Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-two-sorted-lists/](https://leetcode.cn/problems/merge-two-sorted-lists/)

合并两个有序链表的最优迭代写法使用一个虚拟头节点 dummy 和尾指针 tail，每次比较两条链表当前头节点的大小，将较小者直接接到 tail 后面并推进指针，最后把尚未耗尽的那条链表整段挂接上去，时间复杂度 O(m + n)，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## 题目核心要求

给定两条已经按照从小到大顺序排列好的单向链表，请你把它们的所有节点拼接成一条新的升序链表，并返回合并后的头节点。

合并两条有序链表是归并排序的核心组件，也是学会使用“虚拟头节点”技巧的最佳入门题。如果不用虚拟头节点，我们在动手合并之前就得先判断哪条链表为空、哪条链表的第一个节点更小，专门写一段额外的代码来初始化结果链表的头节点，不仅显得啰嗦，还很容易遗漏空链表的边界情况。

引入虚拟头节点 `dummy` 之后，一切立刻变得干净利落。我们先创建一个临时的 `dummy` 节点站在新链表的最前面，再准备一个始终指向新链表末尾的 `tail` 指针，刚开始让 `tail` 指向 `dummy`。接下来，只要两条链表 `list1` 和 `list2` 都没有走完，我们就比较两者当前的节点数值，把数值较小的那个节点直接挂到 `tail.next` 后面，同时把被选中的那条链表指针往前推一步，再把 `tail` 也顺势推进到刚挂上去的新尾巴上。

这种“拉链式”拼接会一直持续到其中一条链表率先变成 `null`。此时另一条链表里剩下的节点本身就已经有序，而且全部大于等于我们已经拼好的所有节点，所以我们完全不需要继续写循环一个个遍历，只要一句 `tail.next = list1 !== null ? list1 : list2`，就能把整段剩余尾巴一次性挂接上去。

最后我们直接返回 `dummy.next`，这个虚拟头节点功成身退。整个过程直接复用原来的节点对象，不新建任何多余的业务节点，既省内存又非常优雅。

## 手算推演示例

假设 `list1` 是 `2 -> 5 -> 9`，`list2` 是 `1 -> 6 -> 8 -> 12`。

刚开始 `tail` 停在 `dummy` 上。第一轮比较 `2` 和 `1`，较小的是 `1`，我们把 `1` 接到 `dummy` 后面，`list2` 前进到 `6`。第二轮比较 `2` 和 `6`，接入 `2`，`list1` 前进到 `5`。

第三轮比较 `5` 和 `6`，接入 `5`，`list1` 前进到 `9`。第四轮比较 `9` 和 `6`，接入 `6`，`list2` 前进到 `8`。第五轮比较 `9` 和 `8`，接入 `8`，`list2` 前进到 `12`。第六轮比较 `9` 和 `12`，接入 `9`，此时 `list1` 变成了 `null`，循环退出。

最后我们把 `list2` 剩下的整段 `12` 直接挂到节点 `9` 后面，从 `dummy.next` 出发就得到了最终的升序链表 `1 -> 2 -> 5 -> 6 -> 8 -> 9 -> 12`。

**复杂度分析**: `O(m + n)` / `O(1)` — 循环每次都会把两条链表中的一个节点永久接入结果链表，最多执行 m + n 次，且只使用了 dummy 和 tail 两个辅助指针。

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


def merge_two_lists(
    list1: Optional[ListNode], list2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy

    while list1 is not None and list2 is not None:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next

    tail.next = list1 if list1 is not None else list2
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

function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  tail.next = list1 !== null ? list1 : list2;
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

function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }

  tail.next = list1 !== null ? list1 : list2;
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
    }

    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;

        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }

        tail.next = (list1 != null) ? list1 : list2;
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
};

class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;

        while (list1 != nullptr && list2 != nullptr) {
            if (list1->val <= list2->val) {
                tail->next = list1;
                list1 = list1->next;
            } else {
                tail->next = list2;
                list2 = list2->next;
            }
            tail = tail->next;
        }

        tail->next = (list1 != nullptr) ? list1 : list2;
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

func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy

	for list1 != nil && list2 != nil {
		if list1.Val <= list2.Val {
			tail.Next = list1
			list1 = list1.Next
		} else {
			tail.Next = list2
			list2 = list2.Next
		}
		tail = tail.Next
	}

	if list1 != nil {
		tail.Next = list1
	} else {
		tail.Next = list2
	}
	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 比较节点值时写 list1.val <= list2.val 和写 list1.val < list2.val 有区别吗？**

对于纯整数来说最终输出序列完全相同，但写成 <= 可以保持合并的稳定性，也就是说当两条链表出现相等元素时，优先保留第一条链表里的节点在前面。如果我们后续把这个函数用到归并排序中，使用 <= 就能让整个归并排序成为稳定排序。

**Q: 为什么这道题更推荐迭代解法而不是递归解法？**

递归解法虽然只需六七行代码，但每次递归都会把当前栈帧压入系统调用栈，空间复杂度会退化到 O(m + n)。一旦两条链表各有十万个节点，递归就会直接触发栈溢出，而迭代写法始终保持稳定的 O(1) 额外空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
