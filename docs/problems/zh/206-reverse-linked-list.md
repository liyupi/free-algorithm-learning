# #206 反转链表 (Reverse Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/reverse-linked-list/](https://leetcode.cn/problems/reverse-linked-list/)

反转链表是所有链表题的基础基本功，标准迭代做法靠 prev、curr 和 nextTemp 这 3 个指针逐个调转箭头方向。每次改指向前先用临时变量拉住后面的链表，再整体往后挪一步，只要 O(n) 时间和 O(1) 额外空间就能原地搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

![#206 反转链表 Whiteboard](../../../assets/whiteboard/prob-reverse-list-zh.jpg)

## 题目核心要求

给你一条单向链表的头节点，请你把整条链表的箭头方向彻底反过来，让原来的尾节点变成新的头节点，然后把这个新头节点返回出来。

反转链表几乎是面试里出镜率最高的链表基本功，后面的回文链表、两两交换、K 个一组翻转全都要拿它当零件来拼。如果允许额外开空间，把所有数字抄进数组再倒着重建一条新链表当然能跑通，但那样不仅白白多花 $O(n)$ 内存，也没真正练会原地改指针的手感。

想把整条链表原地掉个头，你可以想象一排单向拉手往前走的小朋友，每个人右手都搭在前一个人肩膀上。现在口令一响「全体向后转」，咱们从排头开始，挨个让每个人松开前面的手，转身去搭住后面人的肩膀。

写代码时咱们请出两个核心指针。`prev` 负责指着已经转身完成的那一截的新排头，刚开始谁都没转身，所以 `prev` 一开始是 `null`。`curr` 则指着眼前正准备转身的那个人。

动手改 `curr.next` 的那一瞬间，就是新手最容易翻车的坑！

如果直接把 `curr.next` 改指成 `prev`，那通往后面大部队的唯一连线就彻底断了，后面剩下的节点全都会走丢。

**所以在松手之前，咱们一定要先用一个临时变量 `nextTemp` 把 `curr.next` 牢牢牵住。**

牵稳了之后，就能放心把 `curr.next` 指向 `prev` 完成转身。接着让 `prev` 挪到 `curr`，`curr` 挪到刚才记住的 `nextTemp`，顺顺当当地处理下一个人。

等到 `curr` 走到 `null`，说明队伍里每个人的箭头都调转完毕。这时候 `prev` 刚好稳稳停在原来的最后一个节点上，直接返回它就行，连空链表和单节点链表都天然兼容，压根不用多写特殊判断。

## 手算推演示例

咱们拿一条 4 个节点的链表 `10 -> 20 -> 30 -> 40 -> null` 跟着指针一步步走。

一开始 `prev = null`，`curr = 10`。第 1 轮先让 `nextTemp` 拉住 `20`，把 `10.next` 改指向 `null`，接着 `prev` 变成 `10`，`curr` 挪到 `20`。

第 2 轮先让 `nextTemp` 拉住 `30`，把 `20.next` 指回 `10`，接着 `prev` 变成 `20`，`curr` 挪到 `30`。这时候翻好的前半截已经是 `20 -> 10 -> null`。

第 3 轮同理，记住 `40`，把 `30.next` 指回 `20`，更新 `prev = 30`、`curr = 40`。第 4 轮把 `40.next` 指回 `30`，更新 `prev = 40`、`curr = null`，循环结束返回 `prev`，拿到完整的 `40 -> 30 -> 20 -> 10 -> null`。

**复杂度分析**: `O(n)` / `O(1)` — 每个节点只被遍历和改一次指向，总时间是 O(n)。整个迭代只用了 3 个指针变量，额外空间是 O(1)。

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


def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev: Optional[ListNode] = None
    curr = head
    while curr is not None:
        next_temp = curr.next
        curr.next = prev
        prev = curr
        curr = next_temp
    return prev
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

function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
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

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr: ListNode | null = head;
  while (curr !== null) {
    const nextTemp: ListNode | null = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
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

    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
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
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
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

func reverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		nextTemp := curr.Next
		curr.Next = prev
		prev = curr
		curr = nextTemp
	}
	return prev
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 面试时写迭代法还是递归法更好？**

建议优先写迭代法，因为迭代法空间复杂度是严格的 O(1)，链表再长也不会把系统调用栈撑爆。如果面试官追问递归怎么写，再补一句先递归反转 `head.next` 后面的子链表，然后执行 `head.next.next = head` 和 `head.next = null`，同时点明递归会占 O(n) 栈空间。

**Q: 写递归反转链表时，为什么最后必须把 `head.next` 设成 `null`？**

执行完 `head.next.next = head` 之后，原来的头节点和第 2 个节点会手拉手互相指着对方，形成一个 2 个节点的小环。要是忘了把原头节点的 `next` 断开设为 `null`，后面遍历这条链表就直接死循环了。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
