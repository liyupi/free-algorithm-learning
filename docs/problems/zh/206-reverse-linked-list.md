# #206 反转链表 (Reverse Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/reverse-linked-list/](https://leetcode.cn/problems/reverse-linked-list/)

反转链表是所有链表题的基础模块，标准迭代解法利用 prev、curr 和 next 三个指针逐个翻转节点的指向。在断开当前节点与后继节点的连接之前先用临时变量保存后继节点，随后整体右移，只需 O(n) 时间和 O(1) 额外空间即可原地完成反转。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(n)` | `O(1)` |

![#206 反转链表 Whiteboard](../../../assets/whiteboard/prob-reverse-list-zh.jpg)

## 题目核心要求

给定一条单向链表的头节点，请你将整条链表的连接方向彻底倒转过来，让原本的尾节点变成新的头节点，并返回这个新头节点。

反转链表几乎是技术面试里出现频率最高的链表基本功，后面的回文链表、两两交换以及 K 个一组翻转全部建立在它之上。如果允许使用额外空间，我们可以把所有节点的值先收集到数组里再倒序重建一条新链表，但这样做不仅浪费了 $O(n)$ 内存，也没有真正掌握原地修改指针的能力。

要原地调转整条链表的方向，其实就像把一列单向拉手的小朋友逐个转身去拉身后的人。我们维护两个核心指针，用 `prev` 记录已经翻转完成的那一段的新头节点（刚开始还没有节点完成翻转，所以 `prev` 初始化为 `null`），用 `curr` 指向眼前正准备调转方向的当前节点。

在修改 `curr.next` 的那一瞬间，整道题最容易翻车的细节就出现了。一旦我们直接把 `curr.next` 改指成 `prev`，通往后面剩余链表的唯一桥梁就彻底断掉了，后面的所有节点都会丢失。因此我们在动手改指针之前，必须先用一个临时变量 `nextTemp` 把 `curr.next` 牢牢抓住，然后放心把 `curr.next` 指向 `prev`，最后再让 `prev` 移动到 `curr`，`curr` 移动到 `nextTemp`，顺利进入下一轮。

当 `curr` 走到 `null` 时，链表里的每一个箭头都已经反向指好，此时 `prev` 正好停在原来的最后一个节点上，也就是反转后的新头节点。这种写法同时天然兼容空链表和单节点链表，不需要写任何额外的特殊分支。

## 手算推演示例

我们用一条 4 个节点的链表 `10 -> 20 -> 30 -> 40 -> null` 来跟着指针走一遍。

初始状态下，`prev = null`，`curr = 10`。第一轮我们先把 `nextTemp` 指向 `20`，接着把 `10.next` 改指向 `null`，随后 `prev` 变成 `10`，`curr` 变成 `20`。

第二轮我们把 `nextTemp` 指向 `30`，让 `20.next` 指向 `10`，接着 `prev` 来到 `20`，`curr` 来到 `30`，此时已完成的部分是 `20 -> 10 -> null`。

第三轮同样先记住 `40`，把 `30.next` 指向 `20`，更新 `prev = 30` 且 `curr = 40`。第四轮把 `40.next` 指向 `30`，更新 `prev = 40`，而 `curr` 变成 `null`，循环结束。我们返回 `prev`，得到的完整链表正是 `40 -> 30 -> 20 -> 10 -> null`。

**复杂度分析**: `O(n)` / `O(1)` — 每个节点只被访问和修改指针一次，总时间为线性 O(n)，迭代过程只使用了三个指针变量，额外空间为常数 O(1)。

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

建议优先写迭代法，因为迭代法空间复杂度是严格的 O(1)，不会因为链表长达几万个节点而触发调用栈溢出。如果面试官追问递归写法，你可以补充说明递归先反转 head.next 之后的子链表，再执行 head.next.next = head 和 head.next = null，其空间复杂度为 O(n)。

**Q: 在写递归反转链表时，为什么最后必须把 head.next 置为 null？**

在执行 head.next.next = head 之后，原来的头节点和第二个节点之间会互相指着对方，形成一个长度为 2 的小环。如果我们忘记把原来的头节点的 next 设为 null，后续遍历这条反转后的链表就会陷入死循环。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
