# #2 两数相加 (Add Two Numbers)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/2-add-two-numbers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/add-two-numbers/](https://leetcode.cn/problems/add-two-numbers/)

两数相加可以直接模拟小学竖式加法。因为链表头正好对应数字的个位，我们借助虚拟头节点和进位变量 carry，同步遍历两条链表逐位相加生成新节点，并在循环条件中同时保留 carry > 0 来妥善处理最高位产生的新进位，时间复杂度 O(max(m, n))。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(max(m, n))` | `O(1)` |

## 题目核心要求

有两个非负整数分别用单向链表保存，并且链表从头到尾按照从个位到最高位的逆序存放每一位数字。请你将这两个整数相加，并同样按照逆序链表的格式返回它们的和。

第一次看到这道题，不少同学会想着先把两条链表分别转换成普通整数，直接用加号算完之后再拆回链表。这个想法在小数字上确实行得通，可一旦链表长度达到几十位甚至上百位，普通 64 位整数就会立刻溢出报错，所以直接转换成整数绝对是行不通的。

换个角度来看，题目故意把数字按逆序放进链表其实是在悄悄帮我们的大忙。回想我们小学学过的竖式加法，做加法时本来就必须先从最右边的个位加起，满十再往高位进一。既然链表头正好就是个位，我们完全不需要反转链表，直接同步从两条链表的头部往后遍历，逐位模拟竖式加法即可。

具体的做法非常清晰。我们建立一个虚拟头节点 `dummy` 和尾指针 `tail` 来承接答案链表，再用一个变量 `carry` 记录上一位传过来的进位，初始为 0。每一轮循环，我们从 `l1` 和 `l2` 中取出当前位的数字（如果哪条链表已经走到尽头了，就把那一位当成 0 来补齐），把两个数字和 `carry` 加在一起得到总和 `sum`。

接下来我们把 `sum % 10` 放进新创建的节点挂到 `tail` 后面，再把 `carry` 更新为 `Math.floor(sum / 10)`，随后推进非空的链表指针。整道题最容易漏掉的边界情况，是两条链表都已经走完，但最后一位相加刚好满十留下了 `carry = 1`（例如 99 加 1 得到 100）。只要我们把循环条件写成 `l1 !== null || l2 !== null || carry > 0`，这个最高位的新进位就会被自然地纳入最后一轮循环，无需在循环外面再写额外的补丁代码。

## 手算推演示例

我们来模拟 `246 + 187`，写成逆序链表就是 `l1: 6 -> 4 -> 2` 与 `l2: 7 -> 8 -> 1`。

第一轮处理个位，`6 + 7 + 0 = 13`，我们在结果链表挂上节点 `3`，并把进位 `carry` 更新为 `1`。

第二轮处理十位，`4 + 8 + 1 = 13`，我们再次挂上节点 `3`，进位 `carry` 依然保持 `1`。

第三轮处理百位，`2 + 1 + 1 = 4`，我们挂上节点 `4`，此时 `carry` 降为 `0`。下一轮检查时 `l1`、`l2` 都已为空且 `carry` 为 0，循环结束，返回 `3 -> 3 -> 4`，正好对应正确结果 `433`。如果输入是 `9 -> 9` 和 `1`，循环会在两条链表都为空后凭借 `carry = 1` 多走一轮，精准补上最高位的 `1` 得到 `0 -> 0 -> 1`。

**复杂度分析**: `O(max(m, n))` / `O(1)` — 循环最多执行较长链表长度加一次（当最高位产生进位时），时间复杂度为 O(max(m, n))；如果不把用于返回的答案链表计入额外开销，辅助空间仅为常数 O(1)。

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

**Q: 如果题目改成数字按正序存放（最高位在链表头），应该怎么处理？**

如果允许修改输入链表，最直接的做法是先分别反转两条链表，套用本题解法算出结果后再反转回来。如果题目不允许修改原始链表，我们可以把两条链表的数字分别压入两个栈，利用栈后进先出的特性从低位开始弹出相加，并用头插法构建结果链表。

**Q: 进位 carry 在十进制两位相加时最大会超过 1 吗？**

不会。每一位数字最大都是 9，即使上一位也传来了进位 1，当前位的总和最大也只是 9 + 9 + 1 = 19，整除 10 之后进位永远只能是 0 或 1。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
