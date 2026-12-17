# #138 随机链表的复制 (Copy List with Random Pointer)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/copy-list-with-random-pointer/](https://leetcode.cn/problems/copy-list-with-random-pointer/)

随机链表的复制既可以用哈希表映射原节点和克隆节点在 O(n) 空间内搞定，也可以用三步交错编织法把额外空间压到 O(1)。先将每个新节点紧挨着插在对应原节点后面，再借由 orig.random.next 完成新节点 random 指针的连接，最后把原链表和克隆链表拆开并还原原链表。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## 题目核心要求

有一条特殊的单向链表，除了常规的 next 指针外，每个节点还多了一根 random 指针，可能指着链表里的任意节点，也可能指着空。请你完整深拷贝出一条独立的新链表，让新链表里的 next 和 random 连接关系和原来一一对应。

复制普通单向链表特别简单，顺着 `next` 一路新建节点就行。可这道题麻烦就麻烦在每个节点多了一根随心所欲乱指的 `random` 指针。

当你走到第 1 个节点准备连它的 `random` 时，它指着的可能是排在后面的第 5 个节点，可第 5 个节点的克隆体这会儿压根还没建出来呢！

最容易想到的办法是请一个哈希表当花名册，用原节点当键、对应的克隆节点当值，分两轮干活。第一轮先顺着原链表把所有克隆节点建好并登记进哈希表，第二轮再遍历一遍，直接查出 `map.get(curr.next)` 和 `map.get(curr.random)` 连上去，时间 $O(n)$，空间 $O(n)$。

如果想把这张哈希表彻底省掉，做到严格的 $O(1)$ 额外空间，就要用上一个很巧妙的「原地交错编织」技巧。

咱们回头想想，哈希表干的核心活儿其实就一件，就是「给你一个原节点，怎么一秒摸到它的克隆体」。既然不让开新表，咱们干脆让每个原节点都带着自己的「影分身」，把克隆节点紧贴着插在原节点正后方，把 `A -> B -> C` 变成 `A -> A' -> B -> B' -> C -> C'`！

**这么一插，任何一个原节点 `orig` 的影分身都稳稳站在 `orig.next` 的位置上！**

第二轮设置 `random` 时就太爽了。只要原节点 `orig.random` 不为空，它影分身 `orig.next` 的 `random` 就直接指向 `orig.random.next`，连查表都省了。

到了第三轮，咱们像拉开拉链一样把交错在一起的两条链平稳拆开。原节点 `A` 重新接回 `B`，克隆节点 `A'` 接上 `B'`，一路拆到尾巴，既拿到了一条完全独立的深拷贝链表，又把原链表一字不差还原成了初始模样。

## 手算推演示例

假设原链表有 3 个节点 `7 -> 13 -> 25`，其中 `7.random = null`，`13.random = 7`，`25.random = 13`。

第 1 轮把影分身挨个插在本体后面，整条链就变成长度为 6 的交错链 `7 -> 7' -> 13 -> 13' -> 25 -> 25'`。

第 2 轮连接 `random` 时，咱们每次跳 2 步只停在原节点上。节点 `7` 的 `random` 是 `null`，所以 `7'.random` 保持 `null`。节点 `13` 的 `random` 指向 `7`，咱们就把 `13'.random` 指向 `7.next` 也就是 `7'`；节点 `25` 的 `random` 指向 `13`，同理把 `25'.random` 指向 `13'`。

第 3 轮拆分两条链，先记住新表头 `7'`。把 `7.next` 接回 `13`、`7'.next` 接上 `13'`，接着 `13.next` 接回 `25`、`13'.next` 接上 `25'`，最后 `25.next` 和 `25'.next` 都设为 `null`。原链表完好复原成 `7 -> 13 -> 25`，新链表 `7' -> 13' -> 25'` 也彻底独立成型。

**复杂度分析**: `O(n)` / `O(1)` — 插影分身、连 random 指针、拆分复原各线性遍历 1 遍，总时间复杂度是 O(n)。除题目要求返回的新克隆节点外，没用哈希表等额外容器，辅助空间是 O(1)。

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

**Q: 为什么不能在第 2 轮连 random 指针的时候，顺手把原链表和克隆链表拆开？**

因为后面的节点完全可能用 `random` 指针回头指着前面早就走过的原节点。要是你在前面就提前把人家的 `next` 拆开还原了，后面节点再顺着 `orig.random.next` 去找影分身时，摸到的就会是错的原节点，彻底串台了。

**Q: 如果面试官要求绝对不能改动原链表（比如原链表放在只读内存里），该选哪种解法？**

遇到严格禁止修改原链表的要求，直接选哈希表映射法（`Map<Node, Node>`）就行。虽然空间复杂度会变成 O(n)，但它全程只读不改原链表的任何指针，对只读和并发环境都稳稳安全。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
