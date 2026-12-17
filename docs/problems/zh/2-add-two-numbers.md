# #2 两数相加 (Add Two Numbers)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/add-two-numbers/](https://leetcode.cn/problems/add-two-numbers/)

两数相加直接模拟小学竖式加法就能搞定。链表头刚好是个位，咱们准备一个虚拟头节点和进位变量 carry，同步遍历两条链表逐位相加建新节点，并把 carry > 0 也放进循环条件里兜底处理最高位进位，时间复杂度 O(max(m, n))。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(max(m, n))` | `O(1)` |

## 题目核心要求

给你两个用单向链表存着的非负整数，链表从头到尾是反着存的，也就是最前面是个位，往后依次是十位、百位直到最高位。请你把这两个大数加起来，结果也按同样的逆序链表返回。

刚上手这道题时，很多人第一反应是把两条链表先拼回普通整数，拿加号算完再拆成链表。数字小的时候确实好使，可只要链表长到几十位甚至上百位，64 位整数直接溢出报错，这条路压根走不通。

换个角度想想，题目故意把数字倒着存进链表，其实是在偷偷帮咱们省事！

回想一下鱼皮小时候在算术本上列竖式算加法，不管多大的数，永远都是从最右边的个位开始加，满十再往前面进一。既然现在链表头本来就是个位，咱们连反转链表都省了，直接从两条链表头部齐步往后扫，一位一位模拟竖式就行。

具体写起来特别顺手。咱们先准备一个虚拟头节点 `dummy` 和尾指针 `tail` 来接新节点，再开一个变量 `carry` 记上一位传过来的进位，初始为 0。

每一轮循环，咱们从 `l1` 和 `l2` 里取出当前位的数字，哪条链表先走空了就把那一位当成 0 补齐，然后把两个数字加上 `carry` 算出当前总和 `sum`。

接着把个位数 `sum % 10` 放进新节点挂到 `tail` 后面，再把新的进位 `carry` 更新成 `Math.floor(sum / 10)`，同时把还没走空的链表指针往后推一格。

**整道题最容易漏掉的边界，是两条链表都走完了，偏偏最后一位满十留下了 `carry = 1`（比如 99 加 1 得到 100）。**

只要把循环条件写成「`l1` 非空、或者 `l2` 非空、或者 `carry > 0`」，最高位冒出来的那个 `1` 就会顺理成章在最后一轮自动补上，连循环外面的补丁代码都省了。

## 手算推演示例

咱们来算一遍 `246 + 187`，倒过来存成链表就是 `l1` 为 `6 -> 4 -> 2`，`l2` 为 `7 -> 8 -> 1`。

第 1 轮算个位，`6 + 7 + 0 = 13`，咱们把 `3` 挂到结果链表里，进位 `carry` 变成 `1`。

第 2 轮算十位，`4 + 8 + 1 = 13`，再挂一个 `3`，进位 `carry` 继续保持 `1`。

第 3 轮算百位，`2 + 1 + 1 = 4`，挂上 `4`，进位 `carry` 降回 `0`。这时两条链表都空了且 `carry` 为 0，循环收工返回 `3 -> 3 -> 4`，正好对应 `433`。

顺便看看边界情况，如果输入是 `9 -> 9` 和 `1`，两条链表都走空后 `carry` 还是 `1`，循环会自动多跑一轮把最高位的 `1` 挂上去，稳稳得到 `0 -> 0 -> 1`。

**复杂度分析**: `O(max(m, n))` / `O(1)` — 循环最多跑较长链表长度加 1 轮（最高位刚好进位时），时间复杂度是 O(max(m, n))。如果不算题目要求返回的结果链表，额外只用了常数个变量，辅助空间是 O(1)。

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


def add_two_numbers(
    l1: Optional[ListNode], l2: Optional[ListNode]
) -> Optional[ListNode]:
    dummy = ListNode(0)
    tail = dummy
    carry = 0

    while l1 is not None or l2 is not None or carry > 0:
        v1 = l1.val if l1 is not None else 0
        v2 = l2.val if l2 is not None else 0
        total = v1 + v2 + carry

        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next

        if l1 is not None:
            l1 = l1.next
        if l2 is not None:
            l2 = l2.next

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

function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const v1 = l1 !== null ? l1.val : 0;
    const v2 = l2 !== null ? l2.val : 0;
    const sum = v1 + v2 + carry;

    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1 !== null) l1 = l1.next;
    if (l2 !== null) l2 = l2.next;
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

function addTwoNumbers(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const v1 = l1 !== null ? l1.val : 0;
    const v2 = l2 !== null ? l2.val : 0;
    const sum = v1 + v2 + carry;

    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1 !== null) l1 = l1.next;
    if (l2 !== null) l2 = l2.next;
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
    }

    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        int carry = 0;

        while (l1 != null || l2 != null || carry > 0) {
            int v1 = (l1 != null) ? l1.val : 0;
            int v2 = (l2 != null) ? l2.val : 0;
            int sum = v1 + v2 + carry;

            carry = sum / 10;
            tail.next = new ListNode(sum % 10);
            tail = tail.next;

            if (l1 != null) l1 = l1.next;
            if (l2 != null) l2 = l2.next;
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
};

class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        int carry = 0;

        while (l1 != nullptr || l2 != nullptr || carry > 0) {
            int v1 = (l1 != nullptr) ? l1->val : 0;
            int v2 = (l2 != nullptr) ? l2->val : 0;
            int sum = v1 + v2 + carry;

            carry = sum / 10;
            tail->next = new ListNode(sum % 10);
            tail = tail->next;

            if (l1 != nullptr) l1 = l1->next;
            if (l2 != nullptr) l2 = l2->next;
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

func addTwoNumbers(l1 *ListNode, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	carry := 0

	for l1 != nil || l2 != nil || carry > 0 {
		v1, v2 := 0, 0
		if l1 != nil {
			v1 = l1.Val
			l1 = l1.Next
		}
		if l2 != nil {
			v2 = l2.Val
			l2 = l2.Next
		}
		sum := v1 + v2 + carry
		carry = sum / 10
		tail.Next = &ListNode{Val: sum % 10}
		tail = tail.Next
	}

	return dummy.Next
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目改成数字正着存（最高位在链表头），该怎么办？**

要是允许改动原链表，直接先把两条链表反转，套用这题代码算完再翻回来就行。如果不允许改原链表，就把两条链表的数字分别压进 2 个栈里，利用栈后进先出的特性从个位开始弹出来相加，再用头插法拼出结果链表。

**Q: 十进制两数相加时，进位 `carry` 最大会超过 1 吗？**

不会。每一位数字最大也就 9，哪怕上一位传过来进位 1，这一位加起来顶天也就 9 + 9 + 1 = 19，整除 10 之后进位永远只可能是 0 或者 1。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
