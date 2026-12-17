# #138 随机链表的复制 (Copy List with Random Pointer)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/copy-list-with-random-pointer/](https://leetcode.cn/problems/copy-list-with-random-pointer/)

随机链表的复制可以通过哈希表映射原节点与克隆节点在 O(n) 空间内解决，而最优的 O(1) 额外空间方案采用三步交错编织法：先将每个新节点紧插在对应原节点之后，再借由 orig.random.next 完成新节点 random 指针的精准连接，最后将原链表与克隆链表平稳拆分并还原原链表。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

有一条特殊的单向链表，除了常规的 next 指针之外，每个节点还多了一个 random 指针，它可能指向链表里的任意一个节点或者指向空。请你深拷贝出一条结构完全独立的新链表，让新链表里的 next 和 random 关系与原链表一一对应。

复制普通单向链表非常简单，我们顺着 `next` 一路新建节点即可。可这道题之所以棘手，是因为每个节点多了一个任意指向的 `random` 指针。当你正走到第 1 个节点准备连它的 `random` 时，它指着的可能是排在后面的第 5 个节点，而第 5 个节点的克隆副本此时还没有被创建出来。

最容易想到的破解办法是引入一个哈希表，用原节点对象当键、对应的克隆节点当值，分两轮来干活。第一轮先遍历原链表把所有克隆节点全部创建好并存入哈希表；第二轮再遍历一次，直接从哈希表里查出 `map.get(curr.next)` 和 `map.get(curr.random)` 连上去即可。这个方法清晰好懂，时间复杂度 $O(n)$，空间复杂度 $O(n)$。

不过如果我们想把额外的哈希表彻底省掉，做到严格的 $O(1)$ 辅助空间，可以使用一个令人拍案叫绝的“原地交错编织”技巧。哈希表之所以能帮我们瞬间找到任意原节点对应的克隆节点，本质上是维护了一对一的映射关系。既然不能开新表，我们可以直接把每个克隆节点紧挨着插在原节点的正后方，把链表 `A -> B -> C` 变成 `A -> A' -> B -> B' -> C -> C'`。

这样一来，任何一个原节点 `orig` 的克隆体就稳稳地坐在 `orig.next` 的位置上！第二轮遍历时，只要 `orig.random` 不为空，我们就知道克隆体 `orig.next` 的 `random` 指针应该直接指向 `orig.random.next`，连查找都省了。

到了第三轮，我们把交错在一起的两条链条拉链式地拆开。把原节点 `A` 重新接回 `B`，把克隆节点 `A'` 接到 `B'`，一路顺着拆到末尾。拆完之后，不仅我们拿到了完全独立的深拷贝链表，原链表也一字不差地恢复了初始模样。

## 手算推演示例

假设原链表有 3 个节点：`7 -> 13 -> 25`，其中 `7.random = null`，`13.random = 7`，`25.random = 13`。

第一轮编织完成后，链表变成了一条长度为 6 的交错链：`7 -> 7' -> 13 -> 13' -> 25 -> 25'`。

第二轮复制 `random` 指针时，我们步长为 2 只停在原节点上。检查 `7`，它的 `random` 为 `null`，因此 `7'.random` 保持 `null`；检查 `13`，它的 `random` 指向 `7`，于是我们把 `13'.random` 指向 `7.next` 也就是 `7'`；检查 `25`，它的 `random` 指向 `13`，于是我们把 `25'.random` 指向 `13.next` 也就是 `13'`。

第三轮拆分两条链时，我们记录新表头为 `7'`。处理 `7` 时，让 `7.next = 13`、`7'.next = 13'`；处理 `13` 时，让 `13.next = 25`、`13'.next = 25'`；处理 `25` 时，让 `25.next = null`、`25'.next = null`。最终原链表完好复原为 `7 -> 13 -> 25`，新链表 `7' -> 13' -> 25'` 的所有 `random` 关系也都精准对应。

**复杂度分析**: `O(n)` / `O(1)` — 编织、复制 random 和拆分链表各进行一次线性遍历，总时间复杂度 O(n)；除了题目要求返回的克隆节点之外，算法本身没有使用哈希表等额外容器，辅助空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class Node:
    def __init__(
        self,
        val: int,
        next: Optional[Node] = None,
        random: Optional[Node] = None,
    ) -> None:
        self.val = val
        self.next = next
        self.random = random


def copy_random_list(head: Optional[Node]) -> Optional[Node]:
    if head is None:
        return None

    curr: Optional[Node] = head
    while curr is not None:
        copy = Node(curr.val, curr.next, None)
        curr.next = copy
        curr = copy.next

    curr = head
    while curr is not None:
        assert curr.next is not None
        if curr.random is not None:
            curr.next.random = curr.random.next
        curr = curr.next.next

    cloned_head = head.next
    curr = head
    while curr is not None:
        copy = curr.next
        assert copy is not None
        curr.next = copy.next
        copy.next = copy.next.next if copy.next is not None else None
        curr = curr.next

    return cloned_head
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class Node {
  constructor(val, next = null, random = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}

function copyRandomList(head) {
  if (head === null) {
    return null;
  }

  let curr = head;
  while (curr !== null) {
    const copy = new Node(curr.val, curr.next, null);
    curr.next = copy;
    curr = copy.next;
  }

  curr = head;
  while (curr !== null) {
    if (curr.random !== null) {
      curr.next.random = curr.random.next;
    }
    curr = curr.next.next;
  }

  const clonedHead = head.next;
  curr = head;
  while (curr !== null) {
    const copy = curr.next;
    curr.next = copy.next;
    copy.next = copy.next !== null ? copy.next.next : null;
    curr = curr.next;
  }

  return clonedHead;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class Node {
  val: number;
  next: Node | null;
  random: Node | null;
  constructor(val = 0, next: Node | null = null, random: Node | null = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}

function copyRandomList(head: Node | null): Node | null {
  if (head === null) {
    return null;
  }

  let curr: Node | null = head;
  while (curr !== null) {
    const copy: Node = new Node(curr.val, curr.next, null);
    curr.next = copy;
    curr = copy.next;
  }

  curr = head;
  while (curr !== null) {
    if (curr.random !== null) {
      curr.next!.random = curr.random.next;
    }
    curr = curr.next!.next;
  }

  const clonedHead: Node | null = head.next;
  curr = head;
  while (curr !== null) {
    const copy: Node = curr.next!;
    curr.next = copy.next;
    copy.next = copy.next !== null ? copy.next.next : null;
    curr = curr.next;
  }

  return clonedHead;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    static class Node {
        int val;
        Node next;
        Node random;
        Node(int val) {
            this.val = val;
        }
    }

    public Node copyRandomList(Node head) {
        if (head == null) {
            return null;
        }

        Node curr = head;
        while (curr != null) {
            Node copy = new Node(curr.val);
            copy.next = curr.next;
            curr.next = copy;
            curr = copy.next;
        }

        curr = head;
        while (curr != null) {
            if (curr.random != null) {
                curr.next.random = curr.random.next;
            }
            curr = curr.next.next;
        }

        Node clonedHead = head.next;
        curr = head;
        while (curr != null) {
            Node copy = curr.next;
            curr.next = copy.next;
            copy.next = (copy.next != null) ? copy.next.next : null;
            curr = curr.next;
        }

        return clonedHead;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class Node {
public:
    int val;
    Node* next;
    Node* random;
    Node(int _val) : val(_val), next(nullptr), random(nullptr) {}
};

class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (head == nullptr) {
            return nullptr;
        }

        Node* curr = head;
        while (curr != nullptr) {
            Node* copy = new Node(curr->val);
            copy->next = curr->next;
            curr->next = copy;
            curr = copy->next;
        }

        curr = head;
        while (curr != nullptr) {
            if (curr->random != nullptr) {
                curr->next->random = curr->random->next;
            }
            curr = curr->next->next;
        }

        Node* clonedHead = head->next;
        curr = head;
        while (curr != nullptr) {
            Node* copy = curr->next;
            curr->next = copy->next;
            copy->next = (copy->next != nullptr) ? copy->next->next : nullptr;
            curr = curr->next;
        }

        return clonedHead;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type Node struct {
	Val    int
	Next   *Node
	Random *Node
}

func copyRandomList(head *Node) *Node {
	if head == nil {
		return nil
	}

	curr := head
	for curr != nil {
		copyNode := &Node{Val: curr.Val, Next: curr.Next}
		curr.Next = copyNode
		curr = copyNode.Next
	}

	curr = head
	for curr != nil {
		if curr.Random != nil {
			curr.Next.Random = curr.Random.Next
		}
		curr = curr.Next.Next
	}

	clonedHead := head.Next
	curr = head
	for curr != nil {
		copyNode := curr.Next
		curr.Next = copyNode.Next
		if copyNode.Next != nil {
			copyNode.Next = copyNode.Next.Next
		}
		curr = curr.Next
	}

	return clonedHead
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么不能在第二轮设置 random 指针的同时就把原链表和克隆链表拆开？**

因为后面的某个节点完全可能用 random 指针回指前面已经走过的原节点。如果我们在走到前面节点时就提前把它的 next 拆开还原，那么当后面节点试图通过 orig.random.next 寻找前面节点的克隆体时，就会拿到错误的原节点而不是克隆节点。

**Q: 如果面试官要求绝对不能在任何时刻修改原链表（比如原链表是只读共享内存），应该选哪种解法？**

遇到严格禁止修改原链表的场景，我们就应当采用哈希表映射法（Map<Node, Node>）。虽然空间复杂度会变成 O(n)，但它全程只读取原链表而不改动原链表的任何指针，对只读和并发环境完全安全。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
