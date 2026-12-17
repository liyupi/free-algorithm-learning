# #138 Copy List with Random Pointer (随机链表的复制)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/138-copy-list-with-random-pointer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/copy-list-with-random-pointer/](https://leetcode.com/problems/copy-list-with-random-pointer/)

Copy List with Random Pointer can use a HashMap in O(n) space, or achieve O(1) auxiliary space via three-pass node interleaving: weave each clone directly after its original node, set clone.random = orig.random.next, and then unweave both chains cleanly while restoring the original list.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(n)` | `O(1)` |

## Original Summary

Each node in a special singly linked list has both a standard next pointer and an extra random pointer that may point to any node in the list or to null. Construct a completely independent deep copy whose next and random links mirror the original list.

Cloning a regular singly linked list is easy because you create nodes in order as you follow `next`. Here, the extra `random` pointer complicates things: node 1's `random` pointer might jump ahead to node 5 before node 5's clone even exists.

The intuitive solution uses a HashMap mapping each original node to its clone across two passes: pass one allocates every clone and records `orig -> clone`, and pass two wires every clone's `next` and `random` pointers via map lookups. That takes $O(n)$ time and $O(n)$ extra space.

To eliminate the HashMap and drop auxiliary space to $O(1)$, we can weave the cloned nodes directly into the original list. Think about what the HashMap really provided: instant access from any original node to its twin. By inserting every clone immediately after its original node—turning `A -> B -> C` into `A -> A' -> B -> B' -> C -> C'`—the clone of any node `orig` always sits right at `orig.next`.

In pass two, setting the random links becomes a single pointer hop: whenever `orig.random` is non-null, its clone `orig.next` simply sets `orig.next.random = orig.random.next`.

Finally, pass three unweaves the two alternating chains like unzipping a zipper. Each original node restores its link to the next original node while each clone links to the next clone, returning a clean deep copy while leaving the original list completely restored.

## Fresh Dry-Run Example

Suppose the original list is `7 -> 13 -> 25` with `7.random = null`, `13.random = 7`, and `25.random = 13`.

After pass 1 (weaving), the combined chain becomes `7 -> 7' -> 13 -> 13' -> 25 -> 25'`.

During pass 2, we step through the original nodes only. Node `7` has `random = null`, so `7'.random` stays `null`. Node `13` has `random = 7`, so we set `13'.random = 7.next = 7'`. Node `25` has `random = 13`, so we set `25'.random = 13.next = 13'`.

During pass 3, we save `clonedHead = 7'` and unweave: `7 -> 13` and `7' -> 13'`, then `13 -> 25` and `13' -> 25'`, then `25 -> null` and `25' -> null`. Both the original list and the independent clone are completely intact.

**Complexity**: `O(n)` / `O(1)` — Three linear passes run in O(n) total time, and excluding the required output copy nodes, only a handful of pointers are used for O(1) auxiliary space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Why can't we unweave the two lists during pass 2 while setting random pointers?**

A later node's random pointer can point backward to an earlier original node. If we unweaved earlier nodes during pass 2, then orig.random.next would no longer point to that earlier node's clone, corrupting the random links.

**Q: What if the original list lives in read-only memory and cannot be temporarily mutated at all?**

In that case, use the HashMap approach mapping each original node to its clone. It takes O(n) extra space, yet never mutates any link on the original list, making it completely safe for read-only or concurrent structures.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
