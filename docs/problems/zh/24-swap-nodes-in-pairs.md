# #24 两两交换链表中的节点 (Swap Nodes in Pairs)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/24-swap-nodes-in-pairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/swap-nodes-in-pairs/](https://leetcode.cn/problems/swap-nodes-in-pairs/)

两两交换链表中的节点采用虚拟头节点配前驱指针 prev 的迭代做法。每轮锁住相邻的两个节点 first 和 second 后，按 prev 指向 second、first 指向后续链表、second 指向 first 的三步顺序完成互换，再把 prev 移到 first 继续下一对，时间 O(n)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

给你一条单向链表，请你把每两个相邻的节点两两互换位置。注意不能偷懒只交换节点里存的数值，必须真的去调整节点的指针连接，如果最后落单一个节点就让它原地不动。

这道题刚好卡在「反转链表」和「K 个一组翻转链表」中间，用来练手局部改指针特别合适。题目专门不让你偷懒只换节点的 `val` 值，要求真刀真枪地改指针连线，这样在实际业务里，节点身上绑着的其他字段也能跟着整块搬家。

想象一排两两搭档跳舞的小朋友要互换前后位，不能把胸前号码牌摘下来对调，得真人换位置。鱼皮平时带新人写这类局部重排题时，最常提醒大家的一个翻车点，就是只顾着盯眼前要换的 `first` 和 `second`，忘了前面那个节点还死死指着老的 `first`，结果换完链条立马就断了！

**想不掉链子，咱们就得请出虚拟头节点 `dummy` 和前驱指针 `prev`。**

加 `dummy` 是因为第 1 个和第 2 个节点互换后，整条链表的头节点会变。而 `prev` 就像站在这一对搭档正前方的带队老师，每轮动手前先看一眼 `prev.next` 和 `prev.next.next` 是不是都在，确认后面凑得齐一对，再用 `first` 和 `second` 把这两个节点锁住。

接下来就是三步标准改线动作，顺序千万别乱！先把前驱 `prev.next` 指向新排头 `second`，再把即将退到第二位的 `first.next` 接到 `second.next` 上牢牢牵住后面的大部队，最后把 `second.next` 指回 `first`。

三步走完，原来的 `first` 已经跑到这一对的后面去了，刚好紧挨着下一对节点。咱们顺手把 `prev` 挪到 `first`，就能稳稳当当进入下一轮，末尾要是有落单节点也会自动停下不动。

## 手算推演示例

咱们来走一遍奇数长度的链表 `11 -> 22 -> 33 -> 44 -> 55`。挂上虚拟头节点后是 `dummy -> 11 -> 22 -> 33 -> 44 -> 55`，一开始 `prev = dummy`。

第 1 轮锁住 `first = 11`、`second = 22`。按三步改线，`dummy.next` 指向 `22`，`11.next` 指向 `33`，`22.next` 指回 `11`。链表变成 `dummy -> 22 -> 11 -> 33 -> 44 -> 55`，咱们把 `prev` 挪到 `11`。

第 2 轮看到 `11` 后面还有 `33` 和 `44`，锁住 `first = 33`、`second = 44`。三步改线后，`11.next` 指向 `44`，`33.next` 指向 `55`，`44.next` 指回 `33`。链表变成 `dummy -> 22 -> 11 -> 44 -> 33 -> 55`，咱们把 `prev` 挪到 `33`。

第 3 轮一看，`prev.next` 是 `55`，但 `prev.next.next` 是 `null`，只剩一个落单节点，循环直接结束。返回 `dummy.next`，妥妥拿到 `22 -> 11 -> 44 -> 33 -> 55`。

**复杂度分析**: `O(n)` / `O(1)` — 每轮循环搞定 2 个节点，整条链表只线性遍历一遍，时间是 O(n)。整个过程只开了常数个指针变量，空间复杂度 O(1)。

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


def swap_pairs(head: Optional[ListNode]) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    prev = dummy

    while prev.next is not None and prev.next.next is not None:
        first = prev.next
        second = first.next

        prev.next = second
        first.next = second.next
        second.next = first

        prev = first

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

function swapPairs(head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first = prev.next;
    const second = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
  }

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

function swapPairs(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy;

  while (prev.next !== null && prev.next.next !== null) {
    const first: ListNode = prev.next;
    const second: ListNode = prev.next.next;

    prev.next = second;
    first.next = second.next;
    second.next = first;

    prev = first;
  }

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
        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    public ListNode swapPairs(ListNode head) {
        ListNode dummy = new ListNode(0, head);
        ListNode prev = dummy;

        while (prev.next != null && prev.next.next != null) {
            ListNode first = prev.next;
            ListNode second = first.next;

            prev.next = second;
            first.next = second.next;
            second.next = first;

            prev = first;
        }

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
    ListNode(int x, ListNode* nxt) : val(x), next(nxt) {}
};

class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* prev = &dummy;

        while (prev->next != nullptr && prev->next->next != nullptr) {
            ListNode* first = prev->next;
            ListNode* second = first->next;

            prev->next = second;
            first->next = second->next;
            second->next = first;

            prev = first;
        }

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

func swapPairs(head *ListNode) *ListNode {
	dummy := &ListNode{Next: head}
	prev := dummy

	for prev.Next != nil && prev.Next.Next != nil {
		first := prev.Next
		second := first.Next

		prev.Next = second
		first.Next = second.Next
		second.Next = first

		prev = first
	}

	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 交换完一对节点后，为什么 `prev` 要挪到 `first`，不挪到 `second`？**

因为互换之后两人的位置对调了，现在顺序变成了 `prev -> second -> first -> 后续节点`。紧挨着下一对节点站在后面的是原来的 `first`，把 `prev` 移过去才能稳稳当下一对的前驱。

**Q: 这道题的递归写法和迭代写法比起来，各自有什么特点？**

递归写法确实精炼，交换头两个节点后直接让原头节点接上 `swapPairs(second.next)` 的返回值就行，但递归深度有 n / 2，会吃掉 O(n) 的调用栈空间。迭代法靠虚拟头节点把空间稳稳压在 O(1)，在实际项目和面试里都更吃香。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
