# #160 相交链表 (Intersection of Two Linked Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/intersection-of-two-linked-lists/](https://leetcode.cn/problems/intersection-of-two-linked-lists/)

相交链表的最优解法是双指针交替遍历法。两个指针分别从两条链表头部出发，走到各自末尾后切换到另一条链表的头部继续前进，由于两者走过的总步数同为两条链表长度之和，因此会在 O(m + n) 时间和 O(1) 空间内同时抵达首个相交节点或同时到达空指针。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## 题目核心要求

给定两条单向链表的头节点，它们有可能在某个位置汇合成同一条公共尾巴，也可能从头到尾完全不相交。我们需要在不破坏原有链表结构的前提下，找出两条链表首次汇合的那个节点；如果它们没有交点，就返回空。

判断两条链表有没有汇合点，最容易想到的办法是把第一条链表的所有节点引用都放进一个哈希集合里，然后再沿着第二条链表逐个检查哪个节点已经出现过。这个方法逻辑直观，时间复杂度是 $O(m + n)$，但它需要额外占用 $O(m)$ 的内存空间，而面试官往往会追问我们能不能做到 $O(1)$ 空间。

仔细想想，两条相交链表之所以不能靠两个指针齐头并进直接撞在一起，唯一的原因就是它们在汇合点之前各自独享的那一段长度不一样。假设第一条链表独享部分长 $a$，第二条链表独享部分长 $b$，公共尾巴长 $c$。如果有一条链表比较短，它的指针就会提前冲过汇合点，两个人就这样完美错开了。

为了让两个步伐一致的指针在汇合点准时相遇，我们可以采用一个非常浪漫的思路，那就是走完自己的路再去走对方的路。指针 `pA` 从链表 A 出发，一路走到末尾的 `null` 后，立刻切换到链表 B 的头节点继续往前走；与此同时，指针 `pB` 从链表 B 出发，走到末尾后再切换到链表 A 的头节点继续走。

我们来算一下两人的路程就会豁然开朗。在到达第一个相交节点之前，指针 `pA` 走过了 $a + c + b$ 步，指针 `pB` 走过了 $b + c + a$ 步，两者的步数完全相等，所以它们必定会在首个交点迎面撞上。更妙的是，哪怕两条链表压根不相交（也就是 $c = 0$），两人各自走完 $a + b$ 步之后也会在同一时刻变成 `null`，循环自然结束并返回 `null`，完全不用担心陷入死循环。需要格外提醒的是，相交比对的是节点对象本身的内存地址是否相同，而不是节点里保存的数值是否相等。

## 手算推演示例

我们来看一个具体例子。假设链表 A 是 `3 -> 7 -> 10 -> 15`，链表 B 是 `6 -> 10 -> 15`，两条链表从节点 `10` 开始共享同一段内存。

刚开始时，指针 `pA` 指向 `3`，指针 `pB` 指向 `6`。第一轮前进后，`pA` 来到 `7`，`pB` 来到 `10`；第二轮前进后，`pA` 来到 `10`，`pB` 来到 `15`；第三轮前进后，`pA` 来到 `15`，`pB` 走到了链表 B 的末尾 `null`。

第四轮成为关键转折点，`pA` 走到了链表 A 的末尾 `null`，而 `pB` 已经切换到链表 A 的头部 `3`。第五轮时，`pA` 切换到链表 B 的头部 `6`，`pB` 从 `3` 前进到 `7`。

紧接着第六轮，`pA` 从 `6` 走到 `10`，`pB` 也恰好从 `7` 走到 `10`。此时两个指针指向了同一个节点对象，循环立刻停止并返回节点 `10`。

**复杂度分析**: `O(m + n)` / `O(1)` — 两个指针各自最多完整遍历两条链表一次，总步数不超过 m + n，而且只维护了两个指针变量。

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


def get_intersection_node(
    head_a: Optional[ListNode], head_b: Optional[ListNode]
) -> Optional[ListNode]:
    pa, pb = head_a, head_b
    while pa is not pb:
        pa = head_b if pa is None else pa.next
        pb = head_a if pb is None else pb.next
    return pa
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

function getIntersectionNode(headA, headB) {
  let pA = headA;
  let pB = headB;
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }
  return pA;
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

function getIntersectionNode(
  headA: ListNode | null,
  headB: ListNode | null
): ListNode | null {
  let pA: ListNode | null = headA;
  let pB: ListNode | null = headB;
  while (pA !== pB) {
    pA = pA === null ? headB : pA.next;
    pB = pB === null ? headA : pB.next;
  }
  return pA;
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

    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode pA = headA;
        ListNode pB = headB;
        while (pA != pB) {
            pA = (pA == null) ? headB : pA.next;
            pB = (pB == null) ? headA : pB.next;
        }
        return pA;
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
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        ListNode* pA = headA;
        ListNode* pB = headB;
        while (pA != pB) {
            pA = (pA == nullptr) ? headB : pA->next;
            pB = (pB == nullptr) ? headA : pB->next;
        }
        return pA;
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

func getIntersectionNode(headA, headB *ListNode) *ListNode {
	pA, pB := headA, headB
	for pA != pB {
		if pA == nil {
			pA = headB
		} else {
			pA = pA.Next
		}
		if pB == nil {
			pB = headA
		} else {
			pB = pB.Next
		}
	}
	return pA
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么必须走到 null 才切换到另一条链表，直接在尾节点切换不行吗？**

如果两条链表没有交点，而且我们在尾节点就直接切换，那么两个指针就会永远在两条链表之间来回跳转，根本没有机会同时等于 null 来结束循环。让它们都经过一次 null，可以保证无交点时两人在第 m + n 步同时变为 null 并安全退出。

**Q: 除了交替切换指针，还有其他同样是 O(1) 空间的写法吗？**

我们也可以先分别遍历两条链表算出它们的长度差 d，然后让较长链表的指针先提前走 d 步，接着两个指针再同步前进直到相遇。两种方法复杂度完全相同，不过交替切换法代码更简洁，也更不容易写错长度差边界。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
