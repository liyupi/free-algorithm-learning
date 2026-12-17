# #114 二叉树展开为链表 (Flatten Binary Tree to Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/)

二叉树原地展开为链表可采用类 Morris 前驱嫁接法：对每个存在左子树的节点，将右子树接到左子树最右节点之后，再把左子树整体移至右侧，达到 O(n) 时间与 O(1) 额外空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(1)` |

## 题目核心要求

给你一棵二叉树的根节点，请你在不创建新节点的前提下，把整棵树原地拉直成一条单向链表：每个节点的左指针都必须清空，右指针则严格按照前序遍历的访问次序串起下一个节点。

如果题目允许使用额外内存，这道题其实非常简单：我们先做一次标准的前序遍历，把所有节点按顺序放进数组里，再遍历数组把每个节点的左指针置空、右指针指向下一个节点就行了。不过这样做需要 O(n) 的额外空间，而面试官出这道题时，十有八九会追问你能不能在常数额外空间里原地完成改造。

想要省掉数组和递归栈，我们得仔细观察前序遍历里「左子树」和「右子树」之间的衔接关系。站在当前节点 curr 来看，前序遍历先访问完 curr 之后，会先钻进它的左子树，把整棵左子树全部访问完，才会轮到 curr 原来的右子树。也就是说，curr 原来右子树的入口节点，恰好应该接在「左子树前序遍历的最后一个节点」的右边！

那左子树前序遍历的最后一个节点藏在哪里呢？因为前序遍历总是先左后右，只要不断往右拐，左子树里最靠右底部的那个节点就是我们要找的前驱节点。找到这个最右节点之后，我们可以做一个非常干脆的嫁接手术：先把 curr 原来的整棵右子树挂到这个最右节点的右指针上，再把 curr 的左子树整体挪到 curr 的右指针上，最后把 curr 的左指针清空。

完成这三步嫁接之后，curr 的左边就已经干干净净了，而且它右边的整棵树依然严格保持着原来的前序遍历顺序！接着我们只需要把 curr 沿着右指针往前推进一步，对下一个节点重复同样的检查和嫁接，直到 curr 走到空为止。你可能会担心「每次往右找前驱节点会不会把时间拖成平方级别」，其实完全不会，因为每条向右的边在整个过程里最多只会被寻找前驱时走过一次，再被主指针 curr 走过一次，总共加起来依然是干净的 O(n) 时间和 O(1) 额外空间。

## 手算推演示例

我们来跟踪一棵根节点为 10 的二叉树：10 的左孩子是 5、右孩子是 14；节点 5 有左孩子 2 和右孩子 7；节点 14 有右孩子 18。它的前序遍历顺序应当是 10、5、2、7、14、18。

一开始指针 curr 停在 10，我们发现它有左孩子 5。我们从 5 出发一路向右走到尽头，找到了左子树的最右节点 7。于是我们把 10 原来的右子树（以 14 为根）接到 7 的右边，再把 5 移到 10 的右边，并把 10 的左指针置空。此时 10 的右边变成了 5，并且 5 的右分支顺着 7 已经连上了 14 和 18。

接着指针 curr 前进到 5，它有左孩子 2。我们从 2 出发向右找尽头，2 本身没有右孩子，所以前驱节点就是 2 自己。我们把 5 原来的右子树（7 -> 14 -> 18）接到 2 的右边，把 2 移到 5 的右边，并把 5 的左指针置空。现在链表前半段已经顺滑地连成 10 -> 5 -> 2 -> 7 -> 14 -> 18。

此后 curr 依次经过 2、7、14、18，发现它们的左指针全部为空，直接一路向右滑到末尾结束。整棵树被原地展开成 10 -> 5 -> 2 -> 7 -> 14 -> 18，没有申请任何多余内存。

**复杂度分析**: `O(n)` / `O(1)` — 每个节点最多被主指针 curr 访问一次，也最多在寻找左子树最右前驱时被经过一次，因此总访问次数不超过 2n，时间复杂度为 O(n)。算法全程只维护了 curr 和 predecessor 两个临时指针，额外空间复杂度是严格的 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional["TreeNode"] = None,
        right: Optional["TreeNode"] = None,
    ):
        self.val = val
        self.left = left
        self.right = right


def flatten(root: Optional[TreeNode]) -> None:
    curr = root
    while curr:
        if curr.left:
            predecessor = curr.left
            while predecessor.right:
                predecessor = predecessor.right
            predecessor.right = curr.right
            curr.right = curr.left
            curr.left = None
        curr = curr.right
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function flatten(root) {
  let curr = root;
  while (curr) {
    if (curr.left) {
      let predecessor = curr.left;
      while (predecessor.right) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function flatten(root: TreeNode | null): void {
  let curr: TreeNode | null = root;
  while (curr !== null) {
    if (curr.left !== null) {
      let predecessor: TreeNode = curr.left;
      while (predecessor.right !== null) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    public void flatten(TreeNode root) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left != null) {
                TreeNode predecessor = curr.left;
                while (predecessor.right != null) {
                    predecessor = predecessor.right;
                }
                predecessor.right = curr.right;
                curr.right = curr.left;
                curr.left = null;
            }
            curr = curr.right;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x = 0, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(x), left(l), right(r) {}
};

class Solution {
public:
    void flatten(TreeNode* root) {
        TreeNode* curr = root;
        while (curr) {
            if (curr->left) {
                TreeNode* predecessor = curr->left;
                while (predecessor->right) {
                    predecessor = predecessor->right;
                }
                predecessor->right = curr->right;
                curr->right = curr->left;
                curr->left = nullptr;
            }
            curr = curr->right;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func flatten(root *TreeNode) {
	curr := root
	for curr != nil {
		if curr.Left != nil {
			predecessor := curr.Left
			for predecessor.Right != nil {
				predecessor = predecessor.Right
			}
			predecessor.Right = curr.Right
			curr.Right = curr.Left
			curr.Left = nil
		}
		curr = curr.Right
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么左子树最右边的节点一定就是左子树前序遍历的最后一个节点？**

前序遍历在每个节点上都是先左后右，只要某个节点有右孩子，右子树一定会排在左子树后面被访问。这里有一个细微的误区：如果节点 5 的右孩子 7 下面还有左孩子 6，此时 6 才是最后访问的节点；但请放心，我们只是把原右子树挂在 7 的右边，之后当主指针 curr 推进到 7 时，还会把 7 的左孩子 6 挪到 7 和原右子树之间，顺序依然丝毫不差！

**Q: 除了这种原地嫁接法，还有没有反后序遍历的递归写法？**

有的。我们可以按照「先右子树、再左子树、最后根节点」的反前序顺序递归，维护一个指向已展开链表头部的全局指针 prev。每次访问当前节点时，令它的右指针指向 prev、左指针置空，再更新 prev 为当前节点，代码极短，不过需要 O(h) 的递归栈空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
