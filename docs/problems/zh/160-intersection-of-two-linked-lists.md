# #160 相交链表 (Intersection of Two Linked Lists)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/160-intersection-of-two-linked-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/intersection-of-two-linked-lists/](https://leetcode.cn/problems/intersection-of-two-linked-lists/)

相交链表的最优解法是双指针交替遍历法。两个指针分别从两条链表头部出发，走到各自末尾后切换到另一条链表的头部继续往前走，因为两人走过的总路程完全一样，会在 O(m + n) 时间和 O(1) 空间内同时抵达首个相交节点，或者同时走到空指针。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | linked-list | `O(m + n)` | `O(1)` |

## 题目核心要求

给你两条单向链表的头节点，它们可能在半路汇合成同一条公共尾巴，也可能从头到尾各走各的、毫无交集。请你别破坏原来的链表结构，找出两条链表第一次汇合的那个节点，如果没相交就返回空。

你可以把两条相交链表想象成上下班通勤。比如鱼皮和同事小王住在不同的小区，早上各自出门去公司，走到半路在同一个地铁换乘站汇合，后面几站的路线就完全重合了。

想找出这个「换乘站」，最直白的办法是把第一条链表经过的所有节点都塞进一个哈希集合，再去遍历第二条链表，看哪个节点已经登记过。这个方法好理解，时间复杂度是 $O(m + n)$，但它额外占用了 $O(m)$ 内存，面试官十有八九会追问你能不能把空间压到 $O(1)$。

仔细琢磨一下，鱼皮和小王如果同时按相同速度出门，为啥不能直接在换乘站碰头呢？唯一的原因就是两人到换乘站之前各自独走的路段长度不一样！假设链表 A 独走部分长 $a$，链表 B 独走部分长 $b$，公共尾巴长 $c$，路短的那个人就会提前穿过换乘站，两人就这么错开了。

怎么不用提前拿尺子量路程，就能让两人稳稳在换乘站撞个满怀呢？这里有个特别浪漫的解法，叫「走完自己的路，再去走一遍对方的路」。

咱们让指针 `pA` 从链表 A 出发，一路走到末尾的 `null` 后，立刻切换到链表 B 的头节点继续往前走。同时，指针 `pB` 从链表 B 出发，走到末尾的 `null` 后，也切换到链表 A 的头节点接着走。

算一笔简单的加法账，你就瞬间明白了。在抵达第一个相交节点之前，`pA` 走过了 $a + c + b$ 步，`pB` 走过了 $b + c + a$ 步，两人的步数分毫不差，必定在首个交点迎面撞上！

**就算两条链表压根不相交（也就是 $c = 0$），这套走法一样不会陷入死循环。**

因为两人在各自走完 $a + b$ 步后，会在同一时刻一起变成 `null`，循环自然结束并返回 `null`。最后提醒一个小细节，判断相交比对的是两个节点对象的内存地址是否完全一样，千万别拿节点里的数字去比，两个毫无关系的节点完全可能存着相同的数字。

## 手算推演示例

拿一组具体链表来跑一遍。假设链表 A 是 `3 -> 7 -> 10 -> 15`，链表 B 是 `6 -> 10 -> 15`，两条链表从节点 `10` 开始共享后面同一段内存。

刚开始 `pA` 站在 `3`，`pB` 站在 `6`。第 1 步后 `pA` 到 `7`、`pB` 到 `10`，第 2 步后 `pA` 到 `10`、`pB` 到 `15`，第 3 步后 `pA` 到 `15`、`pB` 走到了链表 B 末尾的 `null`。

第 4 步迎来转折，`pA` 走到链表 A 末尾的 `null`，而 `pB` 已经切换到链表 A 的头部 `3`。第 5 步时，`pA` 切换到链表 B 的头部 `6`，`pB` 从 `3` 往前迈到 `7`。

紧接着第 6 步，`pA` 从 `6` 走到 `10`，`pB` 也刚好从 `7` 走到 `10`。此刻两个指针指向了同一个节点对象，循环立刻停止，直接返回节点 `10`。

**复杂度分析**: `O(m + n)` / `O(1)` — 两个指针各自最多把两条链表完整遍历一遍，总步数不超过 m + n，全过程只维护了 2 个指针变量。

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

如果两条链表压根没有交点，你又在尾节点直接跳走，两个指针就会在两条链表之间永远兜圈子，根本停不下来。让它们都踏一次 `null`，就能保证没交点时两人在第 m + n 步同时变成 `null`，稳稳退出循环。

**Q: 除了交替切换指针，还有其他同样是 O(1) 空间的写法吗？**

也可以先分别遍历两条链表算出长度差 d，让较长链表的指针先走 d 步，接着两个指针再齐步往前走直到碰面。两种做法复杂度一模一样，但交替切换法代码短得多，也不容易把长度差算偏。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
