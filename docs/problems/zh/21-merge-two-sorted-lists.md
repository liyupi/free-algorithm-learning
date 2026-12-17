# #21 合并两个有序链表 (Merge Two Sorted Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-two-sorted-lists/](https://leetcode.cn/problems/merge-two-sorted-lists/)

合并两个有序链表的最优迭代写法会准备一个虚拟头节点 dummy 和尾指针 tail。每轮比较两条链表当前排头节点的大小，把小的直接接到 tail 后面并往前推进，最后把还没走完的那条链表整段接上去，时间复杂度 O(m + n)，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## 题目核心要求

给你两条已经按从小到大排好队的单向链表，请你把里面的节点合并成一条新的升序链表，并把合并后的头节点返回出来。

想象一下，鱼皮在游乐场门口当检票员，面前排着两支早就按身高从矮到高站好的小朋友队伍，现在要把两队合成一支有序大队。你会怎么合并？

当然是每次只看两队排在最前面的两个小朋友，谁更矮就让谁先站进新队伍！这道题不光是归并排序的核心零件，更是你学会「虚拟头节点」这个链表神技的最佳入门题。

如果不用虚拟头节点，咱们写代码时一上来就得写一堆判断，比如「list1 是不是空的」「list2 是不是空的」「新队伍第一个人到底该放谁」，写起来又啰嗦又容易漏掉边界。

**引入一个虚拟头节点 `dummy`，就像提前在新队伍最前面摆了一张占位板凳，所有烦人的开头特判瞬间消失。**

咱们让尾指针 `tail` 一开始坐在 `dummy` 上，永远指着新队伍的最后一个人。只要 `list1` 和 `list2` 两队都还有人，就比一下两位排头兵的数值，把小的那个直接挂到 `tail.next` 后面。

挂完之后，把被选中的那支队伍往后挪一步，顺手把 `tail` 也挪到刚接上来的新尾巴上。

这种「拉链式」拼接会一直跑到其中一队先空掉为止。剩下的另一队原本就已经按升序排好队了，而且每个人肯定都比新队伍里现有的人大，压根不用再写循环挨个挪，直接把剩下那一整条挂到 `tail.next` 后面就行。

最后咱们把 `dummy.next` 返回出去，那张临时占位板凳功成身退。全程直接复用原来的节点对象，连一个多余的业务节点都没新建，省内存又利索！

## 手算推演示例

假设 `list1` 是 `2 -> 5 -> 9`，`list2` 是 `1 -> 6 -> 8 -> 12`。

一开始 `tail` 停在 `dummy` 上。第 1 轮比对 `2` 和 `1`，把 `1` 接到 `dummy` 后面，`list2` 挪到 `6`。第 2 轮比对 `2` 和 `6`，接入 `2`，`list1` 挪到 `5`。

第 3 轮比对 `5` 和 `6`，接入 `5`，`list1` 挪到 `9`。第 4 轮比对 `9` 和 `6`，接入 `6`，`list2` 挪到 `8`。

第 5 轮比对 `9` 和 `8`，接入 `8`，`list2` 挪到 `12`。第 6 轮比对 `9` 和 `12`，接入 `9`，此时 `list1` 已经空了，循环结束。

最后咱们把 `list2` 剩下的 `12` 直接挂到节点 `9` 后面，从 `dummy.next` 出发就是完整的升序链表 `1 -> 2 -> 5 -> 6 -> 8 -> 9 -> 12`。

**复杂度分析**: `O(m + n)` / `O(1)` — 每轮循环都会把两条链表里的一个节点永久接进结果链表，最多执行 m + n 次，额外只用了 dummy 和 tail 两个指针。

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

**Q: 比较节点值时写 `list1.val <= list2.val` 和写 `list1.val < list2.val` 有区别吗？**

单看数字序列输出确实一模一样，但写成 `<=` 可以保住合并的稳定性，遇到一样大的元素时会优先把第 1 条链表的节点排在前面。以后你要是把这个函数拿去做链表归并排序，加上这个等号就能让整个排序变成稳定排序。

**Q: 为什么这道题更推荐迭代写法，不太建议用递归？**

递归写法虽然只要六七行，可每处理一个节点就要往系统调用栈里压一层，空间复杂度会退化到 O(m + n)。要是两条链表各有 10 万个节点，递归直接就爆栈报错了，而迭代写法稳稳维持在 O(1) 额外空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
